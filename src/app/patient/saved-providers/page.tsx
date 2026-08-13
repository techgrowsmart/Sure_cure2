"use client";

import { demoData } from "@/data/demo";
import { Stethoscope, Building2, TestTube, MapPin, Clock, BookmarkCheck, Star } from "lucide-react";
import Rating from "@/components/shared/Rating";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import EmptyState from "@/components/shared/EmptyState";
import Avatar from "@/components/shared/Avatar";
import { getPatientProviderProfileRouteById } from "@/lib/routes/providers";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import { useSavedProviders } from "@/lib/use-saved-providers";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";

function formatDistance(m?: number) {
  if (m === undefined) return undefined;
  return m < 1 ? `${Math.round(m * 1000)} m` : `${m.toFixed(1)} km`;
}

export default function SavedProvidersPage() {
  const { savedItems, isSaved, toggleSaved } = useSavedProviders();
  const { location } = usePatientLocation();
  const savedDoctors = demoData.doctors.filter((doctor) => isSaved("doctor", doctor.id));
  const savedFacilities = demoData.hospitals.filter((facility) => isSaved("facility", facility.id));
  const hasSavedItems = savedItems.size > 0 && (savedDoctors.length > 0 || savedFacilities.length > 0);

  return (
    <div className="p-6">
      <PageHeader title="Saved Providers" description="Your bookmarked healthcare providers and facilities" />

      {!hasSavedItems ? (
        <EmptyState
          icon={<BookmarkCheck className="w-16 h-16" />}
          title="No saved providers yet"
          description="Save doctors, hospitals, clinics, or labs to quickly access them later"
          action={<Button variant="primary" href="/patient/doctors">Browse Providers</Button>}
        />
      ) : (
        <div className="space-y-8">
          {savedDoctors.length > 0 && (
            <section>
              <h2 className="mb-4 text-[18px] font-semibold text-[#141716]">Care Professionals</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {savedDoctors.map((doctor) => (
                  <div key={doctor.id} className="rounded-[12px] border border-[#C8CAC5] bg-white p-5 hover:shadow-md hover:border-[#173F38] transition-all group">
                    <div className="mb-4 flex items-start gap-4">
                      <Avatar src={doctor.image} name={doctor.name} size="lg" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-[16px] font-bold text-[#141716] truncate group-hover:text-[#173F38] transition-colors">{doctor.name}</h3>
                            <p className="text-[13px] text-[#173F38] font-medium">{doctor.specialty}</p>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => toggleSaved("doctor", doctor.id, doctor.name)} 
                            aria-label={`Remove ${doctor.name}`} 
                            className="text-[#173F38] hover:text-[#C93635] transition-colors"
                          >
                            <BookmarkCheck className="h-[20px] w-[20px] fill-current" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 py-3 border-y border-[#F0EFEA] mb-4">
                      <Rating rating={doctor.rating} reviewCount={doctor.reviewCount} size="sm" />
                      <div className="flex items-center gap-1.5 text-[12px] text-[#68645C]">
                        <Star className="w-[14px] h-[14px] fill-yellow-400 text-yellow-400" />
                        <span>Top Rated</span>
                      </div>
                    </div>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2.5 text-[13px] text-[#57544E]">
                        <MapPin className="h-[15px] w-[15px] text-[#68645C]" />
                        <span>
                          {doctor.location ?? "Siliguri"}
                          {doctor.latitude && doctor.longitude && (
                            <span className="text-[#173F38]"> · {formatDistance(distanceInKm(location, { latitude: doctor.latitude, longitude: doctor.longitude }))}</span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#173F38]">
                        <Clock className="h-[15px] w-[15px]" />
                        <span>{doctor.availability}</span>
                      </div>
                    </div>
                    <Button variant="primary" size="md" href={getPatientProviderProfileRouteById(doctor.id, "saved-providers")} className="w-full">View and Book</Button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedFacilities.length > 0 && (
            <section>
              <h2 className="mb-4 text-[18px] font-semibold text-[#141716]">Hospitals, Clinics & Labs</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {savedFacilities.map((facility) => {
                  const isLab = facility.type === "laboratory" || facility.type === "diagnostic-center";
                  const FacilityIcon = isLab ? TestTube : Building2;
                  return (
                    <div key={facility.id} className="rounded-[12px] border border-[#C8CAC5] bg-white p-5 hover:shadow-md hover:border-[#173F38] transition-all group">
                      <div className="mb-4 flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[#DCE9E6] border border-[#173F38]/10 group-hover:border-[#173F38]/30 transition-colors">
                          <FacilityIcon className="h-6 w-6 text-[#173F38]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-[16px] font-bold text-[#141716] truncate group-hover:text-[#173F38] transition-colors">{facility.name}</h3>
                              <p className="text-[13px] capitalize text-[#173F38] font-medium">{facility.type.replace("-", " ")}</p>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => toggleSaved("facility", facility.id, facility.name)} 
                              aria-label={`Remove ${facility.name}`} 
                              className="text-[#173F38] hover:text-[#C93635] transition-colors"
                            >
                              <BookmarkCheck className="h-[20px] w-[20px] fill-current" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 py-3 border-y border-[#F0EFEA] mb-4">
                        <Rating rating={facility.rating} reviewCount={facility.reviewCount} size="sm" />
                        {facility.verified && (
                          <div className="flex items-center gap-1 text-[11px] font-bold text-[#173F38] uppercase tracking-wider">
                            Verified
                          </div>
                        )}
                      </div>
                      <div className="mb-6 space-y-2">
                        <div className="flex items-center gap-2.5 text-[13px] text-[#57544E]">
                          <MapPin className="h-[15px] w-[15px] text-[#68645C]" />
                          <span className="truncate">{facility.address || facility.location}</span>
                          {facility.latitude && facility.longitude && (
                            <span className="text-[#173F38]"> · {formatDistance(distanceInKm(location, { latitude: facility.latitude, longitude: facility.longitude }))}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2.5 text-[13px] text-[#57544E]">
                          <Clock className="h-[15px] w-[15px] text-[#68645C]" />
                          <span>{facility.open24Hours ? "Open 24/7" : "Open now"}</span>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button variant="primary" size="md" href={getPatientProviderProfileRouteById(facility.id, "saved-providers")} className="flex-1">View and Book</Button>
                        <WhatsAppConnectButton contact={facility.whatsappContact} providerId={facility.id} providerName={facility.name} providerType={facility.type} source="saved_providers" variant="icon" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
