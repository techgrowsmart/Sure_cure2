```mermaid
graph TB
    subgraph CLIENT_LAYER["CLIENT LAYER (Next.js 16.3.0 + App Router + React + TypeScript)"]
        PATIENT["PATIENT WORKSPACE<br/>• Dashboard<br/>• Profile Editor<br/>• Appointments<br/>• Health Thoughts<br/>• Search Providers<br/>• SOS Emergency"]
        DOCTOR["DOCTOR WORKSPACE<br/>• Dashboard<br/>• Profile Editor<br/>• Appointments<br/>• Patients<br/>• Reports<br/>• Spotlight"]
        VENDOR["VENDOR WORKSPACE<br/>• Dashboard<br/>• Facility Editor<br/>• Departments<br/>• Services<br/>• Reviews<br/>• Spotlight"]
        AMBULANCE["AMBULANCE WORKSPACE<br/>• Dashboard<br/>• Fleet Management<br/>• Crew Management<br/>• Coverage Map<br/>• SOS Requests"]
        MEDREP["MEDREP WORKSPACE<br/>• Dashboard<br/>• Profile Editor<br/>• Contacts<br/>• Products<br/>• Visits<br/>• Follow-ups<br/>• Activity<br/>• Spotlight"]
        PUBLIC["PUBLIC PROFILE<br/>• Provider Views<br/>• Cross-role Access<br/>• Thoughts Section<br/>• WhatsApp CTA<br/>• Directions"]
    end

    subgraph SHARED_COMPONENTS["SHARED COMPONENTS LAYER"]
        APPSHELL["AppShell (Sidebar+Header)"]
        AUTHSHELL["AuthShell (Login/Register)"]
        SMARTBACK["SmartBackButton (Navigation)"]
        AVATAR["Avatar (Profile Img)"]
        WHATSAPP["WhatsAppButton (Contact CTA)"]
        PANEL["Panel (Container)"]
        BUTTON["Button (Actions)"]
        DIALOG["Dialog (Modals)"]
    end

    subgraph AUTH_LAYER["AUTHENTICATION LAYER (Dual System)"]
        PROTO_AUTH["PROTOTYPE AUTH (Development)<br/>• localStorage Session<br/>• Demo Credentials<br/>• Role Switching<br/>• loginAsRole()<br/>• /lib/prototype-auth.ts"]
        PROD_AUTH["PRODUCTION AUTH (Real)<br/>• Prisma ORM + PostgreSQL<br/>• Password Hashing (bcrypt)<br/>• Session Management<br/>• /api/auth/login<br/>• /lib/modules/auth/server.ts"]
    end

    subgraph API_LAYER["API LAYER (Next.js App Router Routes)"]
        subgraph AUTH_APIS["AUTHENTICATION APIs"]
            AUTH_LOGIN["/api/auth/login → POST<br/>Production login (Prisma)"]
            AUTH_SESSION["/api/auth/session → GET<br/>Session validation"]
            AUTH_LOGOUT["/api/auth/logout → POST<br/>Session termination"]
        end

        subgraph PROFILE_APIS["PROFILE APIs (Per Role)"]
            MEDREP_PROFILE["/api/v1/medical-representative/profile<br/>GET/PATCH → MedRep profile (JSON file store)"]
            MEDREP_MEDIA["/api/medical-representative/media<br/>POST → MedRep DP/cover upload"]
            VENDOR_FACILITY["/api/vendor/facility<br/>GET/PUT → Vendor facility (Prisma)"]
            PATIENT_PROFILE["/api/patient/profile<br/>GET/PATCH → Patient profile (Prisma)"]
            PATIENT_MEDIA["/api/profile/media<br/>POST → Patient photo upload"]
        end

        subgraph ENTITY_RESOLVER["ENTITY RESOLVER & PUBLIC PROFILE"]
            PROVIDERS["/providers/[providerId] → GET<br/>Public profile (dispatcher)<br/>• Doctor, Veterinarian, Hospital<br/>• Clinic, Lab, Pharmacy<br/>• Blood Bank, Ambulance<br/>• Pet Care, Medical Representative"]
        end

        subgraph THOUGHTS_API["THOUGHTS / HEALTH THOUGHTS"]
            THOUGHTS["/api/v1/thoughts → GET/POST<br/>Create/list thoughts"]
            THOUGHT_ID["/api/v1/thoughts/[thoughtId] → GET/PATCH/DELETE<br/>Thought CRUD"]
            THOUGHTS_FEED["/api/thoughts/feed → GET<br/>Public feed"]
            THOUGHTS_COMMENTS["/api/thoughts/comments → POST<br/>Add comment"]
            THOUGHTS_INTERACTIONS["/api/thoughts/interactions → POST<br/>Like/bookmark"]
        end

        subgraph SPOTLIGHT_API["SPOTLIGHT (Advertising Campaigns)"]
            SPOTLIGHT_CAMPAIGNS["/api/v1/spotlight/campaigns → GET/POST<br/>Campaign CRUD"]
            SPOTLIGHT_PAYMENT["/api/v1/spotlight/campaigns/[id]/create-payment → POST<br/>Razorpay payment"]
            SPOTLIGHT_VERIFY["/api/v1/spotlight/payments/verify → POST<br/>Payment verification"]
            SPOTLIGHT_PLANS["/api/v1/spotlight/plans → GET<br/>Pricing plans"]
            SPOTLIGHT_PLACEMENTS["/api/v1/spotlight/placements/[placement] → GET<br/>Ad placement"]
            SPOTLIGHT_SESSION["/api/v1/spotlight/session/bootstrap → GET<br/>Session init"]
        end

        subgraph SOS_API["SOS / EMERGENCY"]
            SOS_REQUESTS["/api/sos/requests → POST<br/>Create SOS request"]
            SOS_REQUEST_ID["/api/sos/requests/[requestId] → GET/PATCH<br/>Request status/transition"]
        end

        subgraph SEARCH_API["SEARCH"]
            SEARCH["/api/search → GET<br/>Global search<br/>• Hospitals, Labs, Doctors<br/>• Vets, Blood Banks, Pharmacies<br/>• Ambulance, Pet Care"]
        end

        subgraph MEDIA_API["MEDIA UPLOAD"]
            VENDOR_MEDIA["/api/vendor/media → POST<br/>Vendor media (logo, cover, gallery)"]
            MEDREP_MEDIA_API["/api/medical-representative/media → POST<br/>MedRep media (DP, cover)"]
        end
    end

    subgraph DATA_LAYER["DATA LAYER"]
        subgraph PRISMA["PRISMA ORM (Production)"]
            PRISMA_DB["PostgreSQL Database<br/>• User, Organization, Membership<br/>• AmbulanceRequest, Vehicle, Crew<br/>• Thought, Comment, Interaction<br/>• SpotlightCampaign, Payment<br/>• PatientProfile, EmergencyContact"]
        end

        subgraph FILE_STORE["FILE STORE (Prototype/Demo)"]
            ENTITIES_JSON["/data/runtime/entities.json<br/>Canonical entity source"]
            MEDREP_JSON["/data/runtime/medical-representative.json<br/>MedRep profile persistence"]
            THOUGHTS_JSON["/data/runtime/thoughts.json<br/>Thoughts persistence"]
            DEMO_DATA["Seeded from /src/data/demo/"]
        end
    end

    subgraph LIBRARIES["KEY LIBRARIES & MODULES"]
        PROTO_AUTH_LIB["/lib/prototype-auth.ts<br/>Demo auth (localStorage)"]
        PROTO_USERS["/lib/prototype-users.ts<br/>Demo user registry"]
        SERVER_STORE["/lib/entities/server-store.ts<br/>Entity resolver (JSON)"]
        RESOLVER["/lib/providers/resolver.server.ts<br/>Provider record mapping"]
        MEDREP_LIB["/lib/medical-representative/<br/>MedRep profile store"]
        AUTH_SERVER["/lib/modules/auth/server.ts<br/>Production auth"]
        SPOTLIGHT_LIB["/lib/modules/spotlight/<br/>Campaign engine"]
        THOUGHTS_LIB["/lib/modules/thoughts/<br/>Thoughts system"]
        PUBLIC_FEATURES["/lib/public-features.ts<br/>Feature flags"]
        APP_SEARCH["/lib/app-search.ts<br/>Search client"]
    end

    PATIENT --> SHARED_COMPONENTS
    DOCTOR --> SHARED_COMPONENTS
    VENDOR --> SHARED_COMPONENTS
    AMBULANCE --> SHARED_COMPONENTS
    MEDREP --> SHARED_COMPONENTS
    PUBLIC --> SHARED_COMPONENTS

    SHARED_COMPONENTS --> AUTH_LAYER
    AUTH_LAYER --> API_LAYER
    API_LAYER --> DATA_LAYER
    LIBRARIES --> API_LAYER
    LIBRARIES --> DATA_LAYER

    style CLIENT_LAYER fill:#e1f5fe
    style SHARED_COMPONENTS fill:#f3e5f5
    style AUTH_LAYER fill:#fff3e0
    style API_LAYER fill:#e8f5e9
    style DATA_LAYER fill:#fce4ec
    style LIBRARIES fill:#f1f8e9
```
