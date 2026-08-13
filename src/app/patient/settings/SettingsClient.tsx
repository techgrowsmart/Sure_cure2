"use client";

import { useState, useCallback, useRef } from "react";
import {
  User,
  Bell,
  Shield,
  Heart,
  LogOut,
  ChevronRight,
  MapPin,
  Phone,
  FileText,
  Mail,
  Smartphone,
  Lock,
  Loader2,
  Camera,
  Check,
  AlertCircle,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/shared/Button";
import { logout } from "@/lib/prototype-auth";
import { useRouter } from "next/navigation";
import Panel from "@/components/shared/Panel";
import Avatar from "@/components/shared/Avatar";
import Dialog from "@/components/shared/Dialog";
import { usePatientProfile } from "@/lib/patient/use-patient-profile";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import type {
  CommunicationPreferences,
  EmergencyContact,
  PatientProfile,
} from "@/types/patient";
import { cn } from "@/lib/utils";

type SectionProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

function Section({ title, children, className }: SectionProps) {
  return (
    <div className={className}>
      <h3 className="mb-3 text-[13px] font-bold uppercase tracking-[0.16em] text-[#68645C]">
        {title}
      </h3>
      {children}
    </div>
  );
}

function SettingRow({
  icon: Icon,
  label,
  description,
  status,
  action,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  status?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 p-4 transition-colors hover:bg-[#F8F7F3]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#DCE9E6]">
        <Icon className="h-5 w-5 text-[#173F38]" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-semibold text-[#141716]">{label}</span>
          {status && (
            <span className="rounded bg-[#D1FAE5] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#065F46]">
              {status}
            </span>
          )}
        </div>
        <p className="text-[12px] text-[#68645C]">{description}</p>
      </div>
      {action}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-[#E9E4DA] transition-colors has-[:checked]:bg-[#1F9D5A]">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="ml-0.5 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
      </div>
      <div className="-mt-0.5">
        <span className="text-[13px] font-semibold text-[#141716]">{label}</span>
        {description && <p className="text-[11px] text-[#68645C]">{description}</p>}
      </div>
    </label>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] font-semibold text-[#57544E]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full rounded-[10px] border px-3 py-2 text-[13px] outline-none transition focus:border-[#173F38] focus:ring-2 focus:ring-[#173F38]/20",
          error ? "border-[#C93635]" : "border-[#C8CAC5]"
        )}
      />
      {error && <p className="text-[11px] text-[#C93635]">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] font-semibold text-[#57544E]">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-[10px] border border-[#C8CAC5] bg-white px-3 py-2 text-[13px] outline-none transition focus:border-[#173F38] focus:ring-2 focus:ring-[#173F38]/20"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function formatLocation(profile: PatientProfile) {
  const parts = [profile.city, profile.state, profile.country].filter(Boolean);
  return parts.length ? parts.join(", ") : "No location set";
}

export default function SettingsClient() {
  const router = useRouter();
  const { data, loading, error, refresh, update, updateEmergency, updatePreferences, uploadPhoto } = usePatientProfile();
  const { location, setLocationPermissions } = usePatientLocation();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<Partial<PatientProfile>>({});
  const [emergency, setEmergency] = useState<EmergencyContact | undefined>(undefined);
  const photoRef = useRef<HTMLInputElement | null>(null);
  const [photoUploading, setPhotoUploading] = useState(false);

  const openProfile = useCallback(() => {
    if (!data) return;
    setForm({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
      preferredLanguage: data.preferredLanguage,
      preferredConsultationMode: data.preferredConsultationMode,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      locationPermissions: data.locationPermissions,
    });
    setFieldErrors({});
    setFormError(null);
    setIsProfileOpen(true);
  }, [data]);

  const openEmergency = useCallback(() => {
    if (!data) return;
    setEmergency(data.emergencyContact ?? { name: "", relationship: "", phone: "" });
    setFormError(null);
    setIsEmergencyOpen(true);
  }, [data]);

  const validateProfile = useCallback((values: Partial<PatientProfile>) => {
    const errors: Record<string, string> = {};
    if (!values.fullName?.trim()) errors.fullName = "Full name is required";
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Invalid email";
    if (values.phone && !/^\+?[\d\s-]{10,}$/.test(values.phone.replace(/\s/g, ""))) errors.phone = "Invalid phone number";
    if (values.postalCode && !/^\d{5,6}$/.test(values.postalCode)) errors.postalCode = "PIN must be 5-6 digits";
    return errors;
  }, []);

  const saveProfile = useCallback(async () => {
    if (!data) return;
    const errors = validateProfile(form);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }
    setSaving(true);
    try {
      await update(form);
      setIsProfileOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  }, [data, form, update, validateProfile]);

  const saveEmergency = useCallback(async () => {
    if (!emergency) return;
    if (!emergency.name.trim() || !emergency.relationship.trim() || !emergency.phone.trim()) {
      setFormError("All emergency contact fields are required");
      return;
    }
    setSaving(true);
    try {
      await updateEmergency(emergency);
      setIsEmergencyOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to save emergency contact");
    } finally {
      setSaving(false);
    }
  }, [emergency, updateEmergency]);

  const handleToggle = useCallback(
    (key: keyof CommunicationPreferences) => async (value: boolean) => {
      if (!data) return;
      const next: CommunicationPreferences = { ...data.communicationPreferences, [key]: value };
      try {
        await updatePreferences(next);
      } catch {
        // error is surfaced by the hook
      }
    },
    [data, updatePreferences]
  );

  const handleLogout = useCallback(() => {
    logout();
    router.push("/login");
  }, [router]);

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
          <h2 className="mt-3 text-[16px] font-semibold text-[#141716]">Unable to load your profile</h2>
          <p className="mt-1 text-[13px] text-[#68645C]">{error ?? "Profile not found"}</p>
          <Button variant="outline" size="md" className="mt-4" onClick={refresh}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold text-[#141716]">Settings</h1>
        <p className="text-[13px] text-[#68645C]">Manage your account, privacy, and healthcare preferences</p>
      </div>

      {/* Profile Overview */}
      <Panel padding="lg" className="mb-8 border-l-4 border-l-[#173F38]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative">
            <Avatar
              src={data.profileImage}
              name={data.fullName}
              size="2xl"
              className="ring-4 ring-white shadow-md"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-[20px] font-bold text-[#141716]">{data.fullName}</h2>
            <p className="text-[13px] text-[#173F38]">{formatLocation(data)}</p>
            <div className="mt-2 flex flex-wrap gap-3 text-[12px] text-[#68645C]">
              {data.email && (
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" /> {data.email}
                </span>
              )}
              {data.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" /> {data.phone}
                </span>
              )}
            </div>
          </div>
          <Button variant="soft" size="md" onClick={openProfile}>
            Edit Profile
          </Button>
        </div>
      </Panel>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Security & Access">
          <Panel padding="none" className="overflow-hidden">
            <SettingRow
              icon={User}
              label="Identity Verification"
              description="Government ID and medical authorization status"
              status="Verified"
              action={
                <Button variant="ghost" size="sm" className="text-[#173F38]">
                  View <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              }
            />
            <SettingRow
              icon={Shield}
              label="Privacy Vault"
              description="Control which providers see your medical history"
              status="Protected"
            />
            <SettingRow
              icon={Lock}
              label="Login & Security"
              description="Password, 2FA, and active sessions"
              action={
                <Button variant="ghost" size="sm" className="text-[#173F38]">
                  Manage <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              }
            />
          </Panel>
        </Section>

        <Section title="Privacy & Consent">
          <Panel padding="none" className="overflow-hidden">
            <SettingRow
              icon={FileText}
              label="Medical History Sharing"
              description="Choose which providers can access your records"
              action={<Button variant="ghost" size="sm">Configure</Button>}
            />
            <SettingRow
              icon={Shield}
              label="Data Download"
              description="Request a copy of your health data"
              action={<Button variant="ghost" size="sm">Download</Button>}
            />
            <SettingRow
              icon={FileText}
              label="Consent History"
              description="Review agreements and permissions"
              action={<Button variant="ghost" size="sm">Review</Button>}
            />
          </Panel>
        </Section>

        <Section title="Communication Preferences">
          <Panel padding="md" className="space-y-4">
            <Toggle
              checked={data.communicationPreferences.smsAppointmentReminders}
              onChange={handleToggle("smsAppointmentReminders")}
              label="SMS appointment reminders"
              description="Get text updates before scheduled visits"
            />
            <Toggle
              checked={data.communicationPreferences.emailHealthInsights}
              onChange={handleToggle("emailHealthInsights")}
              label="Email health updates"
              description="Weekly insights and report notifications"
            />
            <Toggle
              checked={data.communicationPreferences.whatsappNotifications}
              onChange={handleToggle("whatsappNotifications")}
              label="WhatsApp notifications"
              description="Appointment and care reminders on WhatsApp"
            />
            <Toggle
              checked={data.communicationPreferences.pushNotifications}
              onChange={handleToggle("pushNotifications")}
              label="Push notifications"
              description="In-app alerts and reminders"
            />
          </Panel>
        </Section>

        <Section title="Healthcare Preferences">
          <Panel padding="md" className="space-y-4">
            <SelectField
              label="Preferred language"
              value={data.preferredLanguage ?? "English"}
              onChange={(v) => update({ preferredLanguage: v })}
              options={[
                { value: "English", label: "English" },
                { value: "Hindi", label: "Hindi" },
                { value: "Bengali", label: "Bengali" },
                { value: "Tamil", label: "Tamil" },
                { value: "Telugu", label: "Telugu" },
                { value: "Marathi", label: "Marathi" },
              ]}
            />
            <SelectField
              label="Preferred consultation mode"
              value={data.preferredConsultationMode ?? "in-person"}
              onChange={(v) => update({ preferredConsultationMode: v as PatientProfile["preferredConsultationMode"] })}
              options={[
                { value: "in-person", label: "In Person" },
                { value: "video", label: "Video Consultation" },
                { value: "home-visit", label: "Home Visit" },
              ]}
            />
            <SettingRow
              icon={MapPin}
              label="Current discovery location"
              description={`${location.formattedLabel} · ${location.source}`}
            />
            <Toggle
              checked={data.locationPermissions ?? true}
              onChange={async (v) => {
                await setLocationPermissions(v);
              }}
              label="Location permissions"
              description="Allow SureCure to detect nearby healthcare services using your device location"
            />
          </Panel>
        </Section>

        <Section title="Emergency Contact">
          <Panel padding="md" className="space-y-3">
            {data.emergencyContact ? (
              <div className="rounded-[10px] border border-[#E9E4DA] bg-[#F8F7F3] p-4">
                <p className="font-semibold text-[#141716]">{data.emergencyContact.name}</p>
                <p className="text-[12px] text-[#68645C]">{data.emergencyContact.relationship}</p>
                <p className="text-[13px] text-[#173F38]">{data.emergencyContact.phone}</p>
              </div>
            ) : (
              <p className="text-[13px] text-[#68645C]">No emergency contact saved.</p>
            )}
            <Button variant="outline" size="md" className="w-full" onClick={openEmergency}>
              {data.emergencyContact ? "Update Emergency Contact" : "Add Emergency Contact"}
            </Button>
          </Panel>
        </Section>

        <Section title="Account & Data">
          <Panel padding="none" className="overflow-hidden">
            <SettingRow
              icon={FileText}
              label="Download my data"
              description="Export a copy of your health information"
              action={<Button variant="outline" size="sm">Request</Button>}
            />
            <SettingRow
              icon={LogOut}
              label="End session"
              description="Sign out of this device"
              action={
                <Button variant="danger" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              }
            />
          </Panel>
        </Section>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        title="Edit Profile"
        size="lg"
      >
        <div className="space-y-4">
          {formError && (
            <div className="rounded-[10px] bg-[#FEF2F2] p-3 text-[13px] text-[#C93635]">
              {formError}
            </div>
          )}

          <div className="flex items-center gap-4">
            <Avatar src={data.profileImage} name={data.fullName} size="xl" />
            <div>
              <p className="text-[13px] font-semibold text-[#141716]">Profile Photo</p>
              <p className="text-[11px] text-[#68645C]">Upload a clear photo for appointments</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => photoRef.current?.click()}
              disabled={photoUploading}
            >
              {photoUploading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Camera className="mr-1 h-4 w-4" />}
              Change
            </Button>
            <input
              ref={photoRef}
              type="file"
              accept="image/jpeg,image/png,image/jpg"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setPhotoUploading(true);
                try {
                  await uploadPhoto(file);
                } finally {
                  setPhotoUploading(false);
                }
              }}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Full Name *"
              value={form.fullName ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, fullName: v }))}
              error={fieldErrors.fullName}
            />
            <TextField
              label="Email"
              value={form.email ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, email: v }))}
              error={fieldErrors.email}
            />
            <TextField
              label="Mobile"
              value={form.phone ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, phone: v }))}
              error={fieldErrors.phone}
            />
            <TextField
              label="Date of Birth"
              type="date"
              value={form.dateOfBirth ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, dateOfBirth: v }))}
            />
            <SelectField
              label="Gender"
              value={form.gender ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, gender: v }))}
              options={[
                { value: "", label: "Select" },
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
              ]}
            />
            <SelectField
              label="Preferred Language"
              value={form.preferredLanguage ?? "English"}
              onChange={(v) => setForm((p) => ({ ...p, preferredLanguage: v }))}
              options={[
                { value: "English", label: "English" },
                { value: "Hindi", label: "Hindi" },
                { value: "Bengali", label: "Bengali" },
                { value: "Tamil", label: "Tamil" },
              ]}
            />
            <TextField
              label="City"
              value={form.city ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, city: v }))}
            />
            <TextField
              label="State"
              value={form.state ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, state: v }))}
            />
            <TextField
              label="PIN"
              value={form.postalCode ?? ""}
              onChange={(v) => setForm((p) => ({ ...p, postalCode: v }))}
              error={fieldErrors.postalCode}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsProfileOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveProfile} disabled={saving}>
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
              Save Changes
            </Button>
          </div>
        </div>
      </Dialog>

      {/* Emergency Contact Dialog */}
      <Dialog
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        title="Emergency Contact"
        size="md"
      >
        <div className="space-y-4">
          {formError && (
            <div className="rounded-[10px] bg-[#FEF2F2] p-3 text-[13px] text-[#C93635]">
              {formError}
            </div>
          )}
          <TextField
            label="Name"
            value={emergency?.name ?? ""}
            onChange={(v) => setEmergency((p) => (p ? { ...p, name: v } : p))}
          />
          <TextField
            label="Relationship"
            value={emergency?.relationship ?? ""}
            onChange={(v) => setEmergency((p) => (p ? { ...p, relationship: v } : p))}
          />
          <TextField
            label="Phone"
            value={emergency?.phone ?? ""}
            onChange={(v) => setEmergency((p) => (p ? { ...p, phone: v } : p))}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsEmergencyOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveEmergency} disabled={saving}>
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Contact"}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
