// Cloudflare Worker: ligtas na proxy para sa Perplexity (o ibang OpenAI-compatible API).
// 1) Gumawa ng Worker sa dash.cloudflare.com > Workers & Pages > Create > Hello World, idikit ito, Deploy.
// 2) Settings > Variables and Secrets: idagdag ang secret API_KEY (ang API key mo) at variable ALLOW (ang origin ng site mo,
//    halimbawa https://changsegib.github.io) at opsyonal na UPSTREAM (default https://api.perplexity.ai).
// 3) Sa app: Librarian > Settings > provider "Perplexity (direct)" o "Custom", Base URL = URL ng Worker, iwan na blangko ang API key.
export default {
  async fetch(req, env) {
    const allow = env.ALLOW || '*';
    const cors = {
      'Access-Control-Allow-Origin': allow,
      'Access-Control-Allow-Headers': 'content-type,authorization',
      'Access-Control-Allow-Methods': 'POST,OPTIONS',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('POST lang', { status: 405, headers: cors });
    const origin = req.headers.get('Origin') || '';
    if (allow !== '*' && origin !== allow) return new Response('Hindi pinapayagan ang origin na ito', { status: 403, headers: cors });
    const u = new URL(req.url);
    const upstream = (env.UPSTREAM || 'https://api.perplexity.ai') + u.pathname;
    const r = await fetch(upstream, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + env.API_KEY },
      body: req.body
    });
    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, 'content-type': r.headers.get('content-type') || 'application/json' }
    });
  }
};
