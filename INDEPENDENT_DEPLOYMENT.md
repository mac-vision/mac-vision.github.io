# MAC Vision — versão independente GitHub Pages + Supabase

O ponto de entrada estático é index.html. Os scripts de ligação direta ao Supabase estão em legacy-github-upload/. A versão estática não depende de um servidor de frontend, do Lovable ou de um build Node.

## Publicação
- GitHub Pages: Deploy from a branch, main, / (root).
- Manter .nojekyll, index.html, legacy-github-upload/, public/ e os ficheiros mac-notifications-*.
- O proprietário deve desligar a integração Lovable nas definições do repositório/GitHub App antes de publicar alterações independentes; remover metadados do Git não revoga acesso.
- Não alterar as chaves públicas existentes nem executar os SQL históricos sobre a base de produção.

## Fase 1
Leituras de loja e notificações usam revisão antes de descarregar documentos já carregados; cache em memória da sessão, limpa no logout e reset. Mensagens de erro distinguem falhas Cloud, conflitos e armazenamento local. Repetição de gravação pendente ao recuperar a ligação. Preservada a confirmação de escrita pelo servidor e a fusão otimista existente.

## Fase 2 — gravação incremental (preparada, não publicada)
O ficheiro `database/patch-store.sql` adiciona uma função SECURITY INVOKER, que usa a revisão e mantém as regras RLS atuais. O cliente calcula diferenças por campo e por índice de array (quando mais pequeno). Se a função ainda não existir, mantém a gravação antiga. A aplicação da função e a verificação de ponta a ponta devem preceder a publicação.

## Trabalho em falta
Cache IndexedDB cifrada por sessão e separador preparada: leitura só após validação Cloud da revisão, expiração de 8 horas, limpeza no logout/reset, falhas de cache não bloqueiam gravações. Ainda falta validar em navegadores reais. Fila durável idempotente por operação, uploads resilientes, migração para tabelas individuais e Realtime com recuperação incremental continuam em falta. Requer testes autenticados, análise das políticas RLS e dos esquemas atuais e validação de concorrência. Não guardar passwords, tokens ou fotografias desnecessariamente na cache.

## Validação antes de publicar
Testar numa instalação de ensaio: login por cada perfil, restrição de escalas, vendas simultâneas, alterações da mesma venda, perda e recuperação da rede, mudança de loja, logout, importações e fotografias, chat e notificações. Confirmar que falhas Cloud nunca apresentam sucesso e que não há acesso cruzado entre utilizadores. Preservar os dados e fazer backup antes da mudança de arquitetura.

## Recuperação de gravações
Antes de uma gravação da loja, o cliente tenta guardar a alteração e a revisão/base original num diário IndexedDB cifrado. A confirmação da Cloud remove o diário; falhas de rede e timeout acionam até três novas tentativas com espera progressiva. Um refresh na mesma sessão/separador pode recuperar o diário e repetir a gravação com controlo de conflitos. O diário depende da chave temporária da sessão; fechar o separador, limpar dados ou expirar a sessão pode impedir a recuperação. Não é uma fila offline permanente entre sessões. Operações administrativas e uploads ainda usam a confirmação Cloud original.
