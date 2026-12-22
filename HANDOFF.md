# HANDOFF — WorldCupTicket (traspaso de sesión)

Escrito el **2026-12-22** por la sesión anterior de Claude, para que una sesión nueva (sin acceso al chat) pueda seguir.

> **Convención de este documento.** Todo lo que dice "verificado" se comprobó contra el código o corriendo algo, con fecha. Lo que dice **"sin verificar"** viene de mi recuerdo del chat o de haber leído código sin ejecutarlo: confirmalo antes de apoyarte en eso.
>
> **Este archivo no contiene credenciales.** Solo nombres de variables, nunca valores. Mantené esa regla si lo editás.

---

## 0. Mapa rápido: hay DOS repos hermanos

| | Back | Front |
|---|---|---|
| Ruta local (PC anterior) | `/home/vt/Desktop/facultad/NUBE` | `/home/vt/Desktop/facultad/NUBE-front-end` (este repo) |
| GitHub | `ValeTessini/worldcupticket` | `ValeTessini/worldcupticket-frontend` |
| Stack | Spring Boot 4.1.0 / Java 21 / Spring Cloud 2025.1.2, microservicios | React 19 + Vite 8 + TypeScript 6 + Tailwind v4 + react-router 8 |
| Rama de integración | `develop` | `develop` |

**Antes de hacer `git commit` o `git push`, verificá en qué repo estás** (`pwd` y `git remote -v`). Ya pasó un commit del back dentro del repo del front por error.

---

## 1. Objetivo

**Qué:** TP universitario de *Desarrollo de Aplicaciones en la Nube* (UTN FRSF, DAN 2026), equipo de 3 (Gastaldi, Kuchen, Tessini). Sistema de venta de entradas del Mundial 2026 sobre microservicios.

**Para qué / qué se evalúa:** la **arquitectura distribuida** (separación de responsabilidades, mensajería asíncrona, resiliencia, observabilidad), no la fidelidad futbolística. Requisitos del informe (`~/Downloads/UTN FRSF DAN 2026 TP Entrega 1 Informe.md`, **fuera de git**: copialo a mano o pedíselo al usuario):

- Pago con **Checkout Pro** de MercadoPago (redirige y maneja URLs de retorno success/failure/pending), **solo sandbox**.
- **Hasta 6 entradas por orden**; **reserva temporal de 40 s**.
- Webhooks **idempotentes** con **validación de firma**; **circuit breaker** (Resilience4J) sobre llamadas a MP.
- Rol **Admin** (ABM de partidos/sectores, pausar venta, reportes, listado de órdenes). Admin no compra.
- "Mis entradas" con QR y PDF, historial, editar perfil, filtros de partidos.

**Mi rol según el usuario:** actuar como **profesor**: explicar los conceptos antes de cada pieza (empezó el TP sin haber usado nunca React). Ver sección 9.

---

## 2. Estado actual (2026-12-22)

### 2.1 Back (`NUBE`)

**Rama actual local:** `fix/gateway-jwt-policy` en `6f4f322`, **pusheada**, working tree limpio.

| Rama | Estado |
|---|---|
| `origin/develop` | `3a07c4e`. Avanzó **9 commits** desde mi último merge (`ccd6c74`): tu compañero mergeó `feature/security-payment-email-fixes`, `fix/no-results-sector-prices`, `feature/official-fixture-refund`, `feature/ux-business-fixes`. |
| `develop` local | **Desactualizada** (9 commits atrás). Hacer `git switch develop && git pull`. |
| `feature/error-handling` | **Mergeada** a develop (merge `476e51c`). |
| `fix/fresh-clone-setup` (`ea57245`) | **Mergeada** a develop (merge `ccd6c74`). |
| `fix/gateway-jwt-policy` (`6f4f322`) | **NO mergeada** y hoy **conflicta** con `develop` (ver 2.1.1 y pendiente P0). |

#### 2.1.1 Lo que está a medias: política JWT del gateway

Mi rama deja una **sola política** en el gateway: todas las rutas pasan por `JwtValidationFilter`, que exige token salvo una lista explícita (deny by default) en `PUBLIC_ROUTES`. Verificado el 2026-12-16 con una batería de 15 pedidos `curl` por el gateway (15/15 como se esperaba).

