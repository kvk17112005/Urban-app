# Urban local setup

Urban is a local shopping and delivery demo with customer, store, rider and admin views.

## Project structure

- `src/App.jsx`: React wrapper that loads the existing HTML application and scoped style files.
- `src/styles.css`: responsive storefront and dashboard styles, light/dark themes, and motion preferences.
- `src/home.css` and `src/auth.css`: home-page and account-access refinements.
- `urban-spring/src/main/resources/legacy-index.html`: the UI, styling, cart, dashboards and API calls.
- `urban-spring/src/main/java/com/urban/UrbanController.java`: Spring REST endpoints for authentication, catalogue, carts, orders and role actions.
- `DemoDataRunner.java`: PostgreSQL table creation and demo account/catalogue seeding at startup.
- `SecurityConfig.java`: Spring security configuration; endpoint permissions are implemented in the controller.
- `server.js`: alternative Node/PostgreSQL backend. Its schema and password format differ from Spring; use a separate database when running it.
- `vite.config.js`: frontend server on port 5173, `/api` proxy to port 3000, and production output in Spring's static resources.

## Prerequisites

This checkout was verified with Node 25.9.0, npm 11.12.1, Java 25.0.2, Maven 3.9.12 and PostgreSQL 18 on Windows. The current Maven configuration targets Java 25. Set `JAVA_HOME` to your JDK if needed.

## Start locally

On first setup, run these commands from the repository root:

```powershell
npm ci
npm run db:start
```

For each development session, including after a reboot:

```powershell
npm run dev
```

Open http://localhost:5173. Vite forwards API requests to Spring at http://localhost:3000.

On Windows with the project database, `npm run dev` starts PostgreSQL and Spring Boot if needed, checks the catalogue API, then starts Vite. Ctrl+C stops Vite. Spring and PostgreSQL stay available for the next session. Use `npm run dev:ui` for the frontend alone. With an external database, start `npm run spring` separately first.

`db:start` discovers installed PostgreSQL using PATH or its Windows service registration. You can also set `POSTGRES_BIN` to its `bin` directory. It creates an isolated cluster in `.local/postgres`, listens only on `127.0.0.1:55432`, creates the `urban` database and writes a random password into `.env`. It does not change the existing PostgreSQL service. Both `.local/` and `.env` are ignored by Git. Subsequent starts retain the database.

For an existing database, create `.env` from `.env.example` and provide your connection details instead of running `db:start`. The Spring launcher also accepts a PostgreSQL `DATABASE_URL` if `SPRING_DATASOURCE_URL` is not set.

Stop foreground app servers with Ctrl+C. Stop this project's database with `npm run db:stop`. Setup may leave background servers running with logs and launcher PID files under `.local/`; stop those processes before starting duplicate instances.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Customer | customer@urban.app | Customer@2026 |
| Store | store@urban.app | Store@2026 |
| Rider | rider@urban.app | Rider@2026 |
| Admin | admin@urban.app | UrbanAdmin@2026 |

Expand **Explore with a demo account** in the login dialog to access these accounts. Spring resets seeded account details on startup. Use only a disposable development database.

Signup supports customers, store partners and riders. Store/rider accounts need approval before taking orders or deliveries. Customer phone numbers are optional contact details, not verified numbers. The previous simulated OTP step has been removed. SMS OTP and email password recovery are not integrated yet.

## Build and verify

```powershell
npm run build
. ./scripts/load-env.ps1
mvn -f urban-spring/pom.xml verify
powershell -ExecutionPolicy Bypass -File ./scripts/smoke-test.ps1
```

The smoke test requires both running servers. It checks database health, seeded products, and login/session/state/logout for every demo role. The existing Java context test mocks JDBC and does not verify database behavior. The production build packages the frontend into `urban-spring/target/urban-0.0.1-SNAPSHOT.war`; after building, `npm run spring` also serves the frontend at port 3000.

The checked-in Maven wrapper is available when Maven is absent, but its configured distribution download has not been verified during this setup. The optional `npm run tomcat` script expects a separate `apache-tomcat-10.1.63` installation at the project root; embedded Spring Boot does not need it.

## Review findings / remaining work

Local setup is not a production readiness review. The existing Spring implementation needs follow-up work:

- Store ranking assumes each store has every requested inventory row; missing rows can fail checkout.
- Order mutations lack transaction boundaries and complete ownership/status checks.
- Order history arrays are passed through a parser that expects a map.
- Demo credentials are visible in the frontend and reseeded on startup; CSRF is disabled.
- The UI is mostly imperative HTML/JavaScript mounted inside React. Browser regression tests cover its main customer interactions; backend order workflows need separate coverage.

The Node backend's module startup and missing HTML path were corrected, but its complete workflow was not exercised. Do not run both backends against the same database or on the same port.

## Frontend checks

```powershell
npx playwright install chromium
npm run test:ui
```

The browser suite starts Vite if needed and uses isolated API fixtures, so it does not require or change your database. It checks desktop, tablet and mobile layouts, search/filtering, variants, bag quantities, guest checkout, login/signup, theme persistence, and dialog keyboard interactions. To use installed Chrome instead, set `$env:PLAYWRIGHT_CHANNEL='chrome'` before running the tests. Browser artifacts are stored in `.local/playwright-results`.

The storefront supports browsing without signing in, a mobile bag shortcut, device/light/dark themes, reduced motion preferences, and keyboard-accessible dialogs. Original product illustrations are inline SVG; no image service is needed.
