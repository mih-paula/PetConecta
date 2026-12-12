# AGENTS.md

PetConecta: ONG animal-shelter system. Two apps: `backend/` (Spring Boot 4.1.3-SNAPSHOT, Java 21, Maven, MySQL, Security + JPA) and `frontend/` (React 19 + Vite 8 + Tailwind 3 + React Router 7). The backend is a JSON REST API with HTTP Basic. Code, comments, and domain terms are all in Portuguese.

## Layout
- `backend/` — the Spring Boot Maven app. Run backend commands from here.
- `frontend/` — the React/Vite SPA. Run frontend commands from here.
- `database/script bd.sql` — MySQL schema + seed data (reference only; see mismatch below).
- No README, CI, linter, or formatter config exists. No root `.gitignore`; root `.idea/` is untracked — do not `git add` it. `backend/` and `frontend/` each have their own `.gitignore`.

## Commands
Backend (run inside `backend/`):
- `bash mvnw spring-boot:run` — start the app.
- `bash mvnw test` — run tests. The only test is `BackendApplicationTests.contextLoads`, which boots the full Spring context.
- `bash mvnw -Dtest=BackendApplicationTests test` — run a single test.
- `bash mvnw package` — build the jar.
- `mvnw` is **not executable**, so `./mvnw` fails with "Permission denied". Use `bash mvnw` (or `chmod +x mvnw`).

Frontend (run inside `frontend/`):
- `npm install` — install deps.
- `npm run dev` — Vite dev server on port 5173 (`strictPort: true`).
- `npm run build` / `npm run preview` — production build / preview.
- No test or lint script is configured; do not invent one.
- API base URL comes from `VITE_API_URL` (default `http://localhost:8080`); copy `.env.example` to `.env`.

## Prerequisites / gotchas
- MySQL must be running at `localhost:3306` with database `petconecta`. Credentials are hardcoded in `backend/src/main/resources/application.properties` (do **not** read/print it) with `ddl-auto=update`. Even `contextLoads` needs the DB up.
- Spring Boot **4.1.3-SNAPSHOT** comes from `repo.spring.io/snapshot` (extra repo in `pom.xml`). It uses nonstandard starter names (`spring-boot-starter-webmvc`, `spring-boot-starter-data-jpa-test`, `spring-boot-starter-thymeleaf-test`, `spring-boot-starter-webmvc-test`). Do not "normalize" these to `spring-boot-starter-web`.
- `database/script bd.sql` begins with `DROP DATABASE IF EXISTS petconecta;` — it wipes the database. It is reference/seeding only; do not run it against a DB you care about.
- `database/script bd.sql` is **not** the JPA source of truth; entities disagree with it. `Animal` maps to table `tb_animais` (script: `animal`); `Usuario` uses enum `Papel` and field `senha` (script: `perfil`, `senha_hash`); the script's `ong` table has no entity. With `ddl-auto=update`, Hibernate creates/alters the schema at startup (it never drops old columns/tables).
- `Papel` and `Perfil` are duplicate role enums; `Usuario` uses `Papel`. Do not add a third.
- Enum storage is inconsistent: `Usuario.papel` and `Historico.tipo` use `@Enumerated(EnumType.STRING)`, but `Prontuario.estadoSaude`/`situacaoCastrado` have **no** `@Enumerated`, so they are stored as ordinals. Do not reorder `EstadoSaude`/`SituacaoCastrado` constants.
- Naming is mixed: `Adotante`/`Endereco` use snake_case DB-style fields (`id_adotante`, `nome_completo`); `Animal`/`Usuario` use camelCase; `Arquivamento` uses `id_arquivamento`; `ArquivamentoAdocao` names its adotante field `idAdotante` (type `Adotante`).
- `Arquivamento` is an abstract joined-inheritance entity with a boolean `tipo` (true = adoção, false = óbito) used for filtering; one row per animal (unique `id_animal`). `desarquivar` deletes the row first because of that unique constraint.
- Leftovers, not config: `backend/body.json` (scratch request body), `backend/src/img.png`, and an empty `backend/src/main/resources/templates/login.html` (no Thymeleaf views are actually used).

