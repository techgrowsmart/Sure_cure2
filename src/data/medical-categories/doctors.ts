import type { MedicalCategoryGroup, MedicalSystemDefinition } from "./types";
import { alliedHealthProfessions } from "./allied-health";

export const allopathicDoctors: MedicalCategoryGroup[] = [
  {
    id: "primary-care-general",
    label: "Primary Care & General",
    categories: [
      { id: "general-physician", label: "General Physician", description: "First point of contact", searchTerms: ["general doctor", "physician", "general medicine"] },
      { id: "family-medicine", label: "Family Medicine", description: "Whole family care" },
      { id: "internal-medicine", label: "Internal Medicine", description: "Adult diseases" },
      { id: "emergency-medicine", label: "Emergency Medicine", description: "ER specialist" },
      { id: "preventive-medicine", label: "Preventive Medicine", description: "Health screening" },
    ],
  },
  {
    id: "surgical-specialties",
    label: "Surgical Specialties",
    categories: [
      { id: "general-surgery", label: "General Surgery", description: "Abdominal, hernia, appendix" },
      { id: "orthopedic-surgery", label: "Orthopedic Surgery", description: "Bones, joints, spine" },
      { id: "cardiothoracic-surgery", label: "Cardiothoracic Surgery", description: "Heart & chest" },
      { id: "neurosurgery", label: "Neurosurgery", description: "Brain & spine surgery" },
      { id: "plastic-reconstructive-surgery", label: "Plastic/Reconstructive Surgery", description: "Cosmetic & reconstructive" },
      { id: "urology", label: "Urology", description: "Urinary tract, male reproductive" },
      { id: "ent-surgery", label: "ENT Surgery", description: "Ear, nose, throat" },
      { id: "ophthalmology", label: "Ophthalmology", description: "Eye surgery" },
      { id: "vascular-surgery", label: "Vascular Surgery", description: "Blood vessels" },
      { id: "pediatric-surgery", label: "Pediatric Surgery", description: "Children's surgery" },
      { id: "oncosurgery", label: "Oncosurgery", description: "Cancer surgery" },
      { id: "transplant-surgery", label: "Transplant Surgery", description: "Organ transplant" },
      { id: "minimally-invasive-laparoscopic-surgery", label: "Minimally Invasive/Laparoscopic Surgery", description: "Keyhole surgery" },
    ],
  },
  {
    id: "medical-specialties",
    label: "Medical Specialties",
    categories: [
      { id: "cardiology", label: "Cardiology", description: "Heart diseases" },
      { id: "neurology", label: "Neurology", description: "Brain & nerve disorders" },
      { id: "nephrology", label: "Nephrology", description: "Kidney diseases" },
      { id: "endocrinology", label: "Endocrinology", description: "Hormones & diabetes" },
      { id: "gastroenterology", label: "Gastroenterology", description: "Digestive system" },
      { id: "pulmonology", label: "Pulmonology", description: "Lung & respiratory" },
      { id: "rheumatology", label: "Rheumatology", description: "Joint & autoimmune" },
      { id: "hematology", label: "Hematology", description: "Blood disorders" },
      { id: "oncology", label: "Oncology", description: "Cancer treatment" },
      { id: "dermatology", label: "Dermatology", description: "Skin diseases" },
      { id: "psychiatry", label: "Psychiatry", description: "Mental health" },
      { id: "radiology", label: "Radiology", description: "Imaging & diagnosis" },
      { id: "anesthesiology", label: "Anesthesiology", description: "Pain & sedation" },
      { id: "pathology", label: "Pathology", description: "Disease diagnosis" },
      { id: "nuclear-medicine", label: "Nuclear Medicine", description: "Radioactive treatments" },
      { id: "infectious-disease", label: "Infectious Disease", description: "Infections & tropical" },
      { id: "immunology-allergy", label: "Immunology/Allergy", description: "Immune disorders" },
      { id: "geriatrics", label: "Geriatrics", description: "Elderly care" },
      { id: "sports-medicine", label: "Sports Medicine", description: "Athletes & injuries" },
    ],
  },
  {
    id: "women-children",
    label: "Women & Children",
    categories: [
      { id: "obstetrics-gynecology", label: "Obstetrics & Gynecology", description: "Pregnancy, female health" },
      { id: "reproductive-medicine-ivf", label: "Reproductive Medicine/IVF", description: "Fertility specialist" },
      { id: "pediatric-medicine", label: "Pediatric Medicine", description: "Children diseases" },
      { id: "neonatology", label: "Neonatology", description: "Newborn care" },
      { id: "pediatric-cardiology", label: "Pediatric Cardiology", description: "Children's heart" },
      { id: "pediatric-neurology", label: "Pediatric Neurology", description: "Children's brain" },
      { id: "adolescent-medicine", label: "Adolescent Medicine", description: "Teen health" },
    ],
  },
  {
    id: "other-specialties",
    label: "Other Specialties",
    categories: [
      { id: "dentistry-oral-surgery", label: "Dentistry & Oral Surgery", description: "Teeth & jaw" },
      { id: "oral-maxillofacial-surgery", label: "Oral & Maxillofacial Surgery", description: "Face & jaw surgery" },
      { id: "prosthodontics", label: "Prosthodontics", description: "Dental implants, dentures" },
      { id: "orthodontics", label: "Orthodontics", description: "Braces, alignment" },
      { id: "periodontics", label: "Periodontics", description: "Gum diseases" },
      { id: "endodontics", label: "Endodontics", description: "Root canal" },
      { id: "pediatric-dentistry", label: "Pediatric Dentistry", description: "Children's teeth" },
      { id: "cosmetic-aesthetic-medicine", label: "Cosmetic/Aesthetic Medicine", description: "Botox, fillers, lasers" },
      { id: "bariatric-medicine", label: "Bariatric Medicine", description: "Weight management" },
      { id: "pain-management", label: "Pain Management", description: "Chronic pain" },
      { id: "palliative-care", label: "Palliative Care", description: "End-of-life care" },
      { id: "rehabilitation-medicine", label: "Rehabilitation Medicine", description: "Recovery & physio" },
      { id: "aerospace-medicine", label: "Aerospace Medicine", description: "Aviation health" },
      { id: "forensic-medicine", label: "Forensic Medicine", description: "Legal medicine" },
    ],
  },
];

