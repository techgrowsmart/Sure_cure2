"use client";

import { useState, useMemo, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  Home,
  X,
  Loader2,
  AlertCircle,
  MessageCircle,
  ChevronRight,
  Phone,
} from "lucide-react";
import Button from "@/components/shared/Button";
import FilterChip from "@/components/shared/FilterChip";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";
import Dialog from "@/components/shared/Dialog";
import Panel from "@/components/shared/Panel";
import WhatsAppConnectButton from "@/components/patient/contact/WhatsAppConnectButton";
import { usePatientAppointments } from "@/lib/patient/use-patient-appointments";
import { demoData } from "@/data/demo";
import type { PatientAppointment, PatientAppointmentStatus } from "@/types/patient";
import { cn } from "@/lib/utils";

const FILTERS: { id: PatientAppointmentStatus; label: string }[] = [
  { id: "upcoming", label: "Upcoming" },
  { id: "confirmed", label: "Confirmed" },
  { id: "requested", label: "Requested" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

const VISIT_ICONS: Record<string, React.ElementType> = {
  "in-person": MapPin,
  video: Video,
  "home-visit": Home,
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function WhatsAppAction({
  appointment,
  variant = "default",
}: {
  appointment: PatientAppointment;
  variant?: "compact" | "default";
}) {
  const doctor = demoData.doctors.find((d) => d.id === appointment.providerId);
  if (!doctor) return null;

  return (
    <WhatsAppConnectButton
      contact={doctor.whatsappContact}
      providerId={doctor.id}
      providerName={doctor.name}
      providerType="doctor"
      source="appointments"
      listingId={appointment.id}
      variant={variant === "compact" ? "compact" : "default"}
    />
  );
}

export default function AppointmentsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const { data, loading, error, selected, refresh, select, cancel, reschedule } =
    usePatientAppointments();

  const activeFilter = (searchParams.get("status") ?? "all").toLowerCase();
  const [detailOpen, setDetailOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: data.length };
    FILTERS.forEach((f) => {
      out[f.id] = data.filter((a) => a.status === f.id).length;
    });
    return out;
  }, [data]);

  const filteredAppointments = useMemo(() => {
    if (activeFilter === "all") return data;
    return data.filter((a) => a.status === activeFilter);
  }, [data, activeFilter]);

  const upcomingCount = useMemo(() => data.filter((a) => a.status === "upcoming" || a.status === "confirmed").length, [data]);
  const completedCount = useMemo(() => counts.completed, [counts]);
  const cancelledCount = useMemo(() => counts.cancelled, [counts]);

  const setStatus = useCallback(
    (status: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (status !== "all") {
        params.set("status", status);
      } else {
        params.delete("status");
      }
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const openDetail = useCallback(
    async (id: string) => {
      await select(id);
      setDetailOpen(true);
    },
    [select]
  );

  const handleReschedule = useCallback(async () => {
    if (!selected || !newDate) return;
    setProcessing(true);
    setActionError(null);
    try {
      await reschedule(selected.id, newDate);
      setRescheduleOpen(false);
      setDetailOpen(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Reschedule failed");
    } finally {
      setProcessing(false);
    }
  }, [selected, newDate, reschedule]);

  const handleCancel = useCallback(async () => {
    if (!selected) return;
    setProcessing(true);
    setActionError(null);
    try {
      await cancel(selected.id);
      setCancelOpen(false);
      setDetailOpen(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Cancel failed");
    } finally {
      setProcessing(false);
    }
  }, [selected, cancel]);

  const openReschedule = useCallback(() => {
    if (!selected) return;
    const now = new Date(selected.scheduledStart);
    const min = new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 16);
    setNewDate(min);
    setRescheduleOpen(true);
  }, [selected]);

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex h-64 items-center justify-center rounded-[16px] border border-[#E9E4DA] bg-white">
          <Loader2 className="h-8 w-8 animate-spin text-[#173F38]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="rounded-[16px] border border-[#FEE2E2] bg-[#FEF2F2] p-6 text-center">
          <AlertCircle className="mx-auto h-8 w-8 text-[#C93635]" />
          <p className="mt-3 text-[#C93635]">{error}</p>
          <Button variant="outline" size="md" className="mt-4" onClick={refresh}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const active = selected;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-[20px] font-semibold text-[#141716]">My Appointments</h1>
        <p className="text-[13px] text-[#68645C]">Manage your upcoming and past appointments</p>
      </div>

      {/* Summary Strip */}
      <div className="mb-6 grid grid-cols-3 gap-3 rounded-[12px] border border-[#C8CAC5] bg-white p-4 sm:gap-6">
        <div className="text-center">
          <p className="text-[22px] font-bold text-[#173F38]">{upcomingCount}</p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#68645C]">Upcoming</p>
        </div>
        <div className="text-center border-x border-[#E9E4DA]">
          <p className="text-[22px] font-bold text-[#1F9D5A]">{completedCount}</p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#68645C]">Completed</p>
        </div>
        <div className="text-center">
          <p className="text-[22px] font-bold text-[#68645C]">{cancelledCount}</p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#68645C]">Cancelled</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <FilterChip active={activeFilter === "all"} size="md" onClick={() => setStatus("all")}>
          All ({counts.all})
        </FilterChip>
        {FILTERS.map((f) => (
          <FilterChip
            key={f.id}
            active={activeFilter === f.id}
            size="md"
            onClick={() => setStatus(f.id)}
          >
            {f.label} ({counts[f.id]})
          </FilterChip>
        ))}
        {activeFilter !== "all" && (
          <Button variant="ghost" size="sm" onClick={() => setStatus("all")}>
            <X className="mr-1 h-4 w-4" /> Clear
          </Button>
        )}
      </div>

      {/* Appointments List */}
      <div className="grid gap-4">
        {filteredAppointments.map((appointment) => {
          const VisitIcon = VISIT_ICONS[appointment.visitMode] ?? MapPin;
          return (
            <button
              key={appointment.id}
              onClick={() => openDetail(appointment.id)}
              className="w-full rounded-[12px] border border-[#C8CAC5] bg-white p-4 text-left transition hover:shadow-md hover:border-[#A9ACA7] focus:outline-none focus:ring-2 focus:ring-[#173F38]"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-4">
                  <Avatar
                    src={appointment.providerImage}
                    name={appointment.providerName}
                    size="lg"
                  />
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#141716]">{appointment.providerName}</h3>
                    <p className="text-[13px] text-[#173F38]">{appointment.specialty}</p>
                    {appointment.facilityName && (
                      <p className="text-[12px] text-[#68645C]">{appointment.facilityName}</p>
                    )}
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#57544E]">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" /> {formatDate(appointment.scheduledStart)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {formatTime(appointment.scheduledStart)}
                      </span>
                      <span className="flex items-center gap-1 capitalize">
                        <VisitIcon className="h-3.5 w-3.5" /> {appointment.visitMode.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge status={appointment.status as Status} size="sm" />
                  <ChevronRight className="h-4 w-4 text-[#C8CAC5]" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {filteredAppointments.length === 0 && (
        <Panel padding="lg" className="mt-4 text-center">
          <Calendar className="mx-auto h-10 w-10 text-[#C8CAC5]" />
          <h3 className="mt-4 text-[16px] font-semibold text-[#141716]">No appointments</h3>
          <p className="mt-1 text-[13px] text-[#68645C]">You have no {activeFilter} appointments right now.</p>
        </Panel>
      )}

      {/* Detail Dialog */}
      <Dialog
        isOpen={detailOpen && active !== undefined}
        onClose={() => setDetailOpen(false)}
        title="Appointment Details"
        size="md"
      >
        {active && (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <Avatar src={active.providerImage} name={active.providerName} size="xl" />
              <div className="min-w-0 flex-1">
                <h3 className="text-[18px] font-semibold text-[#141716]">{active.providerName}</h3>
                <p className="text-[13px] text-[#173F38]">{active.specialty}</p>
                {active.facilityName && (
                  <p className="text-[12px] text-[#68645C]">{active.facilityName}</p>
                )}
                <div className="mt-2">
                  <StatusBadge status={active.status as Status} size="sm" />
                </div>
              </div>
            </div>

            <div className="grid gap-3 rounded-[10px] border border-[#E9E4DA] bg-[#F8F7F3] p-4 text-[13px]">
              <div className="flex items-center gap-2 text-[#57544E]">
                <Calendar className="h-4 w-4 text-[#68645C]" />
                <span>{formatDate(active.scheduledStart)}</span>
              </div>
              <div className="flex items-center gap-2 text-[#57544E]">
                <Clock className="h-4 w-4 text-[#68645C]" />
                <span>{formatTime(active.scheduledStart)}</span>
              </div>
              <div className="flex items-center gap-2 text-[#57544E] capitalize">
                <MapPin className="h-4 w-4 text-[#68645C]" />
                <span>{active.visitMode.replace("-", " ")}</span>
              </div>
              {active.reason && (
                <div className="pt-2 text-[#57544E]">
                  <span className="font-medium text-[#141716]">Reason: </span>
                  {active.reason}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="md" onClick={openReschedule} disabled={active.status === "cancelled"}>
                <Calendar className="mr-2 h-4 w-4" /> Reschedule
              </Button>
              <Button
                variant="ghost"
                size="md"
                className="text-[#C93635] hover:bg-[#FEE2E2]"
                onClick={() => setCancelOpen(true)}
                disabled={active.status === "cancelled"}
              >
                Cancel
              </Button>
              <WhatsAppAction appointment={active} variant="default" />
            </div>
          </div>
        )}
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog
        isOpen={rescheduleOpen && active !== undefined}
        onClose={() => setRescheduleOpen(false)}
        title="Reschedule Appointment"
        size="sm"
      >
        {active && (
          <div className="space-y-4">
            <p className="text-[13px] text-[#57544E]">
              Select a new date and time for your appointment with{" "}
              <span className="font-semibold text-[#141716]">{active.providerName}</span>.
            </p>
            {actionError && (
              <div className="rounded-[10px] bg-[#FEF2F2] p-3 text-[13px] text-[#C93635]">{actionError}</div>
            )}
            <input
              type="datetime-local"
              value={newDate}
              min={new Date(new Date().getTime() + 60 * 60 * 1000).toISOString().slice(0, 16)}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full rounded-[10px] border border-[#C8CAC5] px-3 py-2 text-[13px] outline-none focus:border-[#173F38] focus:ring-2 focus:ring-[#173F38]/20"
            />
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setRescheduleOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleReschedule} disabled={!newDate || processing}>
                {processing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Confirm Reschedule
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Cancel Confirm Dialog */}
      <Dialog
        isOpen={cancelOpen && active !== undefined}
        onClose={() => setCancelOpen(false)}
        title="Cancel Appointment"
        size="sm"
      >
        {active && (
          <div className="space-y-4">
            <p className="text-[13px] text-[#57544E]">
              Are you sure you want to cancel your appointment with{" "}
              <span className="font-semibold text-[#141716]">{active.providerName}</span> on{" "}
              {formatDate(active.scheduledStart)}?
            </p>
            {actionError && (
              <div className="rounded-[10px] bg-[#FEF2F2] p-3 text-[13px] text-[#C93635]">{actionError}</div>
            )}
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setCancelOpen(false)}>
                Keep Appointment
              </Button>
              <Button variant="danger" onClick={handleCancel} disabled={processing}>
                {processing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Confirm Cancel
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
