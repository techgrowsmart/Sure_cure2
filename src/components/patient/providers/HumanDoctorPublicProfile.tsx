"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BadgeCheck, Bookmark, Clock, MapPin, Navigation, Phone, Star, Calendar, ShieldCheck } from "lucide-react";
import { demoData } from "@/data/demo";
import { formatAddress } from "@/lib/address";
import { getPatientProviderProfileRouteById } from "@/lib/routes/providers";
import { useSavedProviders } from "@/lib/use-saved-providers";
import { ProviderRecord } from "@/lib/providers/resolver";
import DiscoveryImage from "@/components/shared/DiscoveryImage";
import Rating from "@/components/shared/Rating";
import Button from "@/components/shared/Button";
import SmartBackButton from "@/components/shared/SmartBackButton";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import Dialog from "@/components/shared/Dialog";
import { bookAppointment } from "@/services/patient/appointments";
import { getSession } from "@/lib/prototype-auth";
import type { PatientAppointmentVisitMode } from "@/types/patient";

function getBack(from: string | undefined) {
  switch (from) {
    case "doctors":
      return { href: "/patient/doctors", label: "Back to Doctors" };
    case "saved-providers":
      return { href: "/patient/saved-providers", label: "Back to Saved Providers" };
    case "nearby":
      return { href: "/patient/nearby", label: "Back to Explore Nearby" };
    default:
      return { href: "/patient/dashboard", label: "Back" };
  }
}

function modeIconClass(mode: string) {
  if (mode.toLowerCase().includes("video")) return "Video";
  if (mode.toLowerCase().includes("home")) return "Home";
  return "In-person";
}

