"use client";

import { useRouter } from "next/navigation";
import { UserRound, Mail, Phone, MapPin, Calendar, Shield, Loader2, AlertCircle } from "lucide-react";
import { usePatientProfile } from "@/lib/patient/use-patient-profile";
import Avatar from "@/components/shared/Avatar";
import Button from "@/components/shared/Button";
import Panel from "@/components/shared/Panel";

function formatDate(iso?: string) {
  if (!iso) return "Not set";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatLocation(profile: { city?: string; state?: string; country?: string }) {
  const parts = [profile.city, profile.state, profile.country].filter(Boolean);
  return parts.length ? parts.join(", ") : "Not set";
}

export default function ProfileClient() {
  const router = useRouter();
  const { data, loading, error, refresh } = usePatientProfile();

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex h-64 items-center justify-center rounded-[16px] border border-[#E9E4DA] bg-white">
          <Loader2 className="h-8 w-8 animate-spin text-[#173F38]" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6">
        <div className="rounded-[16px] border border-[#FEE2E2] bg-[#FEF2F2] p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-[#C93635]" />
          <p className="mt-3 text-[#C93635]">{error ?? "Profile not found"}</p>
          <Button variant="outline" size="md" className="mt-4" onClick={refresh}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const emergency = data.emergencyContact;

  return (
    <div className="p-6">
      <h1 className="mb-2 text-[22px] font-semibold text-[#141716]">Profile</h1>
      <p className="mb-8 text-[13px] text-[#68645C]">Your SureCure patient identity and preferences</p>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Identity Card */}
        <Panel padding="lg" className="lg:col-span-2 border-l-4 border-l-[#173F38]">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <Avatar
              src={data.profileImage}
              name={data.fullName}
              size="2xl"
              className="ring-4 ring-white shadow-md"
            />
            <div className="flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#68645C]">Patient</p>
              <h2 className="mt-1 text-[22px] font-bold text-[#141716]">{data.fullName}</h2>
              <p className="text-[13px] text-[#173F38]">{formatLocation(data)}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-[13px] text-[#57544E]">
                {data.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-[#68645C]" />
                    {data.email}
                  </span>
                )}
                {data.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-[#68645C]" />
                    {data.phone}
                  </span>
                )}
                {data.dateOfBirth && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#68645C]" />
                    {formatDate(data.dateOfBirth)}
                  </span>
                )}
              </div>
              {data.gender && (
                <p className="mt-3 text-[13px] text-[#57544E]">
                  <span className="text-[#68645C]">Gender:</span> {data.gender}
                </p>
              )}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => router.push("/patient/settings")}>
              <UserRound className="mr-2 h-4 w-4" /> Edit Profile
            </Button>
          </div>
        </Panel>

        {/* Summary Column */}
        <div className="space-y-6">
          <Panel padding="lg">
            <h3 className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-[#141716]">
              <MapPin className="h-4 w-4 text-[#68645C]" /> Location
            </h3>
            <p className="text-[13px] text-[#57544E]">{formatLocation(data)}</p>
          </Panel>

          <Panel padding="lg">
            <h3 className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-[#141716]">
              <Shield className="h-4 w-4 text-[#68645C]" /> Communication
            </h3>
            <ul className="space-y-2 text-[13px] text-[#57544E]">
              <li className="flex items-center gap-2">
                <span className={data.communicationPreferences.smsAppointmentReminders ? "text-[#1F9D5A]" : "text-[#C8CAC5]"}>
                  {data.communicationPreferences.smsAppointmentReminders ? "On" : "Off"}
                </span>
                <span>SMS appointment reminders</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={data.communicationPreferences.whatsappNotifications ? "text-[#1F9D5A]" : "text-[#C8CAC5]"}>
                  {data.communicationPreferences.whatsappNotifications ? "On" : "Off"}
                </span>
                <span>WhatsApp notifications</span>
              </li>
              <li className="flex items-center gap-2">
                <span className={data.communicationPreferences.emailHealthInsights ? "text-[#1F9D5A]" : "text-[#C8CAC5]"}>
                  {data.communicationPreferences.emailHealthInsights ? "On" : "Off"}
                </span>
                <span>Email health insights</span>
              </li>
            </ul>
          </Panel>

          <Panel padding="lg">
            <h3 className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-[#141716]">
              <Phone className="h-4 w-4 text-[#68645C]" /> Emergency Contact
            </h3>
            {emergency ? (
              <div className="text-[13px] text-[#57544E]">
                <p className="font-medium text-[#141716]">{emergency.name}</p>
                <p>{emergency.relationship}</p>
                <p>{emergency.phone}</p>
              </div>
            ) : (
              <p className="text-[13px] text-[#68645C]">No emergency contact set.</p>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