export const ayurvedicDoctors: MedicalCategoryGroup[] = [
  {
    id: "ayurvedic-specialties",
    label: "Ayurvedic Specialties",
    categories: [
      { id: "kayachikitsa", label: "Kayachikitsa (कयचिकित्सा)", description: "Internal Medicine" },
      { id: "shalya-tantra", label: "Shalya Tantra (शल्य तन्त्र)", description: "Surgery" },
      { id: "shalakya-tantra", label: "Shalakya Tantra (शलाक्य तन्त्र)", description: "ENT & Eye (Head region)" },
      { id: "kaumarabhritya", label: "Kaumarabhritya (कुमारभृत्य)", description: "Pediatrics & Obstetrics" },
      { id: "agada-tantra", label: "Agada Tantra (गद तन्त्र)", description: "Toxicology & Forensic" },
      { id: "rasayana", label: "Rasayana (रसायन)", description: "Rejuvenation & Geriatrics" },
      { id: "vajikarana", label: "Vajikarana (वाजीकरण)", description: "Reproductive & Aphrodisiac" },
      { id: "graha-chikitsa", label: "Graha Chikitsa (ग्रह चिकित्सा)", description: "Psychiatry & Psychology" },
      { id: "panchakarma-specialist", label: "Panchakarma Specialist (पञ्चकर्म)", description: "Detoxification therapies" },
      { id: "herbal-medicine", label: "Herbal Medicine (वनौषधि)", description: "Herbal formulations" },
      { id: "kayachalakitsa-obesity", label: "Kayachalakitsa (Obesity)", description: "Weight management" },
      { id: "amayikachikitsa-rheumatology", label: "Amayikachikitsa (Rheumatology)", description: "Joint & arthritis" },
    ],
  },
];

