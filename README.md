# Energy | Playwright interview exercise

Progetto dimostrativo per un colloquio di 30 minuti per Senior QA Automation Engineer. Il portale e le API sono locali e deterministici: non servono account, servizi esterni o dati reali.

## Avvio

Prerequisiti: Node.js 20+ e npm.

```bash
npm install
npx playwright install chromium
cp .env.example .env
npm test
```

Il server demo viene avviato automaticamente da Playwright su `http://127.0.0.1:4173`. Per esplorare il portale manualmente:

```bash
npm run test:headed
```

Credenziali demo: `cliente@energy.test` / `Energy2025!`.

Comandi mirati:

```bash
npm run test:ui
npm run test:api
npm run test:hybrid
npm run test:report
```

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