**Pero `develop` cambió después y rompe dos cosas:**
1. `git merge-tree` (verificado 2026-12-22) da **conflicto de contenido** en `gateway/.../security/JwtValidationFilter.java`. En develop (commit `6bd4e1e`) el filtro ahora, para `/api/auth/`, **reemplaza `X-Forwarded-For` por la IP real** (`request.remoteAddress()`) antes de reenviar, para que ms-users no confíe en una IP falsificada por el cliente (límite de intentos de login por IP). Mi rama tiene que **conservar** eso.
2. Hay una ruta pública **nueva** en ms-sales: `GET /api/sales/tickets/*/validate` (`ms-sales/.../config/SecurityConfig.java:29` en develop; `TicketController` línea 47). **Mi lista `PUBLIC_ROUTES` no la tiene**: tras el merge el gateway la bloquearía con 401.

#### 2.1.2 Qué funciona (verificado, pero sobre el `develop` VIEJO, 2026-12-15/16)
- Los 5 servicios compilan; stack completo de 15 contenedores arriba con Docker.
- `scripts/smoke-test.sh`: OK (104 partidos, reporte admin, métricas de los 5 servicios).
- Batería de errores por el gateway: 31/31 (todas `application/problem+json` con `code`).
- Handlers de error unificados en ms-users, ms-catalog, ms-sales, gateway (Problem Details RFC 9457).

#### 2.1.3 Qué NO está verificado
- **Nada del código nuevo de develop** (refund, QR firmado, bloqueo de login, revalidación de stock, `MatchUpdatedListener`) fue compilado, ni probado por mí. Solo leí fragmentos con `git grep`/`git show`.
- No hay tests automáticos persistentes en el repo: las pruebas MockMvc que hice las corrí en copias temporales y las borré.
- Pago sandbox **de punta a punta** nunca se probó (falta túnel propio; ver P4).

### 2.2 Front (`NUBE-front-end`)

- **Rama `main` local** en `c248a93`, **1 commit atrás** de `origin/main` (`750af80 feat: carrito de compras, checkout, historial de órdenes y mis entradas`).
- La app completa del compañero (carrito, checkout, órdenes, tickets, admin, etc.) vive en **`origin/develop`** (`0818110`), no en `main` local.
- **Trabajo sin commitear en `main` local** (mío, WIP que probablemente hay que descartar; ver P6):
  - `M src/app/AppRouter.tsx`
  - `M src/features/auth/context/AuthContextProvider.tsx` (agrega `setLoading(true)` en `login`/`register`; eso sí conviene rescatarlo)
  - `M src/pages/match/components/SectorPicker.tsx` (solo borra comentarios)
  - `D src/shared/api/.gitkeep`, `D src/shared/hooks/.gitkeep`
  - `?? src/features/auth/components/RequireAuth.tsx` (**archivo vacío**, 0 líneas)
  - `?? src/pages/checkout/` (contiene `components/` e `index.tsx`; contenido sin verificar)

### 2.3 Docker en la PC anterior
Al escribir esto solo corrían `grafana`, `loki`, `prometheus`, `promtail`. **Los servicios de la app estaban detenidos.** Los datos de las bases (volúmenes) **no viajan**: en la PC nueva hay que volver a registrar usuarios; el catálogo se re-siembra solo.

---

## 3. Decisiones tomadas y por qué (incluye alternativas descartadas)

