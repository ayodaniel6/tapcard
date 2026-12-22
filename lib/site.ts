// Everything on the portfolio that isn't written through the editor lives here.
// Edit this file to update your details, experience or links.

export const site = {
  name: "Daniel Ayodeji",
  fullName: "Daniel Ayodeji Akindoyin",
  initials: "DA",
  title: "Electrical & Electronics Engineer",
  focus: ["Industrial Electrical Systems", "Automation", "Instrumentation", "Control"],
  location: "Lagos, Nigeria",
  status: "Available immediately · Willing to relocate nationwide",
  tagline:
    "I work where power meets process: motor control, drives, sensors and the production equipment that depends on them.",
  summary:
    "Electrical & Electronics Engineer with a developing specialisation in industrial electrical systems, automation, instrumentation and control. Hands-on with motor control circuits, variable frequency drives, industrial sensors and equipment troubleshooting, with practical exposure to preventive maintenance and fault diagnosis in production and critical-infrastructure environments. I'm building toward expertise in automated production systems, control architecture and process optimisation, and I care about one thing above all: equipment that runs reliably.",
  email: "danielakindoyin2@gmail.com",
  cv: "/daniel-ayodeji-cv.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/danielayodeji/", handle: "in/danielayodeji" },
  { label: "GitHub", href: "https://github.com/ayodaniel6", handle: "ayodaniel6" },
  { label: "X", href: "https://x.com/ayo_daniel6", handle: "@ayo_daniel6" },
  { label: "Instagram", href: "https://instagram.com/ayo_daniel6", handle: "@ayo_daniel6" },
  { label: "TikTok", href: "https://www.tiktok.com/@ayo_daniel6", handle: "@ayo_daniel6" },
];

export const competencies = [
  "Industrial electrical systems",
  "Maintenance & troubleshooting",
  "Industrial automation & control",
  "Electrical motor control",
  "Variable frequency drives",
  "Instrumentation & sensors",
  "PLC fundamentals",
  "Control panels & circuitry",
  "Preventive maintenance",
  "Inspection & fault diagnosis",
  "Production equipment support",
  "Technical documentation",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Electrical & Control",
    items: [
      "DOL, Star-Delta & Forward-Reverse starters",
      "VFD setup & motor control",
      "Contactors, relays & overload protection",
      "Control panels",
    ],
  },
  {
    group: "Instrumentation",
    items: [
      "PNP/NPN photoelectric sensors",
      "Proximity sensors & limit switches",
      "Float switches",
      "Sensor-based monitoring",
    ],
  },
  {
    group: "Automation",
    items: [
      "PLC fundamentals & control principles",
      "PLC-controlled production environments",
      "PC|SCHEMATIC (learning)",
    ],
  },
  {
    group: "Software",
    items: ["AutoCAD Electrical (basic)", "MATLAB / Simulink", "Proteus", "NI Multisim"],
  },
];

export const experience = [
  {
    role: "Engineering Intern",
    org: "The Candel FZE",
    period: "2026 — Present",
    place: "Lagos",
    points: [
      "Hands-on industrial equipment maintenance and troubleshooting in a production environment.",
      "Support preventive maintenance on production equipment.",
      "Document maintenance activities and keep equipment records.",
      "Work alongside engineers and technicians on daily operations.",
    ],
  },
  {
    role: "Technical Assistant (NYSC)",
    org: "Ibadan Airport",
    period: "2025 — 2026",
    place: "Ibadan, Oyo State",
    points: [
      "Supported maintenance of power backup systems and critical infrastructure.",
      "Carried out routine inspections and assisted with equipment fault diagnosis.",
      "Maintained service records and operational reports.",
      "Investigated and resolved technical issues with senior technicians.",
    ],
  },
];

export const education = {
  degree: "B.Eng. Electrical & Electronics Engineering",
  school: "Federal University of Technology, Akure (FUTA)",
  year: "2024",
  coursework: [
    "Power Systems",
    "Control Systems",
    "Electrical Machines",
    "Industrial Electronics",
    "Instrumentation & Measurements",
  ],
};

export const credentials = [
  "Graduate Member, Nigerian Society of Engineers (NSE)",
  "Member, International Association of Engineers (IAENG)",
  "Network Essentials, Cisco Networking Academy",
  "ICT Technical Operations Training, NYSC",
  "Power System Analysis Fundamentals, Udemy",
];
