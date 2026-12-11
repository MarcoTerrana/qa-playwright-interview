const loginView = document.querySelector('#login-view');
const dashboardView = document.querySelector('#dashboard-view');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const invoiceStatus = document.querySelector('#invoice-status');
const invoiceList = document.querySelector('#invoice-list');
const invoiceMessage = document.querySelector('#invoice-message');
const noticeModal = document.querySelector('#notice-modal');

document.querySelector('#open-notice').addEventListener('click', () => {
  noticeModal.showModal();
});

document.querySelector('#close-notice').addEventListener('click', () => {
  noticeModal.close();
});

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { 'content-type': 'application/json', ...options.headers },
  });
  const body = await response.json();
  if (!response.ok) throw new Error(body.message ?? 'Errore imprevisto');
  return body;
}

async function loadInvoices() {
  const status = invoiceStatus.value;
  const query = status === 'tutte' ? '' : `?status=${encodeURIComponent(status)}`;
  const invoices = await api(`/api/invoices${query}`);
  invoiceList.replaceChildren();

  for (const invoice of invoices) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${invoice.id}</td>
      <td>${invoice.period}</td>
      <td>${new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(invoice.amount)}</td>
      <td>${new Intl.DateTimeFormat('it-IT').format(new Date(`${invoice.dueDate}T00:00:00`))}</td>
      <td>${invoice.status}</td>
      <td></td>`;
    if (invoice.status === 'da pagare') {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Paga';
      button.setAttribute('aria-label', `Paga ${invoice.id}`);
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          await api(`/api/invoices/${invoice.id}/pay`, { method: 'POST' });
          invoiceMessage.textContent = 'Pagamento completato';
          await loadInvoices();
        } catch (error) {
          button.disabled = false;
          invoiceMessage.textContent = error.message;
        }
      });
      row.lastElementChild.append(button);
    }
    invoiceList.append(row);
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginError.textContent = '';
  const formData = new FormData(loginForm);
  try {
    const [customer, meters] = await Promise.all([
      api('/api/session', {
        method: 'POST',
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
        }),
      }),
      api('/api/meters'),
    ]);
    document.querySelector('#customer-name').textContent = customer.customer.name;
    const meterList = document.querySelector('#meter-list');
    meterList.replaceChildren(...meters.map((meter) => {
      const item = document.createElement('li');
      item.textContent = `${meter.type} · ${meter.id} · ${meter.consumptionKwh} kWh`;
      return item;
    }));
    loginView.hidden = true;
    dashboardView.hidden = false;
    await loadInvoices();
  } catch (error) {
    loginError.textContent = error.message;
  }
});

invoiceStatus.addEventListener('change', loadInvoices);
