export const fields: Record<string, string> = {
  Personagens:
    "Identidade_civil Nascimento Estreia Aposentadoria Morte Nacionalidade Biografia Poderes Fraquezas Legado Editora Geração Referências Imagem Apelidos Espécie Época Profissão Residência Altura Peso Sexo Estado_civil Naturalidade Origem Biografia_original Equipamentos Veículos Treinamentos Desaparecimento Causa_da_morte Criadores Publicação Ano_editorial Direitos Créditos Longevidade",
  Equipes: "Fundação Fim Limite Descrição Sede Financiamento Objetivos Imagem",
  Participações: "Pessoa Equipe Início Fim Papel",
  Formações: "Equipe Início Fim Participantes",
  Linhagens: "Pessoa Destino Tipo Início Fim Legado",
  Relacionamentos: "Pessoa Destino Tipo Início Fim",
  Acontecimentos: "Ano Participantes Local Consequências",
  Batalhas:
    "Ano Data Participantes Local Causas Consequências Mortes Política Impacto",
  Sagas:
    "Ano Fim Participantes Local Causas Consequências Mortes Política Impacto",
  Atlas: "Tipo Descrição Imagem",
  Organizações: "Fundação Fim Participantes Descrição",
  Civis: "Pessoa Início Fim",
  Identidades: "Pessoa Início Fim",
  Poderes: "Pessoa Descrição",
  Fraquezas: "Pessoa Descrição",
  Estados: "Pessoa Início Fim",
  Imagens: "Pessoa Imagem Créditos",
  Fontes:
    "Participantes Ano_editorial Publicação Editora Criadores Referências",
  Alterações: "Ano Participantes Descrição",
};
export const kinds = Object.keys(fields);
export const dates =
  "Nascimento Estreia Aposentadoria Morte Fundação Fim Início Ano Ano_editorial Desaparecimento Limite".split(
    " ",
  );
