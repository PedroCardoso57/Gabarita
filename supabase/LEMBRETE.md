# Lembrete diário: configuração no Supabase

O lembrete manda **no máximo uma notificação por dia** para cada aparelho, no horário que a estudante escolheu,
e só se ela ainda não tiver estudado naquele dia. O servidor confere a cada 15 minutos quem chegou ao horário;
isso não gera notificações extras.

Faça os passos abaixo uma vez. Enquanto a chave pública não estiver no `public/lembrete.js`, o cartão
"Lembrete diário" não aparece no site, então nada quebra se a configuração ficar pela metade.

## 1. Gerar as chaves de notificação (VAPID)

No seu computador, com Node.js instalado:

```bash
npx web-push generate-vapid-keys
```

Guarde as duas chaves. A **pública** pode ir para o código; a **privada** é secreta e só vai para o Supabase.

Crie também um segredo qualquer, longo, para proteger a função (por exemplo, com `openssl rand -hex 32`).
Nos passos abaixo ele aparece como `SEGREDO_DO_AGENDAMENTO`.

## 2. Criar a tabela

No painel do Supabase, abra **SQL Editor**, cole o conteúdo de `supabase/migrations/20261201000000_lembretes.sql` e execute.

## 3. Publicar a função

Com a [CLI do Supabase](https://supabase.com/docs/guides/cli), na pasta do projeto:

```bash
npx supabase login
```

```bash
npx supabase functions deploy lembrete-diario --no-verify-jwt --project-ref qnnzknjefhwjzbhjbmtt
```

`--no-verify-jwt` é necessário porque quem chama a função é o agendamento; a proteção é feita pelo segredo do passo 1.

## 4. Guardar os segredos da função

No painel: **Edge Functions → Secrets** (ou **Project Settings → Edge Functions**), adicione:

| Nome | Valor |
|---|---|
| `VAPID_PUBLIC_KEY` | chave pública do passo 1 |
| `VAPID_PRIVATE_KEY` | chave privada do passo 1 |
| `LEMBRETE_CRON_SECRET` | `SEGREDO_DO_AGENDAMENTO` |

## 5. Agendar

No **SQL Editor**, guarde o mesmo segredo no cofre do banco (troque o texto entre aspas):

```sql
select vault.create_secret('SEGREDO_DO_AGENDAMENTO', 'lembrete_cron_secret');
```

Depois cole e execute `supabase/agendamento-lembrete.sql`.

## 6. Ligar no site

Coloque a chave **pública** em `public/lembrete.js`, na linha `const LEMBRETE_VAPID_PUBLICA = '';`, e publique.

## Testar

1. No celular, abra o Gabarita (no iPhone, pela Tela de Início), ative o lembrete e escolha o próximo horário cheio ou meia hora.
2. Não faça nenhuma missão até lá. A notificação deve chegar em até 15 minutos depois do horário.
3. Para ver o que a função fez: **Edge Functions → lembrete-diario → Logs**. Cada execução responde `{ enviados, removidos }`.

## Desligar tudo

```sql
select cron.unschedule('gabarita-lembrete-diario');
```
