# Gabarita

Site de estudos de Física e Química com missões, revisões, simulados e flashcards. O acesso e a sincronização de progresso usam o Supabase; o site é publicado na Vercel.

Site: https://gabarita-vercel.vercel.app/

## Arquivos

- `public/`: aplicação web e recursos visuais.
- `public/manifest.webmanifest`, `public/sw.js` e `public/pwa.js`: permitem instalar o site como app e estudar sem internet. Ao alterar a lista de arquivos do site, atualize `SHELL` em `sw.js` e troque o nome do cache (`gabarita-v1` → `gabarita-v2`).
- `public/dark.css` e `public/tema.js`: modo escuro. O botão de tema no topo alterna entre Automático (segue o aparelho), Claro e Escuro, e a escolha fica salva no aparelho. É gerado a partir de `style.css`: depois de mudar cores no `style.css`, rode `node tools/modo-escuro.cjs`. Um teste avisa se ele ficar desatualizado.
- `public/icons/`: ícones do app em vários tamanhos. `orbita-icon.png` e `boas-vindas.png` continuam no projeto porque o e-mail de confirmação usa esses endereços.
- `tests/`, `auth.test.cjs` e `sync.test.cjs`: testes automatizados.
- `email-confirmacao.html`: modelo do e-mail de confirmação configurado no Supabase.
- `vercel.json`: configuração de publicação.

Para executar os testes com Node.js:

```sh
node --test auth.test.cjs sync.test.cjs tests/*.test.cjs
```

O código do navegador utiliza a chave publicável do Supabase. Credenciais privadas, senhas e arquivos de configuração locais não devem ser incluídos no repositório. O progresso das estudantes permanece no Supabase e não faz parte destes arquivos.
