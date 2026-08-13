"use client";

import { Suspense } from "react";
import AppointmentsClient from "./AppointmentsClient";

export default function AppointmentsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#68645C]">Loading appointments...</div>}>
      <AppointmentsClient />
    </Suspense>
  );
}