| Decisión | Por qué | Alternativa descartada |
|---|---|---|
| **Checkout Pro** (redirección a MP) | El informe lo exige literalmente. | **Bricks** (formulario embebido): descartado por contradecir el informe. Si el equipo quisiera Bricks sería decisión del equipo, no mía. |
| Un solo `GlobalExceptionHandler` por servicio + `ApiException` abstracta (status+code) | `ApiException` modela el *error de negocio*; el handler es el *traductor* a HTTP. Mismo comportamiento en todos los servicios. | Dos `@RestControllerAdvice` conviviendo (el de develop `ApiExceptionHandler` y el mío): chocaban por el orden y por el catch-all `Exception.class`. Se borró el de develop. |
| Errores en **Problem Details** (`application/problem+json` + `code`, `timestamp`, `errors`) | Estándar RFC 9457, formato único para el front. | Un JSON propio por servicio. |
| Logging: **4xx → `debug` sin stack; 5xx → `error` con stack y "Caused by"** | Un 409 por stock no es una falla del sistema; un 500 sí y necesita causa. | Loguear todo a `error`. |
| Excepciones con **causa** vía constructor `super(message, cause)` | Preserva la cadena "Caused by". | `initCause(...)` (lo sugerí al principio y lo corregí). |
| `@Version` en `Stock` → `OptimisticLockingFailureException` → **409 `CONCURRENT_UPDATE`** | Evita vender de más con compras simultáneas, sin bloqueos pesados. | Lock pesimista. |
| Precio **siempre del catálogo**, nunca del front | El cliente dice *qué* quiere, el servidor decide *cuánto cuesta*. | Aceptar `price` del body. |
| Env vars dentro de Docker: las imágenes se **construyen desde el código** (`COPY src ./src`), por lo que se **hornean** los `application.properties` locales (gitignored); las env vars los sobrescriben | Así funciona el repo hoy. | — |
| `SPRING_MONGODB_URI` con credenciales y `?authSource=admin` en el `docker-compose.yml` de ms-catalog | Mongo se crea con usuario root y rechaza conexiones anónimas; ese usuario vive en la base `admin`. | Desactivar auth de Mongo. |
| Gateway: **deny by default** con lista pública por **método + path** (`AntPathMatcher`); los servicios **siguen validando** el token | Los puertos de los servicios están publicados en `docker-compose.yml`, así que se puede saltear el gateway (*zero trust*). La autorización (roles, dueño) queda en cada servicio. | (a) Copiar el filtro tal cual a sales: bloquearía el webhook de MP y el stock público. (b) Versión mínima con `startsWith` + `||`: funcional pero ilegible y deja `POST /api/catalog/admin/**` sin chequeo en el gateway. |
| Renombrar `routeFunctionWithFilter()` → `usersRoute()` | Consistencia con `catalogRoute`/`salesRoute`; ahora las 3 rutas tienen filtro. Atiende `/api/auth/**` **y** `/api/users/**` (ambas van a ms-users). | — (ya aplicado en la rama; el usuario lo hizo él mismo, `GatewayConfig.java` en `6f4f322`). |
| Ramas desde `develop` con prefijo `feature/` o `fix/`; **un tema por rama** | Merge limpio, revisable. | Ramas largas con todo mezclado. |

---

## 4. Archivos creados o modificados

### Back — mergeado en develop

**`feature/error-handling`**
- `ms-{users,catalog,sales}/.../exception/ApiException.java`: agregado constructor `(status, code, message, Throwable cause)`.
- `ms-{users,catalog,sales}/.../exception/GlobalExceptionHandler.java`: 5xx a `error` con stack, 4xx a `debug`; handler de `HandlerMethodValidationException` (arma `errors` con path tipo `sectors[1].capacity`); ms-sales añade 409 `CONCURRENT_UPDATE` y 409 `DATA_INTEGRITY_VIOLATION`; ms-catalog añade 409 de integridad y `handleMethodArgumentNotValid`.
- `gateway/.../exception/GlobalExceptionHandler.java` y el de ms-notifications: guarda `hasCode` para no pisar un `code` ya presente.
- `ms-sales/.../exception/{PdfGenerationException,QrGenerationException,EventPublishException}.java`: nuevas, 500 con causa (`PDF_GENERATION_FAILED`, `QR_GENERATION_FAILED`, `EVENT_PUBLISH_FAILED`).
- `ms-sales/.../exception/{SalesPausedException,MaxTicketsExceededException,PaymentUnavailableException}.java`: ahora extienden `ApiException` (409 `SALES_PAUSED`, 409 `MAX_TICKETS_EXCEEDED`, 503 `PAYMENT_UNAVAILABLE`).
- `ms-sales/.../messaging/OrderEventPublisher.java`: lanza `EventPublishException` en vez de `IllegalStateException`.
- `ms-sales/.../service/impl/TicketServiceImpl.java`: `getCompletedTicket` responde 404 `ResourceNotFoundException("Ticket", id)` si el id no parsea (`NumberFormatException`).
- `ms-sales/.../scheduler/OrderExpirationScheduler.java`: **sin** `@Transactional` a propósito (una orden que falla no deshace las demás), `try/catch` por orden, `@Scheduled(fixedRate = 5000)`.
- `ms-users/.../dto/UpdateProfileRequestDTO.java` + `UserController`: `@Valid`; `UserServiceImpl.updateProfile` usa `ResourceNotFoundException("User", id)`; se borró `MissingRequiredFieldException`.
- `ms-catalog/.../dto/{MatchRequestDTO,MatchSectorDTO,StadiumSectorDTO,SalesStatusDTO}.java`: validaciones; `SalesStatusDTO(@NotNull Boolean enabled)` (con `boolean` primitivo, un `{}` pausaba la venta).
- `ms-catalog/.../exception/InvalidMatchException.java` (400 `INVALID_MATCH`) y `MatchServiceImpl.validateRequest`: valida existencia de estadio/equipos, local≠visitante, sectores del estadio, sin precios duplicados.
- `ms-catalog/.../controller/Admin{Match,Stadium}Controller.java`: `@Valid`.
- `ms-catalog/pom.xml`: `spring-boot-starter-validation`.
- `ms-users/.../security/ProblemDetailsSecurityHandler.java` (y equivalentes en catalog/sales): 401/403 en formato Problem Details.

