import { PGlite } from "@electric-sql/pglite";
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import {
  randomUUID,
  randomBytes,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { extname, resolve } from "node:path";
process.umask(0o077);
mkdirSync("private", { recursive: true });
const secret = "private/acesso.txt";
if (!existsSync(secret))
  writeFileSync(secret, randomBytes(24).toString("base64url"), { mode: 0o600 });
const hash = (s) => createHash("sha256").update(s).digest();
const pass = hash(readFileSync(secret, "utf8").trim());
const db = new PGlite("private/pg");
const read = (f) => readFileSync(f, "utf8");
if (
  !(await db.query("select to_regclass('public.entries') as name")).rows[0].name
) {
  const id = randomUUID();
  await db.exec(
    "create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql as $$select current_setting('app.uid',true)::uuid$$;",
  );
  await db.exec(read("schema.sql"));
  await db.exec(read("seed.sql"));
  await db.exec(
    "insert into auth.users values('" +
      id +
      "');insert into archive.owner(id) values('" +
      id +
      "')",
  );
  await db.exec("set app.uid='" + id + "'");
  await db.query("select save_batch($1::jsonb)", [read("propostas.json")]);
}
if (
  !(await db.query("select to_regclass('public.links_target_idx') as idx"))
    .rows[0].idx
)
  await db.exec(read("migracao-3.sql"));
const id = (await db.query("select id from archive.owner")).rows[0].id;
await db.exec("set app.uid='" + id + "';set role authenticated");
if (!existsSync("private/pesquisa-v3")) {
  const before = (await db.query("select * from public.catalog")).rows;
  const incoming = JSON.parse(read("pesquisa.json"));
  const remap = new Map();
  for (const e of incoming.filter((a) => a.kind === "Personagens")) {
    const prior = before.find(
      (a) => a.kind === e.kind && a.name.toLowerCase() === e.name.toLowerCase(),
    );
    if (prior) remap.set(e.id, prior.id);
  }
  const batch = incoming.filter(
    (e) => !remap.has(e.id) && !before.some((a) => a.id === e.id),
  );
  for (const e of batch)
    if (remap.has(e.data.Participantes))
      e.data.Participantes = remap.get(e.data.Participantes);
  if (batch.length)
    await db.query("select save_batch($1::jsonb)", [JSON.stringify(batch)]);
  writeFileSync("private/pesquisa-v3", "ok");
}
const port = Number(process.env.LOCAL_PORT || 4188),
  host = "127.0.0.1:" + port;
let token = "",
  expires = 0;
createServer(async (req, res) => {
  const fail = (code = 403) => {
    res.writeHead(code);
    res.end();
  };
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' https: data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'",
  );
  if (req.headers.host !== host) return fail();
  try {
    if (req.method === "GET") {
      const path = resolve(
        "local-dist",
        "." + (req.url === "/" ? "/index.html" : req.url),
      );
      if (!path.startsWith(resolve("local-dist") + "/")) return fail();
      const type = {
        ".webmanifest": "application/manifest+json",
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".txt": "text/plain",
      }[extname(path)];
      if (!type) return fail(404);
      res.setHeader("Content-Type", type);
      return res.end(readFileSync(path));
    }
    if (
      req.method !== "POST" ||
      req.headers.origin !== "http://" + host ||
      req.headers["content-type"] !== "application/json"
    )
      return fail();
    let raw = "";
    req.setEncoding("utf8");
    for await (const part of req) {
      raw += part;
      if (raw.length > 10000000) return fail(413);
    }
    const data = JSON.parse(raw);
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/login") {
      if (!timingSafeEqual(pass, hash(data.password))) return fail();
      token = randomUUID();
      expires = Date.now() + 3600000;
      return res.end(JSON.stringify(token));
    }
    if (
      !token ||
      req.headers.authorization !== "Bearer " + token ||
      expires < Date.now()
    )
      return fail();
    if (req.url === "/logout") {
      token = "";
      return res.end("true");
    }
    if (req.url === "/save") {
      await db.query("select save_batch($1::jsonb)", [JSON.stringify(data)]);
      return res.end("true");
    }
    if (req.url === "/catalog")
      return res.end(
        JSON.stringify(
          (await db.query("select * from public.catalog order by name")).rows,
        ),
      );
    if (req.url === "/history")
      return res.end(
        JSON.stringify(
          (
            await db.query(
              "select * from public.history order by seq desc limit 100",
            )
          ).rows,
        ),
      );
    fail(404);
  } catch {
    fail(400);
  }
}).listen(port, "127.0.0.1", () =>
  console.log("http://" + host + " • Senha em " + secret),
);
