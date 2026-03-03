import {
  fb,
  instagram,
  appDev,
  frontEnd,
  auth,
  competition,
  winners,
  ai,
  challenge
} from "../assets";

// New partner logos
import incubateur from "../assets/incubateur.png";
import logoHak from "../assets/LOGO HAK.png";
import odej from "../assets/Odej.png";
import university from "../assets/university.png";
import urfa from "../assets/URFA.png";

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

// Define data using the types

const media: Media[] = [
  { name: "fb", icon: fb },
  { name: "instagram", icon: instagram },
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
];

const technologies: Technology[] = [
  { name: "حاضنة فرحات عباس",         icon: incubateur },
  { name: "هاكثون الهندسة العكسية",    icon: logoHak    },
  { name: "ODEJ",                       icon: odej       },
  { name: "جامعة سطيف 1",              icon: university  },
  { name: "URFA",                       icon: urfa       },
];

// المسار الرئيسي: الهندسة العكسية
const experiences: Experience[] = [
  {
    title: "الهندسة العكسية — التفكيك والتحليل",
    company_name: "المسار الرئيسي",
    icon: frontEnd,
    iconBg: "#383E56",
    points: [
      "تفكيك منتج صناعي قائم وفهم بنيته الداخلية ووظائفه.",
      "توثيق المكونات والتقنيات المستخدمة في المنتج الأصلي.",
      "تحديد نقاط الضعف والفرص التحسينية من الناحية التقنية.",
    ],
  },
  {
    title: "إعادة التصميم والتحسين",
    company_name: "المسار الرئيسي",
    icon: appDev,
    iconBg: "#383E56",
    points: [
      "إعادة تصميم المنتج ليكون أكثر كفاءة وأقل تكلفة.",
      "تطوير نموذج أولي وظيفي (MVP) قابل للتصنيع المحلي.",
      "معايير التقييم: الابتكار، الكفاءة التقنية، قابلية التصنيع المحلي.",
    ],
  },
];

// المسارات الفرعية: التحليل التقني والاقتصادي
const experiencesnd: Experience[] = [
  {
    title: "التحليل التقني والاقتصادي",
    company_name: "المسارات الفرعية",
    icon: ai,
    iconBg: "#E6DEDD",
    points: [
      "دراسة جدوى اقتصادية شاملة للمنتج المُعاد تصميمه.",
      "تحليل تكاليف التصنيع المحلي مقارنةً بالاستيراد.",
      "دمج البُعد التقني والاقتصادي في رؤية متكاملة.",
    ],
  },
  {
    title: "نموذج العمل والتسويق الصناعي",
    company_name: "المسارات الفرعية",
    icon: challenge,
    iconBg: "#E6DEDD",
    points: [
      "بناء نموذج عمل واضح يحدد القيمة المضافة وآليات الإيرادات.",
      "وضع استراتيجية تسويق صناعي لاستهداف القطاعات المناسبة.",
      "معايير التقييم: الابتكار في النموذج، قابلية التنفيذ، واستراتيجية التسويق.",
    ],
  },
];

const testimonials: Testimonial[] = [
  {
    testimonial: "التسجيل مفتوح لجميع الطلبة من مختلف الجامعات. يتكون الفريق من 4 طلبة على الأكثر (ميكانيك، إلكترونيك، اقتصاد/تسيير). آخر أجل للتسجيل فيفري 2026.",
    name: "المرحلة الأولى: التسجيل",
    designation: "",
    company: "",
    image: auth,
  },
  {
    testimonial: "تنطلق مجريات المسابقة يوم 31 مارس 2026. تُعلن لجنة المسابقة عن التفاصيل لحظات قبل الانطلاق، وتُمنح الفرق مدة 30 ساعة لتقديم مشروعهم النهائي.",
    name: "المرحلة الثانية: المسابقة",
    designation: "",
    company: "",
    image: competition,
  },
  {
    testimonial: "يوم 2 أبريل 2026 يُمنح لكل فريق 10 دقائق لعرض مشروعه أمام لجنة التحكيم. يُعلن عن النتائج وتُقدَّم الجوائز في نفس اليوم، مع احتضان المشروع الفائز داخل الحاضنة الجامعية.",
    name: "المرحلة الثالثة: العرض والتكريم",
    designation: "",
    company: "",
    image: winners,
  },
];

// Export the data
export { technologies, experiences, experiencesnd, testimonials, media };