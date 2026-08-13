import type { SpotlightGeoTarget, SpotlightViewerLocation } from "./domain";
export const KNOWN_GEO = {
  siliguri: { countryCode: "IN", stateCode: "IN-WB", districtId: "in-wb-darjeeling", cityId: "in-wb-siliguri", displayName: "Siliguri, West Bengal" },
  darjeeling: { countryCode: "IN", stateCode: "IN-WB", districtId: "in-wb-darjeeling", displayName: "Darjeeling District, West Bengal" },
  westBengal: { countryCode: "IN", stateCode: "IN-WB", displayName: "West Bengal" },
} as const;
export function matchesSpotlightGeoTarget(viewer: SpotlightViewerLocation, target: SpotlightGeoTarget) { if (viewer.countryCode !== target.countryCode || viewer.stateCode !== target.stateCode) return false; if (target.type === "STATE") return true; if (target.type === "DISTRICT") return Boolean(target.districtId && viewer.districtId === target.districtId); return Boolean(target.cityId && viewer.cityId === target.cityId); }
export function geoSpecificity(target: SpotlightGeoTarget) { return target.type === "CITY" ? 3 : target.type === "DISTRICT" ? 2 : 1; }
