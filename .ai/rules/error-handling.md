Purpose: Keep failures visible in the right UI boundary without rewriting backend errors.
Read when: Adding forms, validation, error states, retries, images or monitoring.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Errors, validation and media

| Failure | Owner |
|---|---|
| Query/render failure | Real section error boundary with retry; route `error.tsx`; root `global-error.tsx` |
| Missing record/route | Root `not-found.tsx`; call `notFound()` for backend 404 |
| 400 | Show a safe request-level message; keep entered values so the user can correct them |
| 401 | Treat as missing/expired session, clear tenant state and route to login without a redirect loop |
| 403 | Show forbidden state and retain the session; never treat permission denial as logout |
| 404 | Show not-found for a missing record or route |
| 409 | Preserve the backend conflict message and offer a refresh/retry path only when the operation is safe |
| 422 | Map backend field errors to matching controls; preserve entered values |
| 429 | Show a retry time when provided; honor `Retry-After` and avoid replaying mutations |
| 500 or network/timeout | Show a recoverable generic message; keep technical details in sanitized diagnostics |
| Form validation | Zod schema in `src/schemas/<module>/`; form and hook stay in feature folder |
| Mutation failure | Mutation hook; show backend message in section, toast or modal |
| Unhandled browser error | One app-root listener each for `error` and `unhandledrejection`; register once |
| Monitoring | One report function in `src/lib/`; load SDK after hydration; use `after()` for server-side non-blocking reports |
| Broken image | Simple reusable image with lazy loading and fallback |
| Empty results | Empty-state wrapper, separate from error UI |

- Never reshape backend response/error data into a global app error model. Preserve backend messages, including validation responses.
- Display only backend messages intended for users; never expose stack traces, internal URLs, cookies, tokens or request headers. Logs and monitoring omit credentials and sensitive payloads.
- A query error reaches an error boundary only if the query is configured to throw; reset both query and boundary on retry. Verify installed query-library APIs when implemented.
- Put `<Toaster position="top-right" />` once in app-wide providers. Use modal, toast, or both when appropriate.
- Every form uses an external Zod schema; never define validation schema inside the form component. Prefer dotted purpose names such as `<module>.create.schema.ts`.
- Keep field errors next to their controls. While a mutation is pending, prevent duplicate submission and show a clear pending state; show success feedback once the mutation succeeds.
- Error tokens are fixed: `#ee0000`, `#f7d4d6`, `#c50000`. Define these once in theme and never place hex values in component classes. The brand is the same red, so every error shows an icon and a clear message; never rely on color alone.
- If an optimistic update is used, roll it back on failure. Add a retry action to error UI.

Source decisions retained: unchanged errors; section-level real boundaries and query throw; action feedback; auth/network interception; schema validation; Vercel error colors; image fallback; uncaught errors; monitoring; retry; optimistic rollback.
