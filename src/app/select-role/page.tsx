"use client";

import { useRouter } from "next/navigation";
import { loginAsRole } from "@/lib/prototype-auth";
import { UserRole } from "@/types";
import { User, Stethoscope, Building2, Ambulance, Briefcase, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Panel from "@/components/shared/Panel";
import BrandLogo from "@/components/shared/BrandLogo";
import { publicFeatures } from "@/lib/public-features";

export default function SelectRolePage() {
  const router = useRouter();

  if (!publicFeatures.demoAuth) return <div className="flex min-h-screen items-center justify-center bg-[#F8F7F3] p-6"><div className="max-w-md rounded-[14px] border border-[#DDDCD7] bg-white p-8 text-center"><BrandLogo size="lg" /><h1 className="mt-5 text-xl font-semibold">Demo role selection is disabled</h1><Link href="/login" className="mt-5 inline-flex font-semibold text-[#173F38] hover:underline">Return to sign in</Link></div></div>;

  const handleRoleSelect = async (role: UserRole) => {
    await loginAsRole(role);
    const paths: Record<UserRole, string> = {
      patient: "/patient/dashboard",
      doctor: "/doctor/dashboard",
      vendor: "/vendor/dashboard",
      ambulance: "/ambulance/dashboard",
      "medical-representative": "/medical-representative/dashboard",
    };
    router.push(paths[role]);
  };

  const roles = [
    {
      id: "patient" as UserRole,
      name: "Patient",
      description: "Explore healthcare services, book appointments, and manage your health",
      icon: User,
      color: "bg-[#DCE9E6]",
    },
    {
      id: "doctor" as UserRole,
      name: "Doctor",
      description: "Manage patients, appointments, and your professional profile",
      icon: Stethoscope,
      color: "bg-[#C7E8E1]",
    },
    {
      id: "vendor" as UserRole,
      name: "Vendor / Facility",
      description: "Manage healthcare facility, services, and operations",
      icon: Building2,
      color: "bg-[#DCE9E6]",
    },
    {
      id: "ambulance" as UserRole,
      name: "Ambulance Provider",
      description: "Manage fleet, emergency requests, and coverage areas",
      icon: Ambulance,
      color: "bg-[#C7E8E1]",
    },
    {
      id: "medical-representative" as UserRole,
      name: "Medical Representative",
      description: "Manage healthcare contacts, products, and visits",
      icon: Briefcase,
      color: "bg-[#DCE9E6]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F3] p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/login"
            className="flex items-center gap-2 text-[#57544E] hover:text-[#173F38] transition-colors"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
            <span className="font-medium text-[15px]">Back to Login</span>
          </Link>
        </div>

        {/* Logo */}
        <div className="text-center mb-12">
          <div className="mb-3 flex justify-center"><BrandLogo size="lg" /></div>
          <p className="text-[15px] text-[#57544E]">Select your role to continue</p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="bg-white rounded-[12px] shadow-sm border border-[#C8CAC5] p-6 hover:shadow-md hover:border-[#173F38] transition-all text-left group"
              >
                <div className={`w-14 h-14 ${role.color} rounded-[10px] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-[28px] h-[28px] text-[#173F38]" />
                </div>
                <h3 className="text-[18px] font-semibold text-[#141716] mb-2">{role.name}</h3>
                <p className="text-[13px] text-[#57544E] leading-relaxed">{role.description}</p>
              </button>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-[13px] text-[#68645C]">
            This is a prototype environment. Select any role to explore the SureCure platform.
          </p>
        </div>
      </div>
    </div>
  );
}
