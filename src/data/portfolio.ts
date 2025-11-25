export interface AboutData {
  name: string;
  image: string;
  description: string;
  education: {
    university: string;
    degree: string;
    status: string;
  };
  interests: string[];
}

export interface HeroData {
  name: string;
  phrases: string[];
  socialLinks: {
    instagram: string;
    twitter: string;
    github: string;
    cv: string;
  };
}

export interface Skill {
  name: string;
  learning?: boolean;
}

export interface SkillCategory {
  title: string;
  color: string;
  skills: Skill[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  showOnlyDemo?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  type: string;
  file: string;
  image?: string;
}

export const aboutData: AboutData = {
  name: "Esteban Terán (ZaoGabo)",
  image: "/about-me.jpg",
  description: "Estudiante de Ingeniería de Sistemas en la PUCE. Disfruto construyendo experiencias web y móviles con un enfoque en datos, automatización y juegos competitivos.",
  education: {
    university: "Pontificia Universidad Católica del Ecuador (PUCE)",
    degree: "Ingeniería de Sistemas",
    status: "Actualmente estudiando"
  },
  interests: [
    "Arquitectura de software, buenas prácticas de ingeniería, IA para automatización y análisis de datos.",
    "Fuera del código: ver películas y series como The Office, jugar videojuegos y convivir con amigos."
  ]
};

export const heroData: HeroData = {
  name: "ZaoGabo",
  phrases: [
    "Estudiante de Ingeniería de Sistemas",
    "Machine Learning & Web Developer"
  ],
  socialLinks: {
    instagram: "https://instagram.com/ZaoGabo",
    twitter: "https://x.com/ZaoGaboo",
    github: "https://github.com/ZaoGabo",
    cv: "/cv.pdf"
  }
};

export const skillsData: SkillCategory[] = [
  {
    title: "Frontend",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "HTML", learning: false },
      { name: "CSS", learning: false },
      { name: "JavaScript", learning: false },
      { name: "React", learning: false },
      { name: "React Native", learning: true },
      { name: "Vite", learning: true },
      { name: "Tailwind", learning: false },
      { name: "Bootstrap", learning: false },
      { name: "Astro", learning: true }
    ]
  },
  {
    title: "Backend & Data",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Python", learning: false },
      { name: "Java", learning: true },
      { name: "Flask", learning: true },
      { name: "PyTorch", learning: false },
      { name: "Streamlit", learning: false },
      { name: "SQL", learning: true }
    ]
  },
  {
    title: "Herramientas",
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "Git", learning: false },
      { name: "GitHub", learning: false },
      { name: "VS Code", learning: false },
      { name: "Android Studio", learning: true },
      { name: "JetBrains", learning: true },
      { name: "Windsurf", learning: true },
      { name: "npm", learning: false }
    ]
  },
  {
    title: "Diseño",
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "UI/UX", learning: true },
      { name: "Responsive Design", learning: false },
      { name: "Figma", learning: true },
      { name: "Google Stitch", learning: true }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: 1,
    title: "Sensai Games",
    description: "Sitio público con guías competitivas, tablas de sensibilidad y rutinas de práctica para jugadores de Valorant.",
    technologies: ["React", "Vite", "Tailwind"],
    demo: "https://www.sensai.games/",
    image: "/sensai_games.png",
    showOnlyDemo: true
  },
  {
    id: 2,
    title: "ZaoShop",
    description: "Proyecto universitario de comercio electrónico en evolución centrado en la accesibilidad y la persistencia.",
    technologies: ["HTML5", "CSS3", "JavaScript ES6"],
    github: "https://github.com/ZaoGabo/Pagina-Web-puce-",
    image: "/zaoshop.png",
    showOnlyDemo: false
  },
  {
    id: 3,
    title: "Custom Character Recognition",
    description: "Pipeline de visión por computadora que utiliza CNN para clasificar 94 caracteres, con entrenamiento automatizado y una aplicación Streamlit para pruebas en vivo.",
    technologies: ["PyTorch", "NumPy", "Streamlit", "Python"],
    github: "https://github.com/ZaoGabo/custom-char-recognition",
    image: "/ccr.jpg",
    showOnlyDemo: false
  }
];

export const certificationsData: Certification[] = [
  {
    title: "Microcredencial PUCE",
    issuer: "Pontificia Universidad Católica del Ecuador",
    type: "Universidad",
    file: "/certificates/certificate-594.png",
    image: "/certificates/certificate-594.png"
  },
  {
    title: "Network Technician Career Path",
    issuer: "Cisco Networking Academy",
    type: "Cisco",
    file: "/certificates/Network_Technician_Career_Path_certificate_gabogameryt193-gmail-com_d5926969-fd25-417f-93f1-fc64ea2a1be3.pdf"
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    type: "Cisco",
    file: "/certificates/Networking_Basics_certificate_gabogameryt193-gmail-com_056233ff-a16c-4f33-bb9c-3042817d1c3c.pdf"
  },
  {
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco Networking Academy",
    type: "Cisco",
    file: "/certificates/Network_Addressing_and_Basic_Troubleshooting_certificate_gabogameryt193-gmail-com_030b5b85-6eb4-4f12-b905-82fb0dafa9bc.pdf"
  },
  {
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    type: "Cisco",
    file: "/certificates/Networking_Devices_and_Initial_Configuration_certificate_gabogameryt193-gmail-com_38dfebc7-4e65-44a7-a856-698082e60b67.pdf"
  },
  {
    title: "Network Support and Security",
    issuer: "Cisco Networking Academy",
    type: "Cisco",
    file: "/certificates/Network_Support_and_Security_certificate_gabogameryt193-gmail-com_91b426d9-e5fb-41c5-8815-ccb08540f896.pdf"
  },
  {
    title: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    type: "Cisco",
    file: "/certificates/Operating_Systems_Basics_certificate_gabogameryt193-gmail-com_a85a117c-d555-48f6-ae81-f9dbe37688a2.pdf"
  }
];
