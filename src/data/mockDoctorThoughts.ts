export interface DoctorThought {
  id: string;
  title: string;
  category: "cardiology" | "preventive-care" | "nutrition" | "lifestyle" | "wellness" | "patient-education";
  content: string;
  publishedAt: string;
  status: "published" | "draft";
  likes: number;
  comments: number;
  views: number;
}

export const mockDoctorThoughts: DoctorThought[] = [
  {
    id: "thought-001",
    title: "5 Everyday Habits That Support Heart Health",
    category: "cardiology",
    content: "Simple lifestyle changes can significantly improve cardiovascular health. Regular exercise, a balanced diet, stress management, adequate sleep, and avoiding tobacco are key factors...",
    publishedAt: "2024-01-10",
    status: "published",
    likes: 234,
    comments: 45,
    views: 1523,
  },
  {
    id: "thought-002",
    title: "Why Regular Blood Pressure Monitoring Matters",
    category: "preventive-care",
    content: "Monitoring blood pressure regularly helps detect hypertension early and allows for timely intervention. Home monitoring combined with regular check-ups provides a complete picture...",
    publishedAt: "2024-01-08",
    status: "published",
    likes: 189,
    comments: 32,
    views: 987,
  },
  {
    id: "thought-003",
    title: "Understanding Cholesterol: Good vs Bad",
    category: "patient-education",
    content: "Not all cholesterol is harmful. Understanding the difference between LDL and HDL cholesterol is crucial for making informed dietary and lifestyle decisions...",
    publishedAt: "2024-01-05",
    status: "published",
    likes: 312,
    comments: 56,
    views: 2104,
  },
  {
    id: "thought-004",
    title: "Stress Management for Heart Patients",
    category: "lifestyle",
    content: "Chronic stress can exacerbate heart conditions. Learning effective stress management techniques including meditation, deep breathing, and regular physical activity...",
    publishedAt: "2024-01-12",
    status: "draft",
    likes: 0,
    comments: 0,
    views: 0,
  },
];
