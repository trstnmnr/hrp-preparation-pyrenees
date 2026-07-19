import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/server', { recursive: true });
mkdirSync('dist/.openai', { recursive: true });
copyFileSync('index.html', 'dist/index.html');
copyFileSync('robots.txt', 'dist/robots.txt');
copyFileSync('.openai/hosting.json', 'dist/.openai/hosting.json');

const html = readFileSync('index.html', 'utf8');
const robots = readFileSync('robots.txt', 'utf8');
const worker = `const INDEX_HTML = ${JSON.stringify(html)};
const ROBOTS = ${JSON.stringify(robots)};
const SECURITY_HEADERS = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline' https://cdn.jsdelivr.net https://unpkg.com; style-src 'unsafe-inline'; img-src data:; font-src 'none'; media-src 'none'; worker-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY'
};

function responseFor(request) {
  const url = new URL(request.url);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD', ...SECURITY_HEADERS } });
  }

  if (url.pathname === '/' || url.pathname === '/index.html') {
    return new Response(request.method === 'HEAD' ? null : INDEX_HTML, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', ...SECURITY_HEADERS }
    });
  }

  if (url.pathname === '/robots.txt') {
    return new Response(request.method === 'HEAD' ? null : ROBOTS, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS }
    });
  }

  if (url.pathname === '/favicon.ico') {
    return new Response(null, { status: 204, headers: SECURITY_HEADERS });
  }

  return new Response(request.method === 'HEAD' ? null : 'Not Found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS }
  });
}

export default { fetch: responseFor };
`;
writeFileSync('dist/server/index.js', worker);

console.log('Static Sites worker built in dist/');
