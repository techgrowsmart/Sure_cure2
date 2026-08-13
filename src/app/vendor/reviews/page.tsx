"use client";

import { useState } from "react";
import { demoData } from "@/data/demo";
import { Star, MessageSquare, Check, Eye, EyeOff, MoreHorizontal, ThumbsUp, Filter, Building2 } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import Avatar from "@/components/shared/Avatar";
import { cn } from "@/lib/utils";

interface ReviewItem { id: string; reviewer: string; reviewerImage: string; rating: number; excerpt: string; date: string; status: "published" | "hidden"; response: string | null; likes: number }

export default function VendorReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([
    { id: "1", reviewer: "Aarav Mehta", reviewerImage: "/demo/avatars/patients/aarav-mehta.jpg", rating: 5, excerpt: "Excellent cardiology department. The staff was very professional and the facility was top-notch.", date: "2 days ago", status: "published" as const, response: null, likes: 12 },
    { id: "2", reviewer: "Priya Sharma", reviewerImage: "/demo/avatars/patients/priya-sharma.jpg", rating: 4, excerpt: "Good facilities, but the waiting time was a bit long in the outpatient department.", date: "4 days ago", status: "published" as const, response: "Thank you for your feedback. We are working on improving our turnaround time.", likes: 8 },
    { id: "3", reviewer: "Vikram Singh", reviewerImage: "/demo/avatars/patients/vikram-singh.jpg", rating: 5, excerpt: "Saved my life during an emergency. The response time was incredible!", date: "1 week ago", status: "published" as const, response: null, likes: 24 },
    { id: "4", reviewer: "Neha Roy", reviewerImage: "/demo/avatars/patients/neha-roy.jpg", rating: 3, excerpt: "The diagnostic lab was efficient, but the pharmacy was quite crowded.", date: "2 weeks ago", status: "hidden" as const, response: null, likes: 2 },
  ]);

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  const handleReply = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, response: "Thank you for sharing your experience. We value your feedback." } : r));
  };

  const handleToggleVisibility = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, status: r.status === "published" ? "hidden" as const : "published" as const } : r));
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Patient Feedback"
        description="Monitor and manage your facility reputation and patient satisfaction"
        actions={
          <Button variant="outline" size="sm">
            <Filter className="w-[14px] h-[14px] mr-2" />
            Filter Reviews
          </Button>
        }
      />

      <Panel padding="lg" className="mb-8 border-l-4 border-l-[#173F38]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center md:border-r border-[#E9E4DA]">
            <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Aggregate Rating</p>
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <span className="text-[32px] font-black text-[#141716] leading-none">{averageRating}</span>
              <Star className="w-[20px] h-[20px] fill-yellow-400 text-yellow-400" />
            </div>
            <div className="flex items-center justify-center gap-0.5 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-3.5 h-3.5", i < Math.floor(Number(averageRating)) ? "fill-yellow-400 text-yellow-400" : "text-[#C8CAC5]")} />
              ))}
            </div>
          </div>
          <div className="text-center md:border-r border-[#E9E4DA]">
            <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Total Feedback</p>
            <p className="text-[32px] font-black text-[#173F38] leading-none">{reviews.length}</p>
            <p className="text-[12px] text-[#065F46] font-bold mt-3">+2 this week</p>
          </div>
          <div className="text-center md:border-r border-[#E9E4DA]">
            <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Response Rate</p>
            <p className="text-[32px] font-black text-[#141716] leading-none">
              {Math.round((reviews.filter(r => r.response).length / reviews.length) * 100)}%
            </p>
            <p className="text-[12px] text-[#68645C] font-medium mt-3">Needs attention</p>
          </div>
          <div className="text-center">
            <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2">Public Reach</p>
            <p className="text-[32px] font-black text-[#141716] leading-none">12.4k</p>
            <p className="text-[12px] text-[#68645C] font-medium mt-3">Impressions</p>
          </div>
        </div>
      </Panel>

      <div className="space-y-4">
        {reviews.map((review) => (
          <Panel key={review.id} padding="none" className={cn(
            "overflow-hidden hover:shadow-md transition-all group",
            review.status === "hidden" ? "opacity-60 bg-[#F8F7F3]" : ""
          )}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar src={review.reviewerImage} name={review.reviewer} size="lg" />
                  <div>
                    <h3 className="font-bold text-[#141716] text-[16px]">{review.reviewer}</h3>
                    <div className="flex items-center gap-3 mt-0.5">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn("w-[14px] h-[14px]", i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-[#C8CAC5]")} />
                        ))}
                      </div>
                      <span className="text-[12px] text-[#68645C] font-medium">• {review.date}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F8F7F3] rounded-full border border-[#E9E4DA] text-[11px] font-bold text-[#68645C]">
                    <ThumbsUp className="w-3 h-3" />
                    <span>{review.likes} Helpful</span>
                  </div>
                  <Button variant="ghost" size="sm" className="w-8 h-8 p-0 flex items-center justify-center">
                    <MoreHorizontal className="w-[16px] h-[16px]" />
                  </Button>
                </div>
              </div>

              <div className="bg-[#F8F7F3] p-4 rounded-[12px] border border-[#E9E4DA] mb-6">
                <p className="text-[14px] text-[#57544E] leading-relaxed italic">&ldquo;{review.excerpt}&rdquo;</p>
              </div>

              {review.response && (
                <div className="mb-6 ml-6 border-l-2 border-[#DCE9E6] pl-6 py-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-[#173F38] flex items-center justify-center">
                      <Building2 className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-[11px] font-bold text-[#141716] uppercase tracking-wider">Facility Response</span>
                  </div>
                  <p className="text-[13px] text-[#173F38] font-medium leading-relaxed">{review.response}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-[#F0EFEA]">
                <div className="flex gap-2.5">
                  {!review.response ? (
                    <Button variant="primary" size="sm" className="px-6" onClick={() => handleReply(review.id)}>
                      <MessageSquare className="w-[14px] h-[14px] mr-2" />
                      Write a Reply
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm" className="px-6">
                      Edit Response
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => handleToggleVisibility(review.id)}>
                    {review.status === "published" ? (
                      <><EyeOff className="w-[14px] h-[14px] mr-2" /> Hide Review</>
                    ) : (
                      <><Eye className="w-[14px] h-[14px] mr-2" /> Publish Review</>
                    )}
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded",
                    review.status === "published" ? "text-[#065F46] bg-[#D1FAE5]" : "text-[#991B1B] bg-[#FEE2E2]"
                  )}>
                    {review.status}
                  </span>
                </div>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
