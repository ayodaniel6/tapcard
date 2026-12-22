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
    "Electrical & Electronics Engineer with a developing specialisation in Industrial Electrical Systems, Automation, Instrumentation and Control. Hands-on with Motor Control Circuits, Variable Frequency Drives (VFDs), Industrial Sensors and Equipment Troubleshooting, with Practical Exposure to Preventive Maintenance and Fault Diagnosis in Production and Critical-Infrastructure Environments. I'm building toward expertise in Automated Production systems, Control Architecture and Process Optimisation, and I care about one thing above all: equipment that runs reliably.",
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
  "Industrial Electrical Systems",
  "Maintenance & troubleshooting",
  "Industrial Automation & Control",
  "Electrical Motor Control",
  "Variable Frequency Drives",
  "Instrumentation & Sensors",
  "PLC Fundamentals",
  "Control Panels & Circuitry",
  "Preventive Maintenance",
  "Inspection & Fault Diagnosis",
  "Production Equipment Support",
  "Technical Documentation",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Electrical & Control",
    items: [
      "DOL, Star-Delta & Forward-Reverse starters",
      "VFD setup & Motor Control",
      "Contactors, Relays & Overload Protection",
      "Control Panels",
    ],
  },
  {
    group: "Instrumentation",
    items: [
      "PNP/NPN Photoelectric Sensors",
      "Proximity Sensors & Limit Switches",
      "Float Switches",
      "Sensor-Based Monitoring",
    ],
  },
  {
    group: "Automation",
    items: [
      "PLC Fundamentals & Control Principles",
      "PLC-controlled Production Environments",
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
      "Hands-on Industrial Equipment Maintenance and Troubleshooting in a Production Environment.",
      "Support Preventive Maintenance on Production Equipment.",
      "Document Maintenance Activities and Keep Equipment Records.",
      "Work alongside Engineers and Technicians on Daily Operations.",
    ],
  },
  {
    role: "Technical Assistant (NYSC)",
    org: "Ibadan Airport",
    period: "2025 — 2026",
    place: "Ibadan, Oyo State",
    points: [
      "Supported maintenance of Power Backup Systems and Critical Infrastructure.",
      "Carried out Routine Inspections and assisted with Equipment Fault Diagnosis.",
      "Maintained Service Records and Operational Reports.",
      "Investigated and Resolved Technical Issues with Senior Technicians.",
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
