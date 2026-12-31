import React, { useState, useEffect } from "react";

function ExperienceShowcasePanel({ isOpen, onClose, experience, initialActiveExperience = "secl", allowInternalToggle = true }) {
  const [activeExperience, setActiveExperience] = useState(initialActiveExperience);
  const details = experience?.body ?? [];

  const experienceMap = {
    secl: {
      header: "SECL Internship",
      subtitle: "South Eastern Coalfields Limited",
      role: "System Department Intern",
      date: "May 2026 – Jul 2026",
      summary: [
        "Worked in the System Department building internal tools and feature improvements.",
        "Implemented SQL-backed data models and improved data workflows for operational tasks.",
        "Delivered a functional prototype and collaborated with stakeholders to refine requirements.",
      ],
      highlights: {
        contributions: [
          "Designed and implemented application features for internal operations.",
          "Worked with SQL-backed data models and improved data organization.",
          "Delivered a functional product prototype aligned to business needs.",
        ],
        takeaways: [
          "Strengthened problem-solving through real-world enterprise challenges.",
          "Improved communication across technical and non-technical stakeholders.",
          "Built confidence in delivering polished deliverables on time.",
        ],
      },
      certificateUrl: "/certificates/internships/seclinternship.png",
      certificateTitle: "SECL Internship Certificate",
      repoUrl: "https://github.com/samarthratnam/SECL-Internship-Management-System.git",
      repoLabel: "View SECL Internship Project on GitHub",
      secondaryCard: {
        title: "Letter of Recommendation",
        imageUrl: "/letterofrecommendation/letterofrecommendationsecl.png",
        alt: "SECL recommendation letter",
      },
    },
    other: {
      header: "Other Experiences",
      subtitle: "AI events and boot camps",
      role: "Participant",
      date: "2026",
      summary: [
        "Explore related experiences using the tabs below.",
      ],
      highlights: {
        contributions: ["Use the tabs to switch between the boot camp and hackathon details."],
        takeaways: ["This view groups related experiences in one place."],
      },
      certificateUrl: null,
      certificateTitle: "",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    hackathon: {
      header: "HackWithAI 2026",
      subtitle: "KLH Bachupally Campus",
      role: "Participant",
      date: "Feb 2026",
      summary: [
        "Participated in HackWithAI 2026, Telangana's largest 24-hour offline AI hackathon, held at KL University, Hyderabad (Bachupally Campus). Along with my team, I traveled to Hyderabad to compete against talented developers, designers, and AI enthusiasts from different colleges.",
        "During the hackathon, we conceptualized and developed NutriTrack, an AI-powered nutrition tracking platform designed to help users monitor their daily food intake, calculate calories and macronutrients, and make healthier lifestyle choices. The project focused on creating an intuitive user experience while leveraging AI to provide personalized nutrition insights and recommendations.",
        "Throughout the 24-hour event, we worked collaboratively under tight deadlines, handling everything from brainstorming and UI/UX design to full-stack development and project integration. The experience strengthened my skills in rapid prototyping, teamwork, problem-solving, and building scalable AI-driven applications.",
      ],
      highlights: {
        contributions: [
          "Built NutriTrack within 24 hours.",
          "Collaborated effectively in a fast-paced team environment.",
          "Applied full-stack development skills to build a functional prototype.",
          "Explored AI integration for personalized nutrition recommendations.",
          "Presented the project to judges and received valuable industry feedback.",
          "Networked with fellow developers, mentors, and AI professionals.",
        ],
        takeaways: [
          "Strengthened rapid prototyping and teamwork skills.",
          "Improved AI-driven UI/UX design and product thinking.",
          "Learned to move quickly under pressure while maintaining quality.",
        ],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/klhhackathon.png",
      certificateTitle: "HackWithAI 2026 Certificate",
      repoUrl: "https://github.com/samarthratnam/NutriTrack",
      repoLabel: "View NutriTrack Project Repository",
      secondaryCard: null,
    },
    smartIndiaHackathon: {
      header: "Smart India Hackathon 2025",
      subtitle: "KL University",
      role: "Internal Round Participant",
      date: "2025",
      summary: [
        <>
          Participated in the <strong>Internal Round of Smart India Hackathon (SIH) 2025</strong> at KL University, collaborating with a multidisciplinary team to design an innovative solution for a real-world problem. Contributed to brainstorming, requirement analysis, solution design, and rapid prototype development while working under time constraints. The experience strengthened my skills in teamwork, problem-solving, product thinking, and presenting technical ideas.
        </>,
      ],
      highlights: {
        contributions: [
          "Collaborated with a multidisciplinary team on a real-world problem statement.",
          "Contributed to brainstorming, requirement analysis, and solution design.",
          "Supported rapid prototype development under time constraints.",
          "Presented technical ideas and product direction clearly to the review panel.",
        ],
        takeaways: [
          "Software Development",
          "Problem Solving",
          "Team Collaboration",
          "Design Thinking",
          "Innovation",
          "Project Management",
          "Rapid Prototyping",
          "Presentation Skills",
          "Critical Thinking",
          "Agile Development",
        ],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/smartindiahackathon2025.png",
      certificateTitle: "Smart India Hackathon 2025 Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    agenticBootcamp: {
      header: "Agentic AI Boot Camp",
      subtitle: "KLGLUG (KL GNU/Linux Users Group)",
      role: "Participant",
      date: "24-hour boot camp",
      summary: [
        "Participated in a 24-hour Agentic AI Boot Camp hosted by KLGLUG at KL University.",
        "Explored the fundamentals of agentic AI systems, modern AI workflows, prompt engineering, autonomous agents, and real-world AI applications through hands-on sessions and collaborative activities.",
        "The boot camp strengthened my understanding of AI-driven software development and inspired me to further explore intelligent automation and agent-based systems.",
      ],
      highlights: {
        contributions: [
          "Engaged in hands-on agentic AI workshops and collaborative exercises.",
          "Explored autonomous agent design and practical AI workflows.",
          "Applied prompt engineering techniques to solve real-world problems.",
        ],
        takeaways: [
          "Gained a deeper understanding of agentic AI systems and automation.",
          "Learned how modern AI workflows support intelligent software development.",
          "Strengthened my interest in building agent-based and autonomous systems.",
        ],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/agenticaibootcamp.png",
      certificateTitle: "Agentic AI Boot Camp Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    midcenturyLabs: {
      header: "Remote AI Training Internship",
      subtitle: "Midcentury Labs, Inc.",
      role: "AI Training Intern",
      date: "6 May 2026 – 15 July 2026",
      summary: [
        "Successfully completed a paid remote (work-from-home) internship as an AI Training Intern.",
        "Worked on AI training and data operations, contributing to machine learning workflows while ensuring data quality and consistency.",
      ],
      highlights: {
        contributions: [
          "Contributed to AI training and data operations.",
          "Supported machine learning workflows.",
          "Helped ensure data quality and consistency.",
        ],
        takeaways: [
          "Gained experience in remote AI training operations.",
          "Strengthened attention to data quality in machine learning workflows.",
        ],
      },
      certificateUrl: "/certificates/internships/MidcenturyLabsInternship.png",
      certificateTitle: "Midcentury Labs Internship Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    yuvaanHackathon: {
      header: "National AI/ML Hackathon - YUVAAN",
      subtitle: "Vivriti Capital of YUVAAN · IIT Hyderabad via Unstop",
      role: "Hackathon Participant",
      date: "",
      summary: [
        "Certificate of Participation for the National AI/ML Hackathon by Vivriti Capital of YUVAAN, organised by IIT Hyderabad via Unstop.",
        "Represented Koneru Lakshmaiah Education Foundation (K.L. University) as part of Team O(1), collaborating on AI/ML problem-solving under competitive constraints.",
      ],
      highlights: {
        contributions: [
          "Represented K.L. University as part of Team O(1).",
          "Collaborated on AI/ML problem-solving under competitive constraints.",
        ],
        takeaways: [
          "Applied teamwork and problem-solving in a competitive hackathon.",
        ],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/IITHYDHACKATHON.png",
      certificateTitle: "National AI/ML Hackathon Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    adobeHackathon: {
      header: "Adobe University Hackathon",
      subtitle: "Adobe via Unstop",
      role: "Hackathon Participant",
      date: "9 August 2026",
      summary: [
        "Certificate of Participation for the Adobe University Hackathon, organised by Adobe via Unstop.",
        "Represented Koneru Lakshmaiah Education Foundation (K.L. University), Guntur, collaborating on competitive problem-solving and technical innovation.",
      ],
      highlights: {
        contributions: [
          "Represented K.L. University, Guntur.",
          "Collaborated on competitive problem-solving and technical innovation.",
        ],
        takeaways: [
          "Practiced collaborative problem-solving in a competitive setting.",
        ],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/adobehackathon.png",
      certificateTitle: "Adobe University Hackathon Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    hackIITD: {
      header: "HackIIITD - ESYA'26",
      subtitle: "Indraprastha Institute of Information Technology Delhi via Unstop",
      role: "Hackathon Participant",
      date: "ESYA'26",
      summary: [
        "Certificate of Participation for HackIIITD of ESYA'26, organised by Indraprastha Institute of Information Technology (IIIT), Delhi via Unstop.",
        "Represented Koneru Lakshmaiah Education Foundation (K.L. University), Guntur as part of Team CODE-OPs, collaborating on technical problem-solving under competitive constraints.",
      ],
      highlights: {
        contributions: [
          "Represented K.L. University, Guntur as part of Team CODE-OPs.",
          "Collaborated on technical problem-solving under competitive constraints.",
        ],
        takeaways: [
          "Built teamwork and technical problem-solving experience in a competitive setting.",
        ],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/hackiitd.png",
      certificateTitle: "HackIIITD Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
    geminiWorkshop: {
      header: "Gemini Workshop",
      subtitle: "Gemini",
      role: "Workshop Participant",
      date: "",
      summary: ["Certificate of participation in a Gemini workshop."],
      highlights: {
        contributions: ["Participated in a Gemini workshop."],
        takeaways: ["Gained exposure to Gemini through a workshop."],
      },
      certificateUrl: "/certificates/hackathons-bootcamps/geminiworkshop.png",
      certificateTitle: "Gemini Workshop Certificate",
      repoUrl: null,
      repoLabel: "",
      secondaryCard: null,
    },
  };

  const activeData = experienceMap[activeExperience] || experienceMap.secl;

  useEffect(() => {
    // When the requested initial mode changes or panel opens, sync internal state.
    // Do not reset internal tab selection while the panel is already open.
    if (isOpen && initialActiveExperience) {
      setActiveExperience(initialActiveExperience);
    }
  }, [initialActiveExperience, isOpen]);

  return (
    <div className={`experience-showcase ${isOpen ? "is-open" : ""}`}>
      <button
        className="experience-showcase__scrim"
        type="button"
        aria-label="Close experience showcase"
        onClick={onClose}
      />

      <aside
        className="experience-showcase__panel"
        aria-hidden={!isOpen}
        aria-label="Experience showcase"
      >
        <div className="experience-showcase__header">
          <div>
            <p className="experience-showcase__eyebrow">Experience</p>
            <h2>{activeData.header}</h2>
          </div>

          <button
            className="experience-showcase__close"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        {allowInternalToggle ? (
          <div className="experience-showcase__switches">
            <button
              className={`experience-showcase__switch ${activeExperience === "hackathon" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("hackathon")}
            >
              HackWithAI 2026
            </button>
            <button
              className={`experience-showcase__switch ${activeExperience === "smartIndiaHackathon" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("smartIndiaHackathon")}
            >
              SIH 2025
            </button>
            <button
              className={`experience-showcase__switch ${activeExperience === "agenticBootcamp" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("agenticBootcamp")}
            >
              Agentic AI Boot Camp
            </button>
            <button
              className={`experience-showcase__switch ${activeExperience === "yuvaanHackathon" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("yuvaanHackathon")}
            >
              YUVAAN AI/ML Hackathon
            </button>
            <button
              className={`experience-showcase__switch ${activeExperience === "adobeHackathon" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("adobeHackathon")}
            >
              Adobe University Hackathon
            </button>
            <button
              className={`experience-showcase__switch ${activeExperience === "hackIITD" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("hackIITD")}
            >
              HackIIITD
            </button>
            <button
              className={`experience-showcase__switch ${activeExperience === "geminiWorkshop" ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveExperience("geminiWorkshop")}
            >
              Gemini Workshop
            </button>
          </div>
        ) : null}

        <div className="experience-showcase__rail">
          <section className="experience-showcase__section">
            <p className="experience-showcase__subtitle">{activeData.subtitle}</p>
            <p className="experience-showcase__role">{activeData.role}</p>
            {activeData.date ? (
              <p className="experience-showcase__date">{activeData.date}</p>
            ) : null}

            <div className="experience-showcase__summary">
              {activeData.summary.map((item, index) => (
                <p key={`${activeExperience}-${index}`}>{item}</p>
              ))}
            </div>

            <div className="experience-showcase__highlights">
              <div>
                <p className="experience-showcase__label">Key Contributions</p>
                <ul>
                  {activeData.highlights.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="experience-showcase__label">Takeaways</p>
                <ul>
                  {activeData.highlights.takeaways.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="experience-showcase__visuals">
            <div className="experience-showcase__card">
              <p className="experience-showcase__card-title">{activeData.certificateTitle}</p>
              <a href={activeData.certificateUrl} target="_blank" rel="noreferrer">
                <img
                  className="experience-showcase__image"
                  src={activeData.certificateUrl}
                  alt={activeData.certificateTitle}
                />
              </a>
              {activeData.repoUrl ? (
                <a
                  className="experience-showcase__repo-link"
                  href={activeData.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    className="experience-showcase__repo-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M12 0a12 12 0 00-3.79 23.41c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.35-1.78-1.35-1.78-1.1-.75.08-.73.08-.73 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.79.42-1.32.76-1.62-2.66-.3-5.47-1.33-5.47-5.9 0-1.3.46-2.36 1.22-3.19-.12-.3-.53-1.52.12-3.17 0 0 .99-.32 3.24 1.22a11.3 11.3 0 012.95-.4c1 0 2.01.14 2.95.4 2.24-1.54 3.23-1.22 3.23-1.22.65 1.65.25 2.87.12 3.17.76.83 1.22 1.89 1.22 3.19 0 4.58-2.81 5.6-5.48 5.9.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58A12 12 0 0012 0z" />
                  </svg>
                  {activeData.repoLabel}
                </a>
              ) : null}
            </div>

            {activeData.secondaryCard ? (
              <div className="experience-showcase__card">
                <p className="experience-showcase__card-title">{activeData.secondaryCard.title}</p>
                <a href={activeData.secondaryCard.imageUrl} target="_blank" rel="noreferrer">
                  <img
                    className="experience-showcase__image"
                    src={activeData.secondaryCard.imageUrl}
                    alt={activeData.secondaryCard.alt}
                  />
                </a>
              </div>
            ) : null}
          </section>
        </div>
      </aside>
    </div>
  );
}

export default ExperienceShowcasePanel;
