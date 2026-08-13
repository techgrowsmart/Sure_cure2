"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Camera, Eye, Loader2, Save } from "lucide-react";
import Avatar from "@/components/shared/Avatar";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import { usePrototypeSession } from "@/lib/use-prototype-session";
import { setSession } from "@/lib/prototype-auth";
import type { MedicalRepProfileSeed } from "@/data/demo/medicalRep";

const API_URL = "/api/v1/medical-representative/profile";
const MEDIA_URL = "/api/medical-representative/media";

export default function MedicalRepProfilePage() {
  const router = useRouter();
  const session = usePrototypeSession();
  const [profile, setProfile] = useState<MedicalRepProfileSeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const userId = session?.email ?? "";

  useEffect(() => {
    fetch(API_URL, { headers: { "X-SureCure-User-Id": userId }, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load profile");
        return res.json();
      })
      .then((data: MedicalRepProfileSeed) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Unknown error");
        setLoading(false);
      });
  }, [userId]);

  if (loading) {
    return (
      <div className="p-6">
        <PageHeader title="Profile" description="Loading your profile..." />
        <div className="mt-12 flex items-center justify-center text-[#68645C]">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading profile
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-6">
        <PageHeader title="Profile" description="We could not load your profile" />
        {error && <p className="mt-4 text-[14px] text-[#C93635]">{error}</p>}
      </div>
    );
  }

  const handleChange = (field: keyof MedicalRepProfileSeed, value: unknown) => {
    setProfile((prev) => (prev ? { ...prev, [field]: value } : prev));
    setSaved(false);
  };

  const handleStringList = (field: "therapyAreas" | "productSpecialties" | "languages", value: string) => {
    setProfile((prev) =>
      prev
        ? {
            ...prev,
            [field]: value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          }
        : prev
    );
    setSaved(false);
  };

  const handleUpload = async (field: "image" | "cover", file: File) => {
    setError(null);
    const formData = new FormData();
    formData.append("field", field);
    formData.append("file", file);

    const res = await fetch(MEDIA_URL, {
      method: "POST",
      headers: { "X-SureCure-User-Id": userId },
      body: formData,
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || `Failed to upload ${field}`);
      return;
    }

    const data = await res.json();
    handleChange(field === "cover" ? "coverImage" : "image", data.url);
  };

  const handleFileChange = (field: "image" | "cover") => async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await handleUpload(field, file);
  };

  const handleSave = async () => {
    if (!profile) return;
    setSaving(true);
    setSaved(false);
    setError(null);

    const res = await fetch(API_URL, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "X-SureCure-User-Id": userId,
      },
      body: JSON.stringify(profile),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setSaving(false);
      setError(data.error || "Failed to save profile");
      return;
    }

    const updated: MedicalRepProfileSeed = await res.json();
    setProfile(updated);
    setSaving(false);
    setSaved(true);

    if (session) {
      setSession({
        ...session,
        name: updated.name,
        image: updated.image,
      });
    }

    setTimeout(() => setSaved(false), 3000);
  };

  const inputClass =
    "h-11 w-full rounded-[10px] border border-[#C8CAC5] bg-white px-4 text-[14px] text-[#141716] outline-none transition-all placeholder:text-[#8A8780] focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6]";

  const textareaClass =
    "min-h-[120px] w-full rounded-[10px] border border-[#C8CAC5] bg-white px-4 py-3 text-[14px] text-[#141716] outline-none transition-all placeholder:text-[#8A8780] focus:border-[#173F38] focus:ring-2 focus:ring-[#DCE9E6] resize-y";

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <PageHeader
          title="Profile"
          description="Manage your public Medical Representative identity"
        />
        <div className="flex items-center gap-3">
          <Link
            href={`/providers/${profile.id}?from=Profile`}
            className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#C8CAC5] bg-white px-4 text-[13px] font-medium text-[#141716] transition hover:bg-[#F8F7F3]"
          >
            <Eye className="h-4 w-4" /> Preview Public Profile
          </Link>
          <Button onClick={handleSave} disabled={saving} className="h-10">
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" /> Save
              </>
            )}
          </Button>
        </div>
      </div>

      {error && <p className="mb-4 text-[14px] text-[#C93635]">{error}</p>}
      {saved && <p className="mb-4 text-[14px] font-medium text-[#065F46]">Profile saved successfully.</p>}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="space-y-6">
          <Panel padding="lg" className="text-center">
            <div className="relative mx-auto h-28 w-28">
              <Avatar src={profile.image} name={profile.name} size="xl" className="h-28 w-28 text-[28px]" />
              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="absolute -bottom-2 -right-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C8CAC5] bg-white text-[#57544E] shadow-sm transition hover:bg-[#F8F7F3]"
                aria-label="Change profile photo"
              >
                <Camera className="h-4 w-4" />
              </button>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileChange("image")}
              />
            </div>
            <h3 className="mt-4 text-[16px] font-semibold text-[#141716]">{profile.name}</h3>
            <p className="text-[13px] text-[#68645C]">{profile.professionalTitle}</p>
          </Panel>

          <Panel padding="lg">
            <label className="mb-2 block text-[12px] font-semibold text-[#68645C]">Cover Image</label>
            <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-[#DCE9E6]">
              {profile.coverImage ? (
                <img
                  src={profile.coverImage}
                  alt="Cover"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[12px] text-[#68645C]">
                  No cover image
                </div>
              )}
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-[8px] bg-white/90 px-3 py-1.5 text-[12px] font-medium text-[#141716] shadow-sm transition hover:bg-white"
              >
                <Camera className="h-3.5 w-3.5" /> {profile.coverImage ? "Replace" : "Upload"}
              </button>
              <input
                ref={coverInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileChange("cover")}
              />
            </div>
            {profile.coverImage && (
              <button
                type="button"
                onClick={() => handleChange("coverImage", undefined)}
                className="mt-3 text-[12px] font-medium text-[#C93635] hover:underline"
              >
                Remove cover
              </button>
            )}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel padding="lg">
            <h3 className="mb-4 text-[15px] font-semibold text-[#141716]">Basic Information</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Full Name</label>
                <input
                  className={inputClass}
                  value={profile.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Professional Title</label>
                <input
                  className={inputClass}
                  value={profile.professionalTitle}
                  onChange={(e) => handleChange("professionalTitle", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Company</label>
                <input
                  className={inputClass}
                  value={profile.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Employee ID</label>
                <input
                  className={inputClass}
                  value={profile.employeeId || ""}
                  onChange={(e) => handleChange("employeeId", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Years of Experience</label>
                <input
                  type="number"
                  min={0}
                  className={inputClass}
                  value={profile.experienceYears}
                  onChange={(e) => handleChange("experienceYears", Number(e.target.value))}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Territory</label>
                <input
                  className={inputClass}
                  value={profile.territory}
                  onChange={(e) => handleChange("territory", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">City</label>
                <input
                  className={inputClass}
                  value={profile.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">State</label>
                <input
                  className={inputClass}
                  value={profile.state}
                  onChange={(e) => handleChange("state", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Country</label>
                <input
                  className={inputClass}
                  value={profile.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Languages</label>
                <input
                  className={inputClass}
                  value={profile.languages.join(", ")}
                  onChange={(e) => handleStringList("languages", e.target.value)}
                  placeholder="English, Hindi, ..."
                />
              </div>
            </div>
          </Panel>

          <Panel padding="lg">
            <h3 className="mb-4 text-[15px] font-semibold text-[#141716]">Professional Details</h3>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Therapy Areas (comma separated)</label>
                <input
                  className={inputClass}
                  value={profile.therapyAreas.join(", ")}
                  onChange={(e) => handleStringList("therapyAreas", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Product Specialties (comma separated)</label>
                <input
                  className={inputClass}
                  value={profile.productSpecialties.join(", ")}
                  onChange={(e) => handleStringList("productSpecialties", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Professional Bio</label>
                <textarea
                  className={textareaClass}
                  value={profile.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  placeholder="Describe your professional background and focus areas"
                />
              </div>
            </div>
          </Panel>

          <Panel padding="lg">
            <h3 className="mb-4 text-[15px] font-semibold text-[#141716]">Business Contact</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Business Email</label>
                <input
                  type="email"
                  className={inputClass}
                  value={profile.businessEmail}
                  onChange={(e) => handleChange("businessEmail", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Business Phone</label>
                <input
                  className={inputClass}
                  value={profile.businessPhone}
                  onChange={(e) => handleChange("businessPhone", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Public WhatsApp Number (E.164)</label>
                <input
                  className={inputClass}
                  value={profile.publicWhatsApp || ""}
                  onChange={(e) => handleChange("publicWhatsApp", e.target.value)}
                  placeholder="+919876543210"
                />
              </div>
              <div className="flex items-center">
                <label className="flex cursor-pointer items-center gap-2 text-[14px] text-[#141716]">
                  <input
                    type="checkbox"
                    checked={profile.publicWhatsAppEnabled}
                    onChange={(e) => handleChange("publicWhatsAppEnabled", e.target.checked)}
                    className="h-4 w-4 rounded border-[#C8CAC5] text-[#173F38] focus:ring-[#173F38]"
                  />
                  Show WhatsApp on public profile
                </label>
              </div>
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-[12px] font-medium text-[#68645C]">Business Address</label>
                <textarea
                  className={textareaClass}
                  value={profile.businessAddress || ""}
                  onChange={(e) => handleChange("businessAddress", e.target.value)}
                />
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
