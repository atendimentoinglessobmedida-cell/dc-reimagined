import React, { useState as use, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createClient } from "@supabase/supabase-js";
import {
  BookOpen,
  GitCompare,
  ClipboardCheck,
  Images,
  Building2,
  ScrollText,
  Telescope,
  Library,
  Clock,
  Users,
  Network,
  Swords,
  Landmark,
  Map,
  Settings,
  Search,
  LockKeyhole,
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Papa from "papaparse";
import {
  age,
  historical,
  fields,
  dates,
  kinds,
  ids,
  inside,
  status,
  states,
  parse,
  review,
  norm,
  type Entry,
} from "./core";
import "./style.css";
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } =
  import.meta.env;
const db =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: false, detectSessionInUrl: false },
      })
    : null;
const local = import.meta.env.MODE === "desktop";
let token = "";
async function api(path: string, body: unknown = {}) {
  const response = await fetch("/" + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    if (response.status === 403 && token) location.reload();
    throw Error(
      "Acesso negado ou registro inválido. Confira a senha e a versão dos dados.",
    );
  }
  return response.json();
}
const year = new Date().getFullYear();
function Brand() {
  return (
    <div className="flex items-center gap-3">
      <strong>DC</strong>
      <div className="font-bold tracking-widest">
        REIMAGINED<small className="block">THE DEFINITIVE CHRONICLES</small>
      </div>
    </div>
  );
}
function App() {
  const [ok, auth] = use(false),
    [msg, say] = use(""),
    [show, toggle] = use(false),
    [busy, wait] = use(false);
  useEffect(() => {
    const sub = db?.auth.onAuthStateChange((ev) => {
      if (ev === "SIGNED_OUT") auth(false);
    });
    return () => sub?.data.subscription.unsubscribe();
  }, []);
  if (ok)
    return (
      <Desk
        exit={() => {
          auth(false);
          if (local) {
            api("logout").catch(() => {});
            token = "";
          } else db?.auth.signOut();
        }}
      />
    );
  return (
    <main>
      <section className="cover">
        <Brand />
        <div className="legend">
          <small>VOLUME I　 /　 1937 — 2052</small>
          <h1>DC Reimagined</h1>
          <em>The Definitive Chronicles</em>
        </div>
      </section>
      <section className="gate">
        <form
          onSubmit={async (ev) => {
            ev.preventDefault();
            if (local) {
              try {
                token = await api("login", {
                  password: new FormData(ev.currentTarget).get("password"),
                });
                auth(true);
              } catch (err: any) {
                say(err.message);
              }
              return;
            }
            if (!db)
              return say(
                "Arquivo indisponível. Configuração do Supabase pendente.",
              );
            wait(true);
            say("");
            const f = new FormData(ev.currentTarget);
            try {
              const { error } = await db.auth.signInWithPassword({
                email: String(f.get("email")),
                password: String(f.get("password")),
              });
              if (!error && (await db.rpc("is_owner")).data === true)
                auth(true);
              else {
                await db.auth.signOut();
                say("Acesso negado. Confira suas credenciais.");
              }
            } catch {
              say("Conexão indisponível.");
            } finally {
              wait(false);
            }
          }}
        >
          <div className="flex items-center gap-3">
            <LockKeyhole size={17} />
            <small>ARQUIVO PRIVADO</small>
            <hr />
          </div>
          <h2>Entrar no acervo</h2>
          <p>Use suas credenciais de proprietário para acessar as crônicas.</p>
          {!local && (
            <label>
              E-mail
              <div>
                <Mail />
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="seu@email.com"
                />
              </div>
            </label>
          )}
          <label>
            Senha
            <div>
              <LockKeyhole />
              <input
                required
                name="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label="Exibir senha"
                onClick={() => toggle(!show)}
              >
                {show ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </label>
          <button className="gold w-full mt-8" disabled={busy}>
            {busy ? "Verificando…" : "Acessar arquivo"}
            <ArrowRight size={19} />
          </button>
          <p role="alert">{msg}</p>
          <footer>
            <ShieldCheck size={16} /> Acesso exclusivo do proprietário
          </footer>
        </form>
      </section>
    </main>
  );
}
const pages = [
  "Painel",
  "Enciclopédia",
  "Cronologia",
  "Equipes",
  "Linhagens",
  "Batalhas e sagas",
  "Memorial",
  "Atlas",
  "Administração",
  "Fontes",
  "Comparador",
  "Revisão",
  "Galeria",
  "Organizações",
  "Sagas",
  "Planejamento",
];
const icons = [
  LayoutDashboard,
  Library,
  Clock,
  Users,
  Network,
  Swords,
  Landmark,
  Map,
  Settings,
  BookOpen,
  GitCompare,
  ClipboardCheck,
  Images,
  Building2,
  ScrollText,
  Telescope,
];
const pic = (e: Entry) => e.data.Imagem || "/night.svg";
type Version = { seq: number; at: string; snapshot: Entry };
function Versions({
  current,
  restore,
}: {
  current: Entry;
  restore: (e: Entry) => void;
}) {
  const [versions, show] = use<Version[]>([]),
    [err, message] = use(""),
    [busy, wait] = use(false),
    [more, setMore] = use(true);
  async function load() {
    wait(true);
    try {
      const before = versions.at(-1)?.seq;
      if (local) {
        const list = await api("versions", { id: current.id, before });
        setMore(list.length === 25);
        show([...versions, ...list]);
      } else {
        let request = db!
          .from("history")
          .select("*")
          .eq("snapshot->>id", current.id)
          .order("seq", { ascending: false })
          .limit(25);
        if (before) request = request.lt("seq", before);
        const { data, error } = await request;
        if (error) throw error;
        setMore(data.length === 25);
        show([...versions, ...data]);
      }
      message("");
    } catch (e: any) {
      message(e.message);
    } finally {
      wait(false);
    }
  }
  return (
    <details
      onToggle={(ev) => {
        if (ev.currentTarget.open && !versions.length) load();
      }}
    >
      <summary>Versões da ficha · revisão {current.rev}</summary>
      <p>
        Confira as diferenças com a revisão atual. A restauração só é gravada ao
        salvar a ficha.
      </p>
      {versions.map(({ snapshot: v, seq, at }) => {
        const data: Record<string, string> = {
            Nome: v.name,
            Revisão: v.state,
            ...v.data,
          },
          now: Record<string, string> = {
            Nome: current.name,
            Revisão: current.state,
            ...current.data,
          };
        const keys = [
          ...new Set([...Object.keys(data), ...Object.keys(now)]),
        ].filter((k) => data[k] !== now[k]);
        return (
          <section key={seq} className="version">
            <b>
              Versão {v.rev} · {new Date(at).toLocaleString("pt-BR")}
            </b>
            {keys.length ? (
              <>
                {keys.map((k) => (
                  <div key={k}>
                    <small>{k.replaceAll("_", " ")}</small>
                    <p>Antes — {data[k] || "Vazio"}</p>
                    <p>Hoje — {now[k] || "Vazio"}</p>
                  </div>
                ))}
                <button
                  className="link"
                  onClick={() => restore({ ...parse(v), rev: current.rev })}
                >
                  Revisar restauração da versão {v.rev}
                </button>
              </>
            ) : (
              <p>Conteúdo igual ao atual.</p>
            )}
          </section>
        );
      })}
      {err && <p role="alert">{err}</p>}
      {(err || (versions.length > 0 && more)) && (
        <button disabled={busy} onClick={load}>
          Consultar mais versões
        </button>
      )}
    </details>
  );
}
function Desk({ exit }: { exit: () => void }) {
  const [records, set] = use<Entry[]>([]),
    [page, go] = use(0),
    [y, time] = use(year),
    [q, search] = use(""),
    [filter, F] = use<Record<string, string>>({}),
    [kind, K] = use(kinds[0]),
    [edit, E] = use<Entry>(),
    [selected, S] = use<Entry>(),
    [msg, M] = use(""),
    [hist, H] = use<any[]>([]),
    [batch, B] = use<Entry[]>([]);
  const [past, mode] = use(false),
    [pair, compare] = use(["", ""]),
    [checked, check] = use<string[]>([]);
  const all = past ? historical(records, y) : records;
  const proposals = records.filter((a) => a.state === "Proposta");
  const picks = proposals.filter((a) => checked.includes(a.id));
  async function load() {
    if (local) {
      try {
        set(await api("catalog"));
        H(await api("history"));
      } catch (err: any) {
        M(err.message);
      }
      return;
    }
    const list: Entry[] = [];
    for (let i = 0; ; i += 500) {
      const { data, error } = await db!
        .from("catalog")
        .select("*")
        .order("id")
        .range(i, i + 499);
      if (error) return M(error.message);
      list.push(...data);
      if (data.length < 500) break;
    }
    set(list);
    const { data } = await db!
      .from("history")
      .select("*")
      .order("seq", { ascending: false })
      .limit(100);
    H(data || []);
  }
  useEffect(() => {
    load();
  }, []);
  function nav(i: number) {
    if ([8, 11].includes(i)) mode(false);
    go(i);
    S(undefined);
    search("");
    F({});
    M("");
  }
  async function save(rows: Entry[]) {
    try {
      rows.forEach(parse);
      const { error } = local
        ? { error: !(await api("save", rows)) }
        : await db!.rpc("save_batch", { batch: rows });
      if (error) throw error;
      E(undefined);
      S(undefined);
      B([]);
      check([]);
      await load();
      M("Registros salvos.");
    } catch (err: any) {
      M(err.message);
    }
  }
  const people = all.filter((e) => e.kind === kinds[0]),
    teams = all.filter((e) => e.kind === "Equipes");
  const find = (id: string) => all.find((a) => a.id === id);
  const active = (e: Entry) => status(e, y, all);
  const members = (e: Entry) =>
    all
      .filter(
        (a) =>
          ["Participações", "Formações"].includes(a.kind) &&
          a.data.Equipe === e.id &&
          inside(a, y),
      )
      .flatMap(ids);
  const vals = (e: Entry) =>
    [
      e.name,
      ...Object.values(e.data),
      ...ids(e).map((i) => find(i)?.name || ""),
    ].join(" ");
  const matches = (e: Entry) =>
    norm(vals(e)).includes(norm(q)) &&
    Object.entries(filter).every(
      ([k, v]) =>
        !v ||
        (k === "Equipe"
          ? members(find(v)!).includes(e.id)
          : k === "Status"
            ? active(e) === v
            : k === "Revisão"
              ? e.state === v
              : k === "Período"
                ? inside(e, y) || +e.data.Ano === y || active(e) === "Ativo"
                : norm(e.data[k] || "").includes(norm(v))),
    );
  function link(e?: Entry) {
    return (
      e && (
        <button
          key={e.id}
          className="link"
          onClick={() => {
            S(e);
            window.scrollTo(0, 0);
          }}
        >
          {e.name}
        </button>
      )
    );
  }
  function cards(list: Entry[]) {
    return !list.length ? (
      <div className="empty">
        Lacuna no acervo • nenhum registro encontrado.
      </div>
    ) : (
      <div className="cards">
        {list.map((e) => (
          <button className="card" key={e.id} onClick={() => S(e)}>
            {e.kind === "Personagens" && !e.data.Imagem ? (
              <div className={"monogram m" + (parseInt(e.id[0], 16) % 4)}>
                <span>
                  {e.name
                    .replace(/^The /, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <small>Sem retrato</small>
              </div>
            ) : (
              ["Personagens", "Atlas", "Imagens"].includes(e.kind) && (
                <img
                  loading="lazy"
                  src={pic(e)}
                  onError={(ev) => (ev.currentTarget.src = "/night.svg")}
                />
              )
            )}
            <small>
              {e.state} • {e.kind === "Personagens" ? active(e) : e.kind}
            </small>
            <h3>{e.name}</h3>
            {e.data.Ano_editorial && <p>Publicação • {e.data.Ano_editorial}</p>}
            {e.data.Ano && (
              <p>
                {e.data.Ano} · {e.data.Consequências}
              </p>
            )}
            {e.kind === "Personagens" && e.data.Identidade_civil && (
              <p>{e.data.Identidade_civil}</p>
            )}
            {e.kind === "Equipes" && (
              <p>
                {people
                  .filter((a) => members(e).includes(a.id))
                  .map((a) => a.name)
                  .join(", ") || "Formação desconhecida em " + y}
              </p>
            )}
            {e.data.Pessoa && (
              <p>
                {find(e.data.Pessoa)?.name} →{" "}
                {find(e.data.Destino || e.data.Equipe)?.name}
              </p>
            )}
          </button>
        ))}
      </div>
    );
  }
  const block = (title: string, list: Entry[]) => (
    <section key={title}>
      <h3>
        {title} · {list.length}
      </h3>
      {cards(list)}
    </section>
  );
  function download(csv: boolean) {
    const s = csv
      ? Papa.unparse(
          all.map((a) => ({ ...a, data: JSON.stringify(a.data) })),
          { escapeFormulae: true },
        )
      : JSON.stringify(all, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([s]));
    a.download = "acervo-" + Date.now() + (csv ? ".csv" : ".json");
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function control(k: string, e: Entry) {
    const d = e.data,
      v = d[k] || "",
      change = (x: string) => E({ ...e, data: { ...d, [k]: x } });
    const type = ["Pessoa", "Destino", "Participantes"].includes(k)
      ? "Personagens"
      : k === "Equipe"
        ? "Equipes"
        : k === "Local"
          ? "Atlas"
          : "";
    return (
      <label key={k}>
        {k.replace("_", " ")}
        {type ? (
          <select
            multiple={k === "Participantes"}
            value={k === "Participantes" ? v.split(",") : v}
            onChange={(ev) =>
              change(
                [...ev.target.selectedOptions].map((o) => o.value).join(","),
              )
            }
          >
            {k !== "Participantes" && <option value="">Selecionar</option>}
            {all
              .filter((a) => a.kind === type)
              .map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
          </select>
        ) : k === "Tipo" && e.kind === "Linhagens" ? (
          <select value={v} onChange={(ev) => change(ev.target.value)}>
            {["", "Descendência", "Adoção", "Mentoria", "Sucessão"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        ) : dates.includes(k) ? (
          <input
            type="number"
            min="1"
            max="9999"
            value={v}
            onChange={(ev) => change(ev.target.value)}
          />
        ) : (
          <textarea value={v} onChange={(ev) => change(ev.target.value)} />
        )}
      </label>
    );
  }
  const annual = (k: string) => people.filter((e) => +e.data[k] === y);
  const rel = selected ? all.filter((a) => ids(a).includes(selected.id)) : [];
  function tree(a: Entry, path: string[]): React.ReactNode {
    const branches = all.filter(
      (e) =>
        e.kind === "Linhagens" &&
        e.data.Pessoa === a.id &&
        (!e.data.Início || inside(e, y)),
    );
    return (
      <div className="branch" key={a.id}>
        {link(a)}
        {!path.includes(a.id) &&
          branches.map((e) => (
            <div key={e.id}>
              <small>
                {e.data.Tipo} • {e.state}
              </small>
              {find(e.data.Destino) &&
                tree(find(e.data.Destino)!, [...path, a.id])}
            </div>
          ))}
      </div>
    );
  }
  return (
    <div className="desk">
      <aside>
        <Brand />
        {pages.map((s, i) => {
          const Icon = icons[i];
          return (
            <button
              key={s}
              className={page === i ? "on" : ""}
              onClick={() => nav(i)}
            >
              <Icon />
              {s}
            </button>
          );
        })}
        <button onClick={exit}>
          <LogOut />
          Sair
        </button>
      </aside>
      <article>
        <header>
          <Search />
          <input
            placeholder="Buscar no acervo"
            value={q}
            onChange={(ev) => {
              S(undefined);
              search(ev.target.value);
            }}
          />
          <button
            aria-label="Ano anterior"
            onClick={() => {
              S(undefined);
              time(Math.max(1937, y - 1));
            }}
          >
            <ChevronLeft />
          </button>
          <select
            value={y}
            onChange={(ev) => {
              S(undefined);
              time(+ev.target.value);
            }}
          >
            {Array.from({ length: Math.max(2052, y) - 1936 }, (_, i) => (
              <option key={i}>{1937 + i}</option>
            ))}
          </select>
          <button
            aria-label="Próximo ano"
            onClick={() => {
              S(undefined);
              time(y + 1);
            }}
          >
            <ChevronRight />
          </button>
        </header>
        {![8, 11].includes(page) && (
          <div className="modes">
            <button
              aria-pressed={past}
              onClick={() => {
                mode(!past);
                S(undefined);
                F({});
                compare(["", ""]);
              }}
            >
              {past ? "Modo histórico • " + y : "Ver cânone até " + y}
            </button>
            <span>
              {past
                ? "Somente registros confirmados e datados"
                : "Todos os estados editoriais"}
            </span>
          </div>
        )}
        <p role="alert">{msg}</p>
        {selected ? (
          <>
            <button className="link" onClick={() => S(undefined)}>
              ← Voltar
            </button>
            <h2>{selected.name}</h2>
            <small>
              {selected.kind} • {selected.state}{" "}
              {selected.kind === "Personagens" && active(selected)}
            </small>
            {selected.kind === "Personagens" && (
              <p>
                Idade em {y} • {age(selected, y)}
              </p>
            )}
            {!past && (
              <button className="gold my-5" onClick={() => E(selected)}>
                Editar ficha
              </button>
            )}
            {!past && (
              <Versions
                key={selected.id}
                current={selected}
                restore={(e) => {
                  M("Restauração em revisão. Salvar criará uma nova versão.");
                  E(e);
                }}
              />
            )}
            {selected.data.Imagem && (
              <img
                className="max-h-96"
                src={pic(selected)}
                onError={(e) => (e.currentTarget.src = "/night.svg")}
              />
            )}
            {Object.entries(selected.data).map(
              ([k, v]) =>
                v && (
                  <div className="row" key={k}>
                    <b>{k.replace("_", " ")}</b>{" "}
                    {[
                      "Pessoa",
                      "Destino",
                      "Participantes",
                      "Equipe",
                      "Local",
                    ].includes(k) ? (
                      v.split(",").map((i) => link(find(i)))
                    ) : k === "Referências" && v.startsWith("https://") ? (
                      <>
                        <a
                          href={v.split(" ")[0]}
                          rel="noreferrer"
                          target="_blank"
                        >
                          Consultar fonte ↗
                        </a>{" "}
                        {v.split(" ").slice(1).join(" ")}
                      </>
                    ) : (
                      v
                    )}
                  </div>
                ),
            )}
            {selected.kind === "Equipes" &&
              block(
                "Formação em " + y,
                people.filter((p) => members(selected).includes(p.id)),
              )}
            {selected.kind === "Personagens" &&
              block(
                "Equipes em " + y,
                teams.filter((t) => members(t).includes(selected.id)),
              )}
            {selected.kind === "Equipes" &&
              norm(selected.name) === "sociedade da justica" &&
              block(
                "Referências editoriais",
                all.filter(
                  (e) =>
                    e.kind === "Fontes" &&
                    e.name.startsWith("Sociedade da Justiça ·"),
                ),
              )}
            {block("Registros relacionados", rel)}
          </>
        ) : (
          <>
            <h2>{q ? "Pesquisa" : pages[page]}</h2>
            {(q || page === 1) && (
              <div className="grid sm:grid-cols-3 gap-3 mb-5">
                {[
                  "Poderes",
                  "Editora",
                  "Geração",
                  "Equipe",
                  "Status",
                  "Revisão",
                  "Período",
                ].map((k, i) => {
                  const props = {
                    value: filter[k] || "",
                    onChange: (ev: any) =>
                      F({ ...filter, [k]: ev.target.value }),
                  };
                  return i < 3 ? (
                    <input key={k} placeholder={k} {...props} />
                  ) : (
                    <select key={k} {...props}>
                      <option value="">{k}</option>
                      {i === 3
                        ? teams.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name}
                            </option>
                          ))
                        : (i === 4
                            ? [...new Set(people.map(active))]
                            : i === 5
                              ? states
                              : ["Em " + y]
                          ).map((x) => <option key={x}>{x}</option>)}
                    </select>
                  );
                })}
              </div>
            )}
            {q ? (
              cards(all.filter(matches))
            ) : page === 0 ? (
              <>
                <div className="cards">
                  {[
                    people,
                    teams,
                    all.filter((a) => a.kind === "Acontecimentos"),
                  ].map((l, i) => (
                    <button
                      key={i}
                      className="card"
                      onClick={() => nav([1, 3, 2][i])}
                    >
                      <h2>{l.length}</h2>
                      {["Personagens", "Equipes", "Acontecimentos"][i]}
                    </button>
                  ))}
                </div>
                {block("Em destaque", people.slice(0, 4))}
                {block(
                  "Últimos acontecimentos",
                  all
                    .filter(
                      (a) => a.kind === "Acontecimentos" && +a.data.Ano <= y,
                    )
                    .sort((a, b) => +b.data.Ano - +a.data.Ano)
                    .slice(0, 5),
                )}
              </>
            ) : page === 1 ? (
              cards(people.filter(matches))
            ) : page === 2 ? (
              <div className="timeline">
                <input
                  type="range"
                  min={1937}
                  max={Math.max(y, 2052)}
                  value={y}
                  onChange={(e) => time(+e.target.value)}
                />
                <h2>{y}</h2>
                {block(
                  "Acontecimentos e consequências",
                  all.filter((e) => +e.data.Ano === y),
                )}
                {block("Nascimentos", annual("Nascimento"))}
                {block("Estreias", annual("Estreia"))}
                {!past &&
                  block(
                    "Publicações originais • fora do cânone",
                    all.filter(
                      (e) => e.kind === "Fontes" && +e.data.Ano_editorial === y,
                    ),
                  )}
                {block(
                  "Em atividade",
                  people.filter((e) => active(e) === "Ativo"),
                )}
                {block(
                  "Equipes",
                  teams.filter((t) => inside(t, y)),
                )}
                {block(
                  "Formações e identidades",
                  all.filter(
                    (a) =>
                      ["Formações", "Participações", "Identidades"].includes(
                        a.kind,
                      ) &&
                      (+a.data.Início === y || +a.data.Fim === y),
                  ),
                )}
                {block("Mortes", annual("Morte"))}
                {block("Aposentadorias", annual("Aposentadoria"))}
              </div>
            ) : page === 3 ? (
              cards([...teams, ...all.filter((e) => e.kind === "Organizações")])
            ) : page === 4 ? (
              <>
                {people
                  .filter(
                    (p) =>
                      all.some(
                        (e) => e.kind === "Linhagens" && e.data.Pessoa === p.id,
                      ) &&
                      !all.some(
                        (e) =>
                          e.kind === "Linhagens" && e.data.Destino === p.id,
                      ),
                  )
                  .map((a) => tree(a, []))}
                {cards(
                  all.filter((e) =>
                    ["Linhagens", "Relacionamentos"].includes(e.kind),
                  ),
                )}
              </>
            ) : page === 5 ? (
              cards(all.filter((e) => ["Batalhas", "Sagas"].includes(e.kind)))
            ) : page === 6 ? (
              cards(people.filter((e) => active(e) === "Falecido"))
            ) : page === 9 ? (
              <>
                <p>
                  Estreias editoriais documentadas. O ano de publicação não
                  define a estreia na cronologia.
                </p>
                {cards(
                  all
                    .filter((e) => e.kind === "Fontes")
                    .sort(
                      (a, b) => +a.data.Ano_editorial - +b.data.Ano_editorial,
                    ),
                )}
              </>
            ) : page === 10 ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  {pair.map((id, i) => (
                    <select
                      key={i}
                      aria-label={"Personagem " + (i + 1)}
                      value={id}
                      onChange={(ev) =>
                        compare(
                          pair.map((v, j) => (i === j ? ev.target.value : v)),
                        )
                      }
                    >
                      <option value="">Escolher personagem</option>
                      {people.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name}
                        </option>
                      ))}
                    </select>
                  ))}
                </div>
                {pair.every((id) => find(id)) &&
                  [
                    "Idade",
                    "Status",
                    ...fields.Personagens.split(" ").filter(
                      (k) => k !== "Imagem",
                    ),
                  ].map((k) => {
                    const vs = pair.map((id) => {
                      const a = find(id)!;
                      return k === "Idade"
                        ? age(a, y)
                        : k === "Status"
                          ? active(a)
                          : a.data[k];
                    });
                    return (
                      vs.some(Boolean) && (
                        <div key={k} className="row">
                          <b>{k.replaceAll("_", " ")}</b>
                          <div className="grid grid-cols-2 gap-3">
                            {vs.map((v, i) => (
                              <div key={i}>{v || "Pendente"}</div>
                            ))}
                          </div>
                        </div>
                      )
                    );
                  })}
              </>
            ) : page === 11 ? (
              <>
                <h3>Alertas de continuidade</h3>
                {review(records).length ? (
                  review(records).map((s) => (
                    <div className="row" key={s}>
                      {s}
                    </div>
                  ))
                ) : (
                  <p>Nenhum alerta pelas regras atuais.</p>
                )}
                <h3>Propostas · {proposals.length}</h3>
                <div className="actions">
                  {["Confirmado", "Descartado", "Pendente"].map((state) => (
                    <button
                      key={state}
                      disabled={!picks.length}
                      onClick={() => {
                        if (
                          confirm(
                            "Alterar " +
                              picks.length +
                              " registros para " +
                              state +
                              "?",
                          )
                        )
                          save(picks.map((a) => ({ ...a, state })));
                      }}
                    >
                      {state} ({picks.length})
                    </button>
                  ))}
                </div>
                {proposals.map((a) => (
                  <div className="choice" key={a.id}>
                    <input
                      aria-label={"Selecionar " + a.name}
                      type="checkbox"
                      checked={checked.includes(a.id)}
                      onChange={(ev) =>
                        check(
                          ev.target.checked
                            ? [...checked, a.id]
                            : checked.filter((i) => i !== a.id),
                        )
                      }
                    />
                    {link(a)}
                    <p>{a.kind}</p>
                  </div>
                ))}
              </>
            ) : page === 12 ? (
              cards(all.filter((a) => !!a.data.Imagem))
            ) : page === 13 ? (
              cards(all.filter((a) => a.kind === "Organizações"))
            ) : page === 14 ? (
              cards(all.filter((a) => a.kind === "Sagas"))
            ) : page === 15 ? (
              cards(
                all
                  .filter(
                    (a) => +(a.data.Ano || a.data.Início || a.data.Estreia) > y,
                  )
                  .sort(
                    (a, b) =>
                      +(a.data.Ano || a.data.Início || a.data.Estreia) -
                      +(b.data.Ano || b.data.Início || b.data.Estreia),
                  ),
              )
            ) : page === 7 ? (
              cards(all.filter((e) => e.kind === "Atlas"))
            ) : (
              <>
                <div className="flex flex-wrap gap-3">
                  <select
                    className="max-w-52"
                    value={kind}
                    onChange={(ev) => K(ev.target.value)}
                  >
                    {kinds.map((k) => (
                      <option key={k}>{k}</option>
                    ))}
                  </select>
                  <button
                    className="gold"
                    onClick={() =>
                      E({
                        id: crypto.randomUUID(),
                        kind,
                        name: "",
                        rev: 0,
                        state: "Proposta",
                        data: {},
                      })
                    }
                  >
                    <Plus />
                    Novo registro
                  </button>
                </div>
                <details>
                  <summary>Backup e importação</summary>
                  <button className="link" onClick={() => download(false)}>
                    Exportar JSON
                  </button>
                  <button className="link" onClick={() => download(true)}>
                    Exportar CSV
                  </button>
                  <input
                    type="file"
                    accept=".csv,.json"
                    onChange={async (ev) => {
                      const file = ev.target.files?.[0];
                      B([]);
                      if (!file) return;
                      try {
                        const raw = await file.text();
                        const rows: Entry[] = file.name.endsWith(".csv")
                          ? Papa.parse<any>(raw, {
                              header: true,
                              skipEmptyLines: true,
                            }).data.map((a) => ({
                              ...a,
                              rev: +a.rev,
                              data: JSON.parse(a.data),
                            }))
                          : JSON.parse(raw);
                        const seen = new Set(all.map((a) => a.id));
                        const skipped = rows.filter((a) =>
                          seen.has(a.id),
                        ).length;
                        B(
                          rows
                            .filter((a) => !seen.has(a.id))
                            .map((a) => {
                              parse(a);
                              if (seen.has(a.id))
                                throw Error(
                                  "ID repetido. Importação cancelada.",
                                );
                              seen.add(a.id);
                              return { ...a, rev: 0 };
                            }),
                        );
                        M(
                          skipped
                            ? skipped + " IDs já existentes preservados."
                            : "",
                        );
                      } catch (err: any) {
                        M(err.message);
                      }
                    }}
                  />
                  {batch.length > 0 && (
                    <>
                      <p>{review([...all, ...batch]).join(" • ")}</p>
                      <button className="gold" onClick={() => save(batch)}>
                        Importar {batch.length} registros
                      </button>
                    </>
                  )}
                </details>
                <details>
                  <summary>Revisão de continuidade</summary>
                  {review(all).map((s) => (
                    <p key={s}>{s}</p>
                  ))}
                </details>
                <details>
                  <summary>Histórico • últimas 100 alterações</summary>
                  {hist.map((h) => (
                    <details key={h.seq}>
                      <summary>
                        {h.at} • {h.snapshot.name}
                      </summary>
                      <pre>{JSON.stringify(h.snapshot, null, 2)}</pre>
                    </details>
                  ))}
                </details>
                <details>
                  <summary>Propostas</summary>
                  {cards(all.filter((a) => a.state === "Proposta"))}
                </details>
                {cards(all.filter((e) => e.kind === kind))}
              </>
            )}
          </>
        )}
      </article>
      {edit && (
        <div className="overlay">
          <form
            onSubmit={(ev) => {
              ev.preventDefault();
              const prior = records.find((e) => e.id === edit.id);
              if (
                prior?.state === "Confirmado" &&
                !confirm("Gravar uma nova versão deste registro confirmado?")
              )
                return;
              save([edit]);
            }}
          >
            <h3>{edit.kind}</h3>
            <label>
              Nome
              <input
                required
                value={edit.name}
                onChange={(ev) => E({ ...edit, name: ev.target.value })}
              />
            </label>
            <label>
              Revisão
              <select
                value={edit.state}
                onChange={(ev) => E({ ...edit, state: ev.target.value })}
              >
                {states.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {fields[edit.kind].split(" ").map((k) => control(k, edit))}
            <p>
              {review([...all.filter((a) => a.id !== edit.id), edit]).join(
                " • ",
              )}
            </p>
            <p>{msg}</p>
            <div className="flex gap-4">
              <button className="gold">Salvar</button>
              <button type="button" onClick={() => E(undefined)}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
