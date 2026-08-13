"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Building2, MapPin, Shield, Edit, Save, Globe, Info, Camera, Plus, Eye } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import { getPublicProviderProfileRouteById } from "@/lib/routes/providers";
import { getSession } from "@/lib/prototype-auth";

export default function VendorFacilityPage() {
  const [saving, setSaving] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [facility, setFacility] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const session = getSession();
  const userId = session?.email ?? "";

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetch("/api/vendor/facility", { headers: { "X-SureCure-User-Id": userId }, cache: "no-store" })
      .then(async (res) => { if (!res.ok) throw new Error((await res.json()).error ?? "Failed to load facility"); return res.json(); })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .then((data: { entity: Record<string, any> }) => {
        setFacility(data.entity);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [userId]);

  const handleSave = async () => {
    if (!facility || !formRef.current) return;
    setSaving(true); setError(null); setSuccess(null);
    const inputs = formRef.current.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
    const patch: Record<string, unknown> = {};
    inputs.forEach((el) => {
      if (!el.name) return;
      const inputEl = el as HTMLInputElement;
      patch[el.name] = el.tagName === "INPUT" && inputEl.type === "checkbox" ? inputEl.checked : el.value;
    });
    if ("whatsappCountryCode" in patch || "whatsappNumber" in patch || "whatsappEnabled" in patch) {
      patch.whatsappContact = {
        countryCode: String(patch.whatsappCountryCode ?? facility.whatsappContact?.countryCode ?? "+91"),
        whatsappNumber: String(patch.whatsappNumber ?? facility.whatsappContact?.whatsappNumber ?? ""),
        enabled: Boolean(patch.whatsappEnabled ?? facility.whatsappContact?.enabled ?? false),
      };
      delete patch.whatsappCountryCode;
      delete patch.whatsappNumber;
      delete patch.whatsappEnabled;
    }
    try {
      const res = await fetch("/api/vendor/facility", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-SureCure-User-Id": userId },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed");
      setFacility(data.entity);
      setSuccess("Profile saved.");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleMediaUpload = async (field: string, file: File) => {
    if (!facility) return;
    setUploadingField(field); setError(null); setSuccess(null);
    const formData = new FormData();
    formData.append("field", field);
    formData.append("file", file);
    try {
      const res = await fetch("/api/vendor/media", {
        method: "POST",
        headers: { "X-SureCure-User-Id": userId },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      setFacility(data.entity);
      setSuccess(`${field === "logo" ? "Logo" : field === "cover" ? "Cover" : "Gallery"} uploaded.`);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingField(null);
    }
  };

  const previewHref = facility ? getPublicProviderProfileRouteById(facility.id) : "#";

  const profileStrength = (() => {
    if (!facility) return 0;
    const weighted = [
      { weight: 1, value: facility.name },
      { weight: 1, value: facility.description },
      { weight: 1, value: facility.image },
      { weight: 1, value: facility.coverImage },
      { weight: 1, value: facility.address },
      { weight: 1, value: facility.phone },
      { weight: 0.5, value: facility.website },
      { weight: 0.5, value: facility.establishedYear },
      { weight: 0.5, value: facility.beds },
      { weight: 0.5, value: Array.isArray(facility.specialties) && facility.specialties.length > 0 },
      { weight: 0.5, value: Array.isArray(facility.gallery) && facility.gallery.length > 0 },
    ];
    const total = weighted.reduce((sum, item) => sum + item.weight, 0);
    const filled = weighted.reduce((sum, item) => sum + (item.value ? item.weight : 0), 0);
    return Math.min(100, Math.round((filled / total) * 100));
  })();

  if (loading) return <div className="p-6 text-[13px]">Loading facility…</div>;
  if (error || !facility) return <div className="p-6 text-[13px] text-[#A42E2D]">{error ?? "Facility unavailable."}</div>;

  return (
    <div className="p-6" ref={formRef}>
      {error && <div className="mb-4 rounded-[10px] border border-[#E6B5B4] bg-[#FFF2F1] p-3 text-[12px] text-[#A42E2D]">{error}</div>}
      {success && <div className="mb-4 rounded-[10px] border border-[#D1FAE5] bg-[#F0FDF4] p-3 text-[12px] text-[#173F38]">{success}</div>}
      <PageHeader
        title="Facility Profile"
        description="Public-facing information and operational settings for your facility"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" href={previewHref} target="_blank" rel="noopener noreferrer"><Eye className="w-[14px] h-[14px] mr-2" />Preview Public Profile</Button>
            <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
              <Save className="w-[14px] h-[14px] mr-2" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Cover & Logo Section */}
          <Panel padding="none" className="overflow-hidden">
            <div className="relative h-[200px] w-full bg-[#E9E4DA]">
              <Image
                src={facility.coverImage || facility.image || "/demo/facilities/hospitals/fallback.jpg"}
                alt="Cover"
                fill
                className="object-cover"
              />
              <input
                ref={coverInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleMediaUpload("cover", file);
                }}
              />
              <div
                className="absolute inset-0 bg-black/20 group cursor-pointer flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                onClick={() => coverInputRef.current?.click()}
              >
                <Button variant="secondary" size="sm" className="bg-white/90" disabled={uploadingField === "cover"}>
                  <Camera className="w-[14px] h-[14px] mr-2" />
                  {uploadingField === "cover" ? "Uploading..." : "Change Cover"}
                </Button>
              </div>
            </div>
            <div className="px-6 pb-6 -mt-12 relative z-10">
              <div className="flex items-end gap-6 mb-6">
                <div className="w-24 h-24 rounded-[16px] bg-white p-1 shadow-md border border-[#E9E4DA] relative group">
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleMediaUpload("logo", file);
                    }}
                  />
                  <div
                    className="w-full h-full rounded-[12px] bg-[#DCE9E6] flex items-center justify-center overflow-hidden"
                    onClick={() => logoInputRef.current?.click()}
                  >
                    {facility.image ? (
                      <Image src={facility.image} alt="Logo" width={96} height={96} className="object-cover w-full h-full" />
                    ) : (
                      <Building2 className="w-10 h-10 text-[#173F38]" />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-[12px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => logoInputRef.current?.click()}>
                    <Edit className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="pb-2">
                  <h2 className="text-[20px] font-bold text-[#141716]">{facility.name}</h2>
                  <p className="text-[13px] text-[#173F38] font-bold uppercase tracking-wider">{facility.type.replace("-", " ")}</p>
                </div>
              </div>
            </div>
          </Panel>

          <Panel padding="lg">
            <div className="flex items-center gap-2 mb-6">
              <Info className="w-[18px] h-[18px] text-[#173F38]" />
              <h2 className="text-[16px] font-bold text-[#141716]">General Information</h2>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Display Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={facility.name}
                  className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3] font-medium"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Short Description</label>
                <textarea
                  name="description"
                  rows={4}
                  defaultValue={facility.description}
                  className="w-full px-4 py-3 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3] resize-none leading-relaxed"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Established Year</label>
                  <input
                    type="text"
                    name="establishedYear"
                    defaultValue={facility.establishedYear ?? "1998"}
                    className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Total Beds</label>
                  <input
                    type="number"
                    name="beds"
                    defaultValue={facility.beds}
                    className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
              </div>
            </div>
          </Panel>

          <Panel padding="lg">
            <div className="flex items-center gap-2 mb-6">
              <MapPin className="w-[18px] h-[18px] text-[#173F38]" />
              <h2 className="text-[16px] font-bold text-[#141716]">Contact & Location Details</h2>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Street Address</label>
                <input
                  type="text"
                  name="address"
                  defaultValue={facility.address}
                  className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">City</label>
                  <input
                    type="text"
                    name="city"
                    defaultValue={facility.city}
                    className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Primary Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    defaultValue={facility.phone}
                    className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Official Website</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Globe className="w-[16px] h-[16px] text-[#68645C]" />
                  </div>
                  <input
                    type="url"
                    name="website"
                    defaultValue={facility.website ?? `https://www.${facility.id.replace(/-/g, "")}.com`}
                    className="w-full h-[44px] pl-10 pr-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">WhatsApp Country Code</label>
                  <input
                    type="text"
                    name="whatsappCountryCode"
                    defaultValue={facility.whatsappContact?.countryCode ?? "+91"}
                    className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#68645C] uppercase tracking-wider mb-2">WhatsApp Number</label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    defaultValue={facility.whatsappContact?.whatsappNumber ?? ""}
                    className="w-full h-[44px] px-4 border border-[#C8CAC5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#173F38] bg-[#F8F7F3]"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2 text-[12px] text-[#383B39]">
                <input
                  type="checkbox"
                  name="whatsappEnabled"
                  defaultChecked={facility.whatsappContact?.enabled ?? false}
                  className="mt-0.5 accent-[#173F38]"
                />
                Allow patients to contact this public number on WhatsApp
              </label>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel padding="lg" className="bg-[#173F38] text-white">
            <h2 className="text-[15px] font-bold mb-4 uppercase tracking-wider">Facility Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-white/70">Public Profile</span>
                <StatusBadge status={facility.published === false ? "inactive" : "active"} size="sm" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-white/70">Emergency (24/7)</span>
                <StatusBadge status={facility.emergencyAvailable ? "active" : "inactive"} size="sm" />
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] text-white/70">Profile Strength</span>
                  <span className="text-[12px] font-bold">{profileStrength}%</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#D1FAE5] h-full" style={{ width: `${profileStrength}%` }}></div>
                </div>
              </div>
            </div>
          </Panel>

          <Panel padding="lg">
            <h2 className="text-[15px] font-bold text-[#141716] mb-4 uppercase tracking-wider">Accreditation</h2>
            {Array.isArray(facility.accreditations) && facility.accreditations.length > 0 ? (
              <div className="space-y-3">
                {facility.accreditations.map((item) => (
                  <div key={item.name ?? item} className="flex items-center gap-3 p-2 bg-[#F8F7F3] rounded-lg border border-[#E9E4DA]">
                    <Shield className="w-[16px] h-[16px] text-[#173F38]" />
                    <span className="text-[13px] font-medium text-[#57544E]">{typeof item === "string" ? item : item.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-[#68645C]">No verified accreditations on record.</p>
            )}
          </Panel>

          <Panel padding="lg">
            <h2 className="text-[15px] font-bold text-[#141716] mb-4 uppercase tracking-wider">Specialties</h2>
            <div className="flex flex-wrap gap-2">
              {facility.specialties?.map((spec: string) => (
                <span key={spec} className="px-2.5 py-1 bg-[#DCE9E6] text-[#173F38] rounded-md text-[12px] font-bold border border-[#173F38]/10">
                  {spec}
                </span>
              ))}
            </div>
          </Panel>

          <Panel padding="lg">
            <h2 className="text-[15px] font-bold text-[#141716] mb-4 uppercase tracking-wider">Gallery ({facility.gallery?.length ?? 0}/6)</h2>
            <div className="grid grid-cols-2 gap-2">
              {facility.gallery?.map((img: string, i: number) => (
                <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-[#F8F7F3] border border-[#E9E4DA]">
                  <Image src={img} alt="Gallery" fill className="object-cover" />
                </div>
              ))}
              <input
                ref={galleryInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleMediaUpload("gallery", file);
                }}
              />
              <button
                className="aspect-square rounded-lg border-2 border-dashed border-[#C8CAC5] flex flex-col items-center justify-center gap-1 hover:bg-[#F8F7F3] transition-colors disabled:opacity-50"
                onClick={() => galleryInputRef.current?.click()}
                disabled={uploadingField === "gallery"}
              >
                <Plus className="w-5 h-5 text-[#68645C]" />
                <span className="text-[10px] font-bold text-[#68645C] uppercase">{uploadingField === "gallery" ? "..." : "Add"}</span>
              </button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
