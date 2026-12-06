# Cherry Studio · Site com rodízio de WhatsApp

Landing page da Cherry Studio (ensaios por IA). Quando uma cliente clica em qualquer botão de WhatsApp, o site manda ela para o próximo diretor criativo da fila: Gabriel → João → Renato → Gabriel… Se a mesma cliente voltar depois, ela cai sempre no mesmo diretor.

## O que tem aqui

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página inteira: textos, preços (R$ e €), estilos, dúvidas. Para mudar texto ou preço, edite aqui. |
| `img/` | Fotos dos cartões "Como você quer se ver?" (WebP). |
| `api/whatsapp.js` | O rodízio. Os botões chamam `/api/whatsapp`, que escolhe o diretor da vez e abre o WhatsApp dele com a mensagem pronta. A lista da equipe (nomes e números) fica no topo deste arquivo **e** no `index.html` (rodapé). |
| `api/leads.js` | Contagem de leads por diretor e os 50 últimos, em `/api/leads?chave=SUA_CHAVE`. |

Não há senha, token nem chave neste código. As chaves ficam só no painel da Vercel.

## Preços atuais (dez/2026)
- Seleção: sinal R$ 100 (€ 20) + R$ 45 (€ 10) por foto escolhida; o valor acumulado pode virar um pacote. Galeria em até 72 h.
- Personalizado (pacotes): 6 fotos R$ 550 / € 90 · 12 fotos R$ 960 / € 170 · 20 fotos R$ 1.500 / € 250. Prazo a combinar.

## Como publicar na Vercel
1. vercel.com → Add New → Project → importar o repositório `cherry-studio-site` do GitHub → Deploy (sem mudar nenhuma configuração).
2. No projeto: Storage → Create Database → Upstash (Redis) → plano Free → Connect. É a "memória" da fila.
3. Settings → Environment Variables → criar `LEADS_CHAVE` com uma senha à sua escolha (para ver /api/leads).
4. Deployments → Redeploy.

Sem o passo 2 o site funciona, mas sorteia o diretor em vez de seguir a fila.

## Testar no computador (opcional, para quem programa)
Instale o Node 18+ e rode `npx vercel dev` nesta pasta. Abra http://localhost:3000.
Só abrir o `index.html` direto no navegador também mostra a página; nesse caso os botões sorteiam o diretor.

## Dar acesso a um parceiro
- **GitHub (código):** no repositório → Settings → Collaborators → Add people → digite o usuário ou e-mail do parceiro → ele aceita o convite por e-mail.
- **Vercel (publicação):** no time da Vercel → Settings → Members → Invite → e-mail do parceiro. No plano grátis (Hobby) só existe 1 membro; para convidar alguém é preciso o plano Pro ou o parceiro publicar pela conta dele.
- Toda alteração enviada para a branch `main` no GitHub é publicada automaticamente pela Vercel.

## Domínio
O domínio oficial `cherrystudiooficial.site` ainda aponta para o site antigo (passa pela Cloudflare). Só trocar depois de aprovar a versão nova no endereço `.vercel.app`.
