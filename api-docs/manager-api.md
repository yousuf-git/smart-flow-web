
# Manager API

Purpose
- Endpoints for the `manager` role to manage assigned plants, taps, and view transactions tied to those plants.

Authentication & Authorization
- Header: `Authorization: Bearer <access_token>` (JWT) with `role: 'manager'` or `admin`.
- Managers may only operate on resources where `plant.managerId === managerId` unless `role === 'admin'`.

Common types
- `CreatePlantRequest`:

```json
{
  "name": "string",
  "location": { "country":"", "city":"", "area":"", "address":"", "latitude":0, "longitude":0 },
  "numberOfTaps": 4,
  "pricing": [ { "waterType": "filtered", "pricePerBottle": 10, "pricePerGallon": 40 } ],
  "operatingHours": { "open": "06:00", "close": "22:00" },
  "description": "string"
}
```

- `Tap` object examples follow frontend `src/data/plants.data.ts`.

Endpoints

1) GET /managers/me
  - Auth: Bearer
  - Response 200:

```json
{ "id": "manager-001", "name": "Ali Hassan", "managedPlantIds": ["plant-001","plant-003"] }
```

2) POST /managers/:managerId/plants
  - Auth: Bearer (manager or admin)
  - Body: `CreatePlantRequest` (JSON)
  - Response 201:

```json
{ "id": "plant-010", "status": "pending", "managerId": "manager-001", "taps": [ /* generated */ ] }
```

  - Server responsibilities: generate `plant.id`, tap ids, QR payloads; validate pricing and taps count.

3) PUT /plants/:plantId
  - Auth: Bearer (only plant.managerId or admin)
  - Body: partial Plant fields
  - Response 200: updated `Plant` object

4) POST /plants/:plantId/taps
  - Auth: Bearer (manager or admin)
  - Body:

```json
{ "waterType": "mineral", "maxBottlesPerTransaction": 10, "maxGallonsPerTransaction": 5 }
```

  - Response 201: new `Tap` object (with `id`, `qrCode`)

5) PUT /plants/:plantId/taps/:tapId
  - Auth: Bearer (manager or admin)
  - Body: partial `Tap` fields
  - Response 200: updated `Tap`

6) PATCH /plants/:plantId/taps/:tapId/status
  - Auth: Bearer (manager/admin)
  - Body:

```json
{ "status": "maintenance" }
```

  - Response 200: updated `Tap`

7) GET /plants/:plantId/transactions
  - Auth: Bearer (manager or admin)
  - Query: `status`, `page`, `limit`, `start`, `end`
  - Response 200:

```json
{ "items": [ /* transaction objects including items and timestamps */ ], "meta": { "page":1, "limit":20, "total": 12 } }
```

8) GET /managers/:managerId/summary
  - Auth: Bearer
  - Query: `start`, `end`
  - Response 200:

```json
{ "totalRevenue": 12345, "totalTransactions": 456, "totalVolume": 7890, "taps": [ { "tapId":"plant-001-tap-01", "revenue": 2345, "transactions": 34 } ] }
```

  - Cache: short TTL (30–60s); provide manual refresh option.

9) POST /plants/:plantId/qr/download
  - Auth: Bearer
  - Body:

```json
{ "tapId": "plant-001-tap-01", "format": "svg" }
```

  - Response 200: `{ "url": "https://.../signed-qr.svg" }` (signed URL) or binary download stream.

Operational considerations
- Ownership & RBAC: enforce `plant.managerId` checks; only admin may reassign managers.
- Validation: server enforces tap limits, accepted `waterType` values, and pricing integrity.
- Concurrency: adding/removing taps should be done in transactions to avoid duplicate IDs.
- Audit: persist manager actions (create/update taps/plants) to audit logs for admin review.

