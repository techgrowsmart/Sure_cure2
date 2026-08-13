# Medical Representative workspace

The workspace exposes Dashboard, Healthcare Contacts, Products, Visits, Follow-ups, Activity, Spotlight and Settings.

Visit completion/cancellation and follow-up completion use the shared operational state in `src/lib/medical-representative/state.ts`. Changes propagate between Dashboard, Visits, Follow-ups and Activity and survive refreshes in the current authenticated prototype. Activity is derived from completed operational records instead of a fabricated timeline.

Search and category/status filters operate on the displayed datasets. Directions opens an encoded Google Maps search for the visit organization. Controls requiring unavailable services—contact creation, sample ordering, feedback, rescheduling, profile editing and demo-role switching—are intentionally not rendered.

The repository has no production Medical Representative database or server-authentication adapter. Before multi-device production deployment, replace browser persistence with authenticated repository/API mutations. The state boundary is centralized so the workspace screens do not need to be recreated.
