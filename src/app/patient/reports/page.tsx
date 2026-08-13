"use client";

import { Suspense } from "react";
import ReportsClient from "./ReportsClient";

export default function ReportsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-[#68645C]">Loading records...</div>}>
      <ReportsClient />
    </Suspense>
  );
}
