export interface VendorReview {
  id: string;
  reviewer: string;
  rating: number;
  excerpt: string;
  date: string;
  status: "published" | "hidden";
  response?: string;
}

export const mockVendorReviews: VendorReview[] = [
  {
    id: "vrev-001",
    reviewer: "Aarav Mehta",
    rating: 5,
    excerpt: "Excellent care and very professional staff. Dr. Jenkins was thorough and explained everything clearly.",
    date: "2024-01-14",
    status: "published",
  },
  {
    id: "vrev-002",
    reviewer: "Priya Sharma",
    rating: 4,
    excerpt: "Good facilities and quick service. The waiting time could be improved during peak hours.",
    date: "2024-01-13",
    status: "published",
    response: "Thank you for your feedback. We're working on reducing wait times.",
  },
  {
    id: "vrev-003",
    reviewer: "Rohan Das",
    rating: 5,
    excerpt: "Outstanding cardiac care. The team was very supportive throughout my treatment.",
    date: "2024-01-12",
    status: "published",
  },
  {
    id: "vrev-004",
    reviewer: "Ananya Rao",
    rating: 4,
    excerpt: "Clean facility and modern equipment. The diagnostic team was very efficient.",
    date: "2024-01-11",
    status: "published",
  },
  {
    id: "vrev-005",
    reviewer: "Vikram Singh",
    rating: 5,
    excerpt: "Best hospital experience I've had. The staff genuinely cares about patients.",
    date: "2024-01-10",
    status: "published",
  },
];
