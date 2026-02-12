# User API

Purpose: Endpoints used by regular users (browse plants, scan taps, create transactions, view profile & history, wallet top-ups).

Authentication
- Primary: `Authorization: Bearer <access_token>` (JWT). Access token carries `sub` (user id) and `role` claim. Refresh token may be stored in `HttpOnly` cookie named `sf_refresh`.
- Role: `user` for user routes; endpoints should reject other roles with `403`.

Common types
- `User` { id, name, email, phone?, avatar?, role, wallet, createdAt, isActive }
- `Plant` and `Tap` follow fields in the frontend `src/data/plants.data.ts` (id, name, managerId, status, location, pricing[], taps[], operatingHours, etc.)
- `Transaction` follows `src/stores/transaction.store.ts` structure (id, userId, plantId, items[], totalAmount, totalVolume, status, createdAt, ...)

Endpoints

- POST /auth/login
  - Purpose: authenticate demo/login flow
  - Body: { email: string, password?: string, role?: 'user'|'manager'|'admin' }
  - Response 200: { accessToken: string, refreshTokenSetCookie: true, user: User }
  - Notes: accept email+role for demo; real app needs password and proper hashing.

- POST /auth/logout
  - Purpose: invalidate refresh token (clear cookie)
  - Auth: Bearer
  - Response 204

- GET /plants
  - Purpose: public listing (searchable)
  - Query: `q` (string, optional), `status` (optional, default `operational`), `page` (int), `limit` (int), `lat` & `lon` (optional for geo-sort)
  - Response 200: { items: Plant[], meta: { page, limit, total } }
  - Cache: CDN edge cache (stale-while-revalidate) for 30s–5m depending on traffic; use shorter TTL for status-sensitive queries.

