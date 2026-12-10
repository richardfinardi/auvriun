# AUVRIUN | Gestão de Custos

Cópia independente do frontend V5.2.43 da CONSULTORIA.RF, com identidade visual da AUVRIUN. Banco exclusivo `DB_CUSTOS_AUVRIUN`. Nenhum endpoint legado é utilizado.

## Implantação inicial
1. Abra a planilha DB_CUSTOS_AUVRIUN, Extensões > Apps Script. Cole o conteúdo de `apps-script/Code.js` e configure o manifesto `apps-script/appsscript.json`.
2. Implante como aplicativo da web, executar como proprietário, acesso qualquer pessoa. Para projeto independente configure a propriedade de script `AUVRIUN_DB_ID` com o ID da base AUVRIUN; para projeto vinculado o banco é identificado pelo nome e pela estrutura.
3. Valide `/exec?action=HEALTH` (deve retornar `service: AUVRIUN_CUSTOS`, `demoOnly: true`). Só então configure `window.RF_API_URL` em `api-config.js`.

A API pública é restrita a CLI-002. Nenhum usuário/senha legado, nenhum dado de outros clientes. Administração, envio de e-mail e agenda comercial dependem de configuração própria e autenticação antes de aceitar clientes reais. Os módulos de cálculos, cadastros e simulação permanecem na cópia. Nenhum secret ou ID da planilha foi versionado.
