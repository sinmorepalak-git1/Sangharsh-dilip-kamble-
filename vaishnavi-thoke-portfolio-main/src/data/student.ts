/**
 * Single source of truth for all student-specific portfolio data.
 *
 * To create a portfolio for a new student, edit ONLY this file.
 * Any optional string left as "" or array left as [] is hidden automatically.
 */

export type AccentColor = "violet" | "cyan" | "blue" | "teal";

export type SocialLink = {
  label: string;
  href: string;
  /** Icon name: "Linkedin" | "Instagram" | "Github" | "Globe" | "Mail" */
  icon: string;
};

export type SkillItem = {
  label: string;
  /** Optional icon name from the iconMap in src/routes/index.tsx */
  icon?: string;
};

export type SkillGroup = {
  title: string;
  accent?: AccentColor;
  icon?: string;
  items: SkillItem[];
};

export type ProjectItem = {
  title: string;
  description: string;
  code?: string;
  link?: string;
  icon?: string;
};

export type CertificationItem = {
  title: string;
  issuer?: string;
  year?: string;
  link?: string;
  icon?: string;
};

export type LaunchpadItem = {
  title: string;
  category: string;
  icon?: string;
  accent?: AccentColor;
};

export interface StudentProfile {
  fullName: string;
  displayName: string;
  brandName: string;
  initials: string;
  email: string;
  phone: string;
  /** Optional digits-only WhatsApp number; defaults to digits extracted from `phone`. */
  whatsappNumber?: string;
  college: string;
  collegeShort?: string;
  degree: string;
  degreeShort: string;
  /** Leave "" if branch should not be displayed. */
  branch: string;
  academicYear: string;
  division: string;
  location?: string;
  educationWatermark?: string;

  socials: SocialLink[];

  hero: {
    eyebrow: string;
    greeting: string;
    /** Split full name styling: first part plain, highlight part gradient. */
    nameFirst: string;
    nameHighlight: string;
    roles: string[];
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    codeTag: string;
    chipLabel: string;
    topCard: { title: string; subtitle: string; icon?: string };
    bottomCard: { title: string; subtitle: string; icon?: string };
    metaText?: string;
  };

  about: {
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    description: string;
    educationKicker: string;
    focusKicker: string;
    focusTitle: string;
    focusMain: string;
    focusCopy: string;
    quote: string;
  };

  skillsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };

  /** Grouped skills & interests rendered as glassmorphism cards. */
  skills: SkillGroup[];
  /** Optional standalone interests list (hidden when empty). */
  interests: string[];
  /** Optional standalone hobbies list (hidden when empty). */
  hobbies: string[];

  projectsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional projects list (hidden when empty). */
  projects: ProjectItem[];

  certificationsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional certifications list (hidden when empty). */
  certifications: CertificationItem[];

  launchpadsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };
  /** Learning programs / launchpads (hidden when empty). */
  launchpads: LaunchpadItem[];

  educationSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };

  contactSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    emailButtonLabel: string;
    whatsappButtonLabel: string;
    formStep: string;
    formTitle: string;
    formSubtitle: string;
    privacyNote: string;
  };

  closing: {
    highlight: string;
    rest: string;
  };

  footer: {
    tagline: string;
  };

  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const student: StudentProfile = {
  fullName: "Sangharsh Dilip Kamble",
  displayName: "Sangharsh Kamble",
  brandName: "Sangharsh",
  initials: "SK",
  email: "sangharshkamble961@gmail.com",
  phone: "+91 8390082036",
  whatsappNumber: "918390082036",
  college: "JD College of Engineering and Management, Nagpur",
  collegeShort: "JDCOEM",
  degree: "Bachelor of Technology",
  degreeShort: "B.Tech",
  branch: "",
  academicYear: "First Year",
  division: "",
  location: "Nagpur",
  educationWatermark: "01",

  // Add social profile URLs here when available.
  socials: [],

  hero: {
    eyebrow: "Welcome to my portfolio",
    greeting: "Hi, I'm",
    nameFirst: "Sangharsh Dilip",
    nameHighlight: "Kamble",
    roles: [
      "Creative Thinker",
      "Visual Design Enthusiast",
      "Digital Marketing Enthusiast",
      "Technology Explorer",
    ],
    description:
      "I'm Sangharsh Dilip Kamble, a first-year B.Tech student at JD College of Engineering and Management, Nagpur. I'm interested in creative design, technology, finance, and digital marketing. I enjoy exploring new ideas, developing practical skills, and continuously learning to improve myself.",
    primaryCtaLabel: "Explore My Skills",
    secondaryCtaLabel: "Let's Connect",
    codeTag: "< creating />",
    chipLabel: "B.TECH STUDENT",
    topCard: {
      title: "Creative mindset",
      subtitle: "Design, tech & continuous learning",
      icon: "Sparkles",
    },
    bottomCard: {
      title: "Focused on",
      subtitle: "Visual Design · Marketing · Tech",
      icon: "Compass",
    },
    metaText: "First Year B.Tech · JDCOEM, Nagpur",
  },

  about: {
    eyebrow: "A little about me",
    headingLine1: "Creativity Meets",
    headingHighlight: "Continuous Learning",
    description:
      "I'm a first-year B.Tech student at JD College of Engineering and Management, Nagpur (JDCOEM) with a strong interest in creativity, visual design, technology, finance, and digital marketing. I enjoy exploring new ideas, building practical skills, and continuously learning to grow both creatively and technically.",
    educationKicker: "Where I am now",
    focusKicker: "Personal goal",
    focusTitle: "Visual Design Launchpad",
    focusMain: "Building Creative & Practical Skills",
    focusCopy:
      "I want to develop my creative thinking and practical skills through the Visual Design Launchpad. My aim is to learn new tools, gain hands-on experience, improve my design skills, and build confidence to create professional designs that can help me in my future career.",
    quote:
      "Every great design begins with curiosity, creativity, and the willingness to keep learning.",
  },

  skillsSection: {
    eyebrow: "What I explore",
    headingStart: "Skills &",
    headingHighlight: "Interests.",
    description:
      "Areas I actively explore across creative design, business and finance, and technology.",
    footnote: "Core areas of interest and learning — continuously growing with practice.",
  },

  skills: [
    {
      title: "Creative Design",
      accent: "violet",
      icon: "Palette",
      items: [
        { label: "Photography", icon: "Camera" },
        { label: "Fashion Design", icon: "Shirt" },
        { label: "VFX & Animation", icon: "Film" },
        { label: "Graphic Design", icon: "PenTool" },
        { label: "Illustrations and Doodling", icon: "PenLine" },
        { label: "UI/UX Design", icon: "Layers" },
      ],
    },
    {
      title: "Business and Finance",
      accent: "cyan",
      icon: "TrendingUp",
      items: [
        { label: "Digital Marketing", icon: "Megaphone" },
        { label: "Stock Market and Finance", icon: "Landmark" },
        { label: "Business Analytics", icon: "BarChart3" },
      ],
    },
    {
      title: "Technology",
      accent: "blue",
      icon: "ShieldCheck",
      items: [{ label: "Ethical Hacking", icon: "ShieldCheck" }],
    },
  ],

  interests: [],
  hobbies: [],

  projectsSection: {
    eyebrow: "Selected work",
    headingStart: "Featured",
    headingHighlight: "Projects.",
    description: "Practical work, experiments, and projects built while learning.",
  },
  projects: [],

  certificationsSection: {
    eyebrow: "Credentials",
    headingStart: "Certifications &",
    headingHighlight: "Courses.",
    description: "Verified courses and certifications earned along the way.",
  },
  certifications: [],

  launchpadsSection: {
    eyebrow: "Continuous learning",
    headingStart: "My Learning",
    headingHighlight: "Journey.",
    description:
      "Launchpad programs guiding my exploration across AI, digital marketing, finance, and visual design.",
    footnote:
      "Each program represents a learning path I am exploring to build practical skills and a strong foundation.",
  },
  launchpads: [
    {
      title: "AI Mastery Launchpad",
      category: "Artificial Intelligence",
      icon: "Brain",
      accent: "violet",
    },
    {
      title: "Digital Marketing Launchpad",
      category: "Marketing",
      icon: "Megaphone",
      accent: "cyan",
    },
    {
      title: "Financial Analyst Launchpad",
      category: "Finance",
      icon: "TrendingUp",
      accent: "blue",
    },
    {
      title: "Visual Design Launchpad",
      category: "Design",
      icon: "Palette",
      accent: "violet",
    },
  ],

  educationSection: {
    eyebrow: "The foundation",
    headingStart: "Growing with",
    headingHighlight: "every semester.",
    description:
      "Bachelor of Technology (B.Tech) at JD College of Engineering and Management, Nagpur (JDCOEM). First Year student building a foundation across creative design, technology, finance, and digital marketing.",
  },

  contactSection: {
    eyebrow: "A message starts it",
    headingStart: "Let's Connect & Build Something",
    headingHighlight: "Meaningful.",
    description:
      "Open to internship opportunities, collaborations, and professional connections. Whether you'd like to talk about creative design, technology, digital marketing, or finance — I'd love to hear from you.",
    emailButtonLabel: "Email Me",
    whatsappButtonLabel: "WhatsApp",
    formStep: "01 / SAY HELLO",
    formTitle: "Send a message",
    formSubtitle: "Your note goes straight to my portfolio inbox.",
    privacyNote: "Your contact details are only used to respond to your message.",
  },

  closing: {
    highlight: "Creativity.",
    rest: "Technology. Growth.",
  },

  footer: {
    tagline: "Built with curiosity, creativity, and continuous learning.",
  },

  seo: {
    title: "Sangharsh Dilip Kamble | Portfolio",
    description:
      "Meet Sangharsh Dilip Kamble, a First Year B.Tech student at JD College of Engineering and Management, Nagpur (JDCOEM) interested in creative design, technology, finance, and digital marketing.",
    ogTitle: "Sangharsh Dilip Kamble | Portfolio",
    ogDescription:
      "First Year B.Tech student at JD College of Engineering and Management, Nagpur (JDCOEM) exploring creative design, technology, finance, and digital marketing.",
  },
};

export function getEmailHref(profile: StudentProfile = student): string {
  return `mailto:${profile.email}`;
}

export function getPhoneHref(profile: StudentProfile = student): string {
  return `tel:${profile.phone.replace(/\s+/g, "")}`;
}

export function getWhatsAppHref(profile: StudentProfile = student): string {
  const digits = (profile.whatsappNumber || profile.phone).replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}
