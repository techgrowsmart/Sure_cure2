export type ThoughtAuthorType = "doctor" | "veterinarian" | "hospital" | "clinic" | "lab" | "diagnostic-centre" | "blood-bank" | "pharmacy" | "ambulance-provider" | "medical-representative" | "verified-health-institution";
export type ThoughtPulse = "heartbeat" | "clear" | "backing" | "uplift" | "grateful";

export interface ThoughtAuthor {
  id: string;
  type: ThoughtAuthorType;
  name: string;
  credential: string;
  image: string;
  verified: boolean;
  profileHref: string;
}

export interface ThoughtPost {
  id: string;
  authorId: string;
  authorType: ThoughtAuthorType;
  author?: ThoughtAuthor;
  title?: string;
  body: string;
  excerpt: string;
  media?: Array<{ type: "image"; url: string; alt: string }>;
  topicIds: string[];
  pulseCounts: Record<ThoughtPulse, number>;
  selectedPulse?: ThoughtPulse;
  commentCount: number;
  publishedAt: string;
  updatedAt: string;
}

export interface ThoughtComment {
  id: string;
  thoughtId: string;
  authorUserId: string;
  authorName: string;
  body: string;
  createdAt: string;
  own: boolean;
}