**`fix/fresh-clone-setup`** (5 archivos, para que un clon limpio levante)
- `docker-compose.yml`: `SPRING_MONGODB_URI` en ms-catalog (ver sección 3).
- `ms-notifications/src/main/resources/application.properties.example`: **nuevo**; no existía ninguno y el servicio no arrancaba por falta del bean `JavaMailSender`.
- `gateway`, `ms-users`, `ms-catalog` `application.properties.example`: se agregó `management.endpoints.web.exposure.include=health,info,prometheus` (sin eso `/actuator/prometheus` daba 404 y Prometheus no scrapeaba).

### Back — en rama pusheada, NO mergeada

**`fix/gateway-jwt-policy` (`6f4f322`)**
- `gateway/src/main/java/com/worldcupticket/gateway/security/JwtValidationFilter.java`: reemplaza el `if (startsWith("/api/auth/") || startsWith("/api/catalog/"))` por `isPublic(request)`; agrega `PUBLIC_ROUTES` (`Map<HttpMethod, List<String>>`) y `AntPathMatcher`. Lista actual: `OPTIONS /**`; `POST /api/auth/**` y `POST /api/sales/payments/webhooks/**`; `GET /api/catalog/**` y `GET /api/sales/matches/*/stock`.
- `gateway/src/main/java/com/worldcupticket/gateway/config/GatewayConfig.java`: `.filter(jwtValidationFilter)` en `catalogRoute` y `salesRoute`; método renombrado a `usersRoute()`.

### Front — solo local, sin commitear
Ver 2.2.

---

## 5. Problemas encontrados y cómo se resolvieron

| Problema | Causa | Resolución |
|---|---|---|
| El merge de develop no compilaba aunque no hubo conflictos | `TicketNotAvailableException(Long)` recibía un `String` tras combinar ramas | Cambié el parámetro a `String`. Lección: *sin conflictos ≠ compila*; compilar siempre tras mergear. |
| 6 conflictos al mergear develop en `feature/error-handling` | Trabajo paralelo | Resueltos a mano (`docker-compose.yml`, `StadiumServiceImpl`, `OrderController`, `OrderExpirationScheduler`, `OrderServiceImpl`, `TicketServiceImpl`). |
| `ms-catalog`: `Command aggregate requires authentication` | Mongo con usuario root | `SPRING_MONGODB_URI` con `authSource=admin`. |
| `ms-notifications`: `JavaMailSender bean not found` | No había `application.properties` en el repo | Se creó el `.example` (ver 4). |
| `/actuator/prometheus` 404 | No estaba expuesto | Línea `management.endpoints.web.exposure.include`. |
| 503 del gateway tras reiniciar (`Unable to find instance for ms-catalog`) | Registro de Eureka tarda en propagarse | Esperar ~60–90 s. Esos errores en el log son normales al arrancar. |
| Variables `CURRENCY`, `RESERVATION_TTL_SECONDS`, `MERCADOPAGO_SANDBOX` del `.env` **no tienen efecto** | Spring mapea `app.currency` ↔ `APP_CURRENCY`, no `CURRENCY`. Sí funcionan `APP_PUBLIC_URL`, `ticket.qr.secret`↔`TICKET_QR_SECRET`, etc. | Verificado con un test Java (2026-12-15). En `develop` actual los valores `app.*` siguen fijos en `application.properties.example` (`app.currency=ARS`, `app.reservation-ttl-seconds=40`, `app.mercadopago.sandbox=true`): **sin re-verificar**. Avisar al compañero. |
| Mi afirmación "los visitantes sin sesión no ven la disponibilidad" era **falsa** | No lo había verificado | Verifiqué `SecurityConfig` de ms-sales y la ruta del gateway; me corregí con el usuario. **Verificá antes de afirmar.** |
| Commit del back hecho en el repo del front (`851e49b`) y push rechazado | Directorio equivocado | `git reset --soft HEAD~1` + `git restore --staged .`, y se commiteó en `NUBE`. |
| Dije que `APP_USR-` era producción | Error mío | La clave pública `TEST-` indica sandbox; corregido. |
| Se leyó un `.env` con credenciales de la cuenta sandbox del compañero | — | Auditoría solo por nombres/largos/prefijos. **Nunca imprimir valores.** |

