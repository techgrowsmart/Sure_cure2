"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, ChevronRight, Sparkles } from "lucide-react";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { demoData } from "@/data/demo";
import Rating from "@/components/shared/Rating";
import Avatar from "@/components/shared/Avatar";
import DashboardDoodles from "@/components/patient/dashboard/DashboardDoodles";
import HealthcareCategoryCarousel from "@/components/patient/dashboard/HealthcareCategoryCarousel";
import SpotlightCarousel from "@/components/spotlight/SpotlightCarousel";
import SpotlightDoctorCard from "@/components/spotlight/SpotlightDoctorCard";
import SpotlightVendorCard from "@/components/spotlight/SpotlightVendorCard";
import SpotlightVeterinarianCard from "@/components/spotlight/SpotlightVeterinarianCard";
import { getActiveDoctorSpotlights, getActiveVendorSpotlights, getActiveVeterinarianSpotlights } from "@/lib/spotlight/selectors";
import GlobalAdvertisementSlot from "@/components/advertising/GlobalAdvertisementSlot";
import { getPatientProviderProfileRouteById, getPatientFacilityProfileRouteById } from "@/lib/routes/providers";

export default function PatientDashboard() {
  const nearbyHospitals = demoData.hospitals.filter((facility) => facility.type === "hospital").slice(0, 3);
  const topDoctors = demoData.doctors.slice(0, 4);
  const hospitalCount = demoData.hospitals.filter((facility) => facility.type === "hospital").length;
  const labCount = demoData.hospitals.filter((facility) => facility.type === "laboratory" || facility.type === "diagnostic-center").length;
  const categories: { id: string; name: string; icon: string; count: number; href: string }[] = [
    { id: "doctors", name: "Doctors", icon: "stethoscope", count: demoData.doctors.length, href: "/patient/doctors" },
    { id: "hospitals", name: "Hospitals", icon: "building", count: hospitalCount, href: "/patient/hospitals" },
    { id: "diagnostics", name: "Diagnostics", icon: "flask", count: labCount, href: "/patient/labs" },
    { id: "pharmacies", name: "Pharmacy", icon: "pill", count: demoData.pharmacies.length, href: "/patient/pharmacy" },
    { id: "blood-banks", name: "Blood Banks", icon: "droplets", count: demoData.bloodBanks.length, href: "/patient/blood-banks" },
    { id: "veterinary", name: "Veterinary", icon: "paw", count: demoData.veterinary.length, href: "/patient/veterinary" },
    { id: "pet-care", name: "Pet Care", icon: "store", count: demoData.petCare.length, href: "/patient/pet-care" },
    { id: "ambulance", name: "Ambulance", icon: "ambulance", count: demoData.ambulance.providers.length, href: "/patient/nearby" },
  ];

  const { location } = usePatientLocation();
  const spotlightContext = { location: { city: location.city ?? "Siliguri", state: location.state ?? "West Bengal" } };
  const doctorSpotlights = getActiveDoctorSpotlights(spotlightContext);
  const vendorSpotlights = getActiveVendorSpotlights(spotlightContext);
  const hospitalSpotlights = vendorSpotlights.filter((v) => ["hospital", "clinic"].includes(v.type));
  const labSpotlights = vendorSpotlights.filter((v) => ["laboratory", "diagnostic-center"].includes(v.type));
  const bloodBankSpotlights = vendorSpotlights.filter((v) => v.type === "blood-bank");
  const pharmacySpotlights = vendorSpotlights.filter((v) => v.type === "retail-pharmacy");
  const petCareSpotlights = vendorSpotlights.filter((v) => v.type === "pet-shop");
  const veterinarianSpotlights = getActiveVeterinarianSpotlights(spotlightContext);

  return (
    <div className="relative min-h-full overflow-hidden p-5 sm:p-6">
      <DashboardDoodles />
      <div className="relative z-[1]">
      {/* Healthcare Categories */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-semibold text-[#141716]">Healthcare Categories</h2>
          <Link href="/patient/categories" className="text-[13px] text-[#173F38] hover:underline flex items-center gap-1">
            View All <ChevronRight className="w-[14px] h-[14px]" />
          </Link>
        </div>
        <HealthcareCategoryCarousel categories={categories} />
      </section>

      {/* Doctor Spotlight */}
      {doctorSpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Doctor Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Doctor Spotlight</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Featured verified professionals</span>
          </div>
          <SpotlightCarousel direction="right" duration={50} ariaLabel="Doctor Spotlight" className="-mx-2">
            {doctorSpotlights.map((doctor) => (
              <SpotlightDoctorCard key={doctor.subscriptionId} doctor={doctor} />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="healthcare" slotIndex={0} />
        </>
      )}

      {/* Hospital Spotlight */}
      {hospitalSpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Hospital Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Hospital Spotlight</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Featured verified hospitals</span>
          </div>
          <SpotlightCarousel direction="left" duration={55} ariaLabel="Hospital Spotlight" className="-mx-2">
            {hospitalSpotlights.map((vendor) => (
              <SpotlightVendorCard key={vendor.subscriptionId} vendor={vendor} />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="healthcare" slotIndex={1} />
        </>
      )}

      {/* Lab & Diagnostic Spotlight */}
      {labSpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Lab & Diagnostic Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Lab & Diagnostic Spotlight</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Featured verified labs</span>
          </div>
          <SpotlightCarousel direction="right" duration={52} ariaLabel="Lab & Diagnostic Spotlight" className="-mx-2">
            {labSpotlights.map((vendor) => (
              <SpotlightVendorCard key={vendor.subscriptionId} vendor={vendor} />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="diagnostics" slotIndex={2} />
        </>
      )}

      {/* Blood Bank Spotlight */}
      {bloodBankSpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Blood Bank Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Blood Bank Spotlight</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Verified blood banks</span>
          </div>
          <SpotlightCarousel direction="left" duration={58} ariaLabel="Blood Bank Spotlight" className="-mx-2">
            {bloodBankSpotlights.map((vendor) => (
              <SpotlightVendorCard key={vendor.subscriptionId} vendor={vendor} />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="healthcare" slotIndex={3} />
        </>
      )}

      {/* Veterinary Spotlight */}
      {veterinarianSpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Veterinary Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Veterinary Spotlight</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Featured verified veterinarians</span>
          </div>
          <SpotlightCarousel direction="right" duration={56} ariaLabel="Veterinary Spotlight" className="-mx-2">
            {veterinarianSpotlights.map((vet) => (
              <SpotlightVeterinarianCard key={vet.subscriptionId} vet={vet} />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="pet-care" slotIndex={4} />
        </>
      )}

      {/* Pharmacy Spotlight */}
      {pharmacySpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Pharmacy Spotlight">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Pharmacy Spotlight</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Featured verified pharmacies</span>
          </div>
          <SpotlightCarousel direction="left" duration={54} ariaLabel="Pharmacy Spotlight" className="-mx-2">
            {pharmacySpotlights.map((vendor) => (
              <SpotlightVendorCard key={vendor.subscriptionId} vendor={vendor} />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="pharmacy" slotIndex={5} />
        </>
      )}

      {/* Pet Care */}
      {petCareSpotlights.length > 0 && (
        <>
        <section className="mb-8" aria-label="Pet Care">
          <div className="mb-3 flex items-center gap-2">
            <h2 className="text-[18px] font-semibold text-[#141716]">Pet Care</h2>
            <Sparkles className="h-4 w-4 text-[#8A7B50]" />
            <span className="ml-2 text-[12px] text-[#68645C]">Pet shops, grooming, pharmacies and care services</span>
            <Link href="/patient/pet-care" className="ml-auto inline-flex items-center gap-1 text-[12px] font-semibold text-[#173F38] hover:underline">
              View All <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <SpotlightCarousel direction="right" duration={60} ariaLabel="Pet Care" className="-mx-2">
            {petCareSpotlights.map((vendor) => (
              <SpotlightVendorCard
                key={vendor.subscriptionId}
                vendor={vendor}
                hrefOverride="/patient/pet-care"
                actionLabel="Connect"
              />
            ))}
          </SpotlightCarousel>
        </section>
        <GlobalAdvertisementSlot placement="home-spotlight" categoryTag="pet-care" slotIndex={6} />
        </>
      )}

      {/* Nearby Hospitals */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-semibold text-[#141716]">Nearby Hospitals</h2>
          <Link href="/patient/hospitals" className="text-[13px] text-[#173F38] hover:underline flex items-center gap-1">
            View All <ChevronRight className="w-[14px] h-[14px]" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {nearbyHospitals.map((hospital) => (
            <Link
              key={hospital.id}
              href={getPatientFacilityProfileRouteById(hospital.id, "hospitals")}
              className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-sm hover:border-[#173F38] transition-all group"
            >
              <div className="relative h-[140px] w-full bg-[#E9E4DA]">
                <Image
                  src={hospital.image || "/demo/facilities/hospitals/fallback.jpg"}
                  alt={hospital.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                {hospital.emergencyAvailable && (
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-[#C93635] text-white text-[10px] font-bold rounded uppercase tracking-wider">
                      Emergency
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-[#141716] text-[15px] mb-0.5">{hospital.name}</h3>
                    <div className="flex items-center gap-1 text-[12px] text-[#57544E]">
                      <MapPin className="w-[12px] h-[12px]" />
                      <span>{hospital.distance} • {hospital.location}</span>
                    </div>
                  </div>
                </div>
                <Rating rating={hospital.rating} reviewCount={hospital.reviewCount} size="sm" />
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {hospital.specialties.slice(0, 2).map((specialty) => (
                    <span key={specialty} className="text-[11px] text-[#173F38] bg-[#DCE9E6] px-2 py-0.5 rounded font-medium">
                      {specialty}
                    </span>
                  ))}
                  {hospital.specialties.length > 2 && (
                    <span className="text-[11px] text-[#68645C] bg-[#F8F7F3] px-2 py-0.5 rounded">
                      +{hospital.specialties.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Providers */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[18px] font-semibold text-[#141716]">Top Care Providers</h2>
          <Link href="/patient/doctors" className="text-[13px] text-[#173F38] hover:underline flex items-center gap-1">
            View All <ChevronRight className="w-[14px] h-[14px]" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {topDoctors.map((doctor) => (
            <Link
              key={doctor.id}
              href={getPatientProviderProfileRouteById(doctor.id, "dashboard")}
              className="bg-white rounded-[12px] border border-[#C8CAC5] p-5 hover:shadow-sm hover:border-[#173F38] transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <Avatar src={doctor.image} name={doctor.name} size="md" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#141716] text-[14px] truncate">{doctor.name}</h3>
                  <p className="text-[12px] text-[#57544E] truncate">{doctor.specialty}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} size="sm" />
                <div className="flex items-center gap-2 text-[12px]">
                  <Clock className="w-[13px] h-[13px] text-[#68645C]" />
                  <span className="text-[#57544E] font-medium">{doctor.availability}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E9E4DA] flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#173F38]">₹{doctor.consultationFee}</span>
                <span className="text-[11px] text-[#68645C] font-medium uppercase tracking-wider">Book Now</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      </div>
    </div>
  );
}