export const homeopathicDoctors: MedicalCategoryGroup[] = [
  {
    id: "homeopathic-specialties",
    label: "Homeopathic Specialties",
    categories: [
      { id: "classical-homeopathy", label: "Classical Homeopathy", description: "Single remedy, constitutional" },
      { id: "materia-medica-specialist", label: "Materia Medica Specialist", description: "Drug knowledge expert" },
      { id: "repertory-expert", label: "Repertory Expert", description: "Case analysis specialist" },
      { id: "organon-of-medicine", label: "Organon of Medicine", description: "Philosophy-based practice" },
      { id: "clinical-homeopathy", label: "Clinical Homeopathy", description: "Disease-specific approach" },
      { id: "pediatric-homeopathy", label: "Pediatric Homeopathy", description: "Children treatment" },
      { id: "psychiatric-homeopathy", label: "Psychiatric Homeopathy", description: "Mental health" },
      { id: "dermatological-homeopathy", label: "Dermatological Homeopathy", description: "Skin conditions" },
      { id: "gynecological-homeopathy", label: "Gynecological Homeopathy", description: "Women's health" },
      { id: "allergic-homeopathy", label: "Allergic Homeopathy", description: "Allergy management" },
      { id: "chronic-disease-homeopathy", label: "Chronic Disease Homeopathy", description: "Long-term illness" },
      { id: "acute-homeopathic-emergency", label: "Acute/Homeopathic Emergency", description: "Emergency care" },
    ],
  },
];

export const unaniDoctors: MedicalCategoryGroup[] = [
  {
    id: "unani-specialties",
    label: "Unani Specialties",
    categories: [
      { id: "moalajat", label: "Moalajat (General Medicine)", description: "Internal medicine" },
      { id: "ilmul-advia", label: "Ilmul Advia (Pharmacology)", description: "Drug expertise" },
      { id: "tahaffuzi-wa-samaji-tib", label: "Tahaffuzi wa Samaji Tib", description: "Preventive & social medicine" },
      { id: "ilmul-qabalat-wa-amraze-niswan", label: "Ilmul Qabalat wa Amraze Niswan", description: "OB/GYN" },
      { id: "kulliyat", label: "Kulliyat (Basic Principles)", description: "Foundational Unani" },
      { id: "ilmul-saida", label: "Ilmul Saida (Pharmacy)", description: "Compounding" },
      { id: "fasil", label: "Fasil (Bloodletting & Cupping)", description: "Traditional procedures" },
      { id: "regimental-therapy", label: "Regimental Therapy (Ilaj bil Tadbeer)", description: "Physical therapies" },
      { id: "dietotherapy", label: "Dietotherapy (Ilaj bil Ghiza)", description: "Food-based healing" },
    ],
  },
];

export const siddhaDoctors: MedicalCategoryGroup[] = [
  {
    id: "siddha-specialties",
    label: "Siddha Specialties",
    categories: [
      { id: "maruthuvam", label: "Maruthuvam (General Medicine)", description: "Internal medicine" },
      { id: "gunapadam", label: "Gunapadam (Pharmacology)", description: "Mineral/herbal medicine" },
      { id: "kuzhandhai-maruthuvam", label: "Kuzhandhai Maruthuvam", description: "Pediatrics" },
      { id: "noi-naadal", label: "Noi Naadal (Pathology)", description: "Disease diagnosis" },
      { id: "nanju-maruthuvam", label: "Nanju Maruthuvam (Toxicology)", description: "Poison & toxicology" },
      { id: "varmam", label: "Varmam (Vital Points)", description: "Pressure point therapy" },
      { id: "gunapadam-thathu", label: "Gunapadam - Thathu (Metals)", description: "Mineral-based medicines" },
      { id: "gunapadam-jeevam", label: "Gunapadam - Jeevam (Biologicals)", description: "Animal-based medicines" },
    ],
  },
];

