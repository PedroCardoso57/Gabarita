# Gabarita

Site de estudos de Física e Química com missões, revisões, simulados e flashcards. O acesso e a sincronização de progresso usam o Supabase; o site é publicado na Vercel.

Site: https://gabarita-vercel.vercel.app/

## Arquivos

- `public/`: aplicação web e recursos visuais.
- `tests/`, `auth.test.cjs` e `sync.test.cjs`: testes automatizados.
- `email-confirmacao.html`: modelo do e-mail de confirmação configurado no Supabase.
- `vercel.json`: configuração de publicação.

Para executar os testes com Node.js:

```sh
node --test auth.test.cjs sync.test.cjs tests/plano-fisica.test.cjs
```

O código do navegador utiliza a chave publicável do Supabase. Credenciais privadas, senhas e arquivos de configuração locais não devem ser incluídos no repositório. O progresso das estudantes permanece no Supabase e não faz parte destes arquivos.
