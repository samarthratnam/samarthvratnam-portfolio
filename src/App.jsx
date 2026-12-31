import { lazy, Suspense, useEffect, useRef, useState } from "react";
import CardSwap, { Card } from "./components/CardSwap";
import Carousel from "./components/Carousel";
import Folder from "./components/Folder";
import FolderFloat from "./components/FolderFloat";
import Particles from "./components/Particles";
import ScrollReveal from "./components/ScrollReveal";
import SlingButton from "./components/SlingButton";
import SplitFlapText from "./components/SplitFlapText";
import ThoughtLine from "./components/ThoughtLine";
import idCardImage from "../images/idcardimage.jpeg";
import {
  portfolioProfile,
  projectShowcaseProjects,
  sectionMilestones,
} from "./data/moves";

const Lanyard = lazy(() => import("./components/Lanyard"));
const PaperCrumple = lazy(() => import("./components/PaperCrumple"));

const loadingSteps = [
  "Profile",
  "Projects",
  "Sections",
];

const projectCategories = [
  "all",
  ...new Set(projectShowcaseProjects.map((project) => project.category)),
];

const certificateCategories = [
  { id: "hackathons-bootcamps", label: "Hackathons & Bootcamps" },
  { id: "internships", label: "Internships" },
  { id: "course-certificates", label: "Course Certificates" },
  { id: "achievements", label: "Achievements" },
  { id: "letters-of-recommendation", label: "Letters of Recommendation" },
];

const experienceRevealProps = {
  mode: "enter",
  splitBy: "words",
  effect: "rise",
  duration: 0.55,
  stagger: 0.015,
  baseOpacity: 0.2,
  baseRotation: 0,
  baseOffset: 8,
  blurStrength: 2,
};

function getSection(id) {
  return sectionMilestones.find((section) => section.id === id);
}

function LoadingScreen({ stage }) {
  const steps = loadingSteps.slice(0, Math.min(stage + 1, loadingSteps.length));

  return (
    <div className="loading-screen" role="status" aria-label="Loading portfolio">
      <div className="loading-screen__content">
        <ThoughtLine
          className="loading-screen__thought"
          label="Loading"
          doneLabel="Ready"
          glyph="dot"
          steps={steps}
          collapsible={false}
          showTimer={false}
          shimmer={false}
          breathDepth={0.12}
          settleDuration={180}
          working={stage < loadingSteps.length}
          color="#eeeeee"
          glyphColor="#eeeeee"
          fontSize={14}
        />
      </div>
    </div>
  );
}

function AboutLanyard() {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNearViewport(true);
        observer.disconnect();
      },
      { rootMargin: "200px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="about-prologue__lanyard"
      ref={containerRef}
      role="img"
      aria-label="Samarth's ID card"
    >
      {isNearViewport ? (
        <Suspense fallback={<div className="about-prologue__lanyard-loading" />}>
          <Lanyard
            frontImage={idCardImage}
            imageFit="cover"
            cardColor="#f2f2f2"
            orientation="portrait"
            finish="matte"
            size={0.72}
            strapLength={0.42}
            strapColor="#171717"
            metal="graphite"
            gravity={0.9}
            damping={0.75}
            breeze={0.08}
            interactive
          />
        </Suspense>
      ) : null}
    </div>
  );
}