export const yogaNaturopathyDoctors: MedicalCategoryGroup[] = [
  {
    id: "yoga-naturopathy-specialties",
    label: "Yoga & Naturopathy Specialties",
    categories: [
      { id: "yoga-therapist", label: "Yoga Therapist", description: "Therapeutic yoga" },
      { id: "clinical-yoga", label: "Clinical Yoga", description: "Disease-specific yoga" },
      { id: "pranayama-specialist", label: "Pranayama Specialist", description: "Breathing techniques" },
      { id: "meditation-therapist", label: "Meditation Therapist", description: "Mental health" },
      { id: "naturopathy-hydrotherapy", label: "Naturopathy - Hydrotherapy", description: "Water-based therapy" },
      { id: "naturopathy-mud-therapy", label: "Naturopathy - Mud Therapy", description: "Earth-based therapy" },
      { id: "naturopathy-fasting-therapy", label: "Naturopathy - Fasting Therapy", description: "Detoxification" },
      { id: "naturopathy-diet-therapy", label: "Naturopathy - Diet Therapy", description: "Nutritional healing" },
      { id: "naturopathy-acupuncture", label: "Naturopathy - Acupuncture", description: "Needle therapy" },
      { id: "naturopathy-chromotherapy", label: "Naturopathy - Chromotherapy", description: "Color-based therapy" },
      { id: "panchakarma-naturopathy", label: "Panchakarma (Naturopathy)", description: "Detox procedures" },
      { id: "lifestyle-medicine", label: "Lifestyle Medicine", description: "Holistic health" },
    ],
  },
];

export const sowaRigpaDoctors: MedicalCategoryGroup[] = [
  {
    id: "sowa-rigpa-specialties",
    label: "Sowa-Rigpa Specialties",
    categories: [
      { id: "internal-medicine-nang-pa", label: "Internal Medicine (Nang-pa)", description: "Disease treatment" },
      { id: "external-medicine-chi-pa", label: "External Medicine (Chi-pa)", description: "Surgery & procedures" },
      { id: "pediatrics-phyi-pa", label: "Pediatrics (Phyi-pa)", description: "Children care" },
      { id: "obstetrics-gynecology-sowa-rigpa", label: "Obstetrics & Gynecology", description: "Women health" },
      { id: "pulse-diagnosis-specialist", label: "Pulse Diagnosis Specialist", description: "Diagnostic expert" },
      { id: "herbal-medicine-sowa-rigpa", label: "Herbal Medicine", description: "Tibetan formulations" },
      { id: "moxibustion-therapy", label: "Moxibustion Therapy", description: "Heat therapy" },
    ],
  },
];

export const doctorSystems: MedicalSystemDefinition[] = [
  {
    id: "allopathic",
    label: "Allopathic",
    description: "Modern/Western Medicine",
    groups: allopathicDoctors,
  },
  {
    id: "ayurvedic",
    label: "Ayurveda",
    description: "Traditional Indian medicine",
    groups: ayurvedicDoctors,
  },
  {
    id: "homeopathic",
    label: "Homeopathy",
    description: "Homeopathic medicine",
    groups: homeopathicDoctors,
  },
  {
    id: "unani",
    label: "Unani",
    description: "Greco-Arabic traditional medicine",
    groups: unaniDoctors,
  },
  {
    id: "siddha",
    label: "Siddha",
    description: "Tamil traditional medicine",
    groups: siddhaDoctors,
  },
  {
    id: "yoga-naturopathy",
    label: "Yoga & Naturopathy",
    description: "Holistic natural medicine",
    groups: yogaNaturopathyDoctors,
  },
  {
    id: "sowa-rigpa",
    label: "Sowa-Rigpa",
    description: "Tibetan medicine",
    groups: sowaRigpaDoctors,
  },
  {
    id: "allied-health",
    label: "Allied Health",
    description: "Therapy, rehabilitation and clinical support",
    groups: [
      {
        id: "allied-health-professions",
        label: "Allied Health Professions",
        categories: alliedHealthProfessions,
      },
    ],
  },
];