---

## 6. Pendientes, en orden de prioridad

### P0 — Terminar y mergear la política JWT del gateway
**Próximo paso concreto:**
```bash
cd ~/Desktop/facultad/NUBE
git fetch origin
git switch fix/gateway-jwt-policy
git merge origin/develop          # va a conflictuar en JwtValidationFilter.java
```
Resolver así (decisión recomendada, el usuario debe confirmarla):
1. **Conservar** el bloque de develop para `/api/auth/` que sanea `X-Forwarded-For` con `request.remoteAddress()` y llama `next.handle(sanitized)`.
2. Dejar `isPublic(request)` para el resto, y **agregar** `GET /api/sales/tickets/*/validate` a `PUBLIC_ROUTES`.
3. Decidir si el bloque `/api/auth/` queda para todos los métodos (como en develop) o solo `POST`; hoy `/api/auth` solo tiene `POST /register` y `POST /login`.
4. Compilar los 5 servicios, `docker compose up -d --build gateway`, y repetir la batería: sin token a ruta protegida → 401; con token → 200; catálogo, stock y `validate` sin token → 200; webhook sin firma → 401 **con cuerpo vacío** (llegó a ms-sales; el 401 del gateway trae JSON con `code: UNAUTHORIZED`); usuario común a `/api/catalog/admin` → 403.
5. Avisar al compañero: **toda ruta pública nueva en un servicio también hay que sumarla a `PUBLIC_ROUTES`**, si no el gateway la bloquea.

### P1 — Verificar el `develop` actual de punta a punta
Levantar el stack con `develop` nuevo (sección 7), correr `bash scripts/smoke-test.sh` y repetir las pruebas de errores. Nada del código nuevo de develop está verificado por mí.

### P2 — Pendientes de la lista "Fase 1" del flujo de compra
Estado según `git grep` sobre `origin/develop` el 2026-12-22 (solo leí código, **no ejecuté**):

| Tema | Estado |
|---|---|
| Pago aprobado tardío sin stock (antes: webhook 500 en bucle) | **Parece resuelto por el compañero**: `enums/OrderCompletionOutcome` (`COMPLETED`, `ALREADY_COMPLETED`, `REJECTED_NEEDS_REFUND`, `REJECTED_ALREADY_REFUNDED`) + reembolso en `PaymentServiceImpl`. Sin probar. |
| QR sin firmar | **Parece resuelto**: HMAC-SHA256 con `ticket.qr.secret` en `TicketServiceImpl` y `NotificationService`. **Ojo:** si el secreto queda vacío, firma con clave vacía (sin verificar el efecto). |
| `createOrder` reservaba stock antes de chequear `salesPaused` | **Parece resuelto** (el chequeo `SalesPausedException` aparece antes de `reserveStock` en `createOrder`). Sin probar. |
| Evento a RabbitMQ publicado **dentro** de la transacción | **Sigue pendiente**: no hay `@TransactionalEventListener`/`afterCommit` en el repo. Si el commit falla, se envía un mail de una orden que no quedó COMPLETED. Arreglo: publicar tras el commit. |
| Secreto del webhook vacío → 401 **silencioso** | **Sigue pendiente**: `WebhookSignatureValidator` devuelve `false` sin loguear (`@Value("${mercadopago.webhook-secret:}")`). |
| CORS `setAllowedOriginPatterns(List.of("*"))` | **Sigue pendiente** en `gateway/.../config/SecurityConfig.java:36`. |
| Circuit breaker solo en `createPaymentPreference`, no en `PaymentClient.get` del webhook | **Sigue pendiente** (un único `@CircuitBreaker` en `PaymentServiceImpl`). |
| `ms-notifications` `OrderConfirmedListener` se traga los errores (`catch (Exception)` + `printStackTrace`) | **Sigue pendiente**: si falla el mail se pierde el mensaje. |
| El webhook cancela la orden ante `rejected` | Sin re-verificar tras el cambio de refund. |