function ResumePaper({ resumeUrl, resumeDownloadName, isCompact, onError }) {
  const containerRef = useRef(null);
  const actionTimerRef = useRef(null);
  const showActionsRef = useRef(false);
  const hoveredActionRef = useRef("");
  const suppressActionClickRef = useRef(0);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [hoveredAction, setHoveredAction] = useState("");
  const sceneHeight = isCompact ? 480 : 620;

  useEffect(() => () => {
    if (actionTimerRef.current) window.clearTimeout(actionTimerRef.current);
  }, []);

  useEffect(() => {
    showActionsRef.current = showActions;
  }, [showActions]);

  useEffect(() => {
    const getDroppedAction = (x, y) => {
      const target = document.elementFromPoint(x, y);
      return target?.closest("[data-resume-action]")?.dataset.resumeAction ?? "";
    };

    const handlePointerMove = (event) => {
      if (!showActionsRef.current) return;
      const action = getDroppedAction(event.clientX, event.clientY);
      hoveredActionRef.current = action;
      setHoveredAction(action);
    };

    const handlePointerUp = (event) => {
      const action = hoveredActionRef.current || getDroppedAction(event.clientX, event.clientY);

      if (action === "view") {
        window.open(resumeUrl, "_blank", "noopener,noreferrer");
      } else if (action === "download") {
        const link = document.createElement("a");
        link.href = resumeUrl;
        link.download = resumeDownloadName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      if (action) suppressActionClickRef.current = Date.now() + 500;
      hoveredActionRef.current = "";
      setHoveredAction("");
      if (action) {
        setShowActions(false);
        showActionsRef.current = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [resumeUrl, resumeDownloadName]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNearViewport(true);
        observer.disconnect();
      },
      { rootMargin: "250px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="resume-showcase__preview" ref={containerRef}>
      {isNearViewport ? (
        <Suspense
          fallback={
            <div
              className="resume-showcase__loading"
              role="status"
              style={{ height: sceneHeight }}
            >
              Loading interactive résumé…
            </div>
          }
        >
          <PaperCrumple
            src={resumeUrl}
            alt="Samarth V Ratnam résumé"
            width={420}
            height={538}
            sceneHeight={sceneHeight}
            imageFit="contain"
            releaseBehavior="restore"
            crumpleAmount={0.8}
            crumpleDuration={0.55}
            releaseDuration={0.45}
            paperColor="#f4f0e8"
            paperTexture={0.08}
            draggable
            returnToOrigin
            onError={onError}
            onStateChange={(paperState) => {
              if (actionTimerRef.current) {
                window.clearTimeout(actionTimerRef.current);
                actionTimerRef.current = null;
              }

              if (paperState === "holding" || paperState === "crumpled") {
                setShowActions(true);
                return;
              }

              actionTimerRef.current = window.setTimeout(() => {
                setShowActions(false);
                actionTimerRef.current = null;
              }, 2200);
            }}
          />
        </Suspense>
      ) : (
        <div
          className="resume-showcase__loading"
          aria-hidden="true"
          style={{ height: sceneHeight }}
        />
      )}
      {showActions ? (
        <div className="resume-crumple-actions" role="group" aria-label="Resume actions">
          <button
            type="button"
            data-resume-action="view"
            className={hoveredAction === "view" ? "is-hovered" : ""}
            onClick={() => {
              if (Date.now() < suppressActionClickRef.current) return;
              window.open(resumeUrl, "_blank", "noopener,noreferrer");
            }}
          >
            Open and view <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            data-resume-action="download"
            className={hoveredAction === "download" ? "is-hovered" : ""}
            onClick={() => {
              if (Date.now() < suppressActionClickRef.current) return;
              const link = document.createElement("a");
              link.href = resumeUrl;
              link.download = resumeDownloadName;
              document.body.appendChild(link);
              link.click();
              link.remove();
            }}
          >
            Download <span aria-hidden="true">↓</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

function ProjectStackCard({ project, index }) {
  const links = [
    project.vercelUrl && { label: "Live", href: project.vercelUrl },
    project.projectUrl && {
      label: project.projectLinkLabel ?? "Details",
      href: project.projectUrl,
    },
    project.githubUrl && { label: "GitHub", href: project.githubUrl },
  ].filter(Boolean);

  return (
    <Card className="project-swap-card">
      <div className="project-swap-card__media">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? `${project.title} project preview`}
            draggable={false}
          />
        ) : (
          <div className="project-swap-card__fallback">
            <strong>{project.title}</strong>
          </div>
        )}
        <span className="project-swap-card__number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-swap-card__body">
        <p className="project-swap-card__category">{project.category.replaceAll("-", " ")}</p>
        <h3>{project.title}</h3>
        <p className="project-swap-card__summary">{project.summary}</p>
        <div className="project-swap-card__footer">
          {project.tech?.length ? (
            <div className="project-swap-card__tags">
              {project.tech.slice(0, 3).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ) : null}
          <div className="project-swap-card__links">
            {links.map((link) => (
              <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                {link.label}<span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function ContactEmailForm({ recipient }) {
  const formRef = useRef(null);
  const [sendStatus, setSendStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const senderEmail = String(formData.get("senderEmail") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = `${message}\n\nReply to: ${senderEmail}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSendStatus("Your email app should open with this message. Review it and press Send there.");
  };

  return (
    <form className="contact-compose" ref={formRef} onSubmit={handleSubmit}>
      <label className="contact-compose__field">
        Your email
        <input
          type="email"
          name="senderEmail"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
      </label>
      <label className="contact-compose__field">
        Subject
        <input
          type="text"
          name="subject"
          placeholder="What would you like to discuss?"
          maxLength={160}
          required
        />
      </label>
      <label className="contact-compose__field">
        Message
        <textarea
          name="message"
          placeholder="Write your message..."
          rows={5}
          maxLength={5000}
          required
        />
      </label>
      <div className="contact-compose__send">
        <p>Drag the button away and release to send.</p>
        <SlingButton
          ariaLabel="Open email composer"
          onSend={() => formRef.current?.requestSubmit()}
          size={58}
          armAt={42}
          maxPull={140}
          flight={110}
          tapSends
        />
      </div>
      <p className="contact-compose__status" role="status" aria-live="polite">
        {sendStatus}
      </p>
      <p className="contact-compose__note">
        Your browser does not share its signed-in email with this page. Add your email above;
        the message will open in your email app, where you can review and send it.
      </p>
    </form>
  );
}

function BackToTopLink() {
  return (
    <a className="section-back-to-top" href="#home">
      Back to top <span aria-hidden="true">↑</span>
    </a>
  );
}

function App() {
  const [loadingStage, setLoadingStage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeCertificateCategory, setActiveCertificateCategory] = useState(
    certificateCategories[0].id,
  );
  const [isCompact, setIsCompact] = useState(false);
  const [aboutFolderSize, setAboutFolderSize] = useState(1);
  const [certificateInView, setCertificateInView] = useState(null);
  const [resumePaperError, setResumePaperError] = useState("");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 600px)");
    const updateLayout = () => {
      setIsCompact(mediaQuery.matches);
      setAboutFolderSize(Math.max(0.9, Math.min(1.9, window.innerWidth / 780)));
    };
    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);
    window.addEventListener("resize", updateLayout);
    return () => {
      mediaQuery.removeEventListener("change", updateLayout);
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  useEffect(() => {
    if (!certificateInView) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setCertificateInView(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [certificateInView]);

  useEffect(() => {
    let stage = 0;
    let finishTimeout;
    const stageTimer = window.setInterval(() => {
      stage += 1;
      setLoadingStage(stage);
      if (stage >= loadingSteps.length) {
        window.clearInterval(stageTimer);
        finishTimeout = window.setTimeout(() => setIsLoading(false), 350);
      }
    }, 450);

    return () => {
      window.clearInterval(stageTimer);
      window.clearTimeout(finishTimeout);
    };
  }, []);

  const skills = getSection("skills");
  const certificates = getSection("certificates")?.certificates ?? [];
  const visibleCertificates = certificates.filter(
    (certificate) => certificate.category === activeCertificateCategory,
  );
  const experienceGroups = [
    {
      id: "internships",
      title: "Internships",
      entries: certificates.filter((certificate) => certificate.category === "internships"),
    },
    {
      id: "hackathons-bootcamps",
      title: "Hackathons & Bootcamps",
      description:
        "Competing in hackathons and bootcamps taught me more about engineering than any lecture could. Under tight deadlines, I learned to scope problems quickly, prioritize what matters most, and ship something working before time runs out. Working with teammates from different backgrounds showed me how to divide work, communicate clearly, and make decisions together. Each event also exposed me to new tools and ideas, from AI systems to real product design, and pushed me to keep learning long after the final buzzer.",
      entries: certificates.filter((certificate) => certificate.category === "hackathons-bootcamps"),
    },
  ];
  const socials = getSection("socials")?.socialLinks ?? [];
  const resume = getSection("resume");
  const visibleProjects = activeCategory === "all"
    ? projectShowcaseProjects
    : projectShowcaseProjects.filter((project) => project.category === activeCategory);
  function scrollToSection(id) {
    const section = document.getElementById(id);
    if (!section) return;
    window.history.pushState(null, "", `#${id}`);
    section.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="portfolio-shell">
      <Particles
        className="portfolio-particles"
        particleColors={["#ffffff", "#d0d0d0", "#8a8a8a"]}
        particleCount={140}
        particleSpread={13}
        speed={0.045}
        particleBaseSize={62}
        sizeRandomness={1.2}
        cameraDistance={24}
        moveParticlesOnHover
        particleHoverFactor={0.7}
        alphaParticles
        glow={0.12}
        twinkle={0.12}
        pixelRatio={1.25}
      />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero__visual">
            <FolderFloat
              className="hero-folder"
              items={[
                { label: "Projects", value: "work" },
                { label: "About me", value: "about" },
                { label: "Experience", value: "experience" },
                { label: "Education", value: "education" },
                { label: "Skills", value: "skills" },
                { label: "Certificates", value: "certificates" },
                { label: "Contact & socials", value: "contact" },
                { label: "Résumé", value: "resume" },
              ]}
              label="Portfolio"
              sublabel="Click to explore"
              trigger="click"
              closeOnSelect
              physics={false}
              drift={0.35}
              onSelect={(value) => scrollToSection(value)}
              folderColor="#202020"
              frontColor="#303030"
              paperColor="#f5f5f5"
              itemColor="#f0f0f0"
              itemTextColor="#171717"
              labelColor="#f5f5f5"
              radius={18}
              width={isCompact ? 194 : 224}
              height={isCompact ? 144 : 164}
              spread={isCompact ? 134 : 240}
              lift={isCompact ? 20 : 28}
              flapAngle={38}
            />
          </div>
        </section>

        <section className="work-section section-wrap section-block" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / Selected work</p>
              <h2>Things I&apos;ve <span>made.</span></h2>
            </div>
            <p>A collection of experiments, products, and projects built to solve real problems.</p>
          </div>
          <div className="category-list" aria-label="Filter projects">
            {projectCategories.map((category) => (
              <button
                className={activeCategory === category ? "category-chip is-active" : "category-chip"}
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category === "all" ? "All projects" : category.replaceAll("-", " ")}
              </button>
            ))}
          </div>
          <div className="project-swap-wrap">
            <CardSwap
              key={activeCategory}
              className="project-swap"
              width={isCompact ? 320 : 430}
              height={isCompact ? 370 : 350}
              cardDistance={isCompact ? 20 : 42}
              verticalDistance={isCompact ? 18 : 30}
              depth={86}
              skewAmount={isCompact ? 0 : 2}
              visibleCards={Math.min(isCompact ? 2 : 3, visibleProjects.length)}
              delay={5000}
              autoplay={false}
              pauseOnHover
              draggable
              speed={0.9}
              bounce={0.18}
              parallax={0.12}
              hoverSpread={0.05}
              dim={0.35}
              cardRadius={12}
              intro
              theme="light"
            >
              {visibleProjects.map((project, index) => (
                <ProjectStackCard key={project.id} project={project} index={index} />
              ))}
            </CardSwap>
            <p className="project-swap-hint">Drag the top card or use arrow keys to browse.</p>
          </div>
          <BackToTopLink />
        </section>

        <section className="about-section section-wrap section-block" id="about">
          <div className="about-prologue">
            <div className="about-prologue__copy">
              <p className="eyebrow">02 / Prologue</p>
              <h2>Samarth V Ratnam</h2>
              <p className="about-prologue__role">
                Software Engineer in the making. AI tinkerer. Builder of things
                that have to work.
              </p>
              <a className="about-scroll-link" href="#about-story">
                Scroll to begin <span aria-hidden="true">→</span>
              </a>
            </div>
            <AboutLanyard />
          </div>
          <div className="about-story" id="about-story">
            <div className="about-story__heading">
              <div>
                <p className="eyebrow">A story in six pages</p>
                <h3>Open the folder</h3>
              </div>
              <p>Click a page to bring it forward. Scroll within it to read.</p>
            </div>
            <div className="about-folder-frame">
              <Folder
                className="about-folder"
                label="Samarth"
                mode="book"
                variant="matte"
                color="#e8e8e8"
                paperColor="#f4f4f4"
                size={aboutFolderSize}
                layout="spread"
                zoomOnClick
                draggable={false}
                intro
                theme="dark"
              >
                <article className="about-story-page">
                  <p className="about-story-page__eyebrow">Opening shot</p>
                  <h4>Prologue</h4>
                  <p>
                    Somewhere between a late-night debugging session and a
                    terminal full of green test results, I found the thing I
                    want to spend my life on: turning an idea into software
                    people actually use.
                  </p>
                  <p>
                    I&apos;m a Computer Science student at KL University,
                    Vijayawada, building across the stack, from backend APIs
                    and databases to React interfaces and machine learning
                    models.
                  </p>
                </article>
                <article className="about-story-page" id="education">
                  <p className="about-story-page__eyebrow">Act I</p>
                  <h4>Education</h4>
                  <p>My academic background and learning journey.</p>
                  <div className="about-education-list">
                    <section className="about-education-record">
                      <h5>Bachelor of Technology (B.Tech.) in Computer Science &amp; Engineering</h5>
                      <p>Koneru Lakshmaiah Education Foundation (KL University), Vijayawada (2024–2028).</p>
                      <p><strong>Current CGPA: 9.05.</strong></p>
                    </section>
                    <section className="about-education-record">
                      <h5>CBSE Class XII</h5>
                      <p>Shiv Jyoti Convent Senior Secondary School (2024) — 79.6%.</p>
                    </section>
                    <section className="about-education-record">
                      <h5>CBSE Class X</h5>
                      <p>Good Shepherd Convent Senior Secondary School (2022) — 80.8%.</p>
                    </section>
                  </div>
                  <h5>Coursework</h5>
                  <p>Focused coursework in software engineering, algorithms, AI, databases, cloud computing, and modern application development.</p>
                  <p>I combine structured academic learning with hands-on projects, small-team leadership, and practical problem-solving.</p>
                  <p>This education has prepared me to tackle real engineering challenges with clarity and technical confidence.</p>
                </article>
                <article className="about-story-page">
                  <p className="about-story-page__eyebrow">Act II</p>
                  <h4>The Journey</h4>
                  <h5>The Internship That Shipped</h5>
                  <p>
                    In May 2026, I joined <strong>South Eastern Coalfields
                    Limited (SECL)</strong> as a Software Development Intern.
                    My project was the <strong>Internship Management
                    System</strong>, a full-stack platform used by 500+ people.
                  </p>
                  <p>
                    The mission was to replace manual HR workflows with
                    something faster and more reliable. The result cut
                    processing time from <strong>5 days to 24 hours</strong>
                    {" "}and ran at <strong>99.5% uptime</strong>.
                  </p>
                  <p>I owned the system from design through deployment.</p>
                  <h5>Beyond the Internship</h5>
                  <p>
                    I completed an AI Training Internship at Midcentury Labs,
                    Inc., earned my AWS Certified Cloud Practitioner
                    certification, and received a Letter of Recommendation
                    from SECL.
                  </p>
                </article>
                <article className="about-story-page">
                  <p className="about-story-page__eyebrow">Act III</p>
                  <h4>The Learning</h4>
                  <h5>Problem Solving</h5>
                  <p>
                    I&apos;m building my fundamentals one pattern at a time:
                    arrays, hashing, recursion, backtracking, linked lists,
                    and binary search on answers. Patterns matter more than
                    memorized solutions. I keep handwritten notes because
                    writing things down is how I make them stick.
                  </p>
                  <h5>Machine Learning</h5>
                  <p>
                    I built a customer churn prediction model using Random
                    Forest, covering data preprocessing and model evaluation.
                    It taught me that data is only useful once you understand
                    its story.
                  </p>
                  <h5>Full-Stack Development</h5>
                  <p>
                    Spring Boot, REST APIs, JWT authentication, role-based
                    access control, MySQL, Redis, React, and Docker. I&apos;ve
                    built with each of them, and I&apos;m still getting better
                    at all of them.
                  </p>
                  <h5>Tools I Trust</h5>
                  <p>Java · Python · C++ · JavaScript · SQL · Git · Linux · Docker</p>
                </article>
                <article className="about-story-page">
                  <p className="about-story-page__eyebrow">Act IV</p>
                  <h4>The Work</h4>
                  <h5>SECL Internship Management System</h5>
                  <p>
                    Production HR portal · Spring Boot · React · MySQL · Redis
                    · Docker. Built for real users, with 50+ REST APIs and
                    secure role-based access.
                  </p>
                  <h5>M.A.I.A: My AI Assistant</h5>
                  <p>
                    Python · OpenRouter API · Streaming responses · Conversation
                    memory. A terminal AI assistant that streams responses and
                    remembers context.
                  </p>
                  <h5>Customer Churn Prediction</h5>
                  <p>Python · Random Forest · Data preprocessing · Model evaluation</p>
                  <h5>Pokédex</h5>
                  <p>Python · SQL</p>
                  <a
                    className="about-story-page__link"
                    href={portfolioProfile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View all projects on GitHub <span aria-hidden="true">↗</span>
                  </a>
                </article>
                <article className="about-story-page">
                  <p className="about-story-page__eyebrow">Epilogue</p>
                  <h4>The Next Move</h4>
                  <p>
                    I&apos;m looking for a team where I can keep building real
                    products, learn from engineers who set a high bar, and
                    grow into someone who ships work that matters.
                  </p>
                  <p>
                    If you&apos;re building something ambitious, I&apos;d love
                    to hear about it.
                  </p>
                  <a className="about-story-page__link" href="#contact">
                    Let&apos;s connect <span aria-hidden="true">→</span>
                  </a>
                </article>
              </Folder>
            </div>
          </div>
          <BackToTopLink />
        </section>

        <section className="experience-section section-wrap section-block" id="experience">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / Experience</p>
              <ScrollReveal
                {...experienceRevealProps}
                as="h2"
                containerClassName="experience-section__title"
                textClassName="experience-section__title-text"
              >
                Experience Beyond the Classroom
              </ScrollReveal>
            </div>
            <p>
              Every project, competition, and program here taught me something
              I couldn&apos;t learn from a textbook: how to work under pressure,
              how to learn with people who know more than I do, and how to turn
              an idea into something real.
            </p>
          </div>
          <div className="experience-groups">
            {experienceGroups.map((group) => (
              <div className="experience-group" key={group.id}>
                <div className="experience-group__heading">
                  <ScrollReveal
                    {...experienceRevealProps}
                    as="h3"
                    containerClassName="experience-group__title"
                    textClassName="experience-group__title-text"
                  >
                    {group.title}
                  </ScrollReveal>
                  <span>{String(group.entries.length).padStart(2, "0")}</span>
                </div>
                {group.description ? (
                  <p className="experience-group__description">{group.description}</p>
                ) : null}
                <div className="experience-entries">
                  {group.entries.map((entry) => (
                    <article className="experience-entry" key={entry.id}>
                      {entry.date ? (
                        <span className="experience-entry__date">{entry.date}</span>
                      ) : null}
                      <ScrollReveal
                        {...experienceRevealProps}
                        as="h4"
                        containerClassName="experience-entry__title"
                        textClassName="experience-entry__title-text"
                      >
                        {entry.title}
                      </ScrollReveal>
                      <p className="experience-entry__issuer">{entry.issuer}</p>
                      {entry.summary ? (
                        <ScrollReveal
                          {...experienceRevealProps}
                          as="p"
                          containerClassName="experience-entry__summary"
                          textClassName="experience-entry__summary-text"
                        >
                          {entry.summary}
                        </ScrollReveal>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <BackToTopLink />
        </section>

        <section className="skills-section section-wrap section-block" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 / Toolkit</p>
              <h2>Tools for the <span>journey.</span></h2>
            </div>
            <p>The technologies and practices I use to turn ideas into working software.</p>
          </div>
          <div className="skills-grid">
            {skills?.skillGroups?.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <div className="skill-group__heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>
                    <SplitFlapText text={group.title.replace(/^[^A-Za-z0-9]+/, "")} />
                  </h3>
                </div>
                <div className="tag-list">
                  {group.items.map((skill) => (
                    <span className="tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <BackToTopLink />
        </section>

        <section className="certificates-section section-wrap section-block" id="certificates">
          <div className="section-heading">
            <div>
              <p className="eyebrow">05 / Milestones</p>
              <h2>Proof of <span>progress.</span></h2>
            </div>
            <p>Courses, achievements, and experiences that mark the learning along the way.</p>
          </div>
          <div className="category-list certificate-category-list" role="group" aria-label="Filter certificates by category">
            {certificateCategories.map((category) => (
              <button
                className={`category-chip ${activeCertificateCategory === category.id ? "is-active" : ""}`}
                type="button"
                key={category.id}
                aria-pressed={activeCertificateCategory === category.id}
                onClick={() => setActiveCertificateCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className="certificate-carousel" aria-live="polite">
            {visibleCertificates.length ? (
              <Carousel
                key={activeCertificateCategory}
                items={visibleCertificates.map((certificate) => ({
                  id: certificate.id,
                  title: certificate.title,
                  description: certificate.issuer,
                  image: certificate.imageUrl,
                  alt: `${certificate.title} certificate`,
                }))}
                baseWidth={620}
                aspectRatio={1.25}
                effect="tilt"
                indicator="counter"
                frame
                arrows
                theme="dark"
                onImageClick={setCertificateInView}
              />
            ) : (
              <p className="certificate-carousel__empty">
                No certificates in this category yet.
              </p>
            )}
          </div>
          <BackToTopLink />
        </section>

        {resume?.resumeUrl ? (
          <section className="resume-section section-wrap section-block" id="resume">
            <div className="section-heading">
              <div>
                <p className="eyebrow">06 / Résumé</p>
                <h2>My résumé, <span>in motion.</span></h2>
              </div>
              <p>Explore an interactive version, or open and download the original résumé.</p>
            </div>
            <div className="resume-showcase">
              <ResumePaper
                resumeUrl={resume.resumeUrl}
                resumeDownloadName={resume.resumeDownloadName}
                isCompact={isCompact}
                onError={(error) => setResumePaperError(error.message)}
              />
              {resumePaperError ? (
                <p className="resume-showcase__error" role="status">
                  Interactive preview unavailable: {resumePaperError}.
                </p>
              ) : null}
            </div>
            <BackToTopLink />
          </section>
        ) : null}

        <section className="contact-section section-wrap section-block" id="contact">
          <p className="eyebrow">07 / Say hello</p>
          <h2>Have a good idea?<br /><span>Let&apos;s make it real.</span></h2>
          <ContactEmailForm recipient={portfolioProfile.email} />
          <a className="contact-email" href={portfolioProfile.linkedin} target="_blank" rel="noreferrer">
            Or connect on LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <div className="social-links" id="socials">
            {socials.map((social) => (
              <a href={social.url} target="_blank" rel="noreferrer" key={social.title}>
                {social.title} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <BackToTopLink />
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">SVR<span>.</span></a>
        <p>Designed and built by {portfolioProfile.name} · 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>

      {certificateInView ? (
        <div
          className="certificate-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${certificateInView.title} full view`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setCertificateInView(null);
          }}
        >
          <button
            className="certificate-lightbox__close"
            type="button"
            autoFocus
            aria-label="Close full view"
            onClick={() => setCertificateInView(null)}
          >
            Close
          </button>
          <img
            className="certificate-lightbox__image"
            src={certificateInView.image}
            alt={certificateInView.alt}
          />
        </div>
      ) : null}

      {isLoading ? <LoadingScreen stage={loadingStage} /> : null}
    </div>
  );
}

export default App;
