export default function WorkspaceIdentity({ displayName, subtitle, className = "" }: { displayName: string; subtitle: string; className?: string }) {
  return <div className={`min-w-0 ${className}`}><p className="truncate text-[14px] font-semibold text-[#141716]">{displayName}</p><p className="truncate text-[10px] text-[#68645C]">{subtitle}</p></div>;
}