- GET /plants/:plantId

  # User API

  Purpose
  - Endpoints used by regular users: browse plants, scan taps, create transactions, view profile & history, wallet top-ups.

  Authentication
  - Header: `Authorization: Bearer <access_token>` (JWT). Token MUST include claims: `sub` (user id), `role`.
  - Refresh: optional `HttpOnly` cookie `sf_refresh` for refresh tokens.
  - Authorization: endpoints marked `Auth: Bearer` require `role: 'user'` (admins allowed where noted).

  Common types (summary)
  - `User` — { id, name, email, phone?, avatar?, role, wallet: number, createdAt, isActive }
  - `Plant` — follows `src/data/plants.data.ts`: includes `id, name, managerId, status, location, pricing[], taps[], operatingHours, ...`
  - `Tap` — { id, plantId, tapNumber, status, waterType, maxBottlesPerTransaction, maxGallonsPerTransaction, dailyLimit, todayUsage, qrCode }
  - `Transaction` — follows `src/stores/transaction.store.ts`.

  Notes
  - Server must compute derived values (totals, revenue); frontend should not be trusted to submit these.
  - All sensitive state changes (wallet deduction, transaction completion) MUST be idempotent and transactional.

  Endpoints

  1) POST /auth/login
    - Auth: public
    - Body (JSON):

  ```json
  {
    "email": "user@smartflow.com",
    "password": "secret"
  }
  ```

    - Response 200:

  ```json
  {
    "accessToken": "eyJ...",
    "user": { "id":"user-001", "name":"Ahmed Khan", "role":"user", "wallet":2500 }
  }
  ```

    - Notes: demo app accepts `email` + `role` in store; production must validate password and set secure refresh cookie.

  2) POST /auth/logout
    - Auth: Bearer
    - Response: 204 No Content

  3) GET /plants
    - Auth: public
    - Query params: `q`, `status` (default `operational`), `page`, `limit`, `lat`, `lon`
    - Response 200:

  ```json
  {
    "items": [ { "id": "plant-001", "name": "Gulberg Water Station", "status": "operational", "pricing": [], "taps": [] } ],
    "meta": { "page": 1, "limit": 20, "total": 6 }
  }
  ```

    - Cache: CDN edge cache with `stale-while-revalidate` (30s–5m). Use short TTL for status-sensitive queries.

  4) GET /plants/:plantId
    - Auth: public
    - Response 200: full `Plant` object (includes `taps` and `pricing`)

  ```json
  {
    "id": "plant-001",
    "name": "Gulberg Water Station",
    "taps": [ { "id": "plant-001-tap-01", "status": "available", "qrCode": "{...}" } ],
    "pricing": [ { "waterType": "filtered", "pricePerBottle": 10 } ]
  }
  ```

  5) GET /plants/:plantId/taps/:tapId/qr
    - Auth: public
    - Response 200:

  ```json
  { "plantId": "plant-001", "tapId": "plant-001-tap-01", "qr": "{\"plantId\":\"plant-001\",\"tapId\":\"plant-001-tap-01\"}" }
  ```

  6) GET /managers/:managerId/plants
    - Auth: Bearer (manager or admin)
    - Response 200: `[{ Plant }]`

  7) GET /qr/parse
    - Auth: public
    - Query: `q` (string) OR POST body `{ "qr": string }`
    - Response 200:

  ```json
  { "plant": { "id":"plant-001", "name":"Gulberg..." }, "tap": { "id":"plant-001-tap-01", "tapNumber":1 } }
  ```

  8) POST /transactions
    - Auth: Bearer (user)
    - Purpose: create pending transaction (frontend uses `createTransaction` store)
    - Body:

  ```json
  {
    "plantId": "plant-001",
    "items": [ { "tapId": "plant-001-tap-01", "unit": "bottle", "quantity": 2 } ],
    "paymentMethod": "wallet"
  }
  ```

    - Successful response 201 (pending):

  ```json
  {
    "id": "txn-abc123",
    "userId": "user-001",
    "plantId": "plant-001",
    "items": [ { "id": "item-1", "tapId": "plant-001-tap-01", "quantity": 2, "unit": "bottle", "subtotal": 20 } ],
    "totalAmount": 20,
    "status": "pending",
    "createdAt": "2026-02-01T12:00:00Z"
  }
  ```

    - Error 402 (insufficient_funds):

  ```json
  { "error": "insufficient_funds", "required": 20, "balance": 5 }
  ```

    - Constraints validated server-side: tap availability, per-item limits, daily limits, accurate pricing computation.

  9) POST /transactions/:id/start
    - Auth: Bearer (user)
    - Body: none
    - Response 200: updated `Transaction` with `status: in_progress` and `startedAt` timestamp.

  10) POST /transactions/:id/items/:itemId/progress
     - Auth: Bearer (user or system/webhook)
     - Body:

  ```json
  { "status": "completed" }
  ```

     - Response 200: updated `Transaction` (progress updated, next item started if present)

  11) POST /transactions/:id/complete
     - Auth: Bearer (user)
     - Purpose: finalize, deduct wallet, persist transaction
     - Response 200: completed `Transaction` with `walletBalanceAfter` and `completedAt`.

  12) POST /transactions/:id/cancel
     - Auth: Bearer (user)
     - Response 200: cancelled `Transaction` (refund performed if charged)

  13) GET /users/:userId/transactions
     - Auth: Bearer (user or admin)
     - Query: `page`, `limit` or use `cursor`
     - Response 200:

  ```json
  { "items": [], "meta": { "page":1, "limit":20, "total": 42 } }
  ```

  14) GET /users/me
     - Auth: Bearer
     - Response 200: `User` object (profile + wallet)

  15) POST /wallet/topup
     - Auth: Bearer
     - Body:

  ```json
  { "amount": 500, "provider": "stripe" }
  ```

     - Response 200 (demo): updated `User` with new `wallet` balance and optional `receiptId`.

  Best practices & operational notes
  - HTTP status usage: 201 created, 400 validation, 401/403 auth, 404 not found, 409 conflict, 422 business rule, 402 payment required.
  - Rate limiting: protect login and transaction endpoints.
  - Caching: plant lists at CDN with short TTL; plant details short TTL; tap status/daily usage use WS or frequent short-poll.

  Storage expectations
  - Server must own derived metrics (totalRevenue, totalTransactions) and compute them or maintain aggregates.