export type Entry = {
  id: string;
  kind: string;
  name: string;
  state: string;
  data: Record<string, string>;
  rev: number;
};
export const states = [
  "Pendente",
  "Proposta",
  "Confirmado",
  "Referência histórica",
  "Descartado",
  "Conflito",
];
export function parse(v: unknown): Entry {
  const e = v as Entry;
  if (
    !e ||
    !kinds.includes(e.kind) ||
    !states.includes(e.state) ||
    typeof e.name != "string" ||
    !e.name.trim() ||
    e.name.length > 220 ||
    !Number.isInteger(e.rev) ||
    e.rev < 0 ||
    !/^([a-f0-9]{8}-([a-f0-9]{4}-){3}[a-f0-9]{12})$/i.test(e.id) ||
    !e.data ||
    typeof e.data != "object" ||
    Array.isArray(e.data)
  )
    throw Error("Registro inválido");
  for (const [k, x] of Object.entries(e.data))
    if (
      !fields[e.kind].split(" ").includes(k) ||
      typeof x != "string" ||
      x.length > 50000 ||
      (x &&
        ((dates.includes(k) && !/^\d{1,4}$/.test(x)) ||
          (["Imagem"].includes(k) && !/^https:\/\//.test(x))))
    )
      throw Error("Campo inválido • " + k);
  return e;
}
export const ids = (e: Entry) =>
  [
    e.data.Pessoa,
    e.data.Destino,
    e.data.Equipe,
    e.data.Local,
    ...(e.data.Participantes || "").split(","),
  ].filter(Boolean);
export function inside(e: Entry, y: number) {
  const d = e.data;
  return (
    +(d.Início || d.Fundação || d.Ano || Infinity) <= y &&
    (!d.Fim || +d.Fim >= y)
  );
}
export function status(e: Entry, y: number, all: Entry[] = []) {
  const d = e.data;
  if (d.Morte && y >= +d.Morte) return "Falecido";
  if (d.Nascimento && y < +d.Nascimento) return "Não nascido";
  if (d.Aposentadoria && y >= +d.Aposentadoria) return "Aposentado";
  const s = all.find(
    (a) =>
      a.kind === "Estados" &&
      a.data.Pessoa === e.id &&
      inside(a, y) &&
      a.state === "Confirmado",
  );
  return (
    s?.name ||
    (d.Estreia ? (y >= +d.Estreia ? "Ativo" : "Antes da estreia") : "Pendente")
  );
}
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
export function review(all: Entry[]) {
  all = all.filter((e) => e.state !== "Descartado");
  const out: string[] = [];
  const kin = all.filter(
    (e) =>
      e.kind === "Linhagens" &&
      ["Descendência", "Adoção"].includes(e.data.Tipo),
  );
  function reaches(
    node: string,
    target: string,
    seen = new Set<string>(),
  ): boolean {
    if (node === target) return true;
    if (seen.has(node)) return false;
    seen.add(node);
    return kin.some(
      (e) => e.data.Pessoa === node && reaches(e.data.Destino, target, seen),
    );
  }
  const people = all.filter((a) => a.kind === "Personagens");
  for (const e of all) {
    const d = e.data,
      p = people.find((a) => a.id === d.Pessoa),
      t = all.find((a) => a.kind === "Equipes" && a.id === d.Equipe),
      b = people.find((a) => a.id === d.Destino);
    const warn = (s: string) => out.push(e.name + " • " + s);
    if (kin.includes(e) && p && b && reaches(b.id, p.id))
      warn("Crítico • ciclo genealógico. Rever ascendentes");
    if (t && t.data.Fim && +(d.Fim || d.Início) > +t.data.Fim)
      warn("Rever participação após dissolução");
    if (
      e.kind === "Personagens" &&
      norm(d.Época || "") === "velho oeste" &&
      ((d.Espécie && norm(d.Espécie) !== "humano") || d.Poderes)
    )
      warn("Conferir natureza humana no Velho Oeste");
    if (
      e.kind === "Personagens" &&
      d.Nascimento &&
      !d.Longevidade &&
      +(d.Morte || d.Aposentadoria || d.Estreia) - +d.Nascimento > 110
    )
      warn("Documentar longevidade excepcional");
    if (
      e.kind === "Batalhas" &&
      d.Data &&
      d.Local &&
      all.some(
        (a) =>
          a !== e &&
          a.kind === e.kind &&
          a.data.Data === d.Data &&
          a.data.Ano === d.Ano &&
          a.data.Local &&
          a.data.Local !== d.Local &&
          a.data.Participantes?.split(",").some((i) => i && ids(e).includes(i)),
      )
    )
      warn("Conferir deslocamento entre batalhas na mesma data");
    if (+d.Fim < +d.Início && d.Fim) warn("Rever intervalo invertido");
    if (ids(e).some((i) => !all.some((a) => a.id === i)))
      warn("Reparar referência ausente");
    if (e.kind === "Personagens") {
      if (
        people.some(
          (a) =>
            a.id !== e.id &&
            (norm(a.name) === norm(e.name) ||
              (d.Identidade_civil &&
                norm(a.data.Identidade_civil || "") ===
                  norm(d.Identidade_civil))),
        )
      )
        warn("Conferir possível duplicidade");
      if (
        (d.Nascimento && d.Estreia && +d.Estreia - +d.Nascimento < 10) ||
        (d.Morte &&
          [d.Nascimento, d.Estreia, d.Aposentadoria].some(
            (x) => +x > +d.Morte,
          )) ||
        (d.Aposentadoria && +d.Estreia > +d.Aposentadoria)
      )
        warn("Rever idade e datas");
      if (
        d.Estreia &&
        Math.min(
          +(d.Morte || Infinity),
          +(d.Aposentadoria || Infinity),
          new Date().getFullYear(),
        ) -
          +d.Estreia >
          45
      )
        warn("Justificar carreira acima de 45 anos");
    }
    if (["Participações", "Formações"].includes(e.kind)) {
      if (!t || +d.Início < +t.data.Fundação)
        warn("Conferir fundação da equipe");
      if (e.kind === "Participações" && !p) warn("Selecionar integrante");
    }
    if (e.kind === "Equipes") {
      const m = all.filter(
        (a) =>
          a.kind === "Participações" &&
          a.data.Equipe === e.id &&
          !["reserva", "honorario", "honoraria"].includes(
            norm(a.data.Papel || ""),
          ),
      );
      const cap = norm(e.name) === "liga da justica" ? 12 : +d.Limite;
      if (
        (cap &&
          m.some(
            (a) =>
              new Set(
                m
                  .filter((x) => inside(x, +a.data.Início))
                  .map((x) => x.data.Pessoa),
              ).size > cap,
          )) ||
        (cap &&
          all.some(
            (a) =>
              a.kind === "Formações" &&
              a.data.Equipe === e.id &&
              (a.data.Participantes || "").split(",").length > cap,
          ))
      )
        warn("Rever limite de " + cap + " titulares");
    }
    if (["Relacionamentos", "Linhagens"].includes(e.kind)) {
      if (
        !p ||
        !b ||
        p === b ||
        (e.kind === "Linhagens" &&
          all.some(
            (a) =>
              a.kind === e.kind &&
              a.data.Pessoa === d.Destino &&
              a.data.Destino === d.Pessoa,
          ))
      )
        warn("Corrigir vínculo ou sucessão circular");
      if (
        d.Tipo === "Descendência" &&
        p &&
        b &&
        +p.data.Nascimento >= +b.data.Nascimento
      )
        warn("Verificar gerações");
    }
    if (
      e.kind === "Identidades" &&
      all.some(
        (a) =>
          a !== e &&
          a.kind === e.kind &&
          norm(a.name) === norm(e.name) &&
          a.data.Pessoa !== d.Pessoa &&
          (inside(a, +d.Início) || inside(e, +a.data.Início)),
      )
    )
      warn("Conferir sobreposição de identidade");
    if (
      ["Acontecimentos", "Batalhas", "Sagas"].includes(e.kind) &&
      !people.some((a) => ids(e).includes(a.id))
    )
      warn("Vincular participantes válidos");
    if (
      [
        "Participações",
        "Formações",
        "Identidades",
        "Batalhas",
        "Sagas",
        "Acontecimentos",
      ].includes(e.kind)
    )
      for (const a of people.filter((a) => ids(e).includes(a.id))) {
        const year = +(d.Fim || d.Início || d.Ano);
        if (a.data.Nascimento && +(d.Início || d.Ano) < +a.data.Nascimento)
          warn("Crítico • atividade anterior ao nascimento de " + a.name);
        if (
          t &&
          norm(a.data.Época || "") === "velho oeste" &&
          +t.data.Fundação >= 1937
        )
          warn("Remover vínculo moderno de " + a.name);
        if (a.data.Morte && year > +a.data.Morte)
          warn("Rever atividade após morte de " + a.name);
        if (a.data.Aposentadoria && year > +a.data.Aposentadoria)
          warn("Rever atividade após aposentadoria de " + a.name);
      }
  }
  return [...new Set(out)];
}

export function age(e: Entry, y: number) {
  const d = e.data;
  if (!d.Nascimento || +d.Nascimento > y) return "Desconhecida";
  return (
    Math.min(y, +(d.Morte || y)) -
    +d.Nascimento +
    " anos" +
    (d.Morte && +d.Morte <= y ? " ao morrer" : "")
  );
}
export function historical(rows: Entry[], y: number): Entry[] {
  return rows
    .filter(
      (e) =>
        e.state === "Confirmado" &&
        +(
          e.data.Nascimento ||
          e.data.Início ||
          e.data.Ano ||
          e.data.Fundação ||
          e.data.Estreia ||
          Infinity
        ) <= y,
    )
    .map((e) => ({
      ...e,
      data: Object.fromEntries(
        Object.entries(e.data).filter(
          ([k, v]) => !dates.includes(k) || k === "Limite" || +v <= y,
        ),
      ),
    }));
}
