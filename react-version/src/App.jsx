import React, { useEffect, useMemo, useRef, useState } from "react";
import { categories, levels, readSavedValue, starterSkills, writeSavedValue } from "./data.js";

const emptyProfile = { name: "", teach: "", learn: "", category: "", level: "Beginner" };

function Reveal({ children, className = "", delay = 0, direction = "up" }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!element) return undefined;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("is-visible");
        observer.unobserve(element);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={elementRef} className={`scroll-reveal reveal-${direction} ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>{children}</div>;
}

function LoadingScreen({ isFading }) {
  return <div className={`loading-screen${isFading ? " is-fading" : ""}`} role="status" aria-live="polite" aria-label="Loading SkillSwap">
    <div className="loading-brand">
      <svg className="loading-logo" viewBox="0 0 64 64" role="img" aria-label="SkillSwap logo">
        <defs>
          <linearGradient id="swap-logo-gradient" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#9a7bf0" />
            <stop offset="100%" stopColor="#6e52c5" />
          </linearGradient>
        </defs>
        <path d="M15 25c4-10 15-15 25-11 4 1 7 4 10 7" fill="none" stroke="url(#swap-logo-gradient)" strokeWidth="5" strokeLinecap="round" />
        <path d="m42 16 8 5-8 5" fill="none" stroke="#6e52c5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M49 39c-4 10-15 15-25 11-4-1-7-4-10-7" fill="none" stroke="#e67aa7" strokeWidth="5" strokeLinecap="round" />
        <path d="m22 48-8-5 8-5" fill="none" stroke="#c65b8b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </div>;
}

function getInitials(name = "") {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((part) => part[0].toUpperCase()).join("") || "ME";
}

function Navigation({ theme, onToggleTheme }) {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container py-2">
        <a className="navbar-brand fw-bold" href="#home">skill<span className="brand-accent">swap.</span></a>
        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-outline-dark theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} aria-pressed={theme === "dark"} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 15.3A8.5 8.5 0 0 1 8.7 3.3 8.5 8.5 0 1 0 20.7 15.3Z" /></svg>}
          </button>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
        </div>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#explore">Explore skills</a></li>
            <li className="nav-item"><a className="nav-link" href="#my-swaps">My swaps</a></li>
            <li className="nav-item"><a className="nav-link" href="#my-profile">My profile</a></li>
            <li className="nav-item"><a className="nav-link" href="#how-it-works">How it works</a></li>
          </ul>
          <a href="#explore" className="btn btn-dark rounded-pill px-4">Get started <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero-section" id="home">
      <div className="container py-5"><div className="row align-items-center g-5 py-lg-5">
        <Reveal className="col-lg-7" direction="left">
          <span className="eyebrow">LEARN SOMETHING. TEACH SOMETHING.</span>
          <h1 className="hero-title mt-4">Your skills are<br /><span className="brand-accent">someone else's</span><br />next big thing.</h1>
          <p className="hero-description mt-4">Exchange what you know for what you want to learn. Meet students, share knowledge, and grow together. No money. Just skills.</p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <a href="#explore" className="btn btn-dark btn-lg rounded-pill px-4">Find your match <span aria-hidden="true">→</span></a>
            <a href="#how-it-works" className="btn btn-outline-dark btn-lg rounded-pill px-4">How it works</a>
          </div>
          <p className="small text-secondary mt-4 mb-0">Built for curious minds. Powered by community.</p>
        </Reveal>
        <Reveal className="col-lg-5" direction="right" delay={120}><div className="hero-card p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-center mb-4"><span className="small fw-semibold">THE PERFECT SWAP</span><span className="live-dot" /></div>
          <Person name="Aarav Sharma" detail="Can teach Java" color="purple" />
          <div className="swap-symbol text-center my-3"><span>↔</span><p className="small text-secondary mt-2 mb-0">Skills, not money</p></div>
          <Person name="Simran Kapoor" detail="Can teach UI/UX design" color="pink" />
          <div className="text-center mt-4"><span className="badge rounded-pill text-bg-light">A win-win exchange</span></div>
        </div></Reveal>
      </div></div>
    </header>
  );
}

function Person({ name, detail, color }) {
  return <div className="swap-person p-3 rounded-4 mb-3"><div className="d-flex align-items-center gap-3"><div className={`avatar avatar-${color}`}>{getInitials(name)}</div><div><h6 className="mb-1">{name}</h6><p className="small text-secondary mb-0">{detail}</p></div></div></div>;
}

function SkillCard({ skill, onRequest }) {
  return (
    <article className="skill-card h-100">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className={`avatar avatar-${skill.color || "purple"}`}>{skill.initials || getInitials(skill.name)}</div>
        <div><h3 className="h6 mb-1">{skill.name}</h3><span className="small text-secondary">{skill.level} level</span></div>
      </div>
      <div className="skill-detail"><span className="detail-label">CAN TEACH</span><h4 className="h5">{skill.teach}</h4></div>
      <div className="skill-detail learn-detail mt-3"><span className="detail-label">WANTS TO LEARN</span><h4 className="h6">{skill.learn}</h4></div>
      <div className="d-flex justify-content-between align-items-center mt-4 gap-2"><span className="category-badge">{skill.category}</span>{skill.id === "my-profile" ? <span className="small text-secondary">Your profile</span> : <button className="btn btn-dark rounded-pill px-3" type="button" onClick={() => onRequest(skill)}>Request swap <span aria-hidden="true">→</span></button>}</div>
    </article>
  );
}

function ExploreSection({ skills, onRequest }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const filteredSkills = useMemo(() => skills.filter((skill) => {
    const text = `${skill.name} ${skill.teach} ${skill.learn} ${skill.category}`.toLowerCase();
    return text.includes(search.toLowerCase().trim()) && (category === "all" || skill.category === category);
  }), [skills, search, category]);

  return (
    <section className="py-5" id="explore"><div className="container py-4">
      <Reveal className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4"><div><span className="eyebrow">YOUR NEXT LEARNING PARTNER</span><h2 className="section-title mt-2">Explore the community.</h2><p className="text-secondary mb-0">Find people who know what you want to learn.</p></div><a href="#my-profile" className="btn btn-outline-dark rounded-pill px-4">Add your profile</a></Reveal>
      <Reveal className="row g-3 mb-4" delay={80}>
        <div className="col-md-8"><label htmlFor="searchInput" className="form-label">Search skills or people</label><input id="searchInput" type="search" className="form-control form-control-lg" placeholder="Try Java, photography, or a name..." value={search} onChange={(event) => setSearch(event.target.value)} /></div>
        <div className="col-md-4"><label htmlFor="categoryFilter" className="form-label">Category</label><select id="categoryFilter" className="form-select form-select-lg" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
      </Reveal>
      {filteredSkills.length > 0 ? <div className="row g-4">{filteredSkills.map((skill, index) => <Reveal className="col-md-6 col-lg-4" key={skill.id} delay={(index % 3) * 90}><SkillCard skill={skill} onRequest={onRequest} /></Reveal>)}</div> : <Reveal className="text-center py-5"><h3 className="h5">No matches found</h3><p className="text-secondary">Try another search or category.</p></Reveal>}
    </div></section>
  );
}

function ProfileSection({ profile, onSave }) {
  const [form, setForm] = useState(profile);
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submitProfile = (event) => { event.preventDefault(); onSave(form); };
  return (
    <section className="py-5 bg-light" id="my-profile"><div className="container py-4">
      <Reveal><span className="eyebrow">YOUR PERSONAL SPACE</span><h2 className="section-title mt-2">My profile.</h2><p className="text-secondary mb-4">Tell the community what you know and what you want to learn.</p></Reveal>
      <div className="row g-4"><Reveal className="col-lg-7" direction="left"><div className="skill-card"><form onSubmit={submitProfile}>
        <div className="mb-3"><label className="form-label" htmlFor="profileName">Your name</label><input className="form-control" id="profileName" name="name" value={form.name} onChange={updateField} maxLength="60" placeholder="Your full name" required /></div>
        <div className="mb-3"><label className="form-label" htmlFor="profileTeach">Skills I can teach</label><input className="form-control" id="profileTeach" name="teach" value={form.teach} onChange={updateField} maxLength="200" placeholder="e.g. Java, HTML, video editing" required /><div className="form-text">List multiple skills with commas.</div></div>
        <div className="mb-3"><label className="form-label" htmlFor="profileLearn">Skills I want to learn</label><input className="form-control" id="profileLearn" name="learn" value={form.learn} onChange={updateField} maxLength="200" placeholder="e.g. UI/UX design, Python" required /></div>
        <div className="row g-3"><div className="col-md-6"><label className="form-label" htmlFor="profileCategory">Main category</label><select className="form-select" id="profileCategory" name="category" value={form.category} onChange={updateField} required><option value="">Choose category</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div><div className="col-md-6"><label className="form-label" htmlFor="profileLevel">Skill level</label><select className="form-select" id="profileLevel" name="level" value={form.level} onChange={updateField}>{levels.map((item) => <option key={item}>{item}</option>)}</select></div></div>
        <button className="btn btn-dark rounded-pill px-4 mt-4" type="submit">Save and list my profile <span aria-hidden="true">→</span></button>
      </form></div></Reveal>
      <Reveal className="col-lg-5" direction="right" delay={120}><div className="skill-card h-100"><span className="eyebrow">LIVE PROFILE PREVIEW</span><div className="d-flex align-items-center gap-3 mt-4 mb-4"><div className="avatar avatar-purple">{getInitials(form.name)}</div><div><h3 className="h5 mb-1">{form.name || "Your name"}</h3><span className="small text-secondary">{form.level || "Your skill level"}</span></div></div><div className="skill-detail"><span className="detail-label">I CAN TEACH</span><p className="mb-0">{form.teach || "Your skills will appear here."}</p></div><div className="skill-detail learn-detail mt-3"><span className="detail-label">I WANT TO LEARN</span><p className="mb-0">{form.learn || "Your learning goals will appear here."}</p></div><p className="small text-secondary mt-3 mb-0">Your profile is stored in this browser. Saving also adds it to Explore.</p></div></Reveal></div>
    </div></section>
  );
}

function SwapsSection({ requests }) {
  return <section className="py-5" id="my-swaps"><div className="container py-4"><Reveal><span className="eyebrow">YOUR ACTIVITY</span><h2 className="section-title mt-2">My swaps.</h2><p className="text-secondary mb-4">Keep track of the skills you want to exchange.</p></Reveal>
    {requests.length ? <div className="row g-3">{requests.slice().reverse().map((request, index) => <Reveal className="col-md-6 col-lg-4" key={request.id} delay={(index % 3) * 90}><article className="skill-card h-100"><div className="d-flex justify-content-between align-items-start gap-2 mb-3"><span className="category-badge">Skill exchange</span><span className="badge rounded-pill text-bg-warning">{request.status}</span></div><h3 className="h5 mb-1">{request.partnerName}</h3><p className="small text-secondary mb-4">Requested on {request.date}</p><div className="skill-detail"><span className="detail-label">YOU WANT TO LEARN</span><h4 className="h6">{request.requestedSkill}</h4></div><div className="skill-detail learn-detail mt-3"><span className="detail-label">YOU OFFER</span><h4 className="h6">{request.offeredSkill}</h4></div><p className="small text-secondary mt-3 mb-0">{request.message || "No message added."}</p></article></Reveal>)}</div> : <Reveal className="text-center py-5"><h3 className="h5">No swap requests yet.</h3><p className="text-secondary">Find someone in the community and send your first request.</p><a href="#explore" className="btn btn-outline-dark rounded-pill px-4">Explore skills</a></Reveal>}
  </div></section>;
}

function HowItWorks() {
  const steps = [["01", "Share your skills", "Tell the community what you can teach."], ["02", "Find your match", "Discover someone who wants to learn from you and can teach you something new."], ["03", "Start swapping", "Send a request and start learning together."]];
  return <section className="py-5 bg-light" id="how-it-works"><div className="container py-4"><Reveal className="text-center mb-5"><span className="eyebrow">SIMPLE BY DESIGN</span><h2 className="section-title mt-2">Three steps. Endless learning.</h2></Reveal><div className="row g-4">{steps.map(([number, title, text], index) => <Reveal className="col-md-4" key={number} delay={index * 100}><article className="step-card p-4 h-100"><span className="step-number">{number}</span><h3 className="h5 mt-4">{title}</h3><p className="text-secondary mb-0">{text}</p></article></Reveal>)}</div></div></section>;
}

function SwapModal({ partner, onClose, onSubmit }) {
  const [offeredSkill, setOfferedSkill] = useState("");
  const [message, setMessage] = useState("");
  const offeredSkillInput = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!partner) return undefined;

    const previousOverflow = document.body.style.overflow;
    const returnFocusTo = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    offeredSkillInput.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (returnFocusTo instanceof HTMLElement) returnFocusTo.focus();
    };
  }, [partner]);

  if (!partner) return null;
  return (
    <div className="modal-backdrop-custom" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} className="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="dialog" aria-modal="true" aria-labelledby="swapModalTitle" tabIndex="-1">
        <div className="modal-content border-0 rounded-4">
          <div className="modal-header border-0 px-4 pt-4">
            <div><span className="eyebrow">MAKE A CONNECTION</span><h2 className="h4 modal-title mt-2" id="swapModalTitle">Request a skill swap</h2></div>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
          </div>
          <div className="modal-body px-4 pb-4">
            <p className="text-secondary">You're connecting with <strong>{partner.name}</strong>.</p>
            <form onSubmit={(event) => { event.preventDefault(); onSubmit({ partner, offeredSkill, message }); }}>
              <div className="mb-3"><label className="form-label" htmlFor="offeredSkill">What can you teach in return?</label><input ref={offeredSkillInput} className="form-control" id="offeredSkill" value={offeredSkill} onChange={(event) => setOfferedSkill(event.target.value)} placeholder="e.g. Python, photography" required /></div>
              <div className="mb-3"><label className="form-label" htmlFor="swapMessage">Introduce yourself</label><textarea className="form-control" id="swapMessage" rows="3" maxLength="300" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Hi! I'd love to exchange skills with you..." /></div>
              <button className="btn btn-dark rounded-pill w-100 py-3" type="submit">Send swap request <span aria-hidden="true">→</span></button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [profile, setProfile] = useState(() => {
    const savedProfile = readSavedValue("mySkillSwapProfile", emptyProfile);
    return savedProfile && typeof savedProfile === "object" && !Array.isArray(savedProfile)
      ? { ...emptyProfile, ...savedProfile }
      : emptyProfile;
  });
  const [requests, setRequests] = useState(() => {
    const savedRequests = readSavedValue("skillSwapRequests", []);
    return Array.isArray(savedRequests)
      ? savedRequests.filter((request) => request && typeof request === "object" && !Array.isArray(request))
      : [];
  });
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [notice, setNotice] = useState("");
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("skillSwapTheme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [loadingStage, setLoadingStage] = useState("visible");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("skillSwapTheme", theme);
    } catch {
      // The current page theme still works if browser storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setLoadingStage("fading"), 700);
    const removeTimer = window.setTimeout(() => setLoadingStage("done"), 1050);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  const skills = useMemo(() => {
    if (!profile.name || !profile.teach || !profile.learn || !profile.category) return starterSkills;
    return [{ ...profile, id: "my-profile", initials: getInitials(profile.name), color: "green" }, ...starterSkills];
  }, [profile]);

  function saveProfile(nextProfile) {
    setProfile(nextProfile);
    const saved = writeSavedValue("mySkillSwapProfile", nextProfile);
    setNotice(saved ? "Your profile is saved and listed in Explore." : "Your profile is available for this session, but browser storage is unavailable.");
  }

  function createRequest({ partner, offeredSkill, message }) {
    const nextRequests = [...requests, { id: Date.now(), partnerId: partner.id, partnerName: partner.name, requestedSkill: partner.teach, offeredSkill: offeredSkill.trim(), message: message.trim(), status: "Pending", date: new Date().toLocaleDateString() }];
    setRequests(nextRequests);
    const saved = writeSavedValue("skillSwapRequests", nextRequests);
    setSelectedPartner(null);
    setNotice(saved ? "Your swap request has been saved." : "Your request is available for this session, but browser storage is unavailable.");
  }

  return <><Navigation theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} /><Hero /><ExploreSection skills={skills} onRequest={setSelectedPartner} /><ProfileSection profile={profile} onSave={saveProfile} /><SwapsSection requests={requests} /><HowItWorks /><footer className="py-4 border-top bg-white"><div className="container d-flex flex-wrap justify-content-between gap-2"><span className="fw-bold">skill<span className="brand-accent">swap.</span></span><span className="small text-secondary">Built for students, by students.</span></div></footer>
    {loadingStage !== "done" && <LoadingScreen isFading={loadingStage === "fading"} />}
    {notice && <div className="toast-notice" role="status"><span>{notice}</span><button type="button" className="btn-close" aria-label="Dismiss message" onClick={() => setNotice("")} /></div>}
    <SwapModal partner={selectedPartner} onClose={() => setSelectedPartner(null)} onSubmit={createRequest} />
  </>;
}
