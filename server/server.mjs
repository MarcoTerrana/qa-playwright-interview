import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const port = Number(process.env.PORT ?? 4173);

const initialInvoices = [
  { id: 'INV-2025-001', period: 'Gennaio 2025', amount: 68.42, dueDate: '2025-02-15', status: 'da pagare' },
  { id: 'INV-2025-002', period: 'Febbraio 2025', amount: 74.1, dueDate: '2025-03-15', status: 'pagata' },
  { id: 'INV-2025-003', period: 'Marzo 2025', amount: 59.87, dueDate: '2025-04-15', status: 'da pagare' },
];
let invoices = structuredClone(initialInvoices);

function sendJson(response, status, body) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let body = '';
  for await (const chunk of request) body += chunk;
  return body ? JSON.parse(body) : {};
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host}`);

  if (request.method === 'GET' && url.pathname === '/health') {
    sendJson(response, 200, { status: 'ok' });
    return;
  }

  if (request.method === 'POST' && url.pathname === '/__test/reset') {
    invoices = structuredClone(initialInvoices);
    sendJson(response, 200, { status: 'reset' });
    return;
  }

  if (request.method === 'POST' && url.pathname === '/api/session') {
    const credentials = await readJson(request);
    if (credentials.email === 'cliente@energy.test' && credentials.password === 'Energy2025!') {
      sendJson(response, 200, { customer: { id: 'CUS-1001', name: 'Mario Rossi' } });
    } else {
      sendJson(response, 401, { message: 'Credenziali non valide' });
    }
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/customers/me') {
    sendJson(response, 200, { id: 'CUS-1001', name: 'Mario Rossi', email: 'cliente@energy.test' });
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/meters') {
    sendJson(response, 200, [
      { id: 'POD-IT001E12345678', type: 'luce', address: 'Via Roma 10, Milano', consumptionKwh: 184 },
      { id: 'PDR-IT001M98765432', type: 'gas', address: 'Via Roma 10, Milano', consumptionKwh: 62 },
    ]);
    return;
  }

  if (request.method === 'GET' && url.pathname === '/api/invoices') {
    const status = url.searchParams.get('status');
    const result = status ? invoices.filter((invoice) => invoice.status === status) : invoices;
    sendJson(response, 200, result);
    return;
  }

  const paymentMatch = url.pathname.match(/^\/api\/invoices\/([^/]+)\/pay$/);
  if (request.method === 'POST' && paymentMatch) {
    const invoice = invoices.find((item) => item.id === paymentMatch[1]);
    if (!invoice) {
      sendJson(response, 404, { message: 'Fattura non trovata' });
      return;
    }
    if (invoice.status === 'pagata') {
      sendJson(response, 409, { message: 'Fattura già pagata' });
      return;
    }
    invoice.status = 'pagata';
    sendJson(response, 200, { id: invoice.id, status: invoice.status });
    return;
  }

  if (request.method === 'GET') {
    const requestedPath = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.(\/|\\|$))+/, '');
    const filePath = join(root, requestedPath === '/' ? 'index.html' : requestedPath);
    try {
      const content = await readFile(filePath);
      const contentType = extname(filePath) === '.js' ? 'text/javascript' : 'text/html';
      response.writeHead(200, { 'content-type': `${contentType}; charset=utf-8` });
      response.end(content);
    } catch {
      response.writeHead(404);
      response.end('Not found');
    }
    return;
  }

  sendJson(response, 404, { message: 'Risorsa non trovata' });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Energy demo listening on http://127.0.0.1:${port}`);
});