## Security (`config/SecurityConfig.java`)
- Stateless, CSRF disabled, HTTP Basic (`HttpStatusEntryPoint` → 401), `anyRequest().authenticated()`. Basic auth is explicitly marked TEMPORARY (JWT planned). `CorsConfig` permits `localhost:3000`/`5173`.
- Public: `POST /auth/registrar`, `GET /historicos/tipos`, `GET /animais` (the list endpoint only), and `OPTIONS /**`.
- `@EnableMethodSecurity` is on; secure with `@PreAuthorize("hasRole('COORDENADOR')")`. Authorities are `ROLE_<Papel>`, generated in `UsuarioDetails`. Login is by email via `UsuarioDetailsService`.
- `UsuarioService.registrar` makes the **first registered user** COORDENADOR and everyone after VOLUNTARIO; `alterarPapel` refuses to demote the last COORDENADOR.
- `alterarSenha` deliberately returns **400** (not 401) on a wrong current password so the client doesn't treat it as "logged out".
- `ativo` is set true on register but login never checks it; `Usuario.dataCriacao` is never set.

## API surface (all JSON REST)
- `/auth` — `POST /registrar` (public), `GET /me`, `PATCH /senha`.
- `/animais` — `GET` (pageable, optional `?tipo=`/`?nome=`, defaults `size=10&sort=nome`; public), `GET /disponiveis`, `GET /{id}`, `POST`, `PUT /{id}`.
- `/animais/{id}/arquivamento` — COORDENADOR (class-level). `GET` (detalhe), `POST /adocao` (body `ArquivarAdocaoRequest`: `idAdotante`, `dataAdocao`), `POST /obito` (body `ArquivarObitoRequest`: `causaMorte`, `dataObito`), `DELETE` (desarquivar). Has a local `@ExceptionHandler(EntityNotFoundException)` → 404.
- `/arquivamentos` — COORDENADOR. `GET` (pageable, optional `?tipo=ADOCAO|OBITO`, default sort `dataArquivamento` desc).
- `/adotantes` — COORDENADOR. `GET` (pageable, `?nome=`, default sort `nome_completo`), `GET /{id}`, `POST`, `PUT /{id}`.
- `/usuarios` — COORDENADOR. `GET` (pageable, `?nome=`), `PATCH /{id}/papel`.
- `/prontuarios` — `GET /opcoes`, `GET /animal/{idAnimal}`, `POST /animal/{idAnimal}`, `POST /{idProntuario}/vacinas`, `GET /{idProntuario}/vacinas`, `DELETE /{idProntuario}/vacinas/{idVacina}`.
- `/historicos` — `GET /tipos` (public), `GET /animal/{idAnimal}`, `POST /animal/{idAnimal}`, `GET /{id}`, `PUT /{id}`, `DELETE /{id}`.

## Frontend (`frontend/`)
- React 19 + Vite 8 + Tailwind 3 + React Router 7 + lucide-react. UI text in pt-BR.
- All HTTP goes through `src/api/client.js` (central `fetch`, Basic auth header, `ApiError`, 401 → logout, 403/5xx messages) plus one module per resource (`auth.js`, `animais.js`, `adotantes.js`, `arquivamentos.js`, `prontuarios.js`, `historicos.js`). Put new calls there.
- `src/context/AuthContext.jsx` keeps credentials in memory only — a page refresh logs the user out (no persistence).
- `src/components/ProtectedRoute.jsx` gates auth and `papel="COORDENADOR"` routes (voluntários, arquivamentos). Routes live in `src/App.jsx`.
- `mockup/Mockup.html` is visual reference only; the app calls the real endpoints above.
- `dist/` is build output (gitignored).

## Regras gerais (user constraints — keep)
- Não altere entidades (`model/`), services nem repositories sem me perguntar antes.
- Não leia nem exiba o conteúdo de `application.properties` (tem credenciais) e nunca escreva credenciais em outros arquivos.
- Mostre o plano antes de criar muitos arquivos.
- `SecurityConfig` e `CorsConfig` só podem ser alterados quando o frontend exigir, e com aviso.
- Autenticação atual é HTTP Basic (provisória, JWT planejado). Isole o login e a chamada à API em um único módulo para facilitar a troca.

## State of the code (WIP)
- Implemented: auth/registro/senha, usuários, CRUD de animais, arquivamento (adoção/óbito/desarquivar + consulta), adotantes, prontuário/vacinas e histórico. Frontend covers animais, arquivamentos, prontuário, histórico, login/trocar senha e novo voluntário.
- Still missing: global error handling (`@ControllerAdvice`; `IllegalStateException`/`IllegalArgumentException` outside `ArquivamentoController` become 500), setting `Usuario.dataCriacao`, checking `ativo` on login, and `@PreAuthorize` on prontuário/histórico (a definir).
