
# Admin API

Purpose
- System-level endpoints for `admin` to manage users, approve plants, view reports, and change global settings.

Authentication & RBAC
- Header: `Authorization: Bearer <access_token>` (JWT) with `role: 'admin'` required for all admin paths.

Endpoints

1) GET /admin/users
  - Auth: admin
  - Query: `role`, `isActive`, `q`, `page`, `limit`
  - Response 200:

```json
{ "items": [ { "id":"user-001","name":"Ahmed" } ], "meta": { "page":1, "limit":20, "total": 50 } }
```

2) POST /admin/users
  - Auth: admin
  - Body:

```json
{ "name": "New User", "email":"new@example.com", "role":"user", "initialWallet": 100 }
```

  - Response 201: created `User` object

3) PUT /admin/users/:userId
  - Auth: admin
  - Body: partial User fields
  - Response 200: updated `User`

4) PATCH /admin/users/:userId/status
  - Auth: admin
  - Body:

```json
{ "isActive": false }
```

  - Response 200: updated `User`

5) DELETE /admin/users/:userId
  - Auth: admin
  - Response: 204 No Content (recommend soft-delete with `isDeleted` flag)

6) GET /admin/plants/pending
  - Auth: admin
  - Response 200: `[ Plant ]` (plants with `status: pending`)

7) POST /admin/plants/:plantId/approve
  - Auth: admin
  - Body (optional):

```json
{ "operational": true }
```

  - Response 200: approved `Plant` with `approvedAt` and `approvedBy` set

8) POST /admin/plants/:plantId/reject
  - Auth: admin
  - Body:

```json
{ "reason": "Insufficient docs" }
```

  - Response 200:

```json
{ "plant": { "id":"plant-004", "status":"rejected" }, "message": "Rejected for missing license" }
```

9) GET /admin/reports/overview
  - Auth: admin
  - Query: `start`, `end`
  - Response 200:

```json
{ "totalUsers": 1200, "totalRevenue": 123456, "transactions": { "count": 9876, "byDay": [ { "day":"2026-01-31", "count": 120 } ] }, "topPlants": [ { "plantId":"plant-001", "revenue": 12345 } ] }
```

  - Cache strategy: precompute daily/hourly aggregates and serve cached views (1–10m); support on-demand fresh generation for exports.

10) GET /admin/reports/transactions
   - Auth: admin
   - Query: `start`, `end`, `format=csv|json`, `page`
   - Response 200: CSV stream or JSON paginated results (use background jobs for large ranges)

11) GET /admin/metrics/uptime
   - Auth: admin
   - Response 200:

```json
{ "services": { "api": "ok", "db": "ok" }, "plantUptime": [ { "plantId":"plant-001","uptimePct":99.5 } ] }
```

12) GET /admin/audit
   - Auth: admin
   - Query: `entity`, `page`, `limit`
   - Response 200:

```json
{ "items": [ { "id":"audit-1", "actorId":"admin-001", "action":"approve_plant", "entityId":"plant-004", "ts":"2026-02-01T10:00:00Z" } ], "meta": {}} 
```

Security & best practices
- Least-privilege: require recent re-auth or MFA for destructive admin actions (delete user, change roles).
- Soft deletes + audit: prefer `isDeleted` + keep audit trail.
- Data exports: run as background jobs and provide signed download URLs.
- Rate limits: stricter for admin endpoints.

Reporting & analytics
- Pre-aggregate daily totals for quick `overview` responses.
- For exports, paginate and stream to avoid memory pressure.

Operational constraints
- Approvals: approving a plant must set `approvedAt` and notify manager.
- Role reassignment: check manager capacity before reassigning and log changes.

