export const profile = {
  name: "Syed Atiq",
  role: "Software Engineer",
  location: "Vijayawada, Andhra Pradesh, India",
  education: "B.Tech, Computer Science & Engineering (IoT) · PSCMR",
  email: "syedatiq4953@gmail.com",
  github: "https://github.com/Syed-Atiq-pro",
  linkedin: "https://www.linkedin.com/in/atiq-syed-159b6b372",
  avatar: "/images/atiq-portrait.webp",
  intro: "I design and build practical software products — from web experiences and mobile applications to connected IoT systems.",
};

export type Project = {
  name: string;
  type: string;
  description: string;
  stack: string[];
  href: string;
  demo: string;
  demoLabel: string;
  highlights: string[];
  note: string;
  image?: string;
  mark: string;
};

export const projects: Project[] = [
  {
    name: "AgriSense", type: "Mobile · Agriculture", mark: "AG",
    description: "A Flutter prototype for managing crop records, farm income and expenses in a role-based mobile interface.",
    stack: ["Flutter", "Dart", "Firebase", "Provider"],
    href: "https://github.com/Syed-Atiq-pro/AgriSense",
    demo: "https://github.com/Syed-Atiq-pro/AgriSense/releases/tag/v1.0.0",
    demoLabel: "Android preview", image: "/images/projects/agrisense.webp",
    highlights: ["Add and remove crop records and review income and expenses.", "Explore farmer and dealer navigation with Firebase role profiles.", "Preview a selected leaf image on the device."],
    note: "The preview uses sample data. Crop and expense state resets on restart, and disease inference and live weather are not connected.",
  },
  {
    name: "EduSave-IoT", type: "IoT · Edge AI", mark: "ES",
    description: "A classroom energy-control prototype combining ESP32-S3 camera inference, relay control and a reporting dashboard.",
    stack: ["ESP32-S3", "Edge Impulse", "React", "Node.js"],
    href: "https://github.com/Syed-Atiq-pro/EduSave-IoT",
    demo: "https://syed-atiq-pro.github.io/EduSave-IoT/",
    demoLabel: "Live dashboard", image: "/images/projects/edusave.webp",
    highlights: ["Run person classification and automatic or manual relay control on the device.", "Explore classroom reporting in a React and TypeScript dashboard.", "Inspect the Express, Firestore and Socket.IO backend setup."],
    note: "The hosted dashboard uses sample data. Device-to-cloud telemetry is not connected, and the local device API should remain on a trusted network.",
  },
  {
    name: "PSCMR-FPAM", type: "Web · Academic systems", mark: "FP",
    description: "A faculty performance and academic management portal with role-specific views, activity records and CSV reporting.",
    stack: ["React", "React Router", "Vite", "Tailwind CSS"],
    href: "https://github.com/Syed-Atiq-pro/PSCMR-FPAM",
    demo: "https://syed-atiq-pro.github.io/PSCMR-FPAM/",
    demoLabel: "Live portal", image: "/images/projects/fpam.webp",
    highlights: ["Explore administrator and faculty views with sample accounts.", "Manage activity, guidance and document metadata records.", "Export reporting data as CSV."],
    note: "The demo stores records in the browser. Production use would require server-side authorization, shared storage and secure file handling.",
  },
  {
    name: "Whub", type: "Web · Academic analytics", mark: "WH",
    description: "A student risk-monitoring prototype that combines weighted and rule-based scores using synthetic records.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/Syed-Atiq-pro/Whub",
    demo: "https://syed-atiq-pro.github.io/Whub/", demoLabel: "Live demo",
    highlights: ["Review risk bands and contributing signals.", "Try what-if changes to attendance, marks and engagement."],
    note: "Scores use fixed weights and synthetic data. The prototype is not validated for institutional decisions.",
  },
  {
    name: "Habit Flow", type: "Web · Productivity", mark: "HF",
    description: "A browser-based habit tracker with daily check-ins, streaks, progress views and local backups.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/Syed-Atiq-pro/Habit-Flow-Ultimate-v2.0",
    demo: "https://syed-atiq-pro.github.io/Habit-Flow-Ultimate-v2.0/", demoLabel: "Live demo",
    highlights: ["Create habits and review weekly or monthly progress.", "Configure browser reminders and import or export backups."],
    note: "Data stays in the browser. Reminder checks depend on the page being active and browser permissions.",
  },
  {
    name: "WalletX", type: "Web · Personal finance", mark: "WX",
    description: "A local finance dashboard for transactions, budgets, savings goals and spending analytics.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/Syed-Atiq-pro/Wallet-v2.0",
    demo: "https://syed-atiq-pro.github.io/Wallet-v2.0/", demoLabel: "Live demo",
    highlights: ["Record income and expenses by category.", "Review budgets and export transactions as CSV."],
    note: "Records are stored locally. Currency selection changes display labels and does not convert balances.",
  },
];

export const skills = [
  { title: "Languages", items: ["Python", "Java", "C", "JavaScript"] },
  { title: "Web & application", items: ["HTML", "CSS", "React", "Next.js", "Flutter"] },
  { title: "IoT & systems", items: ["ESP32", "Embedded systems", "Sensors", "Automation"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Firebase"] },
];

export const certifications = [
  { title: "Introduction to C Language", issuer: "SoloLearn", date: "February 2025", id: "CC-EQZBUSKX", image: "https://api2.sololearn.com/v2/certificates/CC-EQZBUSKX/image/png?t=639011124012034300", category: "Programming" },
  { title: "Introduction to HTML", issuer: "SoloLearn", date: "June 2025", id: "CC-MMNTVMBH", image: "https://api2.sololearn.com/v2/certificates/CC-MMNTVMBH/image/png?t=638961971804817800", category: "Web" },
  { title: "Introduction to Java", issuer: "SoloLearn", date: "August 2025", id: "CC-RA1C9NYM", image: "https://api2.sololearn.com/v2/certificates/CC-RA1C9NYM/image/png?t=638961971632744840", category: "Programming" },
  { title: "Machine Learning for Beginners", issuer: "SoloLearn", date: "January 2026", id: "CC-BPWXTJIS", image: "https://api2.sololearn.com/v2/certificates/CC-BPWXTJIS/image/png?t=639051177535784700", category: "AI & ML" },
  { title: "Prompt Engineering", issuer: "SoloLearn", date: "January 2026", id: "CC-905AKTBW", image: "https://api2.sololearn.com/v2/certificates/CC-905AKTBW/image/png?t=639049266814057120", category: "AI & ML" },
  { title: "Front-End Software Engineering Job Simulation", issuer: "Forage · Skyscanner", date: "June 2026", id: "Forage completion certificate", image: "", pdf: "https://www.theforage.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_696bb3852e40c7c03c075ac1_1780488279063_completion_certificate.pdf", category: "Professional" },
];
