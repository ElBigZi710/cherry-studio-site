// Painel rápido: /api/leads?chave=SUA_CHAVE mostra quantos leads cada diretor recebeu e os 50 últimos.
// Defina a variável LEADS_CHAVE na Vercel (Settings → Environment Variables).
const URL_DB = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN_DB = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = async cmd => (await (await fetch(URL_DB, { method: "POST", headers: { Authorization: "Bearer " + TOKEN_DB, "Content-Type": "application/json" }, body: JSON.stringify(cmd) })).json()).result;

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!process.env.LEADS_CHAVE || (req.query || {}).chave !== process.env.LEADS_CHAVE) { res.statusCode = 401; return res.end("acesso negado"); }
  if (!URL_DB) { res.statusCode = 500; return res.end("banco não conectado"); }
  const [g, j, r, ult] = await Promise.all([
    redis(["GET", "cherry:total:Gabriel"]), redis(["GET", "cherry:total:João"]), redis(["GET", "cherry:total:Renato"]),
    redis(["LRANGE", "cherry:leads", 0, 49])
  ]);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ total: { Gabriel: Number(g || 0), "João": Number(j || 0), Renato: Number(r || 0) }, ultimos: (ult || []).map(x => JSON.parse(x)) }, null, 2));
};
