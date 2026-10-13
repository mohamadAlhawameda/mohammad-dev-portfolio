export type ProjectType =
  "Full-Stack" | "Backend" | "Systems" | "Frontend" | "Freelance";

export interface Project {
  id: number;
  title: string;
  type: ProjectType;
  status?: "In Development" | "Live" | "Completed";
  description: string;
  detail: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    id: 8,
    title: "Wraparound 360",
    type: "Full-Stack",
    status: "In Development",
    featured: true,
    description:
      "A community platform that helps people find housing, employment, education, mental health, legal and other support services through a map and searchable listings.",
    detail:
      "Built for underserved communities, including people of colour and individuals reintegrating after incarceration. The platform has user accounts, profiles, service listings and map-based discovery, with encryption and security built in throughout. An AI chatbot is being added to guide people to the support that fits their situation.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
    ],
  },
  {
    id: 7,
    title: "Plicketz",
    type: "Full-Stack",
    status: "In Development",
    featured: true,
    description:
      "An event ticketing platform for organizers and buyers. Currently building the interface, API, data model, and integrations.",
    detail:
      "I am building the Next.js frontend and Node.js/Express API. The planned scope includes JWT and OAuth authentication, organizer/buyer/admin permissions, a PostgreSQL model for events and orders, Stripe payments, and AWS deployment. This project is in development; the architecture shown is an overview of that scope.",
    techStack: [
      "Next.js",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Stripe",
      "AWS",
      "TypeScript",
    ],
  },
  {
    id: 1,
    title: "Rolevant AI",
    type: "Full-Stack",
    status: "Live",
    description:
      "An AI-assisted resume application with writing tools, live editing, preview, and PDF export.",
    detail:
      "Built the application with Next.js and a Node.js/Express backend. Integrated OpenAI for writing assistance and MongoDB for persistent data. The editor supports live preview and PDF export, with environment-based configuration for deployment.",
    techStack: ["Next.js", "Node.js", "Express", "MongoDB", "OpenAI API"],
    repoUrl: "https://github.com/mohamadAlhawameda/resume-ai-builder",
    liveUrl: "https://resume-ai-builder-mu.vercel.app/",
  },
  {
    id: 6,
    title: "WebSolArch",
    type: "Freelance",
    status: "Live",
    description:
      "A Toronto development studio delivering custom websites, applications, and technical SEO for business clients.",
    detail:
      "As Co-founder and Lead Developer, I work with clients from consultation to delivery. I build with Next.js and TypeScript, configure deployment infrastructure, and handle domains, SSL, Nginx, and PM2 where needed. My work also includes technical SEO and ongoing maintenance.",
    techStack: [
      "Next.js",
      "TypeScript",
      "AWS EC2",
      "Nginx",
      "Nodemailer",
      "Tailwind CSS",
      "SEO",
    ],
    liveUrl: "https://www.websolarch.com/",
  },
  {
    id: 2,
    title: "Grade Submission API",
    type: "Backend",
    status: "Completed",
    description:
      "REST API for academic grade management with JWT authentication and role-based access control.",
    detail:
      "Designed and built a stateless REST API with Spring Boot and Spring Security. Implements JWT-based authentication, role-based authorization (admin / instructor / student), input validation, structured exception handling, and a layered architecture (controller, service, repository) that follows REST conventions throughout.",
    techStack: ["Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL"],
    repoUrl: "https://github.com/mohamadAlhawameda/Grade-Submission",
  },
  {
    id: 3,
    title: "Encrypted Chat App",
    type: "Systems",
    status: "Completed",
    description:
      "Real-time encrypted chat system built on Python socket programming with end-to-end SSL/TLS.",
    detail:
      "Built from the transport layer up using raw Python sockets over TCP with a custom application protocol. Implemented end-to-end SSL/TLS encryption, concurrent client handling via threading, and a Django backend for session management. The socket lifecycle is managed directly, with no framework abstractions on top.",
    techStack: [
      "Python",
      "Django",
      "Socket Programming",
      "SSL/TLS",
      "Threading",
    ],
    repoUrl:
      "https://github.com/mohamadAlhawameda/Client-Server-Chat-application",
  },
  {
    id: 4,
    title: "Workout Tracker",
    type: "Frontend",
    status: "Completed",
    description:
      "Geolocation-based fitness tracking app with interactive maps and OOP-driven architecture.",
    detail:
      "Built with vanilla JavaScript using an OOP class hierarchy for workout types (Running, Cycling). Integrates the Geolocation API for live position, Leaflet.js for interactive map rendering and route markers, and localStorage for persistence, without a framework.",
    techStack: [
      "JavaScript",
      "Leaflet.js",
      "Geolocation API",
      "OOP",
      "localStorage",
    ],
    repoUrl: "https://github.com/mohamadAlhawameda/Workout-Tracker-Application",
  },
  {
    id: 5,
    title: "CareTrack Network",
    type: "Full-Stack",
    status: "Completed",
    description:
      "Healthcare network management system with relational data models, full CRUD, and clean MVC architecture.",
    detail:
      "Built with ASP.NET MVC and Entity Framework Code-First for a multi-entity healthcare platform. Full CRUD operations across patients, providers, and facilities with relational integrity, database migrations, and clean separation between controller logic, business rules, and data access.",
    techStack: ["C#", "ASP.NET MVC", "Entity Framework", "SQL Server", "Razor"],
    repoUrl: "https://github.com/mohamadAlhawameda/CareTrack-Network",
  },
];
