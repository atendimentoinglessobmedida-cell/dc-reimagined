# dc-reimagined
Enciclopédia em React e TypeScript. Este pacote inclui dados iniciais de pesquisa bibliográfica. Cada instalação cria seu próprio banco privado.

## Execução local
Com Node.js 24, execute `npm ci` e `npm run local`. Acesse http://127.0.0.1:4188 na própria máquina. A senha é gerada em `private/acesso.txt`. Nunca publique a pasta private, exportações do acervo ou arquivos de ambiente.

## Testes
Execute `npm test` e `npm run build`. Para Playwright use Chromium em /usr/bin/chromium e a prévia Vite na porta 4173. Execute testes de edição somente em banco descartável.

## Hospedagem
A versão web requer Supabase. Em projeto vazio desative cadastro público e login anônimo. Execute schema.sql, migracao-3.sql e seed.sql nessa ordem. Crie o usuário no Auth e registre seu UUID em archive.owner via SQL administrativo. Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY. Nunca inclua chave administrativa no frontend. Publique somente dist. Valide o acesso anônimo e a conta do proprietário antes de importar dados pessoais.
