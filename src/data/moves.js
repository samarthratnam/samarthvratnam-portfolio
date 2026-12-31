import { Chess } from "chess.js";

export const openingMoves = [
  "f3",
  "e5",
  "g4",
  "Nc6",
  "Nc3",
  "Bc5",
  "b3",
  "Qh4#",
];

export const portfolioProfile = {
  name: "Samarth V Ratnam",
  email: "2400031630csehte@gmail.com",
  linkedin: "https://www.linkedin.com/in/samarth-v-ratnam-13456534b/",
  github: "https://github.com/samarthratnam",
  codechef: "https://www.codechef.com/users/kl2400031630",
  leetcode: "https://leetcode.com/u/samarthvratnam/",
  hackerrank: "https://www.hackerrank.com/profile/kl2400031630",
};

export const projectShowcaseProjects = [
  {
    id: "vinyltab",
    category: "web-apps",
    title: "VinylTab",
    host: "vinyl-tab.vercel.app",
    summary:
      "A music-driven productivity workspace with an immersive playback-first interface.",
    description:
      "A polished listening and focus experience built around playlists, a rich player surface, and an atmosphere-heavy UI.",
    tech: ["React", "Music UI", "Productivity", "Vercel"],
    githubUrl: "https://github.com/samarthratnam/VinylTab.git",
    vercelUrl: "https://vinyl-tab.vercel.app/",
    imageUrl: "/project-showcase/vinyltab.jpeg",
    imageAlt: "VinylTab project screenshot",
    previewTheme: "vinyltab",
  },
  {
    id: "rock-paper-scissors",
    category: "games",
    title: "Rock Paper Scissors",
    host: "Vercel deployment",
    summary:
      "A browser-based Rock Paper Scissors game with score tracking and a clean versus layout.",
    description:
      "A quick-play game project focused on simple interactions, readable score states, and classic head-to-head flow against the CPU.",
    tech: ["HTML", "CSS", "JavaScript", "Game"],
    githubUrl:
      "https://github.com/samarthratnam/Rock-Paper-Scissors-GAME.git",
    vercelUrl:
      "https://vercel.com/samarths-projects-8e1ed410/rock-paper-scissors-game/CXYzkVEVpm8NBdnn27fJztAxsL1j",
    imageUrl: "/project-showcase/rock-paper-scissors.png",
    imageAlt: "Rock Paper Scissors project screenshot",
    previewTheme: "rps",
  },
  {
    id: "tic-tac-toe",
    category: "games",
    title: "Tic-Tac-Toe",
    host: "tic-tac-toe-game-chi-lime.vercel.app",
    summary: "A bright and playful Tic-Tac-Toe implementation with a bold game board UI.",
    description:
      "A classic grid game presented with a simple, colorful layout that keeps the focus on fast interaction and replayability.",
    tech: ["HTML", "CSS", "JavaScript", "Game"],
    githubUrl: "https://github.com/samarthratnam/Tic-Tac-Toe-Game.git",
    vercelUrl: "https://tic-tac-toe-game-chi-lime.vercel.app/",
    imageUrl: "/project-showcase/tic-tac-toe.png",
    imageAlt: "Tic-Tac-Toe project screenshot",
    previewTheme: "tictactoe",
  },
  {
    id: "unity-2d-game",
    category: "games",
    title: "2D Unity Game",
    host: "LinkedIn project post",
    summary:
      "A first 2D game project built in Unity with C#, featuring enemy waves, combat, and score tracking.",
    description:
      "Learned Unity fundamentals including scenes, prefabs, and physics while building gameplay systems for movement, attacks, respawning, animations, events, timers, and score counters.",
    tech: ["Unity", "C#", "2D Game Development"],
    projectUrl:
      "https://www.linkedin.com/posts/samarth-v-ratnam-13456534b_unity-csharp-gamedevelopment-ugcPost-7362282305148579841-AZaH/",
    projectLinkLabel: "LinkedIn",
    imageUrl: "/project-showcase/unitygame.png",
    imageAlt: "Gameplay screenshot from a 2D Unity game",
  },
  {
    id: "smartcity",
    category: "web-apps",
    title: "CityAccess",
    host: "smartcity-psi.vercel.app",
    summary:
      "A city services access portal centered on login flow and structured citizen entry points.",
    description:
      "A smart-city themed web app built around portal access, clean form handling, and a straightforward public-service entry experience.",
    tech: ["Portal UI", "Forms", "Authentication", "Vercel"],
    githubUrl: "https://github.com/samarthratnam/SMARTCITY.git",
    vercelUrl: "https://smartcity-psi.vercel.app/",
    imageUrl: "/project-showcase/cityaccess.png",
    imageAlt: "CityAccess project screenshot",
    previewTheme: "smartcity",
  },
  {
    id: "eduerp",
    category: "web-apps",
    title: "EDUERP",
    host: "eduerp-gamma.vercel.app",
    summary:
      "A role-based education ERP interface for students, teachers, admins, and administrators.",
    description:
      "An education portal experience organized around role selection and dashboard-style access for different institutional users.",
    tech: ["ERP", "Role-Based UI", "Education", "Vercel"],
    githubUrl: "https://github.com/samarthratnam/EDUERP.git",
    vercelUrl: "https://eduerp-gamma.vercel.app/",
    imageUrl: "/project-showcase/eduerp.png",
    imageAlt: "EDUERP project screenshot",
    previewTheme: "eduerp",
  },
  {
    id: "nutritrack",
    category: "ai-ml",
    title: "NutriTrack",
    host: "nutri-track-delta-henna.vercel.app",
    summary:
      "A nutrition-focused analyzer experience with recipe input, servings, and ingredient-based workflows.",
    description:
      "A food and recipe product experience with a guided ingredient form, nutrition analysis flow, and a warm product-style landing surface.",
    tech: ["Nutrition UI", "Forms", "Product Design", "Vercel"],
    githubUrl: "https://github.com/samarthratnam/NutriTrack.git",
    vercelUrl: "https://nutri-track-delta-henna.vercel.app/",
    imageUrl: "/project-showcase/nutritrack.png",
    imageAlt: "NutriTrack project screenshot",
    previewTheme: "nutritrack",
  },
  {
    id: "secl-internship",
    category: "web-apps",
    title: "SECL Internship Management System",
    host: "GitHub repository",
    summary:
      "A centralized web application built to digitize and streamline internship management workflows.",
    description:
      "I developed this system during my internship to replace manual processes with a centralized platform for applications, department allocation, mentor tracking, attendance, and admin analytics.",
    tech: ["React", "Spring Boot", "MySQL", "Internship Project"],
    githubUrl: "https://github.com/samarthratnam/SECL-Internship-Management-System.git",
    vercelUrl: null,
    imageUrl: "/project-showcase/seclims.png",
    imageAlt: "SECL Internship Management System cover photo",
  },
  {
    id: "animanga",
    category: "web-apps",
    title: "Animanga",
    host: "animanga-livid.vercel.app",
    summary:
      "An anime and manga streaming-style interface with a strong hero layout and browse navigation.",
    description:
      "An entertainment-focused UI built around large hero imagery, category navigation, and a cinematic first impression.",
    tech: ["Streaming UI", "Search", "Browse", "Vercel"],
    githubUrl:
      "https://github.com/samarthratnam/AnimeStreamingWebsite.git",
    vercelUrl: "https://animanga-livid.vercel.app/",
    imageUrl: "/project-showcase/animanga.png",
    imageAlt: "Animanga project screenshot",
    previewTheme: "animanga",
  },
  {
    id: "maia-v1",
    category: "ai-ml",
    title: "M.A.I.A V1",
    host: "GitHub repository",
    summary:
      "An assistant project focused on practical workflows and conversational utility.",
    description:
      "The first version of M.A.I.A, centered on useful assistant interactions and a work-oriented AI product direction.",
    tech: ["AI Assistant", "Workflow UI", "Prototype", "GitHub"],
    githubUrl: "https://github.com/samarthratnam/M.A.I.A_V1.git",
    imageUrl: "/project-showcase/maia-v1.png",
    imageAlt: "M.A.I.A V1 project screenshot",
    previewTheme: "maia",
  },
  {
    id: "zepto-sql-analysis",
    category: "data-databases",
    title: "Zepto Data Analysis with SQL",
    host: "LinkedIn project post",
    summary:
      "A DBMS course project applying SQL to a custom-format dataset inspired by Zepto.",
    description:
      "Practiced JOINs; WHERE, IN, and NOT IN filters; GROUP BY with COUNT(), AVG(), and SUM(); identifying unsold products and top-selling categories; calculating order revenue; analyzing category discount patterns; and writing clean SQL in MySQL Workbench and VS Code.",
    tech: ["SQL", "MySQL Workbench", "VS Code", "Data Analysis"],
    projectUrl:
      "https://www.linkedin.com/posts/samarth-v-ratnam-13456534b_sql-dbms-zepto-ugcPost-7353629104232955904-6D-x/",
    projectLinkLabel: "LinkedIn",
    imageUrl: "/project-showcase/ZeptoDataAnalysisSQL.png",
    imageAlt: "Zepto SQL data analysis project",
  },
  {
    id: "java-jdbc-mysql",
    category: "data-databases",
    title: "Java JDBC MySQL Project",
    host: "LinkedIn project post",
    summary: "A Java project exploring JDBC connectivity with a MySQL database.",
    description:
      "A hands-on Java and JDBC project applying database connectivity concepts with MySQL. See the LinkedIn post for project details.",
    tech: ["Java", "JDBC", "MySQL"],
    projectUrl:
      "https://www.linkedin.com/posts/samarth-v-ratnam-13456534b_java-jdbc-mysql-ugcPost-7416507658108633088-XIbX/",
    projectLinkLabel: "LinkedIn",
    imageUrl: "/project-showcase/jdbc.png",
    imageAlt: "Java JDBC MySQL project",
  },
  {
    id: "customer-churn-prediction",
    category: "ai-ml",
    title: "Customer Churn Prediction",
    host: "GitHub repository",
    summary:
      "A machine-learning workflow to predict whether customers are likely to leave a service.",
    description:
      "Explores customer behavior through exploratory data analysis, preprocessing, feature engineering, model training, and classification evaluation. The project includes a reusable prediction pipeline and saved trained model.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Jupyter"],
    githubUrl:
      "https://github.com/samarthratnam/Customer-Churn-Prediction.git",
    imageUrl: "/project-showcase/customnerchurnprediction.png",
    imageAlt: "Customer churn prediction project screenshot",
  },
  {
    id: "pokedex",
    category: "data-databases",
    title: "Pokedex",
    host: "GitHub repository",
    summary: "A Python data-analysis practice project using Pokémon data.",
    description:
      "A hands-on project for practicing data cleaning, exploration, statistical analysis, and visualization with Pandas, NumPy, Matplotlib, and Seaborn.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    githubUrl: "https://github.com/samarthratnam/Pokedex.git",
    imageUrl: "/project-showcase/pokedex.png",
    imageAlt: "Pokedex data analysis project screenshot",
  },
];

