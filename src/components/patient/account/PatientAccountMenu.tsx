"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { UserRound, Settings as SettingsIcon, LogOut, ChevronDown } from "lucide-react";
import { usePatientProfile } from "@/lib/patient/use-patient-profile";
import { logout } from "@/lib/prototype-auth";
import { cn } from "@/lib/utils";
import Avatar from "@/components/shared/Avatar";

function MenuItem({
  icon: Icon,
  label,
  onClick,
  danger,
}: {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      role="menuitem"
      onClick={onClick}
      className={
        "flex h-[42px] w-full items-center gap-3 rounded-[10px] px-3 text-[14px] transition-colors " +
        (danger
          ? "text-[#C93635] hover:bg-[#FEF2F2]"
          : "text-[#141716] hover:bg-[#F8F7F3]")
      }
    >
      <Icon className="h-[18px] w-[18px]" />
      <span>{label}</span>
    </button>
  );
}

export default function PatientAccountMenu() {
  const router = useRouter();
  const { data, loading } = usePatientProfile();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [open]);

  const handleSignOut = () => {
    setOpen(false);
    logout();
    router.push("/login");
  };

  const handleNavigate = (path: string) => {
    setOpen(false);
    router.push(path);
  };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-[#F8F7F3] focus:outline-none focus:ring-2 focus:ring-[#173F38]"
      >
        {loading || !data ? (
          <div className="h-9 w-9 shrink-0 rounded-full bg-[#E9E4DA] animate-pulse" />
        ) : (
          <Avatar src={data?.profileImage} name={data?.fullName || "Patient"} size="sm" />
        )}
        <ChevronDown
          className={cn(
            "h-4 w-4 text-[#57544E] transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 top-full z-50 mt-2 w-[230px] rounded-[14px] border border-[#E9E4DA] bg-white p-2 shadow-lg"
        >
          <div className="mb-2 flex items-center gap-3 border-b border-[#E9E4DA] px-2 pb-3 pt-1">
            {loading || !data ? (
              <div className="h-10 w-10 shrink-0 rounded-full bg-[#E9E4DA] animate-pulse" />
            ) : (
              <Avatar src={data?.profileImage} name={data?.fullName || "Patient"} size="md" />
            )}
            <div className="min-w-0 flex-1">
              {loading || !data ? (
                <>
                  <div className="mb-1 h-4 w-28 rounded bg-[#E9E4DA] animate-pulse" />
                  <div className="h-3 w-16 rounded bg-[#E9E4DA] animate-pulse" />
                </>
              ) : (
                <>
                  <p className="truncate text-[14px] font-semibold text-[#141716]">
                    {data?.fullName || "Patient"}
                  </p>
                  <p className="text-[11px] text-[#68645C]">Patient</p>
                </>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <MenuItem
              icon={UserRound}
              label="Profile"
              onClick={() => handleNavigate("/patient/profile")}
            />
            <MenuItem
              icon={SettingsIcon}
              label="Settings"
              onClick={() => handleNavigate("/patient/settings")}
            />
          </div>

          <div className="my-2 h-px bg-[#E9E4DA]" />

          <MenuItem
            icon={LogOut}
            label="Sign Out"
            onClick={handleSignOut}
            danger
          />
        </div>
      )}
    </div>
  );
}
