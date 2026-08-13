"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import { distanceInKm } from "@/lib/geo";
import {
  doctorSystems,
  getDoctorSpecialties,
  getDoctorSpecialtyLabel,
  getDoctorSystems,
} from "@/data/medical-categories";
import DoctorFilterBar, {
  type ConsultationMode,
  type DoctorFilterState,
} from "@/components/doctors/DoctorFilterBar";
import { getActiveDoctorSpotlights } from "@/lib/spotlight/selectors";
import SpotlightCarousel from "@/components/spotlight/SpotlightCarousel";
import SpotlightDoctorCard from "@/components/spotlight/SpotlightDoctorCard";
import DoctorMarketplaceCard from "@/components/marketplace/DoctorMarketplaceCard";
import Button from "@/components/shared/Button";
import Dialog from "@/components/shared/Dialog";
import type { DemoDoctor } from "@/data/demo/doctors";
import MarketplaceAdGrid from "@/components/advertising/MarketplaceAdGrid";
import { bookAppointment } from "@/services/patient/appointments";
import { getSession } from "@/lib/prototype-auth";
import type { PatientAppointmentVisitMode } from "@/types/patient";

function parseNumber(value: string | null) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function filtersFromParams(
  params: URLSearchParams,
  preselectedSystem?: string,
  preselectedSpecialty?: string,
): DoctorFilterState {
  const consultationModes = params.get("consultation")?.split(",").filter(
    (mode): mode is ConsultationMode => ["in-person", "video", "home-visit"].includes(mode),
  ) ?? [];
  if (params.get("videoConsult") === "1" && !consultationModes.includes("video")) consultationModes.push("video");
  if (params.get("homeVisit") === "1" && !consultationModes.includes("home-visit")) consultationModes.push("home-visit");

  return {
    medicalSystemId: params.get("system") ?? preselectedSystem,
    specialtyId: params.get("specialty")?.split(",")[0] ?? preselectedSpecialty,
    availability: (params.get("availability") as DoctorFilterState["availability"]) ?? undefined,
    distanceKm: parseNumber(params.get("distance")),
    minimumRating: parseNumber(params.get("rating")),
    consultationModes,
  };
}

function filtersToUrl(filters: DoctorFilterState) {
  const params = new URLSearchParams();
  if (filters.medicalSystemId) params.set("system", filters.medicalSystemId);
  if (filters.specialtyId) params.set("specialty", filters.specialtyId);
  if (filters.availability) params.set("availability", filters.availability);
  if (filters.distanceKm) params.set("distance", String(filters.distanceKm));
  if (filters.minimumRating) params.set("rating", String(filters.minimumRating));
  if (filters.consultationModes?.length) params.set("consultation", filters.consultationModes.join(","));
  const query = params.toString();
  return query ? `/patient/doctors?${query}` : "/patient/doctors";
}

function getCalculatedDistance(patientLocation: { latitude: number; longitude: number }, doctor: DemoDoctor) {
  if (!doctor.latitude || !doctor.longitude) return undefined;
  return distanceInKm(patientLocation, { latitude: doctor.latitude, longitude: doctor.longitude });
}

function matchesAvailability(slot: string | undefined, availability: DoctorFilterState["availability"]) {
  if (!availability) return true;
  const normalized = slot?.toLowerCase() ?? "";
  if (availability === "today") return normalized.includes("today");
  if (availability === "tomorrow") return normalized.includes("tomorrow");
  return normalized.includes("today") || normalized.includes("tomorrow") || normalized.includes("24h") || normalized.includes("24 hour");
}

function matchesConsultation(doctor: DemoDoctor, modes: ConsultationMode[] | undefined) {
  if (!modes?.length) return true;
  const available = doctor.consultationModes.map(mode => mode.toLowerCase());
  return modes.every(mode => {
    if (mode === "video") return available.some(item => item.includes("video"));
    if (mode === "home-visit") return available.some(item => item.includes("home"));
    return available.some(item => item.includes("person"));
  });
}

function applyFilters(doctors: DemoDoctor[], filters: DoctorFilterState, patientLocation: { latitude: number; longitude: number }) {
  return doctors.filter(doctor =>
    (!filters.medicalSystemId || doctor.medicalSystemId === filters.medicalSystemId) &&
    (!filters.specialtyId || doctor.specializationId === filters.specialtyId) &&
    matchesAvailability(doctor.nextAvailableSlot, filters.availability) &&
    (!filters.distanceKm || (getCalculatedDistance(patientLocation, doctor) ?? Infinity) <= filters.distanceKm) &&
    (!filters.minimumRating || doctor.rating >= filters.minimumRating) &&
    matchesConsultation(doctor, filters.consultationModes)
  ).sort((a, b) => (getCalculatedDistance(patientLocation, a) ?? Infinity) - (getCalculatedDistance(patientLocation, b) ?? Infinity));
}

