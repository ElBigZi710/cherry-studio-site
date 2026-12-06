// Cherry Studio · Rodízio de WhatsApp entre os diretores criativos.
// Cada nova cliente vai para o próximo da fila (Gabriel → João → Renato → Gabriel...).
// A fila fica num banco Redis gratuito (Upstash, criado pelo painel da Vercel em Storage).
// A mesma cliente volta sempre para o mesmo diretor (cookie de 90 dias).
// Cada lead é anotado na lista "cherry:leads" e somado em "cherry:total:<nome>".

const EQUIPE = [
  { nome: "Gabriel", numero: "558899240675" },
  { nome: "João", numero: "5514920098249" },
  { nome: "Renato", numero: "5514991718187" }
];

const URL_DB = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN_DB = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmd) {
  const r = await fetch(URL_DB, {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN_DB, "Content-Type": "application/json" },
    body: JSON.stringify(cmd)
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

module.exports = async (req, res) => {
  const q = req.query || {};
  const msg = String(q.msg || "Oi! Vim pelo site da Cherry.").slice(0, 300);
  const origem = String(q.origem || "site").slice(0, 40);

  let i = null;
  const ck = String(req.headers.cookie || "").match(/(?:^|;\s*)cherry_dc=(\d+)/);
  if (ck && EQUIPE[Number(ck[1])]) i = Number(ck[1]);

  if (i === null) {
    if (URL_DB && TOKEN_DB) {
      try {
        const n = await redis(["INCR", "cherry:rodizio"]);
        i = (Number(n) - 1) % EQUIPE.length;
        const c = EQUIPE[i];
        await Promise.all([
          redis(["LPUSH", "cherry:leads", JSON.stringify({ data: new Date().toISOString(), diretor: c.nome, origem, msg })]),
          redis(["INCR", "cherry:total:" + c.nome])
        ]);
      } catch (e) {
        console.error("rodizio:", e.message);
      }
    }
    if (i === null) i = Math.floor(Math.random() * EQUIPE.length); // sem banco: sorteio
  }

  const c = EQUIPE[i];
  const texto = msg.replace(/^Oi!/, "Oi, " + c.nome + "!");
  res.setHeader("Set-Cookie", "cherry_dc=" + i + "; Path=/; Max-Age=7776000; SameSite=Lax; Secure");
  res.setHeader("Cache-Control", "no-store");
  res.statusCode = 302;
  res.setHeader("Location", "https://wa.me/" + c.numero + "?text=" + encodeURIComponent(texto));
  res.end();
};
