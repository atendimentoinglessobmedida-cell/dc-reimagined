# dc-reimagined
Enciclopédia em React e TypeScript. Este pacote inclui dados iniciais de pesquisa bibliográfica. Cada instalação cria seu próprio banco privado.

## Execução local
Com Node.js 24, execute `npm ci` e `npm run local`. Acesse http://127.0.0.1:4188 na própria máquina. A senha é gerada em `private/acesso.txt`. Nunca publique a pasta private, exportações do acervo ou arquivos de ambiente.

## Testes
Execute `npm test` e `npm run build`. Para Playwright use Chromium em /usr/bin/chromium e a prévia Vite na porta 4173. O comando `npm run checklocal` cria um banco temporário para testar a edição, o histórico, a restauração e a revisão em lote.

## Hospedagem
A versão web requer Supabase. Em projeto vazio desative cadastro público e login anônimo. Execute schema.sql, migracao-3.sql, seed.sql e migracao-4.sql nessa ordem. Crie o usuário no Auth e registre seu UUID em archive.owner via SQL administrativo. Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY. Nunca inclua chave administrativa no frontend. Publique somente dist. Valide o acesso anônimo e a conta do proprietário antes de importar dados pessoais.

## Atualização 4

Na versão local, a atualização é automática na inicialização. Pare a instância anterior e guarde uma cópia da pasta privada antes de atualizar. Preserve a pasta private no diretório do projeto. Os novos candidatos recebem identificadores estáveis. A migração preserva as fichas existentes. Na versão Supabase já configurada na versão 3, aplique apenas migracao-4.sql e importe era-ouro.json em Administração. No banco remoto novo importe propostas.json, pesquisa.json e era-ouro.json nessa ordem.

A pesquisa inclui a [formação original da Sociedade da Justiça](https://en.wikipedia.org/wiki/Justice_Society_of_America) e [The Target e seus parceiros](https://en.wikipedia.org/wiki/Target_Comics). As referências são secundárias. Anos de publicação e datas de capa podem divergir. A formação editorial não define a equipe na cronologia interna. Os sobrenomes dos parceiros de The Target permanecem em revisão.

Para recuperar uma versão, abra a ficha, expanda **Versões da ficha**, confira as diferenças e escolha **Revisar restauração**. Salvar cria uma nova revisão e mantém as anteriores. Se outro dispositivo tiver atualizado a ficha, recarregue os dados antes de tentar novamente.
