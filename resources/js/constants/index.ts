import {
  fb,
  instagram,
  appDev,
  frontEnd,
  rz,
  sesc,
  agtec,
  incub,
  univ,
  encu,
  competition,
  winners,
  auth,
  ai,
  challenge
} from "../assets";

// Define types for each entity

interface Media {
  name: string;
  icon: string;
}

interface NavLink {
  id: string;
  title: string;
  link: string;
}

interface Service {
  title: string;
  icon: string;
}

interface Technology {
  name: string;
  icon: string;
}

interface Experience {
  title: string;
  company_name: string;
  icon: string;
  iconBg: string;
  points: string[];
}

interface Testimonial {
  testimonial: string;
  name: string;
  designation: string;
  company: string;
  image: string;
}

interface ProjectTag {
  name: string;
  color: string;
}

interface Project {
  name: string;
  description: string;
  tags: ProjectTag[];
  image: string;
  source_code_link: string;
}

// Define data using the types

const media: Media[] = [
  {
    name: 'fb',
    icon: fb,
  },
  {
    name: 'instagram',
    icon: instagram,
  },
];

export const navLinks: NavLink[] = [
  {
    id: "Home",
    title: "الرئيسية",
    link: "welcome",
  },
  {
    id: "Ai",
    title: "دردشة مع الذكاء الاصطناعي",
    link: "ai",
  },
  
  // {
  //   id: "challenge",
  //   title: "Challenge",
  //   link: "challenge",
  // }
];

const technologies: Technology[] = [
  {
    name: "sesc",
    icon: sesc,
  },
  {
    name: "encu",
    icon: encu,
  },
  {
    name: "Ag-Tec",
    icon: agtec,
  },
  {
    name: "RZ-tech",
    icon: rz,
  },
  {
    name: "incubateur",
    icon: incub,
  },
  {
    name: "UFAS1",
    icon: univ,
  },
 
 
];
const experiences: Experience[] = [
  // المسار الأول: الذكاء الاصطناعي لحلول رقمية مبتكرة
  {
    title: "الذكاء الاصطناعي لحلول رقمية مبتكرة",
    company_name: "المسار الأول",
    icon: frontEnd,
    iconBg: "#383E56",
    points: [
      "تطوير تطبيقات أو مواقع تعتمد على الذكاء الاصطناعي لحل مشكلات مجتمعية.",
      "تصميم واجهات مستخدم سهلة الاستخدام مع دمج الذكاء الاصطناعي.",
      "التركيز على الابتكار والتأثير الإيجابي على المجتمع.",
    ],
  },
  {
    title: "التحديات ومعايير التقييم",
    company_name: "المسار الأول",
    icon: appDev,
    iconBg: "#383E56",
    points: [
      "تحديد فكرة مبتكرة قابلة للتطبيق.",
      "تصميم واجهة مستخدم سلسة وسهلة الاستخدام.",
      "معايير التقييم: الابتكار، التأثير، تجربة المستخدم، والكفاءة التقنية.",
    ],
  },
  
];
const experiencesnd: Experience[] = [

  // المسار الثاني: ريادة الأعمال الرقمية ونماذج الأعمال
  {
    title: "ريادة الأعمال الرقمية ونماذج الأعمال",
    company_name: "المسار الثاني",
    icon: ai,
    iconBg: "#E6DEDD",
    points: [
      "بناء نموذج عمل رقمي متكامل لمشاريع الذكاء الاصطناعي.",
      "تحليل السوق والمنافسين لتحديد فرص النجاح.",
      "وضع استراتيجيات تسويقية مبتكرة لجذب المستخدمين.",
    ],
  },
  {
    title: "التحديات ومعايير التقييم",
    company_name: "المسار الثاني",
    icon: challenge,
    iconBg: "#E6DEDD",
    points: [
      "تطوير نموذج عمل يحدد الإيرادات والقيمة المضافة.",
      "إجراء تحليل للسوق وتحديد الفئة المستهدفة.",
      "معايير التقييم: الابتكار في النموذج، قابلية التنفيذ، واستراتيجية التسويق.",
    ],
  },

];


const testimonials: Testimonial[] = [
  {
    testimonial: "فترة التسجيل في الهاكثون من 6 فيفري إلى 15 فيفري 2025 أونلاين.",
    name: "المرحلة الأولى: فترة التسجيل",
    designation: "Public Health Advisor",
    company: "World Health Organization",
    image: auth,
  },
  {
    name: "المرحلة الثانية: المسابقة",
    testimonial: "المسابقة حضوري يوم 26 فيفري 2025 لمدة 8 ساعات.",
    designation: "Founder",
    company: "Global Education Fund",
    image: competition,
  },
  {
    
    name: "المرحلة الثالثة: عرض المشاريع",
    testimonial:
      "في اليوم الثاني، يتم عرض المشاريع أمام لجنة التحكيم لمدة 10 دقائق لكل فريق، ثم يتم انتقاء أفضل 3 مشاريع لكل مسار.",
    designation: "Environmental Scientist",
    company: "Green Earth Initiative",
    image: winners,
  },
];



// Export the data

export { technologies, experiences, experiencesnd, testimonials, media };