### P3 — Avisar al compañero
- Formato de errores Problem Details en ms-users/catalog/sales.
- `CURRENCY`, `RESERVATION_TTL_SECONDS`, `MERCADOPAGO_SANDBOX` del `.env` no se aplican (ver sección 5).
- El admin del front ahora recibe **400** si manda precio vacío (el front manda `0`).
- La regla de `PUBLIC_ROUTES` (P0).
- `USD_TO_ARS_RATE` está en el `.env.example` de develop pero **no en el `.env` local** del usuario.

### P4 — Túnel propio para probar un pago sandbox de punta a punta
`APP_PUBLIC_URL` y `APP_BACK_URL` del `.env` apuntaban al túnel (Cloudflare) **del compañero**, así que los webhooks de MP le llegaban a él. En el front de develop hay commits recientes sobre túneles (`fix(tunnel)`, Tailscale Funnel, localhost.run): **sin verificar** cuál es el esquema vigente. No cambiar las credenciales de MP sin avisarle.

### P5 — Seguridad
- `ms-users/src/main/resources/application.properties.example` (en develop) trae un **`jwt.secret` con valor real escrito** (los demás `.example` lo dejan vacío). Ya está en el historial de Git. Proponer rotarlo y dejarlo vacío. **No copiar ese valor a ningún documento.**
- `~/Downloads/env` (PC anterior) todavía tiene credenciales; el usuario debe borrarlo.

### P6 — Front
1. `git switch develop && git pull` y trabajar desde ahí; **descartar** el WIP de checkout/`RequireAuth` (ya está hecho en develop).
2. Rescatar `setLoading(true)` de `login`/`register` en `AuthContextProvider.tsx` **solo si** develop no lo tiene (sin verificar).
3. Problemas que detecté el 2026-12-15 en el front de develop (hubo muchos commits después, **re-verificar**): `clearCart` antes de confirmar el pago; `localhost:3000` y un dominio `trycloudflare` hardcodeados; `postMessage('*')`; rol leído del JWT fuera del contexto; `RequireAuth` sin `from`; página admin de partidos de ~469 líneas; `prettier --check` fallaba en 5 archivos; 404 pelado.

### P7 — Limpieza
`SchedulingConfig` duplicado, `Order.paymentId` sin uso y `ddl-auto=update` (decisión del equipo) venían del commit "chore: ajustes locales" (**sin re-verificar**). Borrar ramas ya mergeadas (local y remota), opcional.

---

## 7. Levantar el proyecto desde cero en otra PC

### Requisitos (versiones con las que se verificó)
- Linux, Git.
- **Docker 29.1.3** + **Docker Compose v2 (2.40.3)**.
- **Java 21** (`openjdk 21.0.13.1`): solo si corrés servicios fuera de Docker. Cada servicio trae `mvnw`, no hace falta Maven global.
- **Node 24.19.0** / npm 12.2.0 (el README del back pide Node 20+).

### Pasos
```bash
mkdir -p ~/Desktop/facultad && cd ~/Desktop/facultad
git clone https://github.com/ValeTessini/worldcupticket.git NUBE
git clone https://github.com/ValeTessini/worldcupticket-frontend.git NUBE-front-end

# ---- BACK ----
cd NUBE
git switch develop && git pull
cp .env.example .env                 # completar valores (o copiar el .env de la PC anterior)
chmod 600 .env
for s in gateway ms-users ms-catalog ms-sales ms-notifications; do
  cp $s/src/main/resources/application.properties.example $s/src/main/resources/application.properties
done
docker compose up -d --build         # las imágenes hornean el application.properties: copiarlo ANTES de construir
```
- Esperá ~60–90 s a que todo se registre en Eureka (`http://localhost:8761`). Hasta entonces el gateway responde 503.
- Prueba rápida: `bash scripts/smoke-test.sh` (desde la raíz del back; lee `.env`; `BASE_URL` por defecto `http://localhost:8080`).
- Sobre las copias de `application.properties`: regeneralas desde los `.example` actuales (develop agregó claves nuevas a ms-sales); **no** copies los de la PC anterior.
- Si querés correr un servicio fuera de Docker: ya hay `application.properties.example` para cada uno; ojo con `eureka.client.service-url.defaultZone` (`eureka-server:8761` dentro de Docker; el `.example` de ms-users trae `localhost:8762`).

