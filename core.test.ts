import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { parse, status, review } from "./core";
const read = (s: string) => readFileSync(s, "utf8");
const rows = JSON.parse(read("propostas.json")).map(parse);
it("propostas únicas", () =>
  expect(new Set(rows.map((r) => r.id)).size).toBe(92));
it("status por ano", () =>
  expect(
    [1929, 1937, 1970, 1999].map((y) =>
      status(
        {
          ...rows[0],
          data: {
            Nascimento: "1930",
            Estreia: "1937",
            Aposentadoria: "1970",
            Morte: "1999",
          },
        },
        y,
      ),
    ),
  ).toEqual(["Não nascido", "Ativo", "Aposentado", "Falecido"]));
it("limite e fundação", () => {
  const t = {
    ...rows[0],
    name: "Liga da Justiça",
    kind: "Equipes",
    data: { Fundação: "1960" },
  };
  expect(
    review([
      t,
      ...rows.slice(1, 14).map((a) => ({
        ...a,
        kind: "Participações",
        data: { Início: "1950", Pessoa: a.id, Equipe: t.id },
      })),
    ]).join(),
  ).toMatch(/12 titulares.*fundação/);
});
it("RLS, proprietário, importação atômica e conflito de revisão", async () => {
  const db = new PGlite();
  const id = crypto.randomUUID();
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
      "'); set role anon",
  );
  await expect(db.query("select * from catalog")).rejects.toThrow(/permission/);
  const save = (r) =>
    db.query("select save_batch($1::jsonb)", [JSON.stringify(r)]);
  await expect(save(rows)).rejects.toThrow(/permission/);
  await db.exec("set role authenticated");
  expect((await db.query("select * from catalog")).rows).toHaveLength(0);
  await expect(save(rows)).rejects.toThrow(/negado/);
  await db.exec("set app.uid='" + id + "'");
  await save(rows);
  expect((await db.query("select * from catalog")).rows).toHaveLength(103);
  await expect(save([{ ...rows[0], rev: 1 }, rows[1]])).rejects.toThrow();
  await save([{ ...rows[0], rev: 1 }]);
  await expect(save([{ ...rows[0], rev: 1 }])).rejects.toThrow(/Conflito/);
  expect((await db.query("select * from history")).rows).toHaveLength(93);
  await db.exec("reset role");
  await db.exec(read("migracao-3.sql"));
  await db.exec(read("migracao-4.sql"));
  await db.exec("set role authenticated");
  await save(JSON.parse(read("pesquisa.json")));
  await save(JSON.parse(read("era-ouro.json")).reverse());
  expect((await db.query("select * from catalog")).rows).toHaveLength(135);
  const first = { ...rows[0], rev: 2 };
  for (const data of [
    { Inexistente: "a" },
    { Nascimento: "ontem" },
    { Nascimento: 123 },
    { Imagem: "http://insegura.local" },
  ]) {
    await expect(save([{ ...first, data }])).rejects.toThrow();
  }
  await expect(
    save([
      {
        ...first,
        id: crypto.randomUUID(),
        rev: 0,
        kind: "Participações",
        data: { Equipe: rows[1].id },
      },
    ]),
  ).rejects.toThrow(/Referência/);
  expect(
    (await db.query("select rev from catalog where id=$1", [first.id])).rows[0]
      .rev,
  ).toBe(2);
  await db.close();
}, 30000);
import { age, historical } from "./core";
it("referências separadas do cânone", () => {
  const research = JSON.parse(read("pesquisa.json")).map(parse);
  expect(research.filter((r) => r.kind === "Fontes")).toHaveLength(8);
  expect(historical(research, 2052)).toHaveLength(0);
});
it("idade e recorte sem datas futuras", () => {
  const a = {
    ...rows[0],
    state: "Confirmado",
    data: { Nascimento: "1910", Morte: "1960", Estreia: "1938" },
  };
  expect(age(a, 1970)).toBe("50 anos ao morrer");
  expect(historical([a], 1937)[0].data).toEqual({ Nascimento: "1910" });
});
it("ciclos de três gerações", () => {
  const p = rows.filter((a) => a.kind === "Personagens").slice(0, 3);
  const edges = p.map((a, i) => ({
    ...a,
    kind: "Linhagens",
    id: crypto.randomUUID(),
    data: { Tipo: "Adoção", Pessoa: a.id, Destino: p[(i + 1) % 3].id },
  }));
  expect(review([...p, ...edges]).join()).toContain("ciclo genealógico");
});
it("bloqueios editoriais do Velho Oeste", () => {
  const a = { ...rows[0], data: { Época: "Velho Oeste", Poderes: "Magia" } };
  expect(review([a]).join()).toContain("natureza humana");
});

it("a formação editorial tem oito nomes distintos e não cria uma formação canônica", () => {
  const data = JSON.parse(read("era-ouro.json")).map(parse);
  const team = data.find((e) => e.name.startsWith("Sociedade da Justiça"));
  expect(team.kind).toBe("Fontes");
  const people = new Set(
    data.filter((e) => e.kind === "Personagens").map((e) => e.id),
  );
  expect(people.size).toBe(8);
  expect(new Set(team.data.Participantes.split(","))).toEqual(people);
  expect(historical(data, 2052)).toHaveLength(0);
  expect(data.find((e) => e.name.startsWith("Targeteers")).state).toBe(
    "Conflito",
  );
});
