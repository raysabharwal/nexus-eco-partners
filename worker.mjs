const base = 'https://docs.google.com/forms/d/e/1FAIpQLSe_453_teg7BFzm5EECCxGE7AVLHfaNKkL1tih7Fjw5gk-_YQ/';
const limits = [120,254,160,3000,3000];
const entries = ['1930419983','1156696802','78818783','1532861867','387712007'].map(id=>'entry.'+id);
const reply = (status,stage='validation') => new Response(null,{status, headers:{'X-Inquiry-Stage':stage,'Cache-Control':'no-store'}});

async function inquiry(request) {
  if (request.method !== 'POST') return reply(405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403);
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return reply(415);
  if (Number(request.headers.get('content-length')) > 65536) return reply(413);
  const submitted = new URLSearchParams(await request.text());
  const body = new URLSearchParams();
  for (const [i,key] of entries.entries()) {
    const value = submitted.get(key)?.trim() || '';
    if ((i < 3 && !value) || value.length > limits[i]) return reply(400);
    if (i === 1 && !/^[^@\s]+@[^@\s]+$/.test(value)) return reply(400);
    body.set(key,value);
  }
  const options = {redirect:'manual'};
  const page = await fetch(base+'viewform?hl=en',options);
  if (!page.ok) return reply(502,'form-'+page.status);
  const html = await page.text();
  for (const key of ['fvv','partialResponse','pageHistory','fbzx']) {
    const match = html.match(new RegExp('<input[^>]*name="'+key+'"[^>]*value="([^"]*)"'));
    if (!match) return reply(502,'fields');
    body.set(key,match[1].replaceAll('&quot;','"').replaceAll('&amp;','&'));
  }
  body.set('submissionTimestamp',String(Date.now()));
  const cookies = (page.headers.getSetCookie?.() ?? page.headers.getAll?.('Set-Cookie') ?? []).map(c=>c.split(';')[0]).join('; ');
  const receipt = await fetch(base+'formResponse?hl=en',{
    ...options,method:'POST',body:body.toString(),
    headers:{'Content-Type':'application/x-www-form-urlencoded',...(cookies ? {Cookie:cookies} : {})}
  });
  if (!receipt.ok) return reply(502,'post-'+receipt.status);
  return reply(/>\s*Your response has been recorded\.?\s*</.test(await receipt.text()) ? 204 : 502,'receipt');
}

export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === '/api/inquiry') {
      try { return await inquiry(request); } catch (error) { console.error('Inquiry failed',error.name); return reply(502,'transport'); }
    }
    if (!['GET','HEAD'].includes(request.method)) return reply(405);
    const file = files[path === '/' ? '/index.html' : path];
    if (!file) return reply(404);
    const [type,content] = file;
    return new Response(request.method==='HEAD' ? null : Uint8Array.from(atob(content),c=>c.charCodeAt(0)),
      {headers:{'Content-Type':type,'X-Content-Type-Options':'nosniff'}});
  }
};