```bash
# ---- FRONT ----
cd ../NUBE-front-end
git switch develop && git pull
cp .env.example .env.local           # contiene solo VITE_API_URL=http://localhost:8080
npm ci
npm run dev
```
Scripts disponibles: `dev`, `build` (`tsc -b && vite build`), `lint`, `format`, `format:check`, `preview`. El puerto de `vite` en develop **sin verificar** (en `main` no hay `server.port`; ms-sales usa `app.frontend-url=http://localhost:3000` por defecto para los `back_urls`).

### Puertos (de `docker-compose.yml`, verificado 2026-12-22)

| Servicio | Puerto host | Notas |
|---|---|---|
| gateway | 8080 | Único punto de entrada del front |
| eureka-server | 8761 | |
| ms-users | 8081 | |
| ms-catalog | 8082 | |
| ms-sales | 8083 | |
| ms-notifications | 8085 | |
| postgres-db | **5433**→5432 | bases `ms_users_db` y `ms_sales_db` (script en `docker/postgres/`) |
| mongo-db | 27017 | base `ms_catalog_db`, **autenticada** (`authSource=admin`) |
| rabbitmq | 5672 / 15672 (UI) | exchange `order.confirmed.exchange`, cola `order.confirmed.queue`, routing key `order.confirmed` |
| mailhog | 1025 / 8025 (UI) | los mails no salen a internet |
| prometheus | 9090 | |
| loki / promtail | 3100 / 9080 | |
| grafana | 3001 | dashboard `WorldCupTicket` (credenciales por defecto en el README del back) |

### Datos
- **ms-catalog** se siembra solo al primer arranque: 48 equipos, 16 estadios, 72 partidos de grupos + fixture de eliminatorias = **104 partidos** (verificado 2026-12-15).
- **Usuarios no viajan.** Hay que registrarlos de nuevo por `POST /api/auth/register`. El admin sale de `ADMIN_EMAIL`/`ADMIN_PASSWORD` (mecanismo de creación **sin verificar**).
- Para pruebas con `curl` se puede registrar un usuario `qa<timestamp>@test.com`.

---

## 8. Variables de entorno (solo nombres, NUNCA valores)

### Back — `NUBE/.env` (gitignored; plantilla: `.env.example` en develop)
`SPRING_PROFILES_ACTIVE`, `JWT_SECRET` (debe ser **el mismo** en gateway, ms-users, ms-catalog y ms-sales), `TICKET_QR_SECRET`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `MONGO_INITDB_ROOT_USERNAME`, `MONGO_INITDB_ROOT_PASSWORD`, `MERCADO_PAGO_SAND_ACCESS_TOKEN`, `MERCADOPAGO_ACCESS_TOKEN`, `MERCADOPAGO_PUBLIC_KEY`, `MERCADOPAGO_WEBHOOK_SECRET`, `MERCADOPAGO_SANDBOX`, `APP_PUBLIC_URL`, `APP_BACK_URL`, `APP_FRONTEND_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CURRENCY`, `USD_TO_ARS_RATE`, `RESERVATION_TTL_SECONDS`, `RABBITMQ_DEFAULT_USER`, `RABBITMQ_DEFAULT_PASS`.

Notas:
- El `.env` real del usuario además tiene (no están en el `.example`): `MERCADOPAGO_SAND_ACCESS_TOKEN` (con una `O` más que la del `.example`; ninguna de las dos parece usada por el código, **sin re-verificar**) y variables de usuarios de prueba de MP: `MP_API_BUYER_{CODE,PASSWORD,USER,USER_ID}`, `MP_BUYER_{CODE,PASSWORD,USER,USER_ID}`, `MP_SELLER_{CODE,PASSWORD,USER,USER_ID}`.
- Le faltan a su `.env` local: `USD_TO_ARS_RATE`.
- La clave pública de MP empieza con `TEST-` = sandbox.
- Qué bindea y qué no: ver sección 5.

