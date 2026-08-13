export const THOUGHT_TOPICS = [
  { id: "cardiology", label: "Cardiology" }, { id: "mobility", label: "Mobility" },
  { id: "preventive-care", label: "Preventive Care" }, { id: "nutrition", label: "Nutrition" },
  { id: "wellness", label: "Wellness" }, { id: "mental-health", label: "Mental Health" },
  { id: "veterinary", label: "Veterinary" }, { id: "diagnostics", label: "Diagnostics" },
  { id: "blood-donation", label: "Blood Donation" }, { id: "emergency-care", label: "Emergency Care" },
] as const;
export type ThoughtTopicId = typeof THOUGHT_TOPICS[number]["id"];
export function isThoughtTopic(value: string): value is ThoughtTopicId { return THOUGHT_TOPICS.some(topic => topic.id === value); }
