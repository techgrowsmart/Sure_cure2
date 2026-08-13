"use client";

import { useMemo, useState } from "react";
import { demoData } from "@/data/demo";
import { MapPin, Navigation, Filter, Star, Clock, Stethoscope, Building2, Search, Info, ShieldCheck } from "lucide-react";
import { usePatientLocation } from "@/lib/patient/use-patient-location";
import Rating from "@/components/shared/Rating";
import Button from "@/components/shared/Button";
import SearchBar from "@/components/shared/SearchBar";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import SegmentedControl, { SegmentedOption } from "@/components/shared/SegmentedControl";
import Avatar from "@/components/shared/Avatar";
import HybridMap from "@/components/shared/maps/HybridMap";
import { distanceInKm, radiusValue } from "@/lib/geo";
import { getPatientProviderProfileRouteById } from "@/lib/routes/providers";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";

export default function NearbyPage() {
  const { location, loading: locationLoading, error: locationError, detectCurrentLocation } = usePatientLocation();
  const [radius, setRadius] = useState("5 km");
  const [selectedType, setSelectedType] = useState("all");

  const radiusOptions: SegmentedOption[] = [
    { value: "1 km", label: "1 km" },
    { value: "3 km", label: "3 km" },
    { value: "5 km", label: "5 km" },
    { value: "10 km", label: "10 km" },
    { value: "25 km", label: "25 km" },
  ];
  const typeOptions: SegmentedOption[] = [
    { value: "all", label: "All" },
    { value: "hospital", label: "Facilities" },
    { value: "doctor", label: "Specialists" },
  ];

  const nearbyItems = useMemo(() => [
    ...demoData.hospitals.map((item) => ({ ...item, itemType: "hospital" as const, calculatedDistance: distanceInKm(location, item) })),
    ...demoData.doctors.map((item) => ({ ...item, itemType: "doctor" as const, calculatedDistance: Number.parseFloat(item.distance || "999") })),
  ].filter((item) => (selectedType === "all" || item.itemType === selectedType) && item.calculatedDistance <= radiusValue(radius))
    .sort((a, b) => a.calculatedDistance - b.calculatedDistance), [radius, selectedType, location]);

  const updateLocation = async () => {
    await detectCurrentLocation();
  };

  const mapZoom = radiusValue(radius) <= 1 ? 15 : radiusValue(radius) <= 3 ? 14 : radiusValue(radius) <= 5 ? 13 : radiusValue(radius) <= 10 ? 12 : 11;

  const statusText = locationLoading
    ? "Locating…"
    : locationError
      ? `Using ${location.formattedLabel}`
      : `Using ${location.formattedLabel}`;

  return (
    <div className="p-6">
      <PageHeader
        title="Explore Nearby"
        description="Location-aware discovery of elite healthcare providers and facilities in your vicinity"
      />

      <HybridMap
        query={`hospitals doctors diagnostic centres near ${location.formattedLabel} India`}
        coordinates={location}
        zoom={mapZoom}
        showLocate={false}
        title="Nearby healthcare providers hybrid map"
        className="mb-6 h-[360px] border border-[#C8CAC5] shadow-[0_16px_38px_rgba(11,48,41,0.12)] lg:h-[430px]"
        overlay={<div className="pointer-events-none absolute bottom-4 left-4 max-w-[280px] rounded-[12px] border border-white/25 bg-[#0B3029]/90 p-4 text-white shadow-xl backdrop-blur-md"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C7E8E1]">Care around you</p><p className="mt-1 text-[16px] font-semibold">Explore verified healthcare nearby</p><p className="mt-1 text-[11px] leading-5 text-white/70">Pan, zoom, or use your current location to explore the area.</p></div>}
      />

      {/* Search */}
      <div className="mb-6">
        <SearchBar placeholder="Search by specialist name, hospital, or diagnostic service..." />
      </div>

      {/* Discovery Configuration */}
      <Panel padding="md" className="mb-8 border-l-4 border-l-[#173F38]">
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#DCE9E6] flex items-center justify-center">
              <Navigation className="w-4 h-4 text-[#173F38]" />
            </div>
            <span className="text-[12px] font-bold text-[#68645C] uppercase tracking-wider">Search Radius</span>
            <SegmentedControl
              options={radiusOptions}
              value={radius}
              onChange={setRadius}
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#DCE9E6] flex items-center justify-center">
              <Filter className="w-4 h-4 text-[#173F38]" />
            </div>
            <span className="text-[12px] font-bold text-[#68645C] uppercase tracking-wider">Provider Type</span>
            <SegmentedControl
              options={typeOptions}
              value={selectedType}
              onChange={setSelectedType}
            />
          </div>
        </div>
      </Panel>

      {/* Results Meta */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#065F46] animate-pulse"></div>
          <p className="text-[13px] text-[#141716] font-medium">
            Found <strong>{nearbyItems.length}</strong> providers within <strong>{radius}</strong> · {statusText}
          </p>
        </div>
        <Button variant="ghost" size="sm" className="text-[#173F38]" onClick={updateLocation}>
          <MapPin className="w-3.5 h-3.5 mr-1.5" />
          Update Location
        </Button>
      </div>

      {/* List */}
      <div className="space-y-4">
        {nearbyItems.map((item) => {
          return (
            <div
              key={item.id}
              className="bg-white rounded-[12px] border border-[#C8CAC5] overflow-hidden hover:shadow-md hover:border-[#173F38] transition-all group"
            >
              <div className="p-4 flex items-start gap-4">
                <Avatar src={item.image} name={item.name} size="lg" className="rounded-[10px]" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <div>
                      <h3 className="font-bold text-[#141716] text-[16px] group-hover:text-[#173F38] transition-colors">{item.name}</h3>
                      <p className="text-[13px] text-[#173F38] font-semibold">
                        {item.itemType === "hospital" ? item.type.replace("-", " ").toUpperCase() : item.specialty}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F8F7F3] rounded-full border border-[#E9E4DA] text-[12px] font-bold text-[#141716]">
                      <Navigation className="w-3.5 h-3.5 text-[#173F38]" />
                      <span>{item.calculatedDistance < 1 ? `${Math.round(item.calculatedDistance * 1000)} m` : `${item.calculatedDistance.toFixed(1)} km`}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mb-4">
                    {item.reviewCount > 0 ? <Rating rating={item.rating} reviewCount={item.reviewCount} size="sm" /> : <span className="text-[11px] font-semibold uppercase tracking-wider text-[#68645C]">Verified directory listing</span>}
                    {item.itemType === "doctor" && item.availability && (
                      <div className="flex items-center gap-1.5 text-[12px] text-[#065F46] font-bold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Available Today</span>
                      </div>
                    )}
                    {item.itemType === "hospital" && item.open24Hours && (
                      <div className="flex items-center gap-1.5 text-[12px] text-[#C93635] font-bold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>24/7 Emergency</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {(item.itemType === "hospital" ? item.specialties : item.tags).slice(0, 4).map((specialty) => (
                        <span key={specialty} className="text-[10px] text-[#68645C] bg-[#F8F7F3] px-2 py-0.5 rounded border border-[#E9E4DA] font-bold uppercase tracking-wider">
                          {specialty}
                        </span>
                      )) || (
                        <div className="flex items-center gap-1.5 text-[12px] text-[#57544E]">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{item.location || location.formattedLabel}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("mapQuery" in item ? item.mapQuery : `${item.name}, ${item.location || location.formattedLabel}`)}`, "_blank", "noopener,noreferrer")}>Directions</Button>
                      <WhatsAppConnectButton contact={item.whatsappContact} providerId={item.id} providerName={item.name} providerType={item.itemType === "doctor" ? "doctor" : item.type} source="nearby_listing" variant="icon" />
                      <Button variant="primary" size="sm" className="px-6" href={getPatientProviderProfileRouteById(item.id, "nearby")}>View Details</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {nearbyItems.length === 0 && <div className="rounded-[14px] border border-[#DDDCD7] bg-white px-6 py-12 text-center"><MapPin className="mx-auto h-6 w-6 text-[#173F38]" /><h3 className="mt-3 text-[15px] font-semibold text-[#141716]">No providers inside this radius</h3><p className="mt-1 text-[12px] text-[#68645C]">Increase the search radius or select all provider types.</p></div>}
      </div>

      {/* Offline/Empty Note */}
      <div className="mt-8 flex items-center gap-3 p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
        <Info className="w-5 h-5 text-[#68645C]" />
        <p className="text-[13px] text-[#68645C]">
          Don&apos;t see what you&apos;re looking for? Try increasing your search radius or contact our <strong>24/7 Support Desk</strong>.
        </p>
      </div>
    </div>
  );
}
