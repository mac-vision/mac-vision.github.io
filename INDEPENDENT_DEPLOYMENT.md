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
Cache IndexedDB por identidade e loja com estratégia de proteção e expiração, fila durável idempotente por operação, atualizações de registos individuais, uploads resilientes e Realtime com recuperação incremental. Requer testes autenticados, análise das políticas RLS e dos esquemas atuais e validação de concorrência. Não guardar passwords, tokens ou fotografias desnecessariamente na cache.

## Validação antes de publicar
Testar numa instalação de ensaio: login por cada perfil, restrição de escalas, vendas simultâneas, alterações da mesma venda, perda e recuperação da rede, mudança de loja, logout, importações e fotografias, chat e notificações. Confirmar que falhas Cloud nunca apresentam sucesso e que não há acesso cruzado entre utilizadores. Preservar os dados e fazer backup antes da mudança de arquitetura.