export default function HumanDoctorPublicProfile({ provider, from, thoughtsSection }: { provider: ProviderRecord; from?: string; thoughtsSection?: ReactNode }) {
  const back = getBack(from);
  const { isSaved, toggleSaved } = useSavedProviders();
  const saved = isSaved("doctor", provider.id);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddress(provider.address))}`;
  const [bookingOpen, setBookingOpen] = useState(false);
  const [visitType, setVisitType] = useState(provider.consultationModes?.[0] ?? "In-person");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("09:00");
  const [booking, setBooking] = useState(false);

  const confirmBooking = async () => {
    if (!bookingDate || !bookingTime) return;
    setBooking(true);
    try {
      const normalizedMode: PatientAppointmentVisitMode = visitType.toLowerCase().includes("video") ? "video" : visitType.toLowerCase().includes("home") ? "home-visit" : "in-person";
      await bookAppointment({ patientId: getSession()?.email ?? "patient-demo", providerId: provider.id, providerName: provider.name, specialty: provider.specialty ?? "Doctor consultation", facilityName: provider.clinic, scheduledStart: new Date(`${bookingDate}T${bookingTime}`).toISOString(), visitMode: normalizedMode });
      setBookingOpen(false);
      setBookingDate("");
      window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "Appointment request saved. Track it from Appointments." }));
    } catch {
      window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "We could not save the appointment. Please try again." }));
    } finally { setBooking(false); }
  };

  const relatedDoctors = demoData.doctors
    .filter((d) => d.id !== provider.id && d.specialty === provider.specialty)
    .sort((a, b) => Number(b.verified) - Number(a.verified) || b.rating - a.rating)
    .slice(0, 4);

  const expertiseTags = Array.from(new Set([provider.specialty, ...(provider.tags ?? [])])).filter(Boolean) as string[];
  const snapshot = [
    { value: `${provider.experienceYears ?? 0}+`, label: "Years Experience" },
    { value: `${provider.reviewCount ?? 0}`, label: "Patient Reviews" },
    { value: `${provider.rating ?? 0}`, label: "Rating" },
    { value: `${provider.consultationModes?.length ?? 0}`, label: "Consultation Modes" },
  ];

  return (
    <div className="w-full p-5 sm:p-6">
      <SmartBackButton label={back.label} fallbackHref={back.href} />

      {/* Doctor Identity Hero */}
      <section className="relative mt-5 overflow-hidden rounded-[24px] border border-[#DDDCD7] bg-gradient-to-br from-[#EDF5F2] via-[#F8F7F3] to-[#F5F1EB] p-6 sm:p-8">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 12px 12px, #173F38 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

        <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          <div className="relative h-[160px] w-[160px] shrink-0 overflow-hidden rounded-[20px] border-[5px] border-white bg-[#DCE9E6] shadow-[0_8px_28px_rgba(23,63,56,0.15)]">
            <DiscoveryImage
              src={provider.image ?? ""}
              entityType="doctor"
              alt={provider.name}
              width={160}
              height={160}
              className="h-[160px] w-[160px] object-cover"
              priority
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-[#141716] sm:text-[32px]">{provider.name}</h1>
              {provider.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE9E6] px-2.5 py-1 text-[10px] font-semibold text-[#173F38]">
                  <BadgeCheck className="h-3.5 w-3.5" /> Verified
                </span>
              )}
            </div>

            <p className="mt-1.5 text-[15px] font-medium text-[#173F38]">
              {provider.specialty}
              {expertiseTags.length > 1 ? ` · ${expertiseTags.slice(1).join(" · ")}` : ""}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px] text-[#57544E]">
              {provider.rating !== undefined && provider.reviewCount !== undefined && (
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-[#141716]">{provider.rating}</span>
                  <span>({provider.reviewCount} Reviews)</span>
                </div>
              )}
              {provider.experienceYears !== undefined && (
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#173F38]" /> {provider.experienceYears}+ Years Experience</span>
              )}
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[13px] text-[#57544E]">
              <MapPin className="h-4 w-4 text-[#173F38]" />
              {provider.clinic ? `${provider.clinic} · ` : ""}
              {formatAddress(provider.address)}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {expertiseTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E9E4DA] bg-white/80 px-3 py-1 text-[11px] font-medium text-[#57544E]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="primary" size="md" onClick={() => setBookingOpen(true)}>Book Appointment</Button>
              <WhatsAppConnectButton contact={provider.whatsappContact} providerId={provider.id} providerName={provider.name} providerType="doctor" source="doctor_profile" />
              <button
                type="button"
                onClick={() => toggleSaved("doctor", provider.id, provider.name)}
                className="inline-flex h-11 items-center gap-2 rounded-[11px] border border-[#C8CAC5] bg-white px-4 text-[12px] font-semibold text-[#141716] hover:border-[#173F38]"
              >
                <Bookmark className={`h-4 w-4 ${saved ? "fill-[#173F38] text-[#173F38]" : ""}`} />
                {saved ? "Saved" : "Save Profile"}
              </button>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[11px] border border-[#C8CAC5] bg-white px-4 text-[12px] font-semibold text-[#141716] hover:border-[#173F38]"
              >
                <Navigation className="h-4 w-4" /> Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-column layout */}
      <div className="mt-6 grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          {/* Professional Biography */}
          {provider.bio && provider.bio.length > 0 && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#141716]">Professional Biography</h2>
              {provider.bio.map((paragraph, i) => (
                <p key={i} className="mt-3 text-[13px] leading-6 text-[#57544E]">{paragraph}</p>
              ))}
            </section>
          )}

          {/* Professional Snapshot */}
          {snapshot.some((s) => Number(s.value) > 0) && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#141716]">Professional Snapshot</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {snapshot.map((s) => (
                  <div key={s.label} className="rounded-[14px] border border-[#E9E4DA] bg-[#FAF9F6] p-4 text-center">
                    <p className="text-[20px] font-semibold text-[#173F38]">{s.value}</p>
                    <p className="mt-1 text-[11px] text-[#57544E]">{s.label}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Specializations */}
          {expertiseTags.length > 0 && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#141716]">Specializations</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {expertiseTags.map((s) => (
                  <span key={s} className="rounded-full bg-[#DCE9E6] px-4 py-2 text-[12px] font-semibold text-[#173F38]">{s}</span>
                ))}
              </div>
            </section>
          )}

          {/* Services & Procedures */}
          {provider.services.length > 0 && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#141716]">Services &amp; Procedures</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {provider.services.map((s) => (
                  <div key={s} className="rounded-[14px] border border-[#E9E4DA] bg-[#FAF9F6] p-4 text-[13px] font-medium text-[#173F38]">
                    {s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {provider.languages && provider.languages.length > 0 && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#141716]">Languages Spoken</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {provider.languages.map((lang) => (
                  <span key={lang} className="rounded-full border border-[#E9E4DA] bg-white px-3 py-1.5 text-[12px] text-[#57544E]">{lang}</span>
                ))}
              </div>
            </section>
          )}

          {/* Practice Locations */}
          <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Practice Locations</h2>
            <div className="mt-4 rounded-[14px] border border-[#E9E4DA] bg-[#FAF9F6] p-4">
              <p className="font-semibold text-[#141716]">{provider.clinic ?? "Primary Practice"}</p>
              <p className="mt-1 text-[13px] text-[#57544E]">{formatAddress(provider.address)}</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#173F38] hover:underline"
              >
                <Navigation className="h-3.5 w-3.5" /> Directions
              </a>
            </div>
          </section>

          {/* Thoughts */}
          {thoughtsSection}

          {/* Patient Experience */}
          <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Patient Experience</h2>
            <div className="mt-4 flex items-center gap-6 rounded-[14px] border border-[#E9E4DA] bg-[#FAF9F6] p-5">
              <div>
                <p className="text-[32px] font-semibold text-[#173F38]">{provider.rating ?? 0}</p>
                <Rating rating={provider.rating ?? 0} reviewCount={provider.reviewCount ?? 0} size="sm" />
                <p className="mt-1 text-[12px] text-[#57544E]">{provider.reviewCount ?? 0} verified reviews</p>
              </div>
              <div className="flex-1 text-right">
                <p className="text-[13px] text-[#57544E]">Have you consulted {provider.name}?</p>
                <Button variant="outline" size="sm" className="mt-2">Write a Review</Button>
              </div>
            </div>
          </section>

          {/* Related Doctors */}
          {relatedDoctors.length > 0 && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
              <h2 className="text-[18px] font-semibold text-[#141716]">Other {provider.specialty ?? "Doctors"} Near You</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedDoctors.map((d) => (
                  <Link
                    key={d.id}
                    href={getPatientProviderProfileRouteById(d.id, "doctors")}
                    className="group flex gap-4 rounded-[14px] border border-[#E9E4DA] bg-[#FAF9F6] p-4 transition hover:border-[#173F38]"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#DCE9E6]">
                      <DiscoveryImage src={d.image ?? ""} entityType="doctor" alt={d.name} width={56} height={56} className="h-14 w-14 object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold text-[#141716] group-hover:text-[#173F38]">{d.name}</p>
                      <p className="text-[12px] text-[#57544E]">{d.specialty}</p>
                      <div className="mt-1 flex items-center gap-2 text-[12px] text-[#57544E]">
                        <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" /> {d.rating} · ₹{d.consultationFee}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <aside className="h-fit space-y-5 xl:sticky xl:top-[84px]">
          {/* Consultation Hub */}
          <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-5">
            <h2 className="text-[16px] font-semibold text-[#141716]">Consultation</h2>
            <div className="mt-4 space-y-3">
              {provider.consultationModes && provider.consultationModes.length > 0 ? (
                provider.consultationModes.map((mode) => (
                  <div key={mode} className="flex items-center justify-between rounded-[12px] border border-[#E9E4DA] bg-[#FAF9F6] p-3">
                    <div>
                      <p className="text-[13px] font-medium text-[#141716]">{mode}</p>
                      <p className="text-[11px] text-[#57544E]">{provider.clinic ?? "SureCure Clinic"}</p>
                    </div>
                    <p className="text-[15px] font-semibold text-[#173F38]">₹{provider.consultationFee ?? "—"}</p>
                  </div>
                ))
              ) : (
                <p className="text-[13px] text-[#57544E]">Consultation information not available.</p>
              )}
              {provider.nextAvailableSlot && (
                <div className="flex items-center gap-2 text-[13px] text-[#57544E]">
                  <Clock className="h-4 w-4 text-[#173F38]" />
                  <span>Next available: <span className="font-medium text-[#141716]">{provider.nextAvailableSlot}</span></span>
                </div>
              )}
            </div>
            <Button variant="primary" size="md" className="mt-4 w-full" onClick={() => setBookingOpen(true)}>Book Appointment</Button>
          </section>

          {/* Availability */}
          {provider.nextAvailableSlot && (
            <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-5">
              <h2 className="text-[16px] font-semibold text-[#141716]">Availability</h2>
              <p className="mt-2 text-[13px] text-[#57544E]">Next confirmed slot:</p>
              <p className="mt-1 flex items-center gap-2 text-[15px] font-semibold text-[#173F38]">
                <Calendar className="h-4 w-4" /> {provider.nextAvailableSlot}
              </p>
            </section>
          )}

          {/* Practice Location */}
          <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-5">
            <h2 className="text-[16px] font-semibold text-[#141716]">Practice Location</h2>
            <p className="mt-3 text-[14px] font-medium text-[#141716]">{provider.clinic ?? "Primary Practice"}</p>
            <p className="mt-1 text-[12px] text-[#57544E]">{formatAddress(provider.address)}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#173F38] text-[12px] font-semibold text-white hover:bg-[#204B43]"
            >
              <Navigation className="h-4 w-4" /> Open directions
            </a>
          </section>

          {/* Contact */}
          <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-5">
            <h2 className="text-[16px] font-semibold text-[#141716]">Contact</h2>
            <div className="mt-3 space-y-2 text-[13px] text-[#57544E]">
              {provider.phone && (
                <a href={`tel:${provider.phone}`} className="flex items-center gap-2 hover:text-[#173F38]">
                  <Phone className="h-4 w-4 text-[#173F38]" /> {provider.phone}
                </a>
              )}
              {provider.verified && (
                <p className="flex items-center gap-2 text-[#173F38]">
                  <ShieldCheck className="h-4 w-4" /> SureCure Verified
                </p>
              )}
              {!provider.phone && <p className="text-[12px]">Contact via SureCure booking.</p>}
            </div>
          </section>
        </aside>
      </div>

      {/* Booking Dialog */}
      <Dialog isOpen={bookingOpen} onClose={() => setBookingOpen(false)} title="Book Appointment" size="md">
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-[13px] font-medium text-[#57544E]">Select Date</label>
            <input type="date" value={bookingDate} min={new Date().toISOString().slice(0, 10)} onChange={event => setBookingDate(event.target.value)} className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4" />
          </div>
          <div>
            <label className="mb-2 block text-[13px] font-medium text-[#57544E]">Select Time</label>
            <select value={bookingTime} onChange={event => setBookingTime(event.target.value)} className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4">
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-[13px] font-medium text-[#57544E]">Visit Type</label>
            <select
              className="h-[42px] w-full rounded-[10px] border border-[#C8CAC5] bg-[#FAF9F6] px-4"
              value={visitType}
              onChange={(e) => setVisitType(e.target.value)}
            >
              {provider.consultationModes && provider.consultationModes.length > 0 ? (
                provider.consultationModes.map((m) => <option key={m} value={m}>{m}</option>)
              ) : (
                <option>In-person</option>
              )}
            </select>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={() => setBookingOpen(false)}>Cancel</Button>
          <Button variant="primary" className="flex-1" onClick={confirmBooking} disabled={!bookingDate || booking}>{booking ? "Saving…" : "Confirm Booking"}</Button>
        </div>
      </Dialog>
    </div>
  );
}
