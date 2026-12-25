## ADDED Requirements

### Requirement: Single API client
The frontend SHALL send every backend request through `src/lib/apiClient.ts`. In the browser the client SHALL call the relative path `/api/v1/...` on the frontend origin, which Next.js rewrites to the backend, so the session cookie is first-party. No component SHALL call `fetch` or attach a token by hand.

#### Scenario: Request uses the session cookie
- **WHEN** a module service calls `GET /products`
- **THEN** the browser requests `/api/v1/products` on the frontend origin with the session cookie and no Authorization header, and Next.js forwards it to `API_PROXY_TARGET`

#### Scenario: Login cookie stays first-party
- **WHEN** the user signs in through `/api/v1/auth/*`
- **THEN** the session cookie is set for the frontend origin and is sent on the next `/api/v1` request

#### Scenario: Invalid proxy target
- **WHEN** `API_PROXY_TARGET` is missing a protocol
- **THEN** the build fails with a configuration error naming the variable

### Requirement: Envelope-aware responses
The client SHALL read the `{ success, statusCode, code, message, requestId, data, meta }` envelope and return `data` with `meta` to the service; a failure envelope SHALL become a typed error that keeps `code`, `issues`, `details` and `requestId`.

#### Scenario: Paged list
- **WHEN** `GET /products?page=2&limit=20` succeeds
- **THEN** the hook receives the rows and `meta { page, limit, total, totalPages }`

#### Scenario: Validation failure
- **WHEN** a create request returns 422 with `issues`
- **THEN** the form marks each field named in `issues` and keeps the user's input

### Requirement: Standard error handling
The frontend SHALL handle 401 by sending the user to login, 403 by showing AccessDenied, 404 by showing a not-found state, 409 by showing the message and refetching the record, and 429 by waiting for `Retry-After` before a read is retried.

#### Scenario: Session expired
- **WHEN** any read returns 401
- **THEN** the user is sent to `/login` with a return path and the query cache is cleared

#### Scenario: Conflict on a write
- **WHEN** a status change returns 409 `INVALID_STATUS_TRANSITION`
- **THEN** a toast shows the backend message and the record is fetched again

### Requirement: Development-only mock switch
A module service SHALL return the matching `mock-data/api` file only when `NEXT_PUBLIC_API_MOCKS` is `on` and the build is not production. Mock data SHALL never be used as a fallback for a failed real request.

#### Scenario: Mocks on in development
- **WHEN** mocks are on and the products page loads
- **THEN** the service returns `mock-data/api/products.json` in the same shape as the endpoint in openapi.json

#### Scenario: Production build
- **WHEN** the app is built with `NODE_ENV=production`
- **THEN** mocks are off regardless of the variable and every service calls the backend

### Requirement: Tenant-scoped cache
Query keys SHALL include the active company id and role, and the cache SHALL be cleared when the company changes or the user logs out.

#### Scenario: Switching company
- **WHEN** a manager switches from company A to company B
- **THEN** no list from company A is shown while company B loads
