export function formatAddress(address?: { full?: string; city?: string; state?: string; pincode?: string; area?: string }): string {
  if (address?.full) return address.full;
  const parts = [address?.area, address?.city, address?.state, address?.pincode].filter(Boolean) as string[];
  return parts.join(", ");
}
