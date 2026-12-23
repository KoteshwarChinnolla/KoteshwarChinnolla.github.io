import { Github, Linkedin, Mail, ArrowRight, UserRound, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import koteshwarImg from "@/assets/koteshwar-hero.png";

const HeroSection = () => {
  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

        .hero-garamond { font-family: 'EB Garamond', Georgia, serif; }
        .hero-dm       { font-family: 'DM Sans', system-ui, sans-serif; }

        .hero-card {
          position: relative;
          border: 1px solid rgba(128,128,128,0.18);
          border-radius: 18px;
          overflow: hidden;
          background: var(--background, #ffffff);
          box-shadow: 0 8px 30px -12px rgba(0, 0, 0, 0.08);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .hero-card:hover {
          border-color: rgba(128,128,128,0.3);
          box-shadow: 0 12px 40px -12px rgba(0, 0, 0, 0.12);
        }

        .hero-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: #16a34a;
          box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.5);
          animation: hero-pulse 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @keyframes hero-pulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.45); }
          50%      { opacity: 0.7; transform: scale(0.85); box-shadow: 0 0 0 4px rgba(22, 163, 74, 0); }
        }

        .hero-photo-ring {
          position: absolute;
          inset: -7px;
          border-radius: 9999px;
          border: 1px dashed rgba(128,128,128,0.35);
          pointer-events: none;
          animation: hero-spin 28s linear infinite;
        }
        @keyframes hero-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .hero-social-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          border-radius: 7px;
          font-size: 11.5px;
          color: inherit;
          text-decoration: none;
          transition: background 0.18s ease, transform 0.18s ease, opacity 0.18s ease;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          opacity: 0.7;
        }
        .hero-social-link:hover {
          background: rgba(128,128,128,0.1);
          transform: translateX(2px);
          opacity: 1;
        }

        .hero-tag {
          font-size: 11px;
          padding: 4px 11px;
          border-radius: 9999px;
          border: 1px solid rgba(128,128,128,0.2);
          background: rgba(128,128,128,0.05);
          white-space: nowrap;
          letter-spacing: 0.02em;
          opacity: 0.8;
          transition: all 0.2s ease;
          cursor: default;
        }
        .hero-tag:hover {
          opacity: 1;
          border-color: rgba(128,128,128,0.45);
          background: rgba(128,128,128,0.1);
          transform: translateY(-1px);
        }

        .hero-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 15px;
          font-size: 12px;
          font-weight: 500;
          border-radius: 8px;
          border: 1px solid rgba(128,128,128,0.28);
          background: transparent;
          color: inherit;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.18s ease;
          letter-spacing: 0.02em;
        }
        .hero-btn-outline:hover {
          background: rgba(128,128,128,0.08);
          border-color: rgba(128,128,128,0.45);
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          font-size: 12px;
          font-weight: 500;
          border-radius: 8px;
          border: 1px solid transparent;
          background: var(--foreground, #111827);
          color: var(--background, #ffffff);
          cursor: pointer;
          text-decoration: none;
          transition: opacity 0.18s ease, transform 0.18s ease;
          letter-spacing: 0.02em;
        }
        .hero-btn-primary:hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }

        @media (max-width: 640px) {
          .hero-body-grid { grid-template-columns: 1fr !important; }
          .hero-photo-col {
            border-right: none !important;
            border-bottom: 1px solid rgba(128,128,128,0.12) !important;
            flex-direction: row !important;
            gap: 20px !important;
            justify-content: flex-start !important;
            padding: 20px 24px !important;
          }
          .hero-social-links { flex-direction: row !important; flex-wrap: wrap !important; }
          .hero-footer { flex-direction: column !important; align-items: flex-start !important; }
          .hero-footer-btns { width: 100% !important; }
          .hero-btn-outline, .hero-btn-primary { flex: 1 !important; justify-content: center !important; }
        }
      `}</style>

      <section className="hero-dm hero-card my-3 md:my-4 animate-fade-in">
        {/* ── Top bar ─────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "13px 24px",
            borderBottom: "1px solid rgba(128,128,128,0.12)",
            background: "rgba(128,128,128,0.03)",
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          <span
            className="hero-garamond"
            style={{
              fontSize: "14px",
              fontWeight: 500,
              letterSpacing: "0.18em",
              opacity: 0.65,
              textTransform: "uppercase",
            }}
          >
            Koteshwar Chinnolla
          </span>

          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "4px 12px",
              borderRadius: "9999px",
              background: "rgba(22,163,74,0.08)",
              border: "1px solid rgba(22,163,74,0.22)",
              fontSize: "11px",
              color: "#15803d",
              fontWeight: 500,
              letterSpacing: "0.02em",
            }}
          >
            <span className="hero-status-dot" />
            Open to Research & Internships
          </span>
        </div>

        {/* ── Body grid ───────────────────────────── */}
        <div
          className="hero-body-grid"
          style={{ display: "grid", gridTemplateColumns: "195px 1fr" }}
        >
          {/* Left: Photo + socials */}
          <div
            className="hero-photo-col"
            style={{
              borderRight: "1px solid rgba(128,128,128,0.12)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "28px 18px",
              background: "rgba(128,128,128,0.02)",
              gap: "22px",
            }}
          >
            {/* Avatar */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "9999px",
                  border: "1.5px solid rgba(128,128,128,0.2)",
                  background: "rgba(128,128,128,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={koteshwarImg}
                  alt="Chinnolla Koteshwar"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="hero-photo-ring" />
            </div>

            {/* Social links */}
            <div
              className="hero-social-links"
              style={{ display: "flex", flexDirection: "column", gap: "3px", width: "100%" }}
            >
              <a
                className="hero-social-link"
                href="https://github.com/KoteshwarChinnolla"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github size={13} strokeWidth={1.6} style={{ flexShrink: 0 }} />
                KoteshwarChinnolla
              </a>
              <a
                className="hero-social-link"
                href="https://linkedin.com/in/koteshwar-chinnolla-2065b4253"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={13} strokeWidth={1.6} style={{ flexShrink: 0 }} />
                koteshwar-chinnolla
              </a>
              <a
                className="hero-social-link"
                href="mailto:chinnollakoteshwar@gmail.com"
                aria-label="Email"
              >
                <Mail size={13} strokeWidth={1.6} style={{ flexShrink: 0 }} />
                chinnollakoteshwar
              </a>
            </div>
          </div>

          {/* Right: Info */}
          <div
            style={{
              padding: "30px 28px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            {/* Name block */}
            <div style={{ borderLeft: "2px solid currentColor", paddingLeft: "14px" }}>
              <h1
                className="hero-garamond"
                style={{
                  fontSize: "32px",
                  fontWeight: 500,
                  lineHeight: 1.08,
                  letterSpacing: "-0.015em",
                  margin: "0 0 6px",
                }}
              >
                Chinnolla Koteshwar
              </h1>

              <p
                style={{
                  fontSize: "11.5px",
                  opacity: 0.55,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  margin: 0,
                  fontWeight: 500,
                }}
              >
                Robotics & AI Research Student
              </p>
            </div>

            {/* Bio */}
            <p
              style={{
                fontSize: "13.5px",
                lineHeight: 1.78,
                opacity: 0.78,
                margin: 0,
                maxWidth: "480px",
              }}
            >
              Master's student in Autonomy Technologies at{" "}
              <strong style={{ opacity: 1, fontWeight: 600 }}>
                Friedrich-Alexander University Erlangen-Nuremberg (FAU)
              </strong>
              , Germany, with a background in Electronics and Communication Engineering.
              My interests lie in intelligent autonomous systems, robotics, and integrating
              artificial intelligence with physical systems—particularly world models,
              reinforcement learning, and physics-based approaches to autonomous decision-making.
            </p>

            {/* Research Interests */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
              {[
                "Autonomous Systems",
                "Robotics",
                "Reinforcement Learning",
                "World Models",
                "Physics-Based AI",
                "Agentic AI",
              ].map((tag) => (
                <span key={tag} className="hero-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Footer ──────────────────────────────── */}
        <div
          className="hero-footer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "13px 24px",
            borderTop: "1px solid rgba(128,128,128,0.12)",
            background: "rgba(128,128,128,0.02)",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              opacity: 0.55,
            }}
          >
            <MapPin size={13} strokeWidth={1.6} />
            Erlangen, Germany
          </span>

          <div className="hero-footer-btns" style={{ display: "flex", gap: "8px" }}>
            <Link to="/about" className="hero-btn-outline hero-dm">
              <UserRound size={13} strokeWidth={1.6} />
              About Me
            </Link>
            <Link to="/contact" className="hero-btn-primary hero-dm">
              <span>Get in Touch</span>
              <ArrowRight size={13} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;