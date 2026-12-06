# Cherry Studio · site com rodízio de WhatsApp

Arquivos:
- index.html: a landing nova (substitui a atual; o privacidade.html que já existe continua valendo)
- img/: fotos dos estilos
- api/whatsapp.js: o rodízio. Os botões do site chamam /api/whatsapp, que escolhe o próximo diretor e abre o WhatsApp dele.
- api/leads.js: contagem de leads por diretor em /api/leads?chave=SUA_CHAVE

Para ligar a fila na Vercel (uma vez):
1. No projeto do site na Vercel: Storage → Create Database → Upstash (Redis) → plano Free → Connect ao projeto.
2. Settings → Environment Variables → adicionar LEADS_CHAVE com uma senha qualquer.
3. Fazer um novo deploy (Deployments → Redeploy).

Sem o passo 1, o site continua funcionando e sorteia um dos três.
