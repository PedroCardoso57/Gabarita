# Lembrete diário: como funciona no Supabase

O lembrete manda **no máximo uma notificação por dia** para cada aparelho, no horário que a estudante escolheu,
e só se ela ainda não tiver estudado naquele dia. O servidor confere a cada 15 minutos quem chegou ao horário;
isso não gera notificações extras.

## O que está configurado no projeto Gabarita

| Peça | Onde |
|---|---|
| Tabela `gabarita_lembretes` (uma linha por aparelho, RLS por usuária) | `migrations/20261201000000_lembretes.sql` |
| Segredo do agendamento (gerado no próprio banco, no Vault) e função `lembrete_segredo_confere` | `migrations/20261201000100_lembrete_agendamento.sql` |
| Agendamento `gabarita-lembrete-diario` (pg_cron, a cada 15 min) | mesma migração |
| Permissões da tabela (o projeto não concede permissões automáticas) | `migrations/20261201000200_lembrete_permissoes.sql` |
| Função `lembrete-diario` (publicada com "Verify JWT" desligado; ela confere o segredo sozinha) | `functions/lembrete-diario/` |
| Chave pública de notificação (VAPID) | `public/lembrete.js` e `functions/lembrete-diario/index.ts` |
| Chave privada de notificação | segredo `VAPID_PRIVATE_KEY` em **Edge Functions → Secrets** |

## Republicar a função depois de mudar o código

```bash
npx supabase functions deploy lembrete-diario --no-verify-jwt --project-ref qnnzknjefhwjzbhjbmtt
```

## Testar

1. No celular, abra o Gabarita (no iPhone, pela Tela de Início), ative o lembrete e escolha o próximo horário cheio ou meia hora.
2. Não faça nenhuma missão até lá. A notificação deve chegar em até 15 minutos depois do horário.
3. Para ver o que a função fez: **Edge Functions → lembrete-diario → Logs**. Cada execução responde `{ enviados, removidos }`.

## Trocar as chaves de notificação

Gere um novo par com `npx web-push generate-vapid-keys`, troque a pública nos dois arquivos acima e a privada no segredo
`VAPID_PRIVATE_KEY`. Todas as estudantes precisarão ativar o lembrete de novo.

## Desligar tudo

```sql
select cron.unschedule('gabarita-lembrete-diario');
```
