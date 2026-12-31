// Portfolio data — edit any of this freely; the UI reads from these constants.
window.PORTFOLIO = {
  name: "Vinay Yalamarthi",
  role: "Tech Entrepreneur & Product Builder",
  tagline: "I’m a technology entrepreneur building products with AI, automation, and emerging technologies. I turn ideas into working prototypes and explore the business opportunities behind them.",
  location: "Delhi, India",

  about: [
    "I’m Vinay, a Computer Science graduate from Vellore Institute of Technology. I like starting with a question. Where do people lose time, and what could I build to help?",
    "That question led me to build TARA, an assistant for investigating cloud security alerts. With ProLingo, I explored how to help learners pick up where they left off and see their progress.",
    "I work across AI, blockchain, and full-stack development. I’m interested in partnering with people who know a problem firsthand and want to test a product idea together."
  ],

  skills: [
    "Python", "Java", "JavaScript", "SQL", "Solidity",
    "LangChain", "LangGraph", "RAG", "Prompt Engineering", "NLP", 
    "TensorFlow", "PyTorch", "Scikit-learn",
    "React.js", "Next.js", "FastAPI", "Node.js", "REST APIs", "Web3.js", "Hardhat",
    "MySQL", "PostgreSQL", "Firebase", "Vector Databases", "Drizzle ORM",
    "Git", "GitHub", "Postman", "Streamlit", "Microsoft Defender for Cloud",
    "Data Structures & Algorithms", "OOPs", "DBMS", "System Design", "API Integration", "Blockchain", "Ethereum"
  ],

  languages: [
    { lang: "English", level: "Fluent" },
    { lang: "Telugu", level: "Native" },
    { lang: "Hindi", level: "Conversational" }
  ],

  experience: [
    {
      company: "Bioscreen Technologies Pvt. Ltd.",
      role: "Software Engineering Intern",
      start: "June 2025",
      end: "July 2025",
      certUrl: "", // Add drive link if available
      stack: ["React.js", "SQL", "REST APIs", "Agile Workflows"],
      bullets: [
        "Built reusable dashboards for healthcare teams to monitor screening data in real time.",
        "Connected dashboards to REST APIs and SQL databases to keep patient records in sync.",
        "Worked with the engineering team to test features and resolve issues in the screening workflow."
      ]
    }
  ],

  education: [
    {
      school: "Vellore Institute of Technology, Vellore",
      degree: "Bachelor of Technology in Computer Science",
      years: "2022 — 2026",
      detail: "CGPA 8.71",
      pdfUrl: ""
    },
    {
      school: "Sri Chaitanya Junior College",
      degree: "Pre-University Course (Intermediate)",
      years: "2020 — 2022",
      detail: "Aggregate 94% · Vijayawada, Andhra Pradesh",
      pdfUrl: ""
    },
    {
      school: "Dr.K.K.R’s Gowtham International School",
      degree: "Secondary School Certificate (SSC)",
      years: "2019 — 2020",
      detail: "Percentage 100% · Vijayawada, Andhra Pradesh",
      pdfUrl: ""
    }
  ],

  certifications: [
    { name: "Microsoft Azure AI Fundamentals (AI-900)", issuer: "Microsoft", year: "2025", valid: "Lifetime", pdfUrl: "" },
    { name: "OCI AI Foundations Associate", issuer: "Oracle Cloud Infrastructure", year: "2025", valid: "Lifetime", pdfUrl: "" }
  ],

  featured: [
    {
      title: "FitToken",
      year: "2026",
      sponsor: "Crypto-Fitness Incentive Platform",
      blurb: "Can digital rewards encourage regular exercise? I built FitToken to test how a fitness platform could turn recorded activity into automatic rewards.",
      bullets: [
        "Tested activity tracking with more than 100 simulated users.",
        "Wrote Ethereum smart contracts to distribute rewards.",
        "Connected the app to Ethereum so participants could see rewards in real time."
      ],
      stack: ["Solidity", "Hardhat", "Web3.js", "Node.js", "React", "Ethereum", "Blockchain"]
    },
    {
      title: "TARA",
      year: "2025",
      sponsor: "Threat Analysis and Response Assistant",
      blurb: "I built TARA to help security teams investigate Microsoft Defender for Cloud alerts, ask follow-up questions, and track incidents in Jira.",
      bullets: [
        "Connected investigations to a searchable knowledge base.",
        "Added human review steps so analysts could check the AI’s work.",
        "Preserved context across follow-up questions and linked investigations to Jira."
      ],
      stack: ["Python", "LangGraph", "FastAPI", "React", "Vector Databases"]
    },
    {
      title: "ProLingo",
      year: "2026",
      sponsor: "Language learning SaaS",
      blurb: "I built ProLingo to help learners return to unfinished lessons and see how far they’ve come.",
      bullets: [
        "Saved progress so learners could resume a lesson later.",
        "Added badges and dashboards to make milestones visible.",
        "Integrated Clerk for accounts and Stripe for payments."
      ],
      stack: ["Next.js 14", "React", "Tailwind CSS", "ShadCN UI", "PostgreSQL", "Drizzle ORM", "Clerk", "Stripe"]
    },
    {
      title: "AI Mock Interview App",
      year: "2025",
      sponsor: "GenAI interview platform",
      blurb: "I built a practice space where candidates can rehearse interviews for a specific role and get AI feedback on their answers.",
      bullets: [
        "Adapted questions to the target role.",
        "Integrated webcam and speech recognition for live practice.",
        "Used Gemini to generate feedback and Firebase to manage sign-in."
      ],
      stack: ["React", "TypeScript", "Gemini API", "Firebase"]
    }
  ],

  projects: [
    {
      title: "Biomedical QA System",
      year: "2025",
      blurb: "Compared retrieval and fine-tuning for biomedical question answering using a knowledge base built from CORD-19 research papers.",
      stack: ["Python", "LangChain", "OpenAI API", "Mistral-7B"]
    },
    {
      title: "Personal Expense Tracker",
      year: "2025",
      blurb: "Built a personal finance tool with spending charts, local storage, and CSV exports.",
      stack: ["JavaScript", "LocalStorage", "Chart.js", "CSV Export"]
    },
    {
      title: "Caterpillar Challenge System",
      year: "2025",
      blurb: "Reached the final stage of the Caterpillar Tech Challenge with a prototype exploring AI optimization and predictive metrics.",
      stack: ["Python", "Scikit-learn", "Streamlit"]
    },
    {
      title: "Centific Hackathon Agent",
      year: "2025",
      blurb: "Built an agent to automate multi-step tasks with Gemini and LangChain as a Centific Hackathon finalist.",
      stack: ["Gemini API", "LangChain", "Python"]
    },
    {
      title: "SQL Patient Data Sync",
      year: "2025",
      blurb: "Built a pipeline at Bioscreen to keep patient records in sync across healthcare databases in real time.",
      stack: ["Python", "SQL", "REST APIs"]
    }
  ],

  courses: [
    { name: "Caterpillar Tech Challenge 2025 Finalist", by: "Caterpillar", tag: "Hackathon", year: "2025", pdfUrl: "" },
    { name: "Centific Hackathon Finalist", by: "Centific", tag: "Hackathon", year: "2025", pdfUrl: "" },
    { name: "IEEE Computer Society Membership", by: "IEEE - VIT Chapter", tag: "Membership", year: "2025", pdfUrl: "" },
    { name: "Entrepreneurship Cell (VIT) Membership", by: "E-Cell - VIT", tag: "Membership", year: "2025", pdfUrl: "" }
  ],

  contact: {
    email: "vinayyalamarthi77@gmail.com",
    phone: "8148146952",
    linkedin: "linkedin.com/in/vinay-yalamarthi-asitisnowhere",
    linkedinUrl: "https://www.linkedin.com/in/vinay-yalamarthi-asitisnowhere/",
    github: "github.com/YALAMARTHI-VINAY",
    githubUrl: "https://github.com/YALAMARTHI-VINAY"
  }
};
