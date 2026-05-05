import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Contact"];

const SKILLS = {
  "ML & Data": ["Python", "PyTorch", "TensorFlow", "scikit-learn", "ONNX", "Pandas", "NumPy", "LightGBM"],
  "MLOps": ["Docker", "Kubernetes", "Prometheus", "Grafana", "OpenTelemetry", "MLflow", "Airflow"],
  "Databases": ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Oracle", "Feast"],
  "Backend & CI/CD": ["FastAPI", "RabbitMQ", "Kafka", "GitLab CI", "Jenkins", "Java", "PL/SQL"],
};

const EXPERIENCES = [
  {
    company: "Zzazz.ai",
    role: "MLOps Engineer",
    period: "Aug 2025 – Present",
    location: "Bengaluru, India",
    points: [
      "Built end-to-end observability platform for 30+ ML services using Prometheus, Grafana, and OpenTelemetry — reducing MTTD for production incidents.",
      "Led deployment of 30+ ML models serving ~500K inference requests/day; reduced avg latency by 75% (800ms → 200ms) via HPA tuning and CPU/memory optimization.",
      "Engineered ML signal automation pipeline (FastAPI + RabbitMQ) processing 50K+ publisher URLs daily, cutting integration time by 85% (3–5 days → under 6 hours).",
      "Migrated inference workloads to optimized CPU instances, saving ~INR 18–22 Lakhs/year (42% infra cost reduction).",
      "Built shadow deployment framework for zero-downtime model rollouts with automated deviation alerting.",
    ],
    stack: ["Python", "FastAPI", "RabbitMQ", "Docker", "Kubernetes", "Prometheus", "Grafana", "OpenTelemetry", "Alertmanager", "scikit-learn", "TensorFlow", "ONNX", "Selenium", "NetworkX", "HPA"],
  },
  {
    company: "Gauge Data Solutions Pvt Ltd",
    role: "Software Engineer",
    period: "Oct 2024 – Aug 2025",
    location: "Noida, India",
    points: [
      "Scaled data pipelines aggregating from 20+ court portals, processing 50K–70K documents weekly (~3M annually).",
      "Built dedicated crawlers for Supreme Court and High Court portals for downstream legal analytics.",
      "Improved scraping success rate from 78% to 94% via retry/backoff strategies.",
      "Developed REST APIs supporting 100K+ internal requests/day; reduced data validation errors by 35%.",
    ],
  },
  {
    company: "KaveoSoft Innovations Pvt Ltd",
    role: "Software Engineer (Intern)",
    period: "Nov 2023 – Sept 2024",
    location: "Noida (Remote)",
    points: [
      "Developed and maintained EFT transaction processing modules handling 10K+ daily transactions.",
      "Designed and deployed a Spring Boot REST API for EFT transaction processing.",
      "Enhanced transaction validation accuracy by 25%, reducing reconciliation issues with zero high-severity incidents.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Job Seeker Platform",
    desc: "AI-powered job search assistant deployed on Hugging Face Spaces — helps candidates discover and tailor applications to relevant roles.",
    tags: ["Python", "Hugging Face Spaces", "LLM"],
    type: "AI Agent",
    github: "https://github.com/hiteshbisht11/job-seeker",
    demo: "https://huggingface.co/spaces/hitesh1110/job-seeker",
  },
  {
    title: "Real-Time Financial Risk Intelligence Platform",
    desc: "Transaction risk scoring API processing 1K–2K transactions/min at p95 latency under 150ms. Fraud detection model (LightGBM/XGBoost) on 750K+ transactions achieving PR-AUC: 0.89 and Recall: 78% at 5% FPR.",
    tags: ["LightGBM", "Kafka", "Redis", "Feast", "FastAPI", "MLflow", "Prometheus"],
    type: "Data Pipeline",
    github: "https://github.com/hiteshbisht11",
  },
  {
    title: "ML Observability Platform",
    desc: "End-to-end observability for 30+ ML services — request count, failure rate, latency tracing via OpenTelemetry, Grafana dashboards, and Alertmanager thresholds on critical inference paths.",
    tags: ["Prometheus", "Grafana", "OpenTelemetry", "Kubernetes"],
    type: "MLOps",
    github: null,
  },
  {
    title: "Signal Automation Pipeline",
    desc: "Message-driven pipeline processing 50K+ publisher URLs daily. ML pipeline auto-generates DOM-path CSS selector rules using DistilUSE ONNX + Selenium, cutting integration time by 85%.",
    tags: ["scikit-learn", "ONNX", "RabbitMQ", "Selenium", "NetworkX"],
    type: "MLOps",
    github: null,
  },
  {
    title: "Legal Document Crawler System",
    desc: "Scalable scraping infrastructure aggregating from 20+ court portals, processing ~3M documents annually with 94% scraping success rate via intelligent retry/backoff strategies.",
    tags: ["Python", "PostgreSQL", "REST APIs", "Airflow"],
    type: "Backend",
    github: null,
  },
];

const TYPE_COLORS = {
  "AI Agent": { bg: "#EAF3DE", text: "#3B6D11" },
  "Data Pipeline": { bg: "#E6F1FB", text: "#185FA5" },
  "MLOps": { bg: "#EEEDFE", text: "#534AB7" },
  "Backend": { bg: "#FAEEDA", text: "#854F0B" },
};

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState({});
  const sectionRefs = useRef({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisible((v) => ({ ...v, [e.target.id]: true }));
        });
      },
      { threshold: 0.12 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + 120;
      NAV_LINKS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) setActive(id);
      });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const fadeIn = (id, delay = 0) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#FAFAF8", color: "#1C1C1A", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Sans+3:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #FAFAF8; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #F1EFE8; }
        ::-webkit-scrollbar-thumb { background: #888780; border-radius: 2px; }
        .nav-link { cursor: pointer; font-family: 'Source Sans 3', sans-serif; font-weight: 500; font-size: 15px; letter-spacing: 0.08em; text-transform: uppercase; padding: 6px 0; border-bottom: 2px solid transparent; transition: color 0.2s, border-color 0.2s; color: #888780; }
        .nav-link:hover { color: #1C1C1A; }
        .nav-link.active { color: #1C1C1A; border-bottom-color: #1C1C1A; }
        .skill-pill { display: inline-block; background: #F1EFE8; color: #5F5E5A; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 500; padding: 7px 16px; border-radius: 20px; border: 0.5px solid #D3D1C7; transition: background 0.2s, color 0.2s; }
        .skill-pill:hover { background: #1C1C1A; color: #FAFAF8; }
        .project-card { background: #FFFFFF; border: 0.5px solid #D3D1C7; border-radius: 12px; padding: 1.5rem; transition: transform 0.25s, box-shadow 0.25s; }
        .project-card:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
        .exp-card { border-left: 2px solid #D3D1C7; padding-left: 1.5rem; position: relative; }
        .exp-card::before { content: ''; position: absolute; left: -5px; top: 6px; width: 8px; height: 8px; background: #1C1C1A; border-radius: 50%; }
        .contact-link { display: flex; align-items: center; gap: 10px; color: #1C1C1A; text-decoration: none; font-family: 'Source Sans 3', sans-serif; font-size: 15px; font-weight: 500; padding: 12px 0; border-bottom: 0.5px solid #D3D1C7; transition: color 0.2s; }
        .contact-link:hover { color: #534AB7; }
        .hero-rule { width: 48px; height: 2px; background: #1C1C1A; margin: 1.5rem 0; }
        section { padding: 96px 0; }
        .section-label { font-family: 'Source Sans 3', sans-serif; font-size: 13px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #888780; margin-bottom: 0.75rem; }
        .section-title { font-family: 'Playfair Display', serif; font-size: clamp(34px, 5vw, 56px); font-weight: 700; color: #1C1C1A; line-height: 1.15; margin-bottom: 3.5rem; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-nav { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(235,235,233,0.96)", backdropFilter: "blur(12px)", borderBottom: "0.5px solid #D3D1C7" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, letterSpacing: "-0.01em" }}>HB</span>
          <div className="desktop-nav" style={{ display: "flex", gap: 32 }}>
            {NAV_LINKS.map((l) => (
              <span key={l} className={`nav-link${active === l ? " active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
            ))}
          </div>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 4 }}>
            {[0,1,2].map(i => <span key={i} style={{ width: 22, height: 1.5, background: "#1C1C1A", display: "block", transition: "0.3s" }} />)}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-nav" style={{ borderTop: "0.5px solid #D3D1C7", background: "#FAFAF8", padding: "1rem 2rem" }}>
            {NAV_LINKS.map((l) => (
              <div key={l} style={{ padding: "10px 0", fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, cursor: "pointer", borderBottom: "0.5px solid #F1EFE8" }} onClick={() => scrollTo(l)}>{l}</div>
            ))}
          </div>
        )}
      </nav>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>

        {/* HERO */}
        <section id="About" ref={(el) => (sectionRefs.current["About"] = el)} style={{ padding: "100px 0 80px" }}>
          <div style={fadeIn("About")}>
            <p className="section-label">ML / MLOps Engineer</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(52px, 9vw, 104px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", color: "#1C1C1A", maxWidth: 820 }}>
              Hitesh<br />Bisht
            </h1>
            <div className="hero-rule" />
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 20, fontWeight: 300, color: "#5F5E5A", lineHeight: 1.75, maxWidth: 660 }}>
              Building production ML systems and observability infrastructure at{" "}
              <strong style={{ fontWeight: 600, color: "#1C1C1A" }}>Zzazz.ai</strong>. I bridge the gap between model development and reliable, scalable deployment — from training pipelines to real-time inference at scale.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: "2.5rem", flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("Projects")} style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: "0.06em", textTransform: "uppercase", background: "#1C1C1A", color: "#FAFAF8", border: "none", padding: "14px 28px", borderRadius: 4, cursor: "pointer", transition: "background 0.2s" }}>
                View Projects
              </button>
              <button onClick={() => scrollTo("Contact")} style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 15, letterSpacing: "0.06em", textTransform: "uppercase", background: "none", color: "#1C1C1A", border: "1.5px solid #1C1C1A", padding: "14px 28px", borderRadius: 4, cursor: "pointer", transition: "background 0.2s, color 0.2s" }}>
                Get in Touch
              </button>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="Skills" ref={(el) => (sectionRefs.current["Skills"] = el)}>
          <div style={fadeIn("Skills")}>
            <p className="section-label">Toolkit</p>
            <h2 className="section-title">Skills</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32 }}>
              {Object.entries(SKILLS).map(([cat, items], ci) => (
                <div key={cat} style={{ ...fadeIn("Skills", ci * 0.1) }}>
                  <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "#888780", marginBottom: 14 }}>{cat}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {items.map((s) => <span key={s} className="skill-pill">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="Experience" ref={(el) => (sectionRefs.current["Experience"] = el)}>
          <div style={fadeIn("Experience")}>
            <p className="section-label">Career</p>
            <h2 className="section-title">Experience</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              {EXPERIENCES.map((exp, i) => (
                <div key={i} className="exp-card" style={fadeIn("Experience", i * 0.15)}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
                    <div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 26, color: "#1C1C1A" }}>{exp.role}</h3>
                      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 15, color: "#534AB7", marginTop: 2 }}>{exp.company}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, fontWeight: 500, color: "#888780" }}>{exp.period}</p>
                      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#B4B2A9", marginTop: 2 }}>{exp.location}</p>
                    </div>
                  </div>
                  <ul style={{ marginTop: 16, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                    {exp.points.map((pt, j) => (
                      <li key={j} style={{ display: "flex", gap: 10, fontFamily: "'Source Sans 3', sans-serif", fontSize: 16, fontWeight: 300, color: "#5F5E5A", lineHeight: 1.65 }}>
                        <span style={{ color: "#D3D1C7", flexShrink: 0, marginTop: 2 }}>•</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {exp.stack && (
                    <div style={{ marginTop: 20, paddingTop: 16, borderTop: "0.5px solid #F1EFE8" }}>
                      <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#B4B2A9", marginBottom: 10 }}>Tech Stack</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {exp.stack.map((t) => (
                          <span key={t} style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, color: "#534AB7", background: "#EEEDFE", padding: "3px 10px", borderRadius: 4, border: "0.5px solid #D0CEFC" }}>{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="Projects" ref={(el) => (sectionRefs.current["Projects"] = el)}>
          <div style={fadeIn("Projects")}>
            <p className="section-label">Work</p>
            <h2 className="section-title">Projects</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {PROJECTS.map((p, i) => (
                <div key={i} className="project-card" style={fadeIn("Projects", i * 0.1)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ ...TYPE_COLORS[p.type], fontFamily: "'Source Sans 3', sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 20 }}>{p.type}</span>
                    <div style={{ display: "flex", gap: 6 }}>
                      {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, color: "#534AB7", textDecoration: "none", border: "0.5px solid #D0CEFC", background: "#EEEDFE", padding: "3px 10px", borderRadius: 4 }}>Live →</a>}
                      {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, color: "#888780", textDecoration: "none", border: "0.5px solid #D3D1C7", padding: "3px 10px", borderRadius: 4 }}>GitHub →</a>}
                    </div>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 20, color: "#1C1C1A", lineHeight: 1.3, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 15, fontWeight: 300, color: "#5F5E5A", lineHeight: 1.65, marginBottom: 16 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tags.map((t) => (
                      <span key={t} style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, color: "#888780", background: "#F1EFE8", padding: "3px 10px", borderRadius: 4, border: "0.5px solid #D3D1C7" }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="Contact" ref={(el) => (sectionRefs.current["Contact"] = el)} style={{ paddingBottom: 100 }}>
          <div style={fadeIn("Contact")}>
            <p className="section-label">Get in Touch</p>
            <h2 className="section-title">Contact</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
              <div>
                <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 18, fontWeight: 300, color: "#5F5E5A", lineHeight: 1.8, marginBottom: "2rem" }}>
                  I'm open to MLOps and ML Engineering roles at AI-first companies. Let's talk about building reliable, scalable ML systems.
                </p>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {[
                    { label: "Email", value: "hbisht1110@gmail.com", href: "mailto:hbisht1110@gmail.com", icon: "✉" },
                    { label: "GitHub", value: "github.com/hiteshbisht11", href: "https://github.com/hiteshbisht11", icon: "↗" },
                    { label: "LinkedIn", value: "linkedin.com/in/hitesh-bisht", href: "https://linkedin.com/in/hitesh-bisht", icon: "in" },
                    { label: "Location", value: "Bengaluru, India", href: null, icon: "📍" },
                  ].map(({ label, value, href, icon }) => (
                    href ? (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact-link">
                        <span style={{ width: 28, height: 28, background: "#F1EFE8", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "#888780", flexShrink: 0 }}>{icon}</span>
                        <span style={{ color: "#888780", minWidth: 68, fontSize: 13 }}>{label}</span>
                        <span>{value}</span>
                      </a>
                    ) : (
                      <div key={label} className="contact-link" style={{ cursor: "default" }}>
                        <span style={{ width: 28, height: 28, background: "#F1EFE8", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "#888780", flexShrink: 0 }}>{icon}</span>
                        <span style={{ color: "#888780", minWidth: 68, fontSize: 13 }}>{label}</span>
                        <span>{value}</span>
                      </div>
                    )
                  ))}
                </div>
              </div>
              <div style={{ background: "#FFFFFF", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "1.75rem" }}>
                <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 14, marginBottom: 20, color: "#1C1C1A" }}>Send a message</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {["Name", "Email"].map((f) => (
                    <input key={f} placeholder={f} style={{ fontFamily: "'Source Sans 3', sans-serif", width: "100%", padding: "10px 14px", border: "0.5px solid #D3D1C7", borderRadius: 6, fontSize: 14, background: "#FAFAF8", outline: "none", color: "#1C1C1A" }} />
                  ))}
                  <textarea placeholder="Message" rows={4} style={{ fontFamily: "'Source Sans 3', sans-serif", width: "100%", padding: "10px 14px", border: "0.5px solid #D3D1C7", borderRadius: 6, fontSize: 14, background: "#FAFAF8", resize: "none", outline: "none", color: "#1C1C1A" }} />
                  <button style={{ fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", background: "#1C1C1A", color: "#FAFAF8", border: "none", padding: "13px", borderRadius: 6, cursor: "pointer" }}>
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* FOOTER */}
      <footer style={{ borderTop: "0.5px solid #D3D1C7", padding: "24px 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16 }}>Hitesh Bisht</span>
        <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, color: "#B4B2A9" }}>ML / MLOps Engineer · Bengaluru</span>
        <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, color: "#B4B2A9" }}>© 2026</span>
      </footer>
    </div>
  );
}