export const sectionMilestones = [
  {
    id: "about",
    label: "About Me",
    title: "About Me",
    blurb: "A Computer Science student who builds across software, AI, web, and cloud.",
    body: [
      "I'm Samarth V Ratnam, a Computer Science student passionate about building impactful software. My interests span software engineering, artificial intelligence, cloud technologies, and creating products that combine clean design with practical functionality.",
      ],
  },
  {
    id: "skills",
    label: "Skills",
    title: "Skills",
    blurb: "",
    skillGroups: [
      {
        title: "💻 Programming Languages",
        items: ["Java", "Python", "JavaScript", "C++", "C", "SQL"],
      },
      {
        title: "🌐 Frontend Development",
        items: [
          "React.js",
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Bootstrap",
          "Responsive Web Design",
          "Vite",
          "React Router",
        ],
      },
      {
        title: "⚙️ Backend Development",
        items: [
          "Spring Boot",
          "Spring MVC",
          "Spring Security",
          "REST APIs",
          "JWT Authentication",
          "Node.js (Basic)",
        ],
      },
      {
        title: "🗄️ Databases",
        items: ["MySQL", "SQLite", "Database Design"],
      },
      {
        title: "☁️ Cloud & DevOps",
        items: [
          "Amazon Web Services (AWS)",
          "AWS Cloud Fundamentals",
          "Git",
          "GitHub",
          "GitHub Actions (if you add CI/CD later)",
          "Vercel",
          "Netlify",
        ],
      },
      {
        title: "🧩 Software Engineering",
        items: [
          "Object-Oriented Programming",
          "Data Structures",
          "Algorithms",
          "Design Patterns",
          "Software Architecture",
          "System Design (Learning)",
          "Debugging",
          "API Development",
          "Authentication & Authorization",
          "MVC Architecture",
        ],
      },
      {
        title: "🖥️ Tools & Platforms",
        items: [
          "IntelliJ IDEA",
          "VS Code",
          "Eclipse",
          "Postman",
          "MySQL Workbench",
          "GitHub Desktop",
          "Figma",
          "Canva",
          "Linux",
          "Windows",
        ],
      },
      {
        title: "🎮 Other Technical Skills",
        items: [
          "Unity (Learning)",
          "Video Editing",
          "UI/UX Design",
          "Product Design",
          "Wireframing",
          "Technical Documentation",
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    title: "Projects",
    blurb:
      "I am currently building products that combine intelligence, usability, and strong engineering fundamentals.",
    featuredProjects: projectShowcaseProjects.filter((project) =>
      ["vinyltab", "nutritrack", "eduerp"].includes(project.id),
    ),
    ctaLabel: "View My Projects",
  },
  {
    id: "socials",
    label: "My Socials",
    title: "My Socials",
    blurb: "Follow me across code, challenges, and professional updates.",
    socialLinks: [
      {
        title: "LinkedIn",
        url: portfolioProfile.linkedin,
        meta: "samarth-v-ratnam-13456534b",
      },
      {
        title: "GitHub",
        url: portfolioProfile.github,
        meta: "@samarthratnam",
      },
      {
        title: "CodeChef",
        url: portfolioProfile.codechef,
        meta: "kl2400031630",
      },
      {
        title: "LeetCode",
        url: portfolioProfile.leetcode,
        meta: "samarthvratnam",
      },
      {
        title: "HackerRank",
        url: portfolioProfile.hackerrank,
        meta: "kl2400031630",
      },
    ],
  },
  {
    id: "certificates",
    label: "My Certificates",
    title: "My Certificates",
    blurb: "Certificates and achievements that reflect my growing expertise.",
    certificates: [
      {
  id: "aws",
  title: "AWS Cloud Foundations",
  issuer: "Amazon Web Services (AWS)",
  category: "course-certificates",
  summary:
    "Earned foundational knowledge of AWS cloud services, core architecture, security, storage, networking, and cloud computing best practices.",
  imageUrl: "/certificates/course-certificates/AWS.png",
  url: null,
},
{
  id: "klhhackathon",
  title: "KLH Hackathon",
  issuer: "KL University",
  category: "hackathons-bootcamps",
  summary:
    "Participated in a competitive hackathon, collaborating with a team to design and develop an innovative software solution under strict time constraints.",
  imageUrl: "/certificates/hackathons-bootcamps/klhhackathon.png",
  url: null,
},
{
  id: "linguaskills",
  title: "Linguaskills Certificate",
  issuer: "Cambridge English",
  category: "course-certificates",
  summary:
    "Demonstrated English language proficiency in reading, writing, listening, and speaking through the Cambridge Linguaskills assessment.",
  imageUrl: "/certificates/course-certificates/linguaskills.png",
  url: null,
},
{
  id: "patentfiling",
  title: "Patent Filing",
  issuer: "Indian Patent Office",
  category: "achievements",
  summary:
    "Contributed to the development and filing of an innovative technology solution, gaining experience in research, documentation, and intellectual property processes.",
  imageUrl: "/certificates/achievements/patentfiling.png",
  url: null,
},
{
  id: "smartindiahackathon2025",
  title: "Smart India Hackathon 2025",
  issuer: "KL University",
  category: "hackathons-bootcamps",
  summary:
    "Participated in the Internal Round of Smart India Hackathon 2025 at KL University, collaborating with a multidisciplinary team to design an innovative solution for a real-world problem.",
  imageUrl: "/certificates/hackathons-bootcamps/smartindiahackathon2025.png",
  url: null,
},
{
  id: "agenticaibootcamp",
  title: "Agentic AI Bootcamp",
  issuer: "Agentic AI",
  category: "hackathons-bootcamps",
  summary:
    "Completed an AI bootcamp focused on agentic systems, autonomous workflows, and modern AI product design.",
  imageUrl: "/certificates/hackathons-bootcamps/agenticaibootcamp.png",
  url: null,
},
{
  id: "nptel-aiml",
  title: "NPTEL AI & ML",
  issuer: "NPTEL",
  category: "course-certificates",
  summary:
    "Completed an NPTEL certification focused on artificial intelligence and machine learning fundamentals.",
  imageUrl: "/certificates/course-certificates/NPTEL_aiml.jpeg",
  url: null,
},
{
  id: "seclinternship",
  title: "SECL Internship",
  issuer: "South Eastern Coalfields Limited (SECL)",
  date: "May 2026 – Jul 2026",
  category: "internships",
  summary:
    "This was where software met real life. I built a full-stack Internship Management System used by 500+ people and helped cut HR processing time from 5 days to 24 hours. Seeing a system I built make everyday work easier was the moment I knew I wanted to build software for a living.",
  imageUrl: "/certificates/internships/seclinternship.png",
  url: null,
},
{
  id: "crud-operations-mongodb",
  title: "CRUD Operations with MongoDB",
  issuer: "MongoDB",
  category: "course-certificates",
  summary: "Certificate recognizing work with CRUD operations using MongoDB.",
  imageUrl: "/certificates/course-certificates/CRUDopsMONGODB.png",
  url: null,
},
{
  id: "tata-genai",
  title: "Tata GenAI",
  issuer: "Tata",
  category: "hackathons-bootcamps",
  summary: "Certificate recognizing completion of a Tata generative AI program.",
  imageUrl: "/certificates/hackathons-bootcamps/tatagenai.png",
  url: null,
},
{
  id: "midcentury-labs-internship",
  title: "AI Training Internship",
  issuer: "Midcentury Labs, Inc. (Remote, Paid)",
  date: "May 2026 – Jul 2026",
  category: "internships",
  summary:
    "I contributed to AI training and data quality workflows, learning how the data behind machine learning models shapes everything they do. It taught me that good AI starts with careful, patient work on the details.",
  imageUrl: "/certificates/internships/MidcenturyLabsInternship.png",
  url: null,
},
{
  id: "yuvaan-hackathon",
  title: "National AI/ML Hackathon - YUVAAN",
  issuer: "Vivriti Capital of YUVAAN · IIT Hyderabad via Unstop",
  category: "hackathons-bootcamps",
  summary:
    "Represented Koneru Lakshmaiah Education Foundation as part of Team O(1) in the National AI/ML Hackathon.",
  imageUrl: "/certificates/hackathons-bootcamps/IITHYDHACKATHON.png",
  url: null,
},
{
  id: "adobe-university-hackathon",
  title: "Adobe University Hackathon",
  issuer: "Adobe via Unstop",
  category: "hackathons-bootcamps",
  summary:
    "Participated in the Adobe University Hackathon, collaborating on competitive problem-solving and technical innovation.",
  imageUrl: "/certificates/hackathons-bootcamps/adobehackathon.png",
  url: null,
},
{
  id: "hackiiitd-esya-26",
  title: "HackIIITD - ESYA'26",
  issuer: "Indraprastha Institute of Information Technology Delhi via Unstop",
  category: "hackathons-bootcamps",
  summary:
    "Represented Koneru Lakshmaiah Education Foundation as part of Team CODE-OPs at HackIIITD.",
  imageUrl: "/certificates/hackathons-bootcamps/hackiitd.png",
  url: null,
},
{
  id: "gemini-workshop",
  title: "Gemini Workshop",
  issuer: "Gemini",
  category: "hackathons-bootcamps",
  summary: "Certificate of participation in a Gemini workshop.",
  imageUrl: "/certificates/hackathons-bootcamps/geminiworkshop.png",
  url: null,
},
{
  id: "servicenowcisdf",
  title: "ServiceNow CIS-DF",
  issuer: "ServiceNow",
  category: "course-certificates",
  imageUrl: "/certificates/course-certificates/servicenowcisdf.png",
  url: null,
},
{
  id: "secl-letter-of-recommendation",
  title: "Letter of Recommendation",
  issuer: "South Eastern Coalfields Limited (SECL)",
  category: "letters-of-recommendation",
  imageUrl: "/letterofrecommendation/letterofrecommendationsecl.png",
  url: null,
},
    ],
  },
  {
    id: "experience",
    label: "Experience",
    title: "Experience",
    blurb: "A concise look at my engineering and product experience.",
    body: ["Software Development Intern",
            "South Eastern Coalfields Limited (SECL)",
            "May 2026 – Jul 2026",
            "Working as a System Department Intern, I am contributing to the development of an Internship Management System aimed at digitizing and streamlining the complete internship lifecycle within SECL.",
            "The system enables internship applications, approval workflows, department allocation, mentor assignment, attendance management, and role-based access for different stakeholders.",
            "Participant – Agentic AI Boot Camp",
            "KLGLUG (KL GNU/Linux Users Group)",
            "Participated in a 24-hour Agentic AI Boot Camp hosted by KLGLUG at KL University. Explored the fundamentals of agentic AI systems, modern AI workflows, prompt engineering, autonomous agents, and real-world AI applications through hands-on sessions and collaborative activities. The boot camp strengthened my understanding of AI-driven software development and inspired me to further explore intelligent automation and agent-based systems.",
    ],
  },
  {
    id: "education",
    label: "Education",
    title: "Education",
    blurb: "My academic background and learning journey.",
    body: [
      "Bachelor of Technology (B.Tech.) in Computer Science & Engineering — Koneru Lakshmaiah Education Foundation (KL University), Vijayawada (2024–2028). Current CGPA: 9.05.",
      "Focused coursework in software engineering, algorithms, AI, databases, cloud computing, and modern application development.",
      "CBSE Class XII — Shiv Jyoti Convent Senior Secondary School (2024) — 79.6%.",
      "CBSE Class X — Good Shepherd Convent Senior Secondary School (2022) — 80.8%.",
      "I combine structured academic learning with hands-on projects, small-team leadership, and practical problem-solving.",
      "This education has prepared me to tackle real engineering challenges with clarity and technical confidence.",
    ],
  },
  {
    id: "resume",
    label: "Resume",
    title: "Resume",
    blurb: "View or download my latest resume.",
    resumeUrl: "/resume/resume1.png",
    resumeDownloadName: "Samarth_V_Ratnam_Resume.png",
    body: [
      "A concise overview of my education, projects, technical skills, certifications, and experience.",
    ],
  },
];

const FILES = "abcdefgh".split("");
const BACK_RANK = ["r", "n", "b", "q", "k", "b", "n", "r"];

function createInitialSquareMap() {
  const squareMap = new Map();

  FILES.forEach((file, index) => {
    const whiteBackSquare = `${file}1`;
    const blackBackSquare = `${file}8`;
    const whitePawnSquare = `${file}2`;
    const blackPawnSquare = `${file}7`;
    const backRankType = BACK_RANK[index];

    squareMap.set(whiteBackSquare, {
      id: `w${backRankType}-${whiteBackSquare}`,
      color: "w",
      type: backRankType,
      square: whiteBackSquare,
    });

    squareMap.set(whitePawnSquare, {
      id: `wp-${whitePawnSquare}`,
      color: "w",
      type: "p",
      square: whitePawnSquare,
    });

    squareMap.set(blackBackSquare, {
      id: `b${backRankType}-${blackBackSquare}`,
      color: "b",
      type: backRankType,
      square: blackBackSquare,
    });

    squareMap.set(blackPawnSquare, {
      id: `bp-${blackPawnSquare}`,
      color: "b",
      type: "p",
      square: blackPawnSquare,
    });
  });

  return squareMap;
}

function cloneSquareMap(squareMap) {
  return new Map(
    Array.from(squareMap.entries(), ([square, piece]) => [square, { ...piece }]),
  );
}

function createSnapshot(squareMap, chess, ply) {
  return {
    ply,
    fen: chess.fen(),
    turn: chess.turn(),
    isCheck: chess.inCheck(),
    isCheckmate: chess.isCheckmate(),
    pieces: Array.from(squareMap.values())
      .map((piece) => ({ ...piece }))
      .sort((left, right) => left.id.localeCompare(right.id)),
  };
}

function buildMoveRows(moveHistory) {
  const rows = [];

  for (let index = 0; index < moveHistory.length; index += 2) {
    const white = moveHistory[index];
    const black = moveHistory[index + 1];

    rows.push({
      moveNumber: index / 2 + 1,
      white: white?.san ?? "",
      whitePly: white?.ply ?? null,
      black: black?.san ?? "",
      blackPly: black?.ply ?? null,
    });
  }

  return rows;
}

function getCastleRookMove(move) {
  if (move.flags.includes("k")) {
    return move.color === "w"
      ? { from: "h1", to: "f1" }
      : { from: "h8", to: "f8" };
  }

  if (move.flags.includes("q")) {
    return move.color === "w"
      ? { from: "a1", to: "d1" }
      : { from: "a8", to: "d8" };
  }

  return null;
}

function buildOpeningSequence() {
  const chess = new Chess();
  let squareMap = createInitialSquareMap();

  const timeline = [createSnapshot(squareMap, chess, 0)];
  const transitions = [null];
  const moveHistory = [];

  openingMoves.forEach((san, index) => {
    const move = chess.move(san, { sloppy: true });

    if (!move) {
      throw new Error(`Invalid move in opening sequence: ${san}`);
    }

    const nextSquareMap = cloneSquareMap(squareMap);
    const movedPiece = nextSquareMap.get(move.from);

    if (!movedPiece) {
      throw new Error(`Missing piece on ${move.from} for move ${san}`);
    }

    let capturedSquare = null;

    if (move.flags.includes("e")) {
      const rankOffset = move.color === "w" ? -1 : 1;
      capturedSquare = `${move.to[0]}${Number(move.to[1]) + rankOffset}`;
    } else if (move.captured) {
      capturedSquare = move.to;
    }

    let capturedPiece = null;

    if (capturedSquare) {
      capturedPiece = nextSquareMap.get(capturedSquare) ?? null;
      nextSquareMap.delete(capturedSquare);
    }

    nextSquareMap.delete(move.from);
    movedPiece.square = move.to;

    if (move.promotion) {
      movedPiece.type = move.promotion;
    }

    nextSquareMap.set(move.to, movedPiece);

    const rookMove = getCastleRookMove(move);

    if (rookMove) {
      const rookPiece = nextSquareMap.get(rookMove.from);

      if (rookPiece) {
        nextSquareMap.delete(rookMove.from);
        rookPiece.square = rookMove.to;
        nextSquareMap.set(rookMove.to, rookPiece);
      }
    }

    squareMap = nextSquareMap;

    moveHistory.push({
      ply: index + 1,
      san: move.san,
      color: move.color,
    });

    transitions.push({
      ply: index + 1,
      san: move.san,
      color: move.color,
      from: move.from,
      to: move.to,
      movedPieceId: movedPiece.id,
      capturedPiece: capturedPiece ? { ...capturedPiece } : null,
      capturedSquare,
      rookMove,
    });

    timeline.push(createSnapshot(squareMap, chess, index + 1));
  });

  return {
    timeline,
    transitions,
    moveHistory,
    moveRows: buildMoveRows(moveHistory),
  };
}

export const openingSequence = buildOpeningSequence();
