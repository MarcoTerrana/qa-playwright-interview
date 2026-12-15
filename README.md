# Energy | Playwright interview exercise

Progetto dimostrativo per un colloquio di 30 minuti per Senior QA Automation Engineer. Il portale e le API sono locali e deterministici: non servono account, servizi esterni o dati reali.

## Avvio

Prerequisiti: Git, Node.js 20+ e npm. Esegui i comandi in ordine:

```bash
git clone https://github.com/MarcoTerrana/qa-playwright-interview.git
cd qa-playwright-interview
npm ci
npx playwright install chromium
cp .env.example .env
npm test
```

Il server demo viene avviato automaticamente da Playwright su `http://127.0.0.1:4173`.

Per avviare il sito manualmente, in un terminale esegui:

```bash
node server/server.mjs
```

Poi apri `http://127.0.0.1:4173` nel browser. Per fermare il server, premi `Ctrl+C` nel terminale in cui è in esecuzione.

## Comandi Playwright

Esegui tutti i test:

```bash
npx playwright test
```

Esegui una suite specifica:

```bash
npx playwright test --project=ui
npx playwright test --project=api
npx playwright test --project=hybrid
```

Esegui un singolo file o un singolo test per nome:

```bash
npx playwright test tests/ui/invoice-value.spec.ts --project=ui
npx playwright test tests/ui/supplies.spec.ts --project=ui --grep "il cliente accede"
```

Apri il browser durante l'esecuzione:

```bash
npx playwright test tests/ui/invoice-value.spec.ts --project=ui --headed
```

Visualizza i test disponibili e apri il report HTML:

```bash
npx playwright test --list
npx playwright show-report
```

Il test `invoice-value.spec.ts` fallisce intenzionalmente: la modale copre il valore della fattura. Credenziali demo: `cliente@energy.test` / `Energy2025!`.

## Struttura

```text
.env.example
src/
  api/                      BaseApiClient e BillingApi
  components/               componenti UI riutilizzabili
  fixtures/                 fixture Playwright condivise
  models/                   tipi e modelli Energy
  pages/                    BasePage, LoginPage e SuppliesPage
  utils/                    utility condivise
tests/
  api/                      test REST
  hybrid/                   scenari cross-layer UI/API e resilienza
  ui/                       scenari end-to-end
  global-setup.ts           reset del dataset per ogni run
public/                     UI del portale Energy
server/server.mjs           server demo e API REST con dati in memoria
playwright.config.ts        progetti UI/API/hybrid, webServer e artefatti
```

La struttura separa le responsabilità in linea con l'albero di riferimento: API client, componenti, fixtures, modelli, pagine e utility. Restano `public/` e `server/` per fornire un target demo locale completo. I progetti Playwright `ui`, `api` e `hybrid` selezionano rispettivamente le suite per interfaccia, API e scenari cross-layer.
