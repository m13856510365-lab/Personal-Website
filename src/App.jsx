import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Mail,
  Menu,
  X,
  Plus,
  Minus,
  GraduationCap,
  MapPin,
  Check,
  BookOpen,
  Layers,
  Code2,
  Sparkles
} from "lucide-react";

export default function JingLiuAcademicWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All research");
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [portraitRetry, setPortraitRetry] = useState(0);

  const researchRef = useRef(null);
  const copyTimer = useRef(null);

  const email = "m13856510365@gmail.com";

  // public 目录中的文件发布后直接位于站点根路径下，
  // 因此图片地址中不需要包含 public/。
  // GitHub Pages 的项目路径由 vite.config.js 中的 base 决定。
  const configuredBase = import.meta.env?.BASE_URL || "/";
  const base = configuredBase.endsWith("/")
    ? configuredBase
    : `${configuredBase}/`;

  const portraitUrl = `${base}liujing.jpg`;
  const portraitSrc = portraitRetry
    ? `${portraitUrl}?retry=${portraitRetry}`
    : portraitUrl;
  const pdfUrl = `${base}JingLIU_RA_CV.pdf`;

  useEffect(() => {
    return () => window.clearTimeout(copyTimer.current);
  }, []);

  const projects = [
    {
      id: "scaffolding",
      number: "01",
      category: "Social computing",
      tags: ["Accessibility", "Social computing"],
      status: "CHI 2027 · Revise & Resubmit",
      title: "Rotating Distributed Scaffolding",
      subtitle:
        "How people with ADHD assemble, reconfigure, and sustain study support on social media.",
      description:
        "Moving beyond individual tools to understand the changing configurations of digital, physical, and interpersonal resources that support everyday studying.",
      role: "First author",
      period: "Jan 2026 — Present",
      method: "Sequential qualitative study",
      detail:
        "I led a qualitative HCI study combining analysis of 708 ADHD-related Xiaohongshu posts with semi-structured interviews with 16 formally diagnosed adults with ADHD in China. Through open, axial, and selective coding, we examined recurring regulatory pathways and changes in support strategies.",
      contribution:
        "I led the study, conducted grounded theory analysis, and contributed to manuscript writing, conceptual framing, and design implications. The resulting explanatory model describes how study support is externalized, distributed, and rotated over time.",
      metrics: [
        ["708", "social media posts"],
        ["16", "interview participants"]
      ]
    },
    {
      id: "clearlens",
      number: "02",
      category: "Human agency",
      tags: ["Human agency"],
      status: "CHI 2027 · Revise & Resubmit",
      title: "ClearLens",
      subtitle:
        "A perceptual counter-architecture for restoring autonomous decision-making.",
      description:
        "Investigating how AR-based, in-situ interventions can counter deceptive retail patterns and support more autonomous consumer choices.",
      role: "Third author",
      period: "Dec 2025 — Present",
      method: "VR experiment · Retrospective think-aloud",
      detail:
        "The project investigates AR interventions through a VR simulation of deceptive retail patterns. I executed study sessions, deployed the program, recruited participants, managed on-site procedures, and troubleshot technical issues.",
      contribution:
        "I standardized experimental protocols and conducted retrospective think-aloud interviews with 16 participants. I documented observations and interview data and carried out preliminary synthesis to support subsequent analysis.",
      metrics: [
        ["16", "think-aloud participants"],
        ["VR", "simulation study"]
      ]
    },
    {
      id: "visdecode",
      number: "03",
      category: "AI in education",
      tags: ["AI in education"],
      status: "Research project",
      title: "VisDeCode",
      subtitle:
        "Learning creative coding through visual decomposition and adaptive AI tutoring.",
      description:
        "Helping non-CS learners connect what they want to create with the programming actions needed to make it happen.",
      role: "Third author",
      period: "Jan 2026 — Present",
      method: "Study workshops · Mixed-methods analysis",
      detail:
        "This project examines visual decomposition and adaptive AI tutoring for learning creative coding in p5.js. I refined the study workflow, implemented two offline study workshops, and coordinated participant recruitment and data collection.",
      contribution:
        "I synthesized interview data and conducted qualitative analysis to contextualize quantitative findings. I reviewed relevant literature and contributed to the related work section.",
      metrics: [
        ["2", "offline workshops"],
        ["p5.js", "creative coding"]
      ]
    },
    {
      id: "negotiation",
      number: "04",
      category: "Human agency",
      tags: ["Human agency"],
      status: "Work in progress",
      title: "When Is AI Negotiation Worth the Effort?",
      subtitle: "Interaction granularity, perceived control, and tolerance.",
      description:
        "An ongoing research direction exploring the relationship between the effort of interacting with AI and a person's sense of control.",
      role: "First author · Work in progress",
      period: "In progress",
      method: "Human–AI interaction",
      detail:
        "This ongoing manuscript with Shengdong Zhao focuses on interaction granularity, perceived control, and tolerance in AI negotiation.",
      contribution:
        "The work is in progress. Study details and findings will be added when they are ready to share.",
      metrics: [
        ["AI", "negotiation"],
        ["HCI", "human control"]
      ]
    }
  ];

  const publications = [
    {
      label: "PUBLISHED",
      year: "2026",
      title:
        "The power of “being seen”: Exploring the practice of livestreaming study process among ADHD users.",
      authors: "Jing Liu, R. Cai, A. Zhang, and Shengdong Zhao",
      venue:
        "ACM Designing Interactive Systems Conference Companion · DIS Companion ’26",
      url: "https://doi.org/10.1145/3802974.3809457"
    },
    {
      label: "REVISE & RESUBMIT",
      year: "2027",
      title:
        "Rotating Distributed Scaffolding: How People with ADHD Assemble, Reconfigure and Sustain Study Support on Social Media.",
      authors: "Jing Liu, R. Cai, A. Zhang, and Shengdong Zhao",
      venue: "CHI 2027 · Manuscript under revision",
      project: "scaffolding"
    },
    {
      label: "REVISE & RESUBMIT",
      year: "2027",
      title:
        "ClearLens: A Perceptual Counter-Architecture for Restoring Autonomous Decision-Making.",
      authors:
        "N. Janaka, Z. Xiao, Jing Liu, P. Irani, Y. Yao, and Shengdong Zhao",
      venue: "CHI 2027 · Manuscript under revision",
      project: "clearlens"
    },
    {
      label: "IN PROGRESS",
      year: "—",
      title:
        "When Is AI Negotiation Worth the Effort? Interaction Granularity, Perceived Control, and Tolerance.",
      authors: "Jing Liu and Shengdong Zhao",
      venue: "Manuscript in progress",
      project: "negotiation"
    }
  ];

  const experience = [
    {
      date: "2021 — 2025",
      role: "GUI Designer",
      organization: "vivo design team",
      employer: "FESCO Adecco Shenzhen / Shanghai Wicresoft Co., Ltd",
      text:
        "Designed system-level applications, including Game Assistant and Screen Mirroring. Built and iterated design systems and multi-platform component libraries, and worked across product and engineering teams to carry designs from requirements through implementation and QA.",
      tags: [
        "Design systems",
        "System-level UX",
        "Cross-functional collaboration"
      ]
    },
    {
      date: "2018 — 2021",
      role: "UI Designer",
      organization: "Shenzhen Jingyi Information Technology",
      employer: "Shenzhen Jingyi Information Technology Co., Ltd",
      text:
        "Owned end-to-end interface design across desktop, mobile apps, and mini-programs. Created a shared component library, designed and developed the company website, and refined interfaces through design reviews and user feedback.",
      tags: [
        "Multi-platform design",
        "Web design",
        "Component libraries"
      ]
    },
    {
      date: "2016 — 2017",
      role: "Management Trainee",
      organization: "Ping An Life Insurance",
      employer: "Shanghai Call Center",
      text:
        "Completed cross-department rotations and supported project planning and delivery. As QC Officer, conducted policy audits, designed dashboards, and facilitated compliance training.",
      tags: ["Operations", "Quality assurance", "Process design"]
    }
  ];

  const skills = [
    {
      icon: BookOpen,
      label: "Research",
      text:
        "Grounded theory · Thematic analysis · Interviews · Mixed methods · Study coordination"
    },
    {
      icon: Layers,
      label: "Design",
      text:
        "Figma · Adobe Suite · Sketch · MasterGo · Design systems · Interaction design"
    },
    {
      icon: Code2,
      label: "Build & analyze",
      text: "p5.js · D3.js · Arduino · Unreal · Python · LaTeX"
    },
    {
      icon: Sparkles,
      label: "Spatial & physical",
      text:
        "Blender · Rhino · Interactive installations · Physical prototyping"
    }
  ];

  const visibleProjects =
    filter === "All research"
      ? projects
      : projects.filter(project => project.tags.includes(filter));

  const navigate = id => {
    setMenuOpen(false);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth"
    });
  };

  const openProject = id => {
    setFilter("All research");
    setExpanded(id);
    setMenuOpen(false);
    researchRef.current = id;
  };

  useEffect(() => {
    if (!researchRef.current) return;

    const id = researchRef.current;
    researchRef.current = null;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.getElementById(`project-${id}`)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start"
    });

    document.getElementById(`project-toggle-${id}`)?.focus({
      preventScroll: true
    });
  }, [expanded, filter]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(
        () => setCopied(false),
        1800
      );
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const retryPortrait = () => {
    setPortraitRetry(Date.now());
    setPortraitFailed(false);
  };

  return (
    <div className="jing-site">
      <style>{`
        .jing-site {
          --paper:#fbfaf7;
          --ink:#24231f;
          --muted:#74716a;
          --line:#e7e3da;
          --rust:#93573f;
          --sage:#e9ebdf;
          background:var(--paper);
          color:var(--ink);
          font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;
          font-size:15px;
          line-height:1.65;
          overflow-x:hidden;
          min-height:100vh;
        }

        .jing-site * {
          box-sizing:border-box;
        }

        .jing-site button {
          font:inherit;
          cursor:pointer;
        }

        .jing-site a {
          color:inherit;
          text-decoration:none;
        }

        .jing-site button,
        .jing-site a {
          -webkit-tap-highlight-color:transparent;
        }

        .jing-site button:focus-visible,
        .jing-site a:focus-visible {
          outline:2px solid var(--rust);
          outline-offset:5px;
        }

        .jing-site ::selection {
          background:#ead8c9;
        }

        .jing-site h1,
        .jing-site h2,
        .jing-site h3,
        .jing-site p {
          margin:0;
        }

        .jing-site .serif {
          font-family:Georgia,"Times New Roman",serif;
          font-weight:400;
        }

        .jing-site .wrap {
          width:min(1180px,calc(100% - 88px));
          margin:0 auto;
        }

        .jing-site .eyebrow {
          font-size:10px;
          letter-spacing:.19em;
          text-transform:uppercase;
          color:var(--muted);
          font-weight:500;
        }

        .jing-site .nav-shell {
          position:sticky;
          top:0;
          z-index:30;
          background:rgba(251,250,247,.96);
          backdrop-filter:blur(16px);
          border-bottom:1px solid var(--line);
        }

        .jing-site .nav {
          height:88px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:25px;
        }

        .jing-site .brand {
          display:flex;
          align-items:center;
          gap:15px;
          border:0;
          background:transparent;
          padding:0;
          color:var(--ink);
        }

        .jing-site .brand-name {
          font-size:27px;
          white-space:nowrap;
        }

        .jing-site .brand-sub {
          padding-left:15px;
          border-left:1px solid #d6d0c5;
          font-size:9px;
          letter-spacing:.19em;
          color:var(--muted);
        }

        .jing-site .nav-links {
          display:flex;
          align-items:center;
          gap:28px;
        }

        .jing-site .nav-link {
          border:0;
          padding:7px 0;
          background:none;
          color:#66625a;
          font-size:13px;
        }

        .jing-site .nav-link:hover {
          color:var(--rust);
        }

        .jing-site .nav-tools {
          display:flex;
          gap:10px;
          align-items:center;
        }

        .jing-site .icon-btn {
          width:36px;
          height:36px;
          display:grid;
          place-items:center;
          border:1px solid var(--line);
          border-radius:50%;
          background:transparent;
          color:var(--muted);
        }

        .jing-site .btn {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:11px;
          min-height:47px;
          padding:11px 20px;
          border:1px solid var(--ink);
          border-radius:5px;
          background:var(--ink);
          color:white;
          font-size:12px;
          font-weight:500;
          transition:transform .2s,background .2s;
        }

        .jing-site .btn:hover {
          transform:translateY(-2px);
          background:#3a372f;
        }

        .jing-site .btn.secondary {
          background:transparent;
          color:var(--ink);
          border-color:#d7d1c7;
        }

        .jing-site .btn.secondary:hover {
          background:#f0ede7;
        }

        .jing-site .mobile-toggle {
          display:none;
        }

        .jing-site .hero {
          padding:92px 0 80px;
          display:grid;
          grid-template-columns:1.14fr 1fr;
          gap:80px;
          align-items:center;
          scroll-margin-top:88px;
        }

        .jing-site .hero > div {
          min-width:0;
        }

        .jing-site .intro-line {
          display:flex;
          flex-wrap:wrap;
          gap:15px;
          align-items:center;
          margin-bottom:28px;
        }

        .jing-site .status-pill {
          display:inline-flex;
          align-items:center;
          gap:8px;
          border:1px solid #ded9cf;
          border-radius:30px;
          padding:6px 12px;
          font-size:10px;
          letter-spacing:.1em;
          color:#686257;
        }

        .jing-site .dot {
          width:6px;
          height:6px;
          border-radius:50%;
          background:var(--rust);
          display:inline-block;
        }

        .jing-site .hero h1 {
          font-size:clamp(66px,7.6vw,108px);
          letter-spacing:-.065em;
          line-height:1.04;
          margin-left:-4px;
        }

        .jing-site .hero-tagline {
          color:var(--rust);
          font-size:29px;
          font-style:italic;
          line-height:1.38;
          margin:22px 0 27px;
          max-width:470px;
        }

        .jing-site .hero-copy {
          font-size:14px;
          line-height:1.95;
          color:#68645c;
          max-width:520px;
        }

        .jing-site .inline-name {
          color:var(--ink);
          border-bottom:1px solid #d6d0c4;
        }

        .jing-site .hero-actions {
          display:flex;
          flex-wrap:wrap;
          gap:12px;
          margin-top:31px;
        }

        .jing-site .hero-meta {
          border-top:1px solid var(--line);
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:22px;
          margin-top:37px;
          padding-top:22px;
        }

        .jing-site .hero-meta p {
          font-size:12px;
          margin-top:7px;
          line-height:1.6;
        }

        .jing-site .portrait-column {
          position:relative;
          padding:5px 0 22px;
        }

        .jing-site .portrait-column:before {
          content:"";
          position:absolute;
          right:-13px;
          top:-9px;
          width:105px;
          height:105px;
          border:1px solid #b7bea0;
          border-radius:7px;
          background:#eff0e7;
        }

        .jing-site .portrait-stage {
          height:515px;
          position:relative;
          overflow:hidden;
          border-radius:7px;
          background:#e9ebe3;
          border:1px solid #dedfd2;
        }

        .jing-site .portrait-image {
          width:100%;
          height:100%;
          display:block;
          object-fit:cover;
          object-position:center 30%;
        }

        .jing-site .portrait-error {
          width:100%;
          height:100%;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          gap:14px;
          padding:28px;
          text-align:center;
          color:var(--muted);
          background:#e9ebe3;
        }

        .jing-site .portrait-error-title {
          font-size:17px;
          color:var(--ink);
        }

        .jing-site .portrait-error-copy {
          font-size:12px;
          line-height:1.8;
          max-width:290px;
          overflow-wrap:anywhere;
        }

        .jing-site .portrait-error-path {
          display:block;
          margin-top:8px;
          font-family:monospace;
          font-size:11px;
          color:var(--rust);
        }

        .jing-site .affiliation-card {
          position:absolute;
          bottom:0;
          left:-25px;
          right:20px;
          padding:19px 21px;
          display:flex;
          gap:14px;
          align-items:center;
          background:#fdfcf9;
          border:1px solid var(--line);
          border-radius:6px;
          box-shadow:0 8px 24px #24231f04;
        }

        .jing-site .school-icon {
          display:grid;
          place-items:center;
          width:39px;
          height:39px;
          flex:0 0 39px;
          background:var(--sage);
          color:#5b6448;
          border-radius:5px;
        }

        .jing-site .affiliation-card p {
          font-size:12px;
          line-height:1.5;
          margin-top:3px;
        }

        .jing-site .interest-strip {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:25px;
          border-top:1px solid var(--line);
          border-bottom:1px solid var(--line);
          padding:23px 0;
        }

        .jing-site .interest-list {
          display:flex;
          align-items:center;
          flex-wrap:wrap;
          gap:20px;
          color:#69665f;
          font-size:12px;
        }

        .jing-site .interest-list span+span:before {
          content:"/";
          margin-right:20px;
          color:#cac3b5;
        }

        .jing-site .section {
          padding:83px 0;
          scroll-margin-top:85px;
        }

        .jing-site .section-head {
          display:flex;
          align-items:flex-end;
          justify-content:space-between;
          gap:25px;
          margin-bottom:33px;
        }

        .jing-site h2 {
          font-size:43px;
          letter-spacing:-.04em;
          line-height:1.16;
          margin-top:11px;
        }

        .jing-site .section-intro {
          font-size:12px;
          line-height:1.85;
          color:var(--muted);
          max-width:315px;
        }

        .jing-site .filters {
          display:flex;
          flex-wrap:wrap;
          gap:8px;
          margin-bottom:26px;
        }

        .jing-site .filter {
          padding:7px 13px;
          border-radius:30px;
          border:1px solid var(--line);
          background:transparent;
          color:#757067;
          font-size:11px;
        }

        .jing-site .filter.active {
          color:#fff;
          background:var(--ink);
          border-color:var(--ink);
        }

        .jing-site .project-grid {
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:25px;
          align-items:start;
        }

        .jing-site .project-card {
          min-width:0;
          border:1px solid var(--line);
          border-radius:7px;
          overflow:hidden;
          background:#fffefa;
          scroll-margin-top:110px;
        }

        .jing-site .project-visual {
          height:225px;
          position:relative;
          overflow:hidden;
          border-bottom:1px solid var(--line);
        }

        .jing-site .project-visual.scaffolding {
          background:#e8ebdf;
        }

        .jing-site .project-visual.clearlens {
          background:#e9e6e0;
        }

        .jing-site .project-visual.visdecode {
          background:#e5e9ed;
        }

        .jing-site .project-visual.negotiation {
          background:#eee5db;
        }

        .jing-site .visual-number {
          position:absolute;
          top:17px;
          left:20px;
          font-size:10px;
          color:#787c6c;
          letter-spacing:.12em;
        }

        .jing-site .visual-caption {
          position:absolute;
          bottom:15px;
          left:20px;
          font-size:9px;
          letter-spacing:.13em;
          color:#70746a;
          text-transform:uppercase;
        }

        .jing-site .project-visual svg {
          width:100%;
          height:100%;
        }

        .jing-site .project-body {
          padding:25px;
        }

        .jing-site .project-status {
          font-size:9px;
          text-transform:uppercase;
          letter-spacing:.11em;
          color:var(--rust);
          margin-bottom:11px;
        }

        .jing-site .project-body h3 {
          font-size:26px;
          letter-spacing:-.025em;
          line-height:1.2;
          min-height:33px;
        }

        .jing-site .project-subtitle {
          font-size:12px;
          color:#5e5b55;
          margin-top:11px;
          line-height:1.65;
        }

        .jing-site .project-description {
          color:var(--muted);
          font-size:12px;
          line-height:1.8;
          margin-top:12px;
        }

        .jing-site .project-bottom {
          margin-top:23px;
          padding-top:17px;
          border-top:1px solid var(--line);
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:15px;
          flex-wrap:wrap;
        }

        .jing-site .project-role {
          font-size:10px;
          color:#7b756b;
        }

        .jing-site .text-button {
          display:inline-flex;
          gap:7px;
          align-items:center;
          border:0;
          background:transparent;
          color:var(--ink);
          font-size:11px;
          padding:3px 0;
        }

        .jing-site .project-details {
          border-top:1px solid var(--line);
          margin-top:18px;
          padding-top:18px;
        }

        .jing-site .project-details p {
          font-size:12px;
          line-height:1.85;
          color:#6a655d;
          margin-top:9px;
        }

        .jing-site .detail-heading {
          margin-top:17px;
          font-size:10px;
          letter-spacing:.07em;
          text-transform:uppercase;
          color:var(--rust);
        }

        .jing-site .metrics {
          display:flex;
          flex-wrap:wrap;
          gap:30px;
          margin-top:21px;
          padding:16px;
          border-radius:4px;
          background:#f4f3ed;
        }

        .jing-site .metric-number {
          font-size:24px;
          color:#59664f;
        }

        .jing-site .metric-label {
          font-size:9px;
          color:var(--muted);
        }

        .jing-site .publications-section {
          background:#f2f0ea;
          border-top:1px solid var(--line);
          border-bottom:1px solid var(--line);
        }

        .jing-site .publication {
          display:grid;
          grid-template-columns:65px 1fr 28px;
          gap:19px;
          padding:27px 0;
          border-top:1px solid #dfdbd1;
        }

        .jing-site .publication > div {
          min-width:0;
        }

        .jing-site .pub-year {
          font-size:21px;
          color:#80796b;
        }

        .jing-site .pub-label {
          font-size:8px;
          letter-spacing:.12em;
          color:var(--rust);
          margin-bottom:7px;
        }

        .jing-site .pub-title {
          font-size:19px;
          line-height:1.45;
        }

        .jing-site .pub-authors {
          font-size:11px;
          color:#656057;
          margin-top:9px;
        }

        .jing-site .pub-venue {
          font-size:11px;
          color:#8a8277;
          margin-top:4px;
        }

        .jing-site .pub-arrow {
          border:0;
          background:transparent;
          color:#7d786b;
          padding:0;
          height:28px;
          display:grid;
          place-items:center;
        }

        .jing-site .two-col {
          display:grid;
          grid-template-columns:1fr 1.7fr;
          gap:75px;
        }

        .jing-site .side-note {
          font-size:13px;
          color:var(--muted);
          line-height:1.9;
          margin-top:22px;
          max-width:280px;
        }

        .jing-site .timeline-item {
          position:relative;
          border-left:1px solid #dcd6c9;
          padding:0 0 33px 28px;
        }

        .jing-site .timeline-item:last-child {
          padding-bottom:0;
        }

        .jing-site .timeline-item:before {
          content:"";
          position:absolute;
          top:6px;
          left:-4px;
          width:7px;
          height:7px;
          background:#a38a70;
          border-radius:50%;
          box-shadow:0 0 0 5px var(--paper);
        }

        .jing-site .timeline-date {
          font-size:10px;
          color:#918476;
          letter-spacing:.07em;
        }

        .jing-site .timeline-item h3 {
          font-size:23px;
          margin-top:5px;
        }

        .jing-site .timeline-org {
          font-size:12px;
          margin-top:3px;
        }

        .jing-site .timeline-employer {
          font-size:10px;
          color:#999184;
          margin-top:2px;
        }

        .jing-site .timeline-copy {
          font-size:12px;
          color:var(--muted);
          margin-top:12px;
          line-height:1.85;
        }

        .jing-site .tag-row {
          display:flex;
          flex-wrap:wrap;
          gap:6px;
          margin-top:13px;
        }

        .jing-site .tag {
          font-size:9px;
          color:#726a5f;
          background:#efede5;
          padding:4px 8px;
          border-radius:3px;
        }

        .jing-site .education {
          border-top:1px solid var(--line);
          padding-top:55px;
          margin-top:55px;
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:45px;
        }

        .jing-site .edu-card {
          border-top:1px solid #d7d1c6;
          padding-top:19px;
        }

        .jing-site .edu-card h3 {
          font-size:24px;
          margin:9px 0 4px;
        }

        .jing-site .edu-card p {
          font-size:12px;
          color:#726c63;
          line-height:1.8;
        }

        .jing-site .edu-card .edu-detail {
          margin-top:13px;
          font-size:11px;
        }

        .jing-site .skills-grid {
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:30px;
          margin-top:40px;
          padding-top:29px;
          border-top:1px solid var(--line);
        }

        .jing-site .skill-icon {
          color:#8e745c;
          margin-bottom:12px;
        }

        .jing-site .skill-title {
          font-size:12px;
          font-weight:600;
        }

        .jing-site .skill-text {
          font-size:11px;
          line-height:1.9;
          color:var(--muted);
          margin-top:7px;
        }

        .jing-site .activity-section {
          background:#eeefe7;
          border-top:1px solid #e1e3d6;
          border-bottom:1px solid #e1e3d6;
        }

        .jing-site .activity {
          display:grid;
          grid-template-columns:115px 1fr;
          gap:28px;
          border-top:1px solid #d6dacb;
          padding:22px 0;
        }

        .jing-site .activity-date {
          font-size:11px;
          color:#7d826e;
        }

        .jing-site .activity h3 {
          font-size:18px;
        }

        .jing-site .activity p {
          font-size:12px;
          color:#717764;
          margin-top:5px;
          line-height:1.8;
        }

        .jing-site .contact {
          padding:85px 0 72px;
          scroll-margin-top:90px;
        }

        .jing-site .contact-inner {
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:40px;
        }

        .jing-site .contact h2 {
          font-size:53px;
          max-width:590px;
        }

        .jing-site .contact-copy {
          color:var(--muted);
          font-size:13px;
          margin-top:19px;
          max-width:520px;
          line-height:1.9;
        }

        .jing-site .contact-actions {
          display:flex;
          flex-direction:column;
          align-items:flex-start;
          gap:12px;
          min-width:185px;
        }

        .jing-site .email-copy {
          overflow-wrap:anywhere;
          word-break:break-word;
          text-align:left;
        }

        .jing-site .footer {
          border-top:1px solid var(--line);
          padding:25px 0;
        }

        .jing-site .footer-inner {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:15px;
          font-size:10px;
          color:#969084;
        }

        .jing-site .footer-brand {
          font-size:19px;
          color:#5e594f;
        }

        @media(min-width:1500px) {
          .jing-site .wrap {
            width:1240px;
          }

          .jing-site .hero {
            gap:100px;
          }
        }

        @media(max-width:1050px) {
          .jing-site .wrap {
            width:calc(100% - 56px);
          }

          .jing-site .nav-links {
            gap:18px;
          }

          .jing-site .brand-sub {
            display:none;
          }

          .jing-site .hero {
            gap:40px;
            padding-top:65px;
          }

          .jing-site .hero-tagline {
            font-size:25px;
          }

          .jing-site .portrait-stage {
            height:485px;
          }

          .jing-site .hero h1 {
            font-size:80px;
          }

          .jing-site .two-col {
            gap:45px;
          }
        }

        @media(max-width:760px) {
          .jing-site .wrap {
            width:calc(100% - 40px);
          }

          .jing-site .nav {
            height:72px;
          }

          .jing-site .brand-name {
            font-size:25px;
          }

          .jing-site .nav-links {
            display:none;
          }

          .jing-site .nav-links.open {
            display:flex;
            position:absolute;
            top:72px;
            left:0;
            right:0;
            padding:22px;
            background:var(--paper);
            border-bottom:1px solid var(--line);
            flex-direction:column;
            align-items:flex-start;
            gap:13px;
            box-shadow:0 12px 18px #24231f08;
          }

          .jing-site .mobile-toggle {
            display:grid;
          }

          .jing-site .nav-contact {
            display:none;
          }

          .jing-site .hero {
            grid-template-columns:1fr;
            padding:52px 0 43px;
            gap:42px;
            scroll-margin-top:72px;
          }

          .jing-site .intro-line {
            margin-bottom:22px;
            gap:11px;
          }

          .jing-site .hero h1 {
            font-size:clamp(60px,16vw,79px);
          }

          .jing-site .hero-tagline {
            font-size:27px;
            margin-top:18px;
          }

          .jing-site .hero-copy {
            max-width:none;
          }

          .jing-site .hero-meta {
            margin-top:28px;
          }

          .jing-site .portrait-column {
            width:calc(100% - 14px);
            margin-left:4px;
            padding-bottom:31px;
          }

          .jing-site .portrait-stage {
            height:410px;
          }

          .jing-site .portrait-column:before {
            right:-10px;
          }

          .jing-site .affiliation-card {
            left:12px;
            right:-6px;
            padding:15px;
          }

          .jing-site .interest-strip {
            align-items:flex-start;
            flex-direction:column;
            gap:11px;
            padding:20px 0;
          }

          .jing-site .interest-list {
            gap:9px;
            font-size:11px;
          }

          .jing-site .interest-list span+span:before {
            margin-right:9px;
          }

          .jing-site .section {
            padding:57px 0;
            scroll-margin-top:72px;
          }

          .jing-site .section-head {
            flex-direction:column;
            align-items:flex-start;
            gap:17px;
          }

          .jing-site h2 {
            font-size:36px;
          }

          .jing-site .section-intro {
            max-width:100%;
          }

          .jing-site .project-grid {
            grid-template-columns:1fr;
            gap:22px;
          }

          .jing-site .project-visual {
            height:220px;
          }

          .jing-site .project-body {
            padding:22px;
          }

          .jing-site .project-body h3 {
            font-size:27px;
            min-height:auto;
          }

          .jing-site .publication {
            grid-template-columns:42px 1fr 20px;
            gap:11px;
            padding:23px 0;
          }

          .jing-site .pub-year {
            font-size:17px;
          }

          .jing-site .pub-title {
            font-size:18px;
          }

          .jing-site .two-col {
            grid-template-columns:1fr;
            gap:35px;
          }

          .jing-site .side-note {
            max-width:100%;
          }

          .jing-site .education {
            grid-template-columns:1fr;
            gap:28px;
            margin-top:40px;
            padding-top:38px;
          }

          .jing-site .skills-grid {
            grid-template-columns:1fr 1fr;
            gap:27px 22px;
          }

          .jing-site .activity {
            grid-template-columns:1fr;
            gap:7px;
          }

          .jing-site .contact {
            padding:55px 0;
          }

          .jing-site .contact-inner {
            align-items:flex-start;
            flex-direction:column;
            gap:27px;
          }

          .jing-site .contact h2 {
            font-size:42px;
          }

          .jing-site .contact-actions {
            width:100%;
            min-width:0;
          }

          .jing-site .footer-inner {
            flex-wrap:wrap;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          .jing-site * {
            animation:none!important;
            transition:none!important;
            scroll-behavior:auto!important;
          }
        }
      `}</style>

      <header className="nav-shell">
        <div className="wrap nav">
          <button
            className="brand"
            onClick={() => navigate("home")}
            aria-label="Jing Liu home"
          >
            <span className="brand-name serif">Jing Liu</span>
            <span className="brand-sub">HCI RESEARCH</span>
          </button>

          <nav
            id="main-navigation"
            className={`nav-links ${menuOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {[
              ["home", "Home"],
              ["research", "Research"],
              ["publications", "Publications"],
              ["experience", "Experience"]
            ].map(([id, label]) => (
              <button
                className="nav-link"
                key={id}
                onClick={() => navigate(id)}
              >
                {label}
              </button>
            ))}

            <a
              className="nav-link"
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              CV
            </a>
          </nav>

          <div className="nav-tools">
            <button
              className="btn nav-contact"
              onClick={() => navigate("contact")}
            >
              <Mail size={14} />
              Get in touch
            </button>

            <button
              className="icon-btn mobile-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="wrap hero">
          <div>
            <div className="intro-line">
              <span className="status-pill">
                <span className="dot" />
                HCI RESEARCHER
              </span>
              <span className="eyebrow">
                Design · Cognition · Agency
              </span>
            </div>

            <h1 className="serif">Jing Liu</h1>

            <p className="serif hero-tagline">
              Designing scaffolds for human cognition, agency, and attention.
            </p>

            <p className="hero-copy">
              I am a Master’s student in Creative Media (HCI) at City
              University of Hong Kong, advised by{" "}
              <span className="inline-name">Shengdong Zhao</span> and{" "}
              <span className="inline-name">Xiaoyu Zhang</span>. My
              research asks how design and technology can scaffold human
              cognition, so that people can make better, more
              self-determined decisions.
            </p>

            <p className="hero-copy" style={{ marginTop: 13 }}>
              I work across human–computer collaboration, AI in education,
              and social computing, bringing a background in industry
              design to hands-on HCI research.
            </p>

            <div className="hero-actions">
              <button
                className="btn"
                onClick={() => navigate("research")}
              >
                Explore my research
                <ArrowRight size={15} />
              </button>

              <a
                className="btn secondary"
                href={pdfUrl}
                download="JingLIU_RA_CV.pdf"
              >
                <Download size={15} />
                Download CV
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <div className="eyebrow">Currently</div>
                <p>
                  MFA in Creative Media · HCI
                  <br />
                  City University of Hong Kong
                </p>
              </div>

              <div>
                <div className="eyebrow">Before research</div>
                <p>
                  GUI Designer
                  <br />
                  vivo design team
                </p>
              </div>
            </div>
          </div>

          <div className="portrait-column">
            <div className="portrait-stage">
              {!portraitFailed ? (
                <img
                  key={portraitSrc}
                  className="portrait-image"
                  src={portraitSrc}
                  alt="Portrait of Jing Liu"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="portrait-error" role="status">
                  <p className="portrait-error-title serif">
                    Portrait unavailable
                  </p>

                  <p className="portrait-error-copy">
                    Please check that liujing.jpg has been deployed
                    successfully.
                    <span className="portrait-error-path">
                      {portraitUrl}
                    </span>
                  </p>

                  <button
                    className="btn secondary"
                    onClick={retryPortrait}
                  >
                    Retry loading
                  </button>
                </div>
              )}
            </div>

            <div className="affiliation-card">
              <div className="school-icon">
                <GraduationCap size={22} strokeWidth={1.5} />
              </div>

              <div>
                <div className="eyebrow">Based in Hong Kong</div>
                <p>
                  MFA Candidate in Creative Media (HCI)
                  <br />
                  City University of Hong Kong
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap interest-strip">
          <div className="eyebrow">Research interests</div>

          <div className="interest-list">
            <span>Human–Computer Collaboration</span>
            <span>AI in Education</span>
            <span>Social & Accessible Computing</span>
          </div>
        </div>

        <section id="research" className="wrap section">
          <div className="section-head">
            <div>
              <div className="eyebrow">01 / Selected research</div>
              <h2 className="serif">
                Technology that supports.
                <br />
                People who decide.
              </h2>
            </div>

            <p className="section-intro">
              Understanding everyday practices, building thoughtful
              interventions, and examining how technology can support
              human agency.
            </p>
          </div>

          <div
            className="filters"
            role="group"
            aria-label="Filter research"
          >
            {[
              "All research",
              "Accessibility",
              "Social computing",
              "Human agency",
              "AI in education"
            ].map(item => (
              <button
                key={item}
                className={`filter ${filter === item ? "active" : ""}`}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visibleProjects.map(project => (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="project-card"
              >
                <div
                  className={`project-visual ${project.id}`}
                  aria-hidden="true"
                >
                  <span className="visual-number">
                    {project.number} / RESEARCH STUDY
                  </span>

                  {project.id === "scaffolding" && (
                    <svg viewBox="0 0 500 225">
                      <ellipse
                        cx="250"
                        cy="117"
                        rx="140"
                        ry="62"
                        fill="none"
                        stroke="#adb7a0"
                        strokeDasharray="4 6"
                      />
                      <path
                        d="M130 96L250 66L369 109L297 169L157 154Z"
                        fill="none"
                        stroke="#9eac90"
                      />
                      <g fill="#fbfaf3" stroke="#b1bba6">
                        <rect
                          x="91"
                          y="71"
                          width="84"
                          height="47"
                          rx="6"
                        />
                        <rect
                          x="208"
                          y="43"
                          width="89"
                          height="47"
                          rx="6"
                        />
                        <rect
                          x="330"
                          y="84"
                          width="80"
                          height="47"
                          rx="6"
                        />
                        <rect
                          x="257"
                          y="143"
                          width="86"
                          height="47"
                          rx="6"
                        />
                        <rect
                          x="112"
                          y="139"
                          width="88"
                          height="43"
                          rx="6"
                        />
                      </g>

                      <g
                        fill="#67765c"
                        fontSize="10"
                        fontFamily="Arial"
                        textAnchor="middle"
                      >
                        <text x="133" y="99">Digital tools</text>
                        <text x="252" y="71">Social media</text>
                        <text x="370" y="112">People</text>
                        <text x="300" y="171">Routines</text>
                        <text x="156" y="165">Environment</text>
                      </g>

                      <circle
                        cx="250"
                        cy="119"
                        r="23"
                        fill="#6b7c5c"
                      />
                      <circle
                        cx="250"
                        cy="113"
                        r="5"
                        fill="#eef1e3"
                      />
                      <path
                        d="M240 130Q250 117 260 130"
                        fill="none"
                        stroke="#eef1e3"
                        strokeWidth="2"
                      />
                    </svg>
                  )}

                  {project.id === "clearlens" && (
                    <svg viewBox="0 0 500 225">
                      <g transform="translate(104 48) rotate(-5 120 66)">
                        <rect
                          width="205"
                          height="126"
                          rx="8"
                          fill="#f8f6f0"
                          stroke="#d3cbbe"
                        />
                        <rect
                          x="18"
                          y="17"
                          width="63"
                          height="90"
                          rx="4"
                          fill="#d8cfc2"
                        />
                        <rect
                          x="97"
                          y="23"
                          width="77"
                          height="5"
                          rx="2"
                          fill="#bcb2a4"
                        />
                        <rect
                          x="97"
                          y="38"
                          width="58"
                          height="4"
                          rx="2"
                          fill="#d6cdc1"
                        />
                        <rect
                          x="97"
                          y="74"
                          width="87"
                          height="24"
                          rx="3"
                          fill="#a37156"
                        />
                        <text
                          x="140"
                          y="90"
                          textAnchor="middle"
                          fontSize="8"
                          fill="#fff8ef"
                          fontFamily="Arial"
                        >
                          LIMITED OFFER
                        </text>
                      </g>

                      <rect
                        x="248"
                        y="55"
                        width="137"
                        height="116"
                        rx="11"
                        fill="#fafbf4"
                        fillOpacity=".9"
                        stroke="#95a17c"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M261 80h17m-8-8v16"
                        stroke="#87986c"
                      />
                      <text
                        x="286"
                        y="84"
                        fontSize="11"
                        fill="#5f7051"
                        fontFamily="Arial"
                      >
                        A clearer choice
                      </text>
                      <rect
                        x="266"
                        y="102"
                        width="101"
                        height="5"
                        rx="2"
                        fill="#cbd3bc"
                      />
                      <rect
                        x="266"
                        y="115"
                        width="78"
                        height="5"
                        rx="2"
                        fill="#d9dfcd"
                      />
                      <path
                        d="M267 141h68"
                        stroke="#829469"
                        strokeWidth="2"
                      />
                      <circle
                        cx="347"
                        cy="141"
                        r="6"
                        fill="#dce4cf"
                        stroke="#829469"
                      />
                    </svg>
                  )}

                  {project.id === "visdecode" && (
                    <svg viewBox="0 0 500 225">
                      <rect
                        x="83"
                        y="47"
                        width="334"
                        height="137"
                        rx="8"
                        fill="#f8f9f9"
                        stroke="#bbc6cd"
                      />
                      <path
                        d="M83 72h334M236 72v112"
                        stroke="#cdd5d9"
                      />
                      <circle
                        cx="97"
                        cy="60"
                        r="3"
                        fill="#c29b87"
                      />
                      <circle
                        cx="108"
                        cy="60"
                        r="3"
                        fill="#c4b895"
                      />
                      <circle
                        cx="119"
                        cy="60"
                        r="3"
                        fill="#9cab9b"
                      />
                      <circle
                        cx="159"
                        cy="128"
                        r="35"
                        fill="#bbc9d0"
                      />
                      <rect
                        x="145"
                        y="112"
                        width="33"
                        height="33"
                        rx="4"
                        fill="#7f9aa8"
                        transform="rotate(25 161 128)"
                      />
                      <circle
                        cx="159"
                        cy="128"
                        r="10"
                        fill="#f1f0df"
                      />
                      <text
                        x="255"
                        y="99"
                        fontFamily="monospace"
                        fontSize="10"
                        fill="#768b9b"
                      >
                        function draw() &#123;
                      </text>
                      <text
                        x="266"
                        y="120"
                        fontFamily="monospace"
                        fontSize="10"
                        fill="#a17b62"
                      >
                        circle(x, y, 70);
                      </text>
                      <text
                        x="266"
                        y="141"
                        fontFamily="monospace"
                        fontSize="10"
                        fill="#768b9b"
                      >
                        rotate(angle);
                      </text>
                      <text
                        x="255"
                        y="162"
                        fontFamily="monospace"
                        fontSize="10"
                        fill="#768b9b"
                      >
                        &#125;
                      </text>
                    </svg>
                  )}

                  {project.id === "negotiation" && (
                    <svg viewBox="0 0 500 225">
                      <rect
                        x="91"
                        y="51"
                        width="218"
                        height="47"
                        rx="13"
                        fill="#fbf7ef"
                        stroke="#d1bcaa"
                      />
                      <rect
                        x="184"
                        y="111"
                        width="218"
                        height="52"
                        rx="13"
                        fill="#c0a58c"
                      />
                      <circle
                        cx="113"
                        cy="75"
                        r="8"
                        fill="#d8c8b6"
                      />
                      <path
                        d="M134 69h113m-113 12h82"
                        stroke="#c2ad98"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M207 130h141m-141 13h96"
                        stroke="#f4eee2"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M124 187h252"
                        stroke="#d4c4b1"
                        strokeWidth="2"
                      />
                      <circle
                        cx="267"
                        cy="187"
                        r="7"
                        fill="#977154"
                        stroke="#f3ece1"
                        strokeWidth="3"
                      />
                      <text
                        x="125"
                        y="207"
                        fill="#947d66"
                        fontSize="8"
                        fontFamily="Arial"
                      >
                        LESS EFFORT
                      </text>
                      <text
                        x="321"
                        y="207"
                        fill="#947d66"
                        fontSize="8"
                        fontFamily="Arial"
                      >
                        MORE CONTROL
                      </text>
                    </svg>
                  )}

                  <span className="visual-caption">
                    {project.category} · Concept illustration
                  </span>
                </div>

                <div className="project-body">
                  <div className="project-status">
                    {project.status}
                  </div>

                  <h3 className="serif">{project.title}</h3>
                  <p className="project-subtitle">
                    {project.subtitle}
                  </p>
                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-bottom">
                    <span className="project-role">
                      {project.role}
                    </span>

                    <button
                      id={`project-toggle-${project.id}`}
                      className="text-button"
                      onClick={() =>
                        setExpanded(
                          expanded === project.id ? null : project.id
                        )
                      }
                      aria-expanded={expanded === project.id}
                      aria-controls={`project-details-${project.id}`}
                    >
                      {expanded === project.id
                        ? "Close details"
                        : "Read about the study"}
                      {expanded === project.id ? (
                        <Minus size={14} />
                      ) : (
                        <Plus size={14} />
                      )}
                    </button>
                  </div>

                  <div
                    id={`project-details-${project.id}`}
                    className="project-details"
                    hidden={expanded !== project.id}
                  >
                    <div className="eyebrow">{project.period}</div>
                    <p>
                      <strong>Methods:</strong> {project.method}
                    </p>
                    <p>{project.detail}</p>

                    <div className="detail-heading">
                      My contribution
                    </div>
                    <p>{project.contribution}</p>

                    <div className="metrics">
                      {project.metrics.map(([value, label]) => (
                        <div key={label}>
                          <div className="metric-number serif">
                            {value}
                          </div>
                          <div className="metric-label">
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="publications"
          className="section publications-section"
        >
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  02 / Publications & manuscripts
                </div>
                <h2 className="serif">Ideas, in writing.</h2>
              </div>

              <p className="section-intro">
                Published work and ongoing manuscripts.
                <br />
                Revision status is shown separately from publication.
              </p>
            </div>

            {publications.map(publication => (
              <article
                className="publication"
                key={publication.title}
              >
                <div className="pub-year serif">
                  {publication.year}
                </div>

                <div>
                  <div className="pub-label">
                    {publication.label}
                  </div>

                  <h3 className="pub-title serif">
                    {publication.title}
                  </h3>

                  <p className="pub-authors">
                    {publication.authors
                      .split("Jing Liu")
                      .map((part, i, all) => (
                        <React.Fragment key={i}>
                          {part}
                          {i < all.length - 1 && (
                            <strong>Jing Liu</strong>
                          )}
                        </React.Fragment>
                      ))}
                  </p>

                  <p className="pub-venue">
                    {publication.venue}
                  </p>
                </div>

                {publication.url ? (
                  <a
                    className="pub-arrow"
                    href={publication.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open DOI: ${publication.title}`}
                  >
                    <ArrowUpRight size={19} />
                  </a>
                ) : (
                  <button
                    className="pub-arrow"
                    aria-label={`Read research details: ${publication.title}`}
                    onClick={() => openProject(publication.project)}
                  >
                    <ArrowUpRight size={19} />
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap section">
          <div className="two-col">
            <div>
              <div className="eyebrow">03 / Experience</div>

              <h2 className="serif">
                From making products
                <br />
                to asking questions.
              </h2>

              <p className="side-note">
                My research practice grows from years of designing
                interfaces, building design systems, and collaborating
                across disciplines. I bring the same attention to
                implementation into the research process.
              </p>

              <a
                className="text-button"
                style={{ marginTop: 23, color: "#93573f" }}
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View curriculum vitae
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div>
              {experience.map(item => (
                <article
                  key={item.role}
                  className="timeline-item"
                >
                  <div className="timeline-date">
                    {item.date} · FULL-TIME
                  </div>

                  <h3 className="serif">{item.role}</h3>

                  <p className="timeline-org">
                    {item.organization}
                  </p>

                  <p className="timeline-employer">
                    {item.employer}
                  </p>

                  <p className="timeline-copy">{item.text}</p>

                  <div className="tag-row">
                    {item.tags.map(tag => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="education">
            <article className="edu-card">
              <div className="eyebrow">
                Education · Sep 2025 — Jun 2027
              </div>

              <h3 className="serif">
                City University of Hong Kong
              </h3>

              <p>Master of Fine Arts in Creative Media (HCI)</p>

              <p className="edu-detail">
                Current GPA: <strong>3.77 / 4.3</strong>
                <br />
                Advisors: Shengdong Zhao & Xiaoyu Zhang
                <br />
                Coursework includes HCI, Information Visualization,
                Design Thinking, and Making Interactive Things.
              </p>
            </article>

            <article className="edu-card">
              <div className="eyebrow">
                Education · Sep 2012 — Jul 2016
              </div>

              <h3 className="serif">
                Dalian University of Foreign Languages
              </h3>

              <p>
                Bachelor of Management in Marketing (English)
              </p>

              <p className="edu-detail">
                GPA: <strong>87.72 / 100</strong>
                <br />
                Ranked first in the major for two consecutive semesters.
                <br />
                National Scholarship, 2015 · National Inspirational
                Scholarship, 2013 & 2014.
              </p>
            </article>
          </div>

          <div className="skills-grid">
            {skills.map(skill => {
              const Icon = skill.icon;

              return (
                <div key={skill.label}>
                  <Icon
                    size={22}
                    strokeWidth={1.3}
                    className="skill-icon"
                  />
                  <div className="skill-title">{skill.label}</div>
                  <p className="skill-text">{skill.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          className="section activity-section"
          id="activities"
        >
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">
                  04 / Beyond the manuscript
                </div>

                <h2 className="serif">
                  Sharing, making, learning.
                </h2>
              </div>

              <p className="section-intro">
                Selected talks, collaborative work, and academic
                activities.
              </p>
            </div>

            <article className="activity">
              <div className="activity-date">09 NOV 2026</div>
              <div>
                <h3 className="serif">
                  Research sharing · ARK Lab
                </h3>
                <p>
                  Invited talk at The Hong Kong University of Science
                  and Technology (Guangzhou), sharing ongoing research
                  projects.
                </p>
              </div>
            </article>

            <article className="activity">
              <div className="activity-date">JUL 2026</div>
              <div>
                <h3 className="serif">
                  Collective Emotion Garden · AI Dreaming Summer School
                </h3>

                <p>
                  Collaboratively developed an interactive installation
                  at the summer school organized by Southern University
                  of Science and Technology and Politecnico di Torino.
                  Contributed to garden and exhibition design, spatial
                  layout, and installation setup.
                </p>

                <div className="tag-row">
                  <span
                    className="tag"
                    style={{ background: "#dfe4d1" }}
                  >
                    Most Naturalistic Group Award
                  </span>
                </div>
              </div>
            </article>

            <article className="activity">
              <div className="activity-date">19 MAR 2026</div>
              <div>
                <h3 className="serif">
                  From industry practice to interaction design
                </h3>

                <p>
                  Guest sharing for CS3189 User-Centred Interaction
                  Design at City University of Hong Kong, covering GUI
                  design, design systems, and industry workflows.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="wrap contact">
          <div className="contact-inner">
            <div>
              <div className="eyebrow">05 / Get in touch</div>

              <h2 className="serif">
                Good research starts
                <br />
                with a conversation.
              </h2>

              <p className="contact-copy">
                I’d love to connect with people working on human–computer
                interaction, accessible technology, human agency, and
                AI-supported learning.
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  marginTop: 20,
                  color: "#8a8277",
                  fontSize: 11
                }}
              >
                <MapPin size={13} />
                Hong Kong · Chinese & English
              </div>
            </div>

            <div className="contact-actions">
              <a className="btn" href={`mailto:${email}`}>
                <Mail size={15} />
                Say hello
                <ArrowUpRight size={15} />
              </a>

              <button
                className="text-button email-copy"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={13} /> : <Mail size={13} />}
                <span aria-live="polite">
                  {copied ? "Email copied" : email}
                </span>
              </button>

              <a
                className="text-button"
                style={{ color: "#8b725b" }}
                href={pdfUrl}
                download="JingLIU_RA_CV.pdf"
              >
                <Download size={13} />
                Download original PDF
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span className="footer-brand serif">Jing Liu</span>

          <span>
            HCI · Human agency · Thoughtful technology
          </span>

          <button
            className="text-button"
            style={{ color: "#969084", fontSize: 10 }}
            onClick={() => navigate("home")}
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