export default function DoctorsPageClient({
  doctors,
  preselectedSystem,
  preselectedSpecialty,
}: {
  doctors: DemoDoctor[];
  preselectedSystem?: string;
  preselectedSpecialty?: string;
  preselectedCategoryIds?: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [bookingId, setBookingId] = useState<string>();
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("09:00");
  const [bookingMode, setBookingMode] = useState<PatientAppointmentVisitMode>("in-person");
  const [booking, setBooking] = useState(false);
  const { location } = usePatientLocation();
  const filters = useMemo(
    () => filtersFromParams(searchParams, preselectedSystem, preselectedSpecialty),
    [searchParams, preselectedSystem, preselectedSpecialty],
  );
  const spotlightContext = { location: { city: location.city ?? "Siliguri", state: location.state ?? "West Bengal" } };
  const filteredDoctors = useMemo(() => applyFilters(doctors, filters, location), [doctors, filters, location]);
  const spotlights = useMemo(() => {
    const paid = getActiveDoctorSpotlights(spotlightContext);
    return paid.filter(doctor =>
      (!filters.medicalSystemId || doctor.medicalSystemId === filters.medicalSystemId) &&
      (!filters.specialtyId || doctor.specializationId === filters.specialtyId)
    );
  }, [filters.medicalSystemId, filters.specialtyId, spotlightContext]);

  const system = doctorSystems.find(item => item.id === filters.medicalSystemId);
  const specialtyLabel = filters.specialtyId
    ? getDoctorSpecialtyLabel(filters.medicalSystemId ?? "", filters.specialtyId)
    : undefined;
  const popularSpecialties = useMemo(() => {
    const sourceSystem = filters.medicalSystemId ?? "allopathic";
    const preferred = ["general-physician", "cardiology", "dermatology", "pediatric-medicine", "orthopedic-surgery", "obstetrics-gynecology"];
    const specialties = getDoctorSpecialties(sourceSystem);
    const priority = (id: string) => {
      const index = preferred.indexOf(id);
      return index === -1 ? preferred.length : index;
    };
    return [...specialties].sort((a, b) => priority(a.id) - priority(b.id)).slice(0, 8);
  }, [filters.medicalSystemId]);

  const onFiltersChange = (next: DoctorFilterState) => router.replace(filtersToUrl(next), { scroll: false });
  const resultsTitle = specialtyLabel ? `${specialtyLabel} Specialists Near You` : "Doctors Near You";
  const spotlightTitle = specialtyLabel ? `${specialtyLabel} Spotlight` : "Doctor Spotlight";
  const confirmBooking = async () => {
    const doctor = doctors.find(item => item.id === bookingId);
    if (!doctor || !bookingDate) return;
    setBooking(true);
    try {
      await bookAppointment({ patientId: getSession()?.email ?? "patient-demo", providerId: doctor.id, providerName: doctor.name, specialty: doctor.specialty, facilityName: doctor.facility, scheduledStart: new Date(`${bookingDate}T${bookingTime}`).toISOString(), visitMode: bookingMode });
      setBookingId(undefined); setBookingDate("");
      window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "Appointment request saved. Track it from Appointments." }));
    } catch {
      window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "We could not save the appointment. Please try again." }));
    } finally { setBooking(false); }
  };

  return (
    <div className="min-w-0 overflow-x-clip p-4 sm:p-5 lg:p-6">
      {(preselectedSystem || preselectedSpecialty) && (
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-[12px] text-[#77736C]">
          <Link href="/patient/doctors" className="font-medium text-[#315D54] hover:underline">Doctors</Link>
          {system && <><ChevronRight className="h-3.5 w-3.5" /><Link href={`/patient/doctors/${system.id}`} className="font-medium text-[#315D54] hover:underline">{system.label}</Link></>}
          {specialtyLabel && <><ChevronRight className="h-3.5 w-3.5" /><span aria-current="page" className="text-[#343735]">{specialtyLabel}</span></>}
        </nav>
      )}

      <section className="mb-5 min-w-0" aria-labelledby="doctor-spotlight-title">
        <div className="mb-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h1 id="doctor-spotlight-title" className="text-[18px] font-semibold text-[#141716]">{spotlightTitle}</h1>
          <span className="text-[12px] text-[#68645C]">Featured verified professionals</span>
        </div>
        {spotlights.length > 0 ? (
          <SpotlightCarousel direction="left" duration={50} ariaLabel={spotlightTitle} gap={18}>
            {spotlights.map(doctor => <SpotlightDoctorCard key={doctor.subscriptionId} doctor={doctor} onBookAction={setBookingId} />)}
          </SpotlightCarousel>
        ) : (
          <div className="rounded-[14px] border border-[#E9E4DA] bg-[#FFFDF9] px-4 py-3 text-[13px] text-[#68645C]">No sponsored doctors are currently available for this selection.</div>
        )}
      </section>

      <section className="mb-5" aria-label="Filter doctors">
        <DoctorFilterBar filters={filters} onChange={onFiltersChange} resultCount={filteredDoctors.length} />
      </section>

      <section className="mb-8" aria-labelledby="doctor-results-title">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div><h2 id="doctor-results-title" className="text-[18px] font-semibold text-[#141716]">{resultsTitle}</h2><p className="mt-0.5 text-[12px] text-[#77736C]">{filteredDoctors.length} {filteredDoctors.length === 1 ? "doctor" : "doctors"} found</p></div>
          {(filters.medicalSystemId || filters.specialtyId) && <Link href="/patient/doctors" className="text-[12px] font-semibold text-[#315D54] hover:underline">View all doctors</Link>}
        </div>
        {filteredDoctors.length > 0 ? (
          <MarketplaceAdGrid items={filteredDoctors} getKey={doctor => doctor.id} categoryTag="healthcare" renderItem={doctor => <DoctorMarketplaceCard doctor={doctor} onBook={setBookingId} />} />
        ) : (
          <div className="rounded-[16px] border border-[#E9E4DA] bg-[#FFFDF9] px-6 py-10 text-center"><h3 className="text-[15px] font-semibold text-[#141716]">No doctors match these filters.</h3><p className="mt-1 text-[13px] text-[#77736C]">Try another specialty or increase your distance.</p><Button variant="outline" size="sm" className="mt-4" onClick={() => onFiltersChange({})}>Clear Filters</Button></div>
        )}
      </section>

      <section className="mb-4" aria-labelledby="popular-specialties-title">
        <div className="mb-3 flex items-baseline gap-2"><h2 id="popular-specialties-title" className="text-[16px] font-semibold text-[#141716]">{filters.medicalSystemId ? "Related Specialties" : "Popular Specialties"}</h2>{system && <span className="text-[12px] text-[#77736C]">in {system.label}</span>}</div>
        <div className="flex flex-wrap gap-2">
          {popularSpecialties.map(specialty => <button key={specialty.id} type="button" onClick={() => onFiltersChange({ ...filters, specialtyId: specialty.id })} className="h-8 rounded-full border border-[#D8D6CF] bg-[#FFFDF9] px-3 text-[12px] font-medium text-[#4E524F] transition-colors hover:border-[#77958E] hover:text-[#173F38]">{specialty.label}</button>)}
        </div>
        {!filters.medicalSystemId && <p className="mt-4 text-[11px] text-[#8A8780]">Explore every medical system from the compact filter above: {getDoctorSystems().map(item => item.label).join(" · ")}</p>}
      </section>

      <Dialog isOpen={Boolean(bookingId)} onClose={() => setBookingId(undefined)} title="Book Appointment" size="md">
        <div className="space-y-4"><div><label className="mb-2 block text-[13px] font-medium text-[#57544E]">Select Date</label><input type="date" value={bookingDate} min={new Date().toISOString().slice(0, 10)} onChange={event => setBookingDate(event.target.value)} className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4" /></div><div><label className="mb-2 block text-[13px] font-medium text-[#57544E]">Select Time</label><select value={bookingTime} onChange={event => setBookingTime(event.target.value)} className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4"><option value="09:00">9:00 AM</option><option value="10:00">10:00 AM</option><option value="14:00">2:00 PM</option><option value="16:00">4:00 PM</option></select></div><div><label className="mb-2 block text-[13px] font-medium text-[#57544E]">Visit Type</label><select value={bookingMode} onChange={event => setBookingMode(event.target.value as PatientAppointmentVisitMode)} className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4"><option value="in-person">In-person</option><option value="video">Video Consultation</option><option value="home-visit">Home Visit</option></select></div></div>
        <div className="mt-6 flex gap-3"><Button variant="outline" className="flex-1" onClick={() => setBookingId(undefined)}>Cancel</Button><Button variant="primary" className="flex-1" onClick={confirmBooking} disabled={!bookingDate || booking}>{booking ? "Saving…" : "Confirm Booking"}</Button></div>
      </Dialog>
    </div>
  );
}
