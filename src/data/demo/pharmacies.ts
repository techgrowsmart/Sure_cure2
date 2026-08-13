export interface DemoPharmacy {
  id: string;
  name: string;
  typeId: string;
  image: string;
  address: string;
  city: string;
  open24Hours: boolean;
  phone: string;
  services: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  distance?: string;
  mapQuery: string;
  latitude: number;
  longitude: number;
  dataOrigin?: "real-local-listing" | "synthetic-demo";
  whatsappContact?: import("@/types/contact").WhatsAppContact;
}

export const pharmacies: DemoPharmacy[] = [
  {
    id: "sil-pharmacy-001",
    name: "Apollo Pharmacy — Sevoke Road",
    typeId: "retail-pharmacy",
    image: "/demo/facilities/pharmacies/wellness-meds-exterior.jpg",
    address: "175 Unity Building, Sevoke Road, 2nd Mile, Siliguri, West Bengal 734001",
    city: "Siliguri",
    open24Hours: false,
    phone: "",
    services: ["prescription-medicines", "otc-products", "home-delivery"],
    rating: 4.5,
    reviewCount: 120,
    verified: true,
    mapQuery: "Apollo Pharmacy Sevoke Road Siliguri",
    latitude: 26.726693,
    longitude: 88.430171,
  },
  {
    id: "sil-pharmacy-002",
    name: "Dhanwantari Medical Store",
    typeId: "retail-pharmacy",
    image: "/demo/facilities/pharmacies/fallback.jpg",
    address: "Hakimpara, Siliguri, West Bengal 734001",
    city: "Siliguri",
    open24Hours: true,
    phone: "",
    services: ["prescription-medicines", "emergency-medicines", "surgical-goods"],
    rating: 4.3,
    reviewCount: 85,
    verified: true,
    mapQuery: "Dhanwantari Medical Store Siliguri",
    latitude: 26.717211,
    longitude: 88.432799,
  },
  {
    id: "demo-pharmacy-001",
    name: "SureCure Demo Wellness Pharmacy",
    typeId: "retail-pharmacy",
    image: "/demo/facilities/pharmacies/wellness-meds-exterior.jpg",
    address: "Sevoke Road, Siliguri, West Bengal 734001",
    city: "Siliguri",
    open24Hours: false,
    phone: "+91 90070 41001",
    services: ["prescription-medicines", "otc-products", "home-delivery"],
    rating: 4.6,
    reviewCount: 48,
    verified: false,
    mapQuery: "Sevoke Road Siliguri",
    latitude: 26.724,
    longitude: 88.428,
    dataOrigin: "synthetic-demo",
    whatsappContact: { whatsappNumber: "+91 90070 41001", whatsappVerified: false, whatsappBusiness: true, patientContactEnabled: true },
  },
];
