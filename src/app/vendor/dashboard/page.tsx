"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Calendar, Users, MessageSquare, Star, Check, X, Plus, Building2, AlertCircle, TrendingUp, ArrowUpRight, Clock, Settings } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import StatusBadge from "@/components/shared/StatusBadge";
import Avatar from "@/components/shared/Avatar";
import { cn } from "@/lib/utils";

export default function VendorDashboard() {
  const [enquiries, setEnquiries] = useState(demoData.ambulance.requests.slice(0, 5).map(r => ({
    id: r.id,
    name: r.patientName,
    service: "Emergency Transport",
    message: r.medicalNotes || "Emergency ambulance request",
    status: "new",
    date: "Today",
    time: r.requestTime
  })));
  
  const [reviews, setReviews] = useState([
    { id: "1", reviewer: "Aarav Mehta", rating: 5, excerpt: "Excellent cardiology department. The staff was very professional.", date: "2 days ago", response: null },
    { id: "2", reviewer: "Priya Sharma", rating: 4, excerpt: "Good facilities, but the waiting time was a bit long.", date: "4 days ago", response: "Thank you for your feedback. We are working on improving our turnaround time." },
    { id: "3", reviewer: "Vikram Singh", rating: 5, excerpt: "Saved my life during an emergency. Highly recommended!", date: "1 week ago", response: null },
  ]);

  const todayAppointments = 48;
  const activeDoctors = 32;
  const newEnquiries = enquiries.filter(e => e.status === "new").length;
  const pendingReviews = reviews.filter(r => !r.response).length;

  const handleRespondEnquiry = (enquiryId: string) => {
    setEnquiries(prev => prev.map(e => e.id === enquiryId ? { ...e, status: "in-progress" } : e));
  };

  const handleReplyReview = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, response: "Thank you for your feedback." } : r));
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Welcome back, City Care Hospital"
        description="Here's your facility's operational summary for today"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-[14px] h-[14px] mr-2" />
            New Admission
          </Button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Calendar className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#065F46] font-bold bg-[#D1FAE5] px-1.5 py-0.5 rounded flex items-center gap-0.5">
              <ArrowUpRight className="w-[10px] h-[10px]" />
              8%
            </span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{todayAppointments}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Today&apos;s Appointments</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Users className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <span className="text-[11px] text-[#68645C] font-bold bg-[#F8F7F3] px-1.5 py-0.5 rounded border border-[#E9E4DA]">
              32 Active
            </span>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{activeDoctors}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Total Specialists</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
              <MessageSquare className="w-[18px] h-[18px] text-[#92400E]" />
            </div>
            {newEnquiries > 0 && (
              <span className="w-2 h-2 bg-[#C93635] rounded-full"></span>
            )}
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{newEnquiries}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">New Enquiries</p>
        </Panel>
        <Panel padding="md">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#DCE9E6] flex items-center justify-center">
              <Star className="w-[18px] h-[18px] text-[#173F38]" />
            </div>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-[10px] h-[10px] fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <h3 className="text-[28px] font-bold text-[#141716]">{pendingReviews}</h3>
          <p className="text-[13px] text-[#68645C] font-medium">Pending Reviews</p>
        </Panel>
      </div>

      {/* Operations Overview */}
      <Panel padding="lg" className="mb-8 border-l-4 border-l-[#173F38]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-[18px] font-semibold text-[#141716]">Operational Status</h2>
            <p className="text-[13px] text-[#68645C]">Real-time facility utilization and metrics</p>
          </div>
          <Button variant="soft" size="sm">
            <TrendingUp className="w-[14px] h-[14px] mr-2" />
            Report Insights
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Bed Occupancy</p>
            <p className="text-[22px] font-bold text-[#141716]">78%</p>
            <div className="w-full bg-[#E9E4DA] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#173F38] h-full" style={{ width: "78%" }}></div>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Avg Wait Time</p>
            <p className="text-[22px] font-bold text-[#141716]">14m</p>
            <p className="text-[11px] text-[#065F46] font-medium">↓ 2m from yesterday</p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Pharmacy Orders</p>
            <p className="text-[22px] font-bold text-[#141716]">126</p>
            <p className="text-[11px] text-[#68645C]">84 delivered today</p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] text-[#68645C] font-bold uppercase tracking-wider">Staff On-Duty</p>
            <p className="text-[22px] font-bold text-[#141716]">64</p>
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-[#DCE9E6]"></div>
              ))}
              <div className="w-6 h-6 rounded-full border-2 border-white bg-[#F8F7F3] flex items-center justify-center text-[8px] font-bold">+59</div>
            </div>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Enquiries */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Active Enquiries</h2>
            <Button variant="outline" size="sm" href="/vendor/enquiries">View All Inbox</Button>
          </div>
          <div className="space-y-4">
            {enquiries.slice(0, 3).map((enquiry) => (
              <div key={enquiry.id} className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] hover:border-[#173F38] transition-all group">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Avatar name={enquiry.name} size="sm" />
                    <div>
                      <h3 className="font-bold text-[#141716] text-[15px] group-hover:text-[#173F38] transition-colors">{enquiry.name}</h3>
                      <p className="text-[12px] text-[#173F38] font-semibold">{enquiry.service}</p>
                    </div>
                  </div>
                  <StatusBadge status={enquiry.status === "new" ? "pending" : enquiry.status === "in-progress" ? "active" : "completed"} size="sm" />
                </div>
                <p className="text-[13px] text-[#57544E] mb-4 line-clamp-2 leading-relaxed bg-white/50 p-2 rounded-lg">{enquiry.message}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] text-[#68645C] font-medium">
                    <Clock className="w-[12px] h-[12px]" />
                    <span>{enquiry.time}</span>
                  </div>
                  {enquiry.status === "new" && (
                    <Button variant="primary" size="sm" className="h-8 px-4" onClick={() => handleRespondEnquiry(enquiry.id)}>
                      Respond Now
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Recent Reviews */}
        <Panel padding="lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[18px] font-semibold text-[#141716]">Patient Feedback</h2>
            <Button variant="outline" size="sm" href="/vendor/reviews">See Reputation</Button>
          </div>
          <div className="space-y-4">
            {reviews.slice(0, 3).map((review) => (
              <div key={review.id} className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={review.reviewer} size="sm" />
                    <div>
                      <h3 className="font-bold text-[#141716] text-[15px]">{review.reviewer}</h3>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn("w-[12px] h-[12px]", i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-[#C8CAC5]")} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-[12px] text-[#68645C] font-medium">{review.date}</span>
                </div>
                <p className="text-[13px] text-[#57544E] mb-4 italic">&ldquo;{review.excerpt}&rdquo;</p>
                {review.response ? (
                  <div className="bg-[#DCE9E6] p-2.5 rounded-lg border border-[#173F38]/10">
                    <p className="text-[11px] font-bold text-[#173F38] uppercase tracking-wider mb-1">Your Response</p>
                    <p className="text-[12px] text-[#173F38] line-clamp-1">{review.response}</p>
                  </div>
                ) : (
                  <Button variant="soft" size="sm" className="h-8" onClick={() => handleReplyReview(review.id)}>
                    Write a Reply
                  </Button>
                )}
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Department Activity */}
      <Panel padding="lg" className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[18px] font-semibold text-[#141716]">Department Load</h2>
          <Button variant="outline" size="sm" href="/vendor/departments">Manage Units</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {demoData.hospitals[0].specialties.map((dept, index) => (
            <div key={dept} className="p-4 bg-[#F8F7F3] rounded-[12px] border border-[#E9E4DA] group hover:border-[#173F38] transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-bold text-[#141716]">{dept}</span>
                <div className="w-2 h-2 rounded-full bg-[#065F46]"></div>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[20px] font-bold text-[#173F38]">{12 + (index * 4)}</span>
                <span className="text-[11px] text-[#68645C]">Patients today</span>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Quick Actions */}
      <Panel padding="lg">
        <h2 className="text-[18px] font-semibold text-[#141716] mb-6">Admin Quick Links</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Button variant="outline" href="/vendor/team" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Users className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Manage Staff</span>
          </Button>
          <Button variant="outline" href="/vendor/services" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Plus className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Add Service</span>
          </Button>
          <Button variant="outline" href="/vendor/enquiries" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <MessageSquare className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Patient Inbox</span>
          </Button>
          <Button variant="outline" href="/vendor/facility" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Building2 className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Profile</span>
          </Button>
          <Button variant="outline" href="/vendor/settings" className="flex flex-col items-center gap-2 py-6 text-center group border-dashed hover:bg-[#DCE9E6]">
            <Settings className="w-[24px] h-[24px] text-[#68645C] group-hover:text-[#173F38]" />
            <span className="text-[13px] font-bold text-[#141716]">Config</span>
          </Button>
        </div>
      </Panel>
    </div>
  );
}
