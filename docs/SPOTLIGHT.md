# Spotlight platform

Spotlight is one paid-placement domain for every eligible professional or organization. Patients can consume sponsored placements, but the `spotlight.campaign.manage` permission is never granted to Patient identities. A campaign references a canonical public entity ID; it does not copy provider identity or creative claims.

## Plans

Plan definitions live in `src/modules/spotlight/plans.ts`. Current final test prices are integer paise: Local Pulse ₹100/24 hours, City Focus ₹200/72 hours, and Priority Reach ₹300/168 hours. Allowed geography, placements and rotation weight are configuration, never browser-supplied authority. These are test-stage final prices; tax, discounts and statutory invoices are intentionally not represented yet.

## Lifecycle and authorization

The canonical state machine is `DRAFT → AWAITING_PAYMENT → PAID → ACTIVE/SCHEDULED → COMPLETED`, with failure, pause, cancellation and rejection branches. The service rejects direct activation, checks `spotlight.campaign.manage`, verifies that the selected entity belongs to the current identity, and confirms the latest canonical profile is published, active and verified.

The prototype application has no production session or database package. `server-auth.ts` therefore provides a signed, HTTP-only development bridge for the existing local prototype session; its bootstrap route is disabled in production. Replace that bridge with the platform session/membership adapter before deployment. `SpotlightRepository` is the persistence port; the included process-memory adapter is deliberately non-durable and must be replaced with a transactional database adapter in production. Its contract already isolates campaign, payment, event, unique payment-ID and webhook-idempotency operations.

## Geography and serving

Geo targets use normalized country/state/district/city IDs. `matchesSpotlightGeoTarget` matches exact city, district containment or state containment using the viewer's broad discovery location. It never consumes or records precise patient GPS or medical data. Serving requires active dates, paid status, profile eligibility, placement compatibility and geo match. Ranking combines configured plan weight, geo specificity, simple pacing and fair delivery ordering. Sponsored inventory remains separate from organic results and is always labelled `SPOTLIGHT · SPONSORED`.

Ambulance campaigns are normal-discovery placements only. The module is not imported by SOS or emergency dispatch ranking.

## Razorpay Test Mode

Configure `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, and a strong `SURECURE_SESSION_HMAC_SECRET`. The server creates Orders from the stored plan price. Standard Checkout receives only the public key, server order ID and safe prefill data. Its callback is sent to the verification endpoint; the server verifies the signature using the stored order ID, fetches captured payment status, and atomically marks the payment paid and activates the still-eligible campaign. Missing credentials block checkout; there is no mock-success path.

Configure the Razorpay dashboard webhook to `POST /api/v1/payments/razorpay/webhook`. The route reads the raw body before JSON parsing, verifies `X-Razorpay-Signature`, and deduplicates `x-razorpay-event-id`. Browser verification gives immediate UX; the webhook reconciles payments if the browser closes.

For live migration, replace Test Mode keys, configure the production webhook URL/secret, install a durable repository adapter and production session adapter, run ownership/payment/webhook integration tests, and verify Razorpay capture/refund policy. Never expose either secret to client code.

## APIs

- `GET /api/v1/spotlight/plans`
- `GET|POST /api/v1/spotlight/campaigns`
- `POST /api/v1/spotlight/campaigns/:id/create-payment`
- `POST /api/v1/spotlight/payments/verify`
- `GET /api/v1/spotlight/placements/:placement`
- `POST /api/v1/spotlight/events`
- `POST /api/v1/payments/razorpay/webhook`

Viewability events require a caller-generated, time-windowed dedupe token; the repository rejects duplicate tokens. Event payloads contain only campaign, placement, broad geography and viewer role.