### Front — `NUBE-front-end/.env.local` (gitignored)
`VITE_API_URL`

---

## 9. Preferencias e instrucciones del usuario (del chat)

**Quién:** Valentín Tessini, estudiante de Ingeniería en Sistemas (UTN FRSF). Idioma: **español rioplatense (voseo)**.

1. **Actuar como profesor.** Textual: *"quiero que me acompañes en el desarrollo siendo como un profesor para mí, explicándome los conceptos necesarios ya que por ejemplo cuando inicié esto no había usado nunca React"*. Explicar el concepto de fondo (qué es, por qué existe, qué problema resuelve) antes de cada pieza, con ejemplos chicos, tablas y diagramas ASCII. Cerrar con preguntas para chequear si quedó claro. Pidió explícitamente una explicación "interactiva, detallada y fácil de entender" del flujo de compra.
2. **Guía antes que código hecho, salvo pedido explícito.** Es un TP: por defecto explicar *dónde va cada cosa, cómo nombrarla y qué decidir*. Escribir/editar código cuando lo pide ("aplicá", "aplica vos", "hacelo", "arreglalo", "hace el punto A"). En este tramo el usuario pidió aplicar directamente con frecuencia, pero **ante una pregunta ("¿no sería mejor…?") se responde, no se aplica**; ofrecer aplicar y esperar.
3. **No hacer `commit` ni `push` sin que lo pida.** Suele commitear él (o dice "aplica vos esto", que incluyó commit+push). Antes de operaciones compartidas (push a `develop`), verificar que `origin` no se movió. Agregar archivos con `git add <ruta>` explícito, no `git add .`.
4. **Secretos.** Nunca pegar ni imprimir valores de `.env`, tokens ni contraseñas, ni en chat ni en archivos. Auditar solo por nombres/largos/prefijos. Si el usuario quiere pegar un `.env` en el chat: desaconsejarlo ("un `.env` tiene credenciales"). Las credenciales de MP son de la cuenta sandbox **del compañero**: no cambiar nada sin avisarle.
5. **Verificar antes de afirmar y decir "sin verificar" cuando corresponda.** El usuario ya me corrigió un error (ver sección 5). Prefiere ver tablas "antes / después" y qué se probó y qué **no** se pudo probar.
6. **No dejar archivos de explicación dentro de los repos** (por ejemplo un HTML de apoyo): si hace falta, ponerlos fuera de los repos para que no se commiteen.
7. **Flujo de ramas:** `feature/*` o `fix/*` desde `develop`, un tema por rama, merges `--no-ff` con mensaje `Merge branch '…' into develop`. Commits en español, formato `tipo(scope): mensaje`. Compilar los 5 servicios tras cada merge.
8. **Cuidado con git:** no recomendar `git pull` a ciegas (hubo un push rechazado por non-fast-forward). Antes de operar, chequear repo y rama.
9. Los commits que cree Claude llevan el trailer de coautoría que indique el harness en ese momento.

**La memoria local de Claude no viaja a la otra PC.** Está en `~/.claude/projects/-home-vt-Desktop-facultad-NUBE-front-end/memory/` (archivos `rol-profesor.md`, `prefiere-guia-no-codigo.md`, `tp-worldcupticket-objetivos.md`). Todo lo importante de esos archivos está resumido arriba.

---

## 10. Archivos ignorados por Git que hay que llevar o regenerar

| Archivo | Repo | ¿Llevar? |
|---|---|---|
| `.env` | back | **Sí, a mano** (contiene credenciales; `chmod 600`; no por email/chat/git) |
| `{gateway,ms-users,ms-catalog,ms-sales,ms-notifications}/src/main/resources/application.properties` | back | **No**: regenerar desde `.example` (sección 7) |
| `.claude/settings.local.json` | back | Opcional (permisos locales de Claude Code) |
| `.env.local` | front | No: `cp .env.example .env.local` |
| `target/`, `HELP.md`, `node_modules/`, `dist/` | ambos | No |
| `~/Downloads/UTN FRSF DAN 2026 TP Entrega 1 Informe.md` | fuera de git | **Sí** (la especificación del TP) |
| `~/nube-backup-application-properties-20261215-210311/` | fuera de git | No hace falta (configs viejas con secretos) |
| `~/Downloads/env` | fuera de git | **Borrar** (copia con credenciales) |
