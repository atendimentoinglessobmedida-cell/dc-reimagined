begin;
create or replace function archive.validate_details() returns trigger
language plpgsql set search_path='' as $$
declare
  allowed constant jsonb := '{"Personagens":"Identidade_civil Nascimento Estreia Aposentadoria Morte Nacionalidade Biografia Poderes Fraquezas Legado Editora Geração Referências Imagem Apelidos Espécie Época Profissão Residência Altura Peso Sexo Estado_civil Naturalidade Origem Biografia_original Equipamentos Veículos Treinamentos Desaparecimento Causa_da_morte Criadores Publicação Ano_editorial Direitos Créditos Longevidade","Equipes":"Fundação Fim Limite Descrição Sede Financiamento Objetivos Imagem","Participações":"Pessoa Equipe Início Fim Papel","Formações":"Equipe Início Fim Participantes","Linhagens":"Pessoa Destino Tipo Início Fim Legado","Relacionamentos":"Pessoa Destino Tipo Início Fim","Acontecimentos":"Ano Participantes Local Consequências","Batalhas":"Ano Data Participantes Local Causas Consequências Mortes Política Impacto","Sagas":"Ano Fim Participantes Local Causas Consequências Mortes Política Impacto","Atlas":"Tipo Descrição Imagem","Organizações":"Fundação Fim Participantes Descrição","Civis":"Pessoa Início Fim","Identidades":"Pessoa Início Fim","Poderes":"Pessoa Descrição","Fraquezas":"Pessoa Descrição","Estados":"Pessoa Início Fim","Imagens":"Pessoa Imagem Créditos","Fontes":"Participantes Ano_editorial Publicação Editora Criadores Referências","Alterações":"Ano Participantes Descrição"}';
  field text;
  val jsonb;
  raw text;
  expected text;
  ref text;
begin
  if not (allowed ? new.kind) or not exists (select from public.entries where id=new.id and kind=new.kind) then
    raise exception 'Tipo inconsistente';
  end if;
  for field,val in select * from jsonb_each(new.data) loop
    raw := val #>> '{}';
    if not (field = any(string_to_array(allowed->>new.kind,' '))) or jsonb_typeof(val)<>'string' or length(raw)>50000 then
      raise exception 'Campo inválido: %',field;
    end if;
    if raw='' then continue; end if;
    if field in ('Nascimento','Estreia','Aposentadoria','Morte','Fundação','Fim','Início','Ano','Ano_editorial','Desaparecimento','Limite')
      and (raw !~ '^[0-9]{1,4}$' or raw ~ '^0+$') then raise exception 'Ano ou limite inválido'; end if;
    if field='Imagem' and raw !~ '^https://[^[:space:]/]+(/.*)?$' then raise exception 'URL de imagem inválida'; end if;
    expected:=case when field in ('Pessoa','Destino','Participantes') then 'Personagens' when field='Equipe' then 'Equipes' when field='Local' then 'Atlas' end;
    if expected is not null then
      if field<>'Participantes' and position(',' in raw)>0 then raise exception 'Referência múltipla inválida'; end if;
      foreach ref in array string_to_array(raw,',') loop
        if not exists(select from public.entries where id=ref::uuid and kind=expected) then
          raise exception 'Referência inválida: %',field;
        end if;
      end loop;
    end if;
  end loop;
  return null;
end $$;
create constraint trigger validate_details_v4 after insert or update on public.details
deferrable initially deferred for each row execute function archive.validate_details();
insert into public.history(snapshot)
select to_jsonb(c) from public.catalog c where not exists(select from public.history h where h.snapshot->>'id'=c.id::text);
commit;
