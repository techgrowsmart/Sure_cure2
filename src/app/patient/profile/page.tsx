"use client";

import { Suspense } from "react";
import ProfileClient from "./ProfileClient";

export default function PatientProfilePage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#68645C]">Loading profile...</div>}>
      <ProfileClient />
    </Suspense>
  );
}
