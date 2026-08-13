"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Calendar, Clock, Users, FileText, Video, MapPin, Check, X, ChevronRight, Settings, LogOut, User, AlertCircle, Eye } from "lucide-react";
import Button from "@/components/shared/Button";
import StatusBadge, { type Status } from "@/components/shared/StatusBadge";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import Avatar from "@/components/shared/Avatar";

export default function DoctorDashboard() {
  const [requests, setRequests] = useState(demoData.appointments.filter(a => a.status === "requested"));
  const [reports, setReports] = useState(demoData.reports);

  const todayAppointments = demoData.appointments.filter(apt => apt.status === "confirmed" || apt.status === "upcoming");
  const recentPatients = demoData.patients.slice(0, 3);
  const pendingReports = reports.filter(r => r.status === "pending");

  const handleAcceptRequest = (requestId: string) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const handleDeclineRequest = (requestId: string) => {
    setRequests(prev => prev.filter(r => r.id !== requestId));
  };

  const handleMarkReviewed = (reportId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: "ready" as const } : r));
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Welcome, Dr. Sarah Jenkins"
        description="Here's your operational summary for today"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-[18px] h-[18px] text-[#173F38]" />
            <span className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Today</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{todayAppointments.length}</h3>
          <p className="text-[13px] text-[#57544E]">Appointments</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-[18px] h-[18px] text-[#173F38]" />
            <span className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Pending</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{requests.length}</h3>
          <p className="text-[13px] text-[#57544E]">Requests</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-[18px] h-[18px] text-[#173F38]" />
            <span className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Total</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{demoData.patients.length}</h3>
          <p className="text-[13px] text-[#57544E]">Active Patients</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-[18px] h-[18px] text-[#173F38]" />
            <span className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">To Review</span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{pendingReports.length}</h3>
          <p className="text-[13px] text-[#57544E]">Reports</p>
        </Panel>
      </div>

      {/* Today's Schedule */}
      <Panel padding="lg" className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[18px] font-semibold text-[#141716]">Today&apos;s Schedule</h2>
          <Button variant="outline" size="sm" href="/doctor/appointments">View Full Schedule</Button>
        </div>
        <div className="space-y-3">
          {todayAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="flex items-center gap-4 p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] hover:border-[#173F38] hover:shadow-sm transition-all group"
            >
              <Avatar src={appointment.patientImage} name={appointment.patientName} size="md" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{appointment.patientName}</h3>
                  <span className="text-[12px] text-[#68645C]">({appointment.visitType.replace("-", " ")})</span>
                </div>
                <p className="text-[13px] text-[#57544E] truncate">{appointment.notes || "General Consultation"}</p>
              </div>
              <div className="flex items-center gap-6 text-[13px] text-[#57544E]">
                <div className="flex items-center gap-2">
                  <Clock className="w-[14px] h-[14px] text-[#173F38]" />
                  <span className="font-medium text-[#141716]">{appointment.time}</span>
                </div>
                <StatusBadge status={appointment.status as Status} size="sm" />
              </div>
              <Button variant="primary" size="sm" className="px-5 ml-4">
                {appointment.visitType === "video-consultation" ? "Join Call" : "Open File"}
              </Button>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Appointment Requests */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Appointment Requests</h2>
            <Button variant="outline" size="sm" href="/doctor/requests">Manage All</Button>
          </div>
          <div className="space-y-4">
            {requests.slice(0, 3).map((request) => (
              <div
                key={request.id}
                className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar src={request.patientImage} name={request.patientName} size="md" />
                    <div>
                      <h3 className="font-bold text-[#141716] text-[15px]">{request.patientName}</h3>
                      <p className="text-[12px] text-[#68645C] font-medium uppercase tracking-wider">{request.visitType.replace("-", " ")}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px] font-bold text-[#141716]">{request.date}</p>
                    <p className="text-[12px] text-[#68645C]">{request.time}</p>
                  </div>
                </div>
                <div className="bg-white/60 p-2.5 rounded-lg mb-4 text-[13px] text-[#57544E]">
                  <p className="font-semibold text-[#173F38] mb-0.5">Reason for Visit:</p>
                  <p className="line-clamp-2">{request.notes}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleAcceptRequest(request.id)}
                  >
                    <Check className="w-[14px] h-[14px] mr-1.5" />
                    Accept
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleDeclineRequest(request.id)}
                  >
                    <X className="w-[14px] h-[14px] mr-1.5" />
                    Decline
                  </Button>
                </div>
              </div>
            ))}
            {requests.length === 0 && (
              <div className="text-center py-8">
                <p className="text-[#68645C] text-[13px]">No new appointment requests.</p>
              </div>
            )}
          </div>
        </Panel>

        {/* Recent Patients */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Recent Patients</h2>
            <Button variant="outline" size="sm" href="/doctor/patients">View Patient Directory</Button>
          </div>
          <div className="space-y-3">
            {recentPatients.map((patient) => (
              <div
                key={patient.id}
                className="flex items-center gap-4 p-3 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] hover:border-[#173F38] transition-all group"
              >
                <Avatar src={patient.image} name={patient.name} size="md" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#141716] text-[14px] group-hover:text-[#173F38] transition-colors">{patient.name}</h3>
                  <p className="text-[12px] text-[#57544E] truncate">{patient.mainConcern}</p>
                  <p className="text-[11px] text-[#68645C] mt-0.5">Last Visit: {new Date(patient.lastVisit).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                </div>
                <Button variant="ghost" size="sm" className="bg-white hover:bg-[#DCE9E6] h-8 w-8 p-0 flex items-center justify-center rounded-full">
                  <ChevronRight className="w-[16px] h-[16px]" />
                </Button>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Reports to Review */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Reports to Review</h2>
            <Button variant="outline" size="sm" href="/doctor/reports">All Reports</Button>
          </div>
          <div className="space-y-3">
            {pendingReports.slice(0, 3).map((report) => (
              <div
                key={report.id}
                className="flex items-center gap-4 p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group"
              >
                <div className="w-10 h-10 bg-[#DCE9E6] rounded-[10px] flex items-center justify-center flex-shrink-0 group-hover:bg-[#173F38] transition-colors">
                  <FileText className="w-[18px] h-[18px] text-[#173F38] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#141716] text-[14px]">{report.title}</h3>
                  <p className="text-[13px] text-[#173F38] font-medium">{report.patientName}</p>
                  <p className="text-[11px] text-[#68645C]">{new Date(report.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="bg-white hover:bg-[#EFEDE7]">
                    <Eye className="w-[14px] h-[14px]" />
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleMarkReviewed(report.id)}
                  >
                    Reviewed
                  </Button>
                </div>
              </div>
            ))}
            {pendingReports.length === 0 && (
              <div className="text-center py-8">
                <p className="text-[#68645C] text-[13px]">No reports pending review.</p>
              </div>
            )}
          </div>
        </Panel>

        {/* Practice Performance */}
        <Panel padding="lg">
          <h2 className="text-[18px] font-semibold text-[#141716] mb-6">Practice Performance</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
              <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Weekly Growth</p>
              <div className="flex items-baseline gap-2">
                <span className="text-[24px] font-bold text-[#173F38]">+12%</span>
                <span className="text-[11px] text-[#065F46] font-medium">▲ Higher</span>
              </div>
            </div>
            <div className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA]">
              <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-1">Satisfaction</p>
              <div className="flex items-baseline gap-2">
                <span className="text-[24px] font-bold text-[#173F38]">4.9</span>
                <span className="text-[11px] text-[#68645C] font-medium">/ 5.0</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-medium text-[#141716]">Appointment Utilization</span>
                <span className="text-[13px] font-bold text-[#173F38]">92%</span>
              </div>
              <div className="w-full bg-[#E9E4DA] rounded-full h-2">
                <div className="bg-[#173F38] h-2 rounded-full" style={{ width: "92%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-medium text-[#141716]">Report Turnaround</span>
                <span className="text-[13px] font-bold text-[#173F38]">4.2h</span>
              </div>
              <div className="w-full bg-[#E9E4DA] rounded-full h-2">
                <div className="bg-[#173F38] h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
            </div>
          </div>
          <Button variant="outline" className="w-full mt-6" href="/doctor/reports">
            View Detailed Insights
          </Button>
        </Panel>
      </div>

      {/* Quick Actions */}
      <Panel padding="lg">
        <h2 className="text-[18px] font-semibold text-[#141716] mb-6">Resource Management</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button variant="soft" href="/doctor/appointments" className="flex flex-col items-center gap-2 py-6 text-center">
            <Calendar className="w-[20px] h-[20px]" />
            <span className="text-[13px] font-bold">Schedule</span>
          </Button>
          <Button variant="soft" href="/doctor/patients" className="flex flex-col items-center gap-2 py-6 text-center">
            <Users className="w-[20px] h-[20px]" />
            <span className="text-[13px] font-bold">Patients</span>
          </Button>
          <Button variant="soft" href="/doctor/reports" className="flex flex-col items-center gap-2 py-6 text-center">
            <FileText className="w-[20px] h-[20px]" />
            <span className="text-[13px] font-bold">Records</span>
          </Button>
          <Button variant="soft" href="/doctor/settings" className="flex flex-col items-center gap-2 py-6 text-center">
            <Settings className="w-[20px] h-[20px]" />
            <span className="text-[13px] font-bold">Settings</span>
          </Button>
        </div>
      </Panel>
    </div>
  );
}
