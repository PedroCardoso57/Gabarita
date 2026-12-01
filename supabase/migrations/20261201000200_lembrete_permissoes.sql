-- Este projeto concede permissões tabela a tabela (sem permissões automáticas).
-- Estudantes: gerenciam os próprios lembretes (as políticas de RLS limitam às próprias linhas).
grant select, insert, update, delete on public.gabarita_lembretes to authenticated;
-- Função lembrete-diario (chave de serviço): lê e atualiza lembretes, apaga inscrições canceladas
-- e só LÊ o progresso, para saber se a estudante já estudou no dia.
grant select, update, delete on public.gabarita_lembretes to service_role;
grant select on public.gabarita_progress to service_role;
