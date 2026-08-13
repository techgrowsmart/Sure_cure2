import type { PetCareBusiness } from "@/types";

export const petCareBusinesses: PetCareBusiness[] = [
  {
    id: "sil-pet-001",
    type: "pet-shop",
    name: "Pink Paws",
    address: {
      line1: "Upper Ground Floor, Park Royale Apartment",
      area: "Station Feeder Road",
      city: "Siliguri",
      state: "West Bengal",
      pincode: "734005",
      full: "Upper Ground Floor, Park Royale Apartment, Station Feeder Road, Siliguri, West Bengal 734005",
    },
    services: ["pet-food", "pet-accessories"],
    source: {
      provider: "local-directory",
      lastVerifiedAt: "2026-08-08",
    },
    dataOrigin: "real-local-listing",
  },
  {
    id: "sil-pet-002",
    type: "pet-shop",
    name: "Pet Central",
    address: {
      line1: "Champasari Road, beside Radhika Bhawan",
      area: "Indrapally",
      city: "Siliguri",
      state: "West Bengal",
      pincode: "734003",
      full: "Champasari Road, beside Radhika Bhawan, Indrapally, Siliguri, West Bengal 734003",
    },
    services: ["pet-food", "pet-accessories", "bird-supplies"],
    source: {
      provider: "local-directory",
      lastVerifiedAt: "2026-08-08",
    },
    dataOrigin: "real-local-listing",
  },
  {
    id: "sil-pet-003",
    type: "pet-shop",
    name: "The Pet Shoppe",
    address: {
      line1: "Nabin Sen Road, beside veterinary hospital",
      area: "Ward 10",
      city: "Siliguri",
      state: "West Bengal",
      pincode: "734001",
      full: "Nabin Sen Road, beside veterinary hospital, Ward 10, Siliguri, West Bengal 734001",
    },
    services: ["pet-food", "pet-accessories", "small-animal-supplies"],
    source: {
      provider: "local-directory",
      lastVerifiedAt: "2026-08-08",
    },
    dataOrigin: "real-local-listing",
  },
  {
    id: "sil-pet-004",
    type: "pet-shop",
    name: "Bijoy Pet Shop / Pet Veterinary Clinic",
    address: {
      line1: "Indrapally",
      area: "Champasari",
      city: "Siliguri",
      state: "West Bengal",
      pincode: "734003",
      full: "Indrapally, Champasari, Siliguri, West Bengal 734003",
    },
    services: ["pet-food", "pet-accessories"],
    source: {
      provider: "local-directory",
      lastVerifiedAt: "2026-08-08",
    },
    dataOrigin: "real-local-listing",
  },
  {
    id: "sil-pet-005",
    type: "pet-shop",
    name: "Verma Pet Shop",
    address: {
      line1: "Indigo Apartment",
      area: "Thakur Panchanan Road, Chayan Para",
      city: "Siliguri",
      state: "West Bengal",
      pincode: "734008",
      full: "Indigo Apartment, Thakur Panchanan Road, Chayan Para, Siliguri, West Bengal 734008",
    },
    services: ["pet-food", "pet-accessories", "aquarium-supplies"],
    source: {
      provider: "local-directory",
      lastVerifiedAt: "2026-08-08",
    },
    dataOrigin: "real-local-listing",
  },
];
