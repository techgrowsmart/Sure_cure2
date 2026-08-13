export default function DashboardDoodles() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden sm:block">
    <svg className="dashboard-doodle absolute right-[4%] top-24 h-24 w-24 text-[#173F38] opacity-[0.045]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2"><path d="M50 82S16 62 16 36c0-20 25-27 34-9 9-18 34-11 34 9 0 26-34 46-34 46Z"/><path d="M25 51h15l6-13 9 26 7-13h14"/></svg>
    <svg className="absolute -left-5 top-[34%] h-28 w-28 rotate-12 text-[#254B45] opacity-[0.04]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2"><path d="M32 20c-12 18-7 30 4 38l12 9c8 6 7 18-1 25"/><path d="M68 20c12 18 7 30-4 38l-12 9"/><circle cx="30" cy="18" r="6"/><circle cx="70" cy="18" r="6"/><circle cx="45" cy="92" r="7"/></svg>
    <svg className="absolute right-[9%] top-[57%] h-24 w-24 text-[#B5A68F] opacity-[0.10]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2"><rect x="20" y="35" width="60" height="45" rx="4"/><path d="M42 35V23h16v12M44 48h12v9h9v12h-9v9H44v-9h-9V57h9Z"/></svg>
    <svg className="dashboard-doodle absolute left-[16%] top-[77%] h-20 w-20 text-[#173F38] opacity-[0.04]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2"><path d="M28 55 52 31c8-8 20-8 27-1s7 19-1 27L54 81c-8 8-20 8-27 1s-7-19 1-27Z"/><path d="m40 43 26 26"/></svg>
    <svg className="absolute right-[25%] top-[91%] h-20 w-20 text-[#254B45] opacity-[0.045]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2"><path d="M50 15v70M15 50h70"/><path d="M28 28 72 72M72 28 28 72" opacity=".35"/></svg>
  </div>;
}
