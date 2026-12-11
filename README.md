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

## Esercizio candidato (30 minuti)

| **Minuti** | **Attività** |
|---|---|
| 0–3 | Inquadra architettura: progetti Playwright, POM, fixture e server demo. |
| 3–13 | UI: completa la challenge in `tests/ui/supplies.spec.ts`; filtra le fatture pagate e verifica righe, stato e assenza del pulsante usando il POM. |
| 13–23 | API: completa la challenge in `tests/api/billing.api.spec.ts`; `INV-2025-002` è già pagata, verifica status e payload del secondo pagamento. |
| 23–30 | Discussione: estensione a un secondo applicativo, isolamento dati, flakiness, selettori, retry, CI e diagnosi con trace/report. |

Le challenge sono `fixme` così la suite iniziale resta verde. Rimuovi `test.fixme` quando implementi i test. I test già presenti mostrano esempi di asserzioni UI e API, controlli di errore, interazione con il backend e fixture con login riutilizzabile.

### Dove si trova la logica POM

- `src/pages/BasePage.ts` fornisce apertura pagina e componenti comuni.
- `src/pages/LoginPage.ts` incapsula selettori e azioni del form di login.
- `src/pages/SuppliesPage.ts` incapsula forniture, filtri, righe fattura e pagamento.
- `src/components/HeaderComponent.ts` modella l'header riutilizzabile.
- `src/fixtures/energyFixtures.ts` compone Page Object e API client; `authenticatedSupplies` esegue il login e attende il post-condition.
- `src/api/BillingApi.ts` e `src/api/BaseApiClient.ts` raccolgono le chiamate REST riutilizzabili.

I test UI dichiarano il comportamento atteso con `expect`; i selettori e le interazioni restano nei Page Object. Per esempio, `payInvoice(id)` e `invoiceStatus(id)` vivono in `SuppliesPage`, mentre la spec verifica il risultato.

## Note di discussione

- Come separeresti autenticazione, dati di test e Page Object per applicativi con login diversi?
- Dove metteresti gli helper API e come eviteresti dipendenze tra test paralleli?
- Quali controlli aggiungeresti per accessibilità, responsive UI e contratti API?
- Come gestiresti credenziali, ambienti e test data in CI?

## Limiti intenzionali della demo

Il server in memoria simula gli endpoint e il login non crea una sessione reale. È un banco esercizi, non un sistema da esporre in rete o usare in produzione. Il reset dei dati demo avviene prima di ogni esecuzione della suite.
