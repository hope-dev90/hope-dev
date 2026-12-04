import { useState } from "react";
import {
  profile,
  cvEducation,
  cvExperience,
  cvProjects,
  cvAchievements,
  cvInterests,
  realCertificates,
  techStack,
} from "../data";
import {
  FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin,
  FiExternalLink, FiArrowLeft, FiPrinter, FiX, FiEye, FiGlobe,
  FiInfo, FiCode, FiHeart,
} from "react-icons/fi";

// ── Palette ───────────────────────────────────────────────────────────────────
const ACCENT   = "#111827"; // near-black header banners
const ACCENT2  = "#374151"; // slightly lighter for sub-accents
const RED      = "#7a0a0d"; // kept for links / hover

// ── Section header — the banner style from the template ───────────────────────
function SectionHeader({ children }) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 mb-4 text-white text-xs font-bold uppercase tracking-[0.14em] print:mb-3"
      style={{ backgroundColor: ACCENT }}
    >
      {children}
    </div>
  );
}

// ── Sidebar section header (same style, slightly narrower) ────────────────────
function SideHeader({ children }) {
  return (
    <div
      className="flex items-center gap-2 px-3 py-2 mb-4 text-white text-xs font-bold uppercase tracking-[0.14em]"
      style={{ backgroundColor: ACCENT }}
    >
      {children}
    </div>
  );
}

// ── Timeline dot ──────────────────────────────────────────────────────────────
function Dot() {
  return (
    <span
      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-white ring-1"
      style={{ backgroundColor: ACCENT, ringColor: ACCENT }}
    />
  );
}

// ── Certificate preview modal ─────────────────────────────────────────────────
function CertModal({ cert, onClose }) {
  if (!cert) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 print:hidden"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 shrink-0">
          <div>
            <p className="font-bold text-black text-base leading-tight">{cert.name}</p>
            <p className="text-sm text-black/50 mt-0.5">{cert.issuer} · {cert.date}</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold border rounded-full px-4 py-1.5 transition-colors"
              style={{ color: RED, borderColor: RED }}
            >
              <FiExternalLink size={13} /> Open
            </a>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-black/8 hover:bg-black/15 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <FiX size={17} className="text-black" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto bg-gray-50 flex items-center justify-center p-4">
          {cert.type === "image" ? (
            <img src={cert.file} alt={cert.name}
              className="max-w-full max-h-[70vh] rounded-lg shadow object-contain" />
          ) : (
            <iframe src={cert.file} title={cert.name}
              className="w-full rounded-lg shadow bg-white" style={{ height: "70vh" }} />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main CV ───────────────────────────────────────────────────────────────────
export default function CV() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <div className="min-h-screen bg-gray-200 print:bg-white" style={{ fontFamily: "'Arial', 'Helvetica', sans-serif" }}>

      {/* ── Top bar (screen only) ── */}
      <div className="bg-white border-b border-black/10 print:hidden">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-black/50 hover:text-black transition-colors"
          >
            <FiArrowLeft size={15} /> Back to Portfolio
          </a>
          <div className="flex items-center gap-3">
            <span className="text-xs text-black/40 hidden sm:block">
              Use <kbd className="px-1.5 py-0.5 rounded bg-black/8 font-mono text-[11px]">Ctrl+P</kbd> → Save as PDF to download
            </span>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
              style={{ backgroundColor: ACCENT }}
            >
              <FiPrinter size={14} /> Save as PDF
            </button>
          </div>
        </div>
      </div>

      {/* ── CV Sheet ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 print:py-0 print:px-0 print:max-w-none">
        <div className="bg-white shadow print:shadow-none flex flex-col lg:flex-row min-h-[1100px] print:min-h-0">

          {/* ══════════════ LEFT SIDEBAR ══════════════ */}
          <div
            className="w-full lg:w-[260px] shrink-0 flex flex-col pt-8 print:pt-6"
            style={{ backgroundColor: "#f9f9f9", borderRight: "1px solid #e5e7eb" }}
          >
            {/* Photo + name */}
            <div className="flex flex-col items-center px-6 pb-6 border-b border-black/10">
              <img
                src="/pof.png"
                alt="Hope Mutimutuje"
                className="w-28 h-28 rounded-full object-cover object-top border-4 border-white shadow-md"
              />
              <h1 className="mt-4 text-lg font-black text-center tracking-tight leading-tight" style={{ color: ACCENT }}>
                {profile.name.toUpperCase()}
              </h1>
              <p className="text-sm font-semibold mt-1 text-center" style={{ color: ACCENT2 }}>
                {profile.role}
              </p>
            </div>

            {/* CONTACTS */}
            <div className="px-0 pt-5">
              <SideHeader>
                <FiMail size={12} /> Contacts
              </SideHeader>
              <div className="flex flex-col gap-2.5 px-4 pb-5 text-[12px] text-black/70">
                <a href={`mailto:${profile.email}`} className="flex items-start gap-2 hover:text-black break-all print:text-black">
                  <FiMail size={12} className="shrink-0 mt-0.5" /> {profile.email}
                </a>
                <a href={`tel:${profile.phone}`} className="flex items-center gap-2 hover:text-black print:text-black">
                  <FiPhone size={12} className="shrink-0" /> {profile.phone}
                </a>
                <span className="flex items-center gap-2">
                  <FiMapPin size={12} className="shrink-0" /> {profile.location}
                </span>
                <a
                  href="https://github.com/hope-dev90"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-black print:text-black"
                >
                  <FiGithub size={12} className="shrink-0" /> github.com/hope-dev90
                </a>
                <a
                  href="https://www.linkedin.com/in/mutimutujehope"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-black print:text-black"
                >
                  <FiLinkedin size={12} className="shrink-0" /> linkedin.com/in/mutimutujehope
                </a>
                <a
                  href="https://hope-dev.vercel.app"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-black print:text-black"
                >
                  <FiGlobe size={12} className="shrink-0" /> hope-dev.vercel.app
                </a>
              </div>
            </div>

            {/* OBJECTIVE */}
            <div>
              <SideHeader>
                <FiInfo size={12} /> Objective
              </SideHeader>
              <p className="px-4 pb-5 text-[12px] text-black/70 leading-relaxed">
                To apply my backend development skills and cybersecurity knowledge to build
                robust, secure, and scalable systems — while continuously growing as a developer,
                problem-solver, and entrepreneur who creates real impact.
              </p>
            </div>

            {/* SKILLS */}
            <div>
              <SideHeader>
                <FiCode size={12} /> Skills
              </SideHeader>
              <div className="px-4 pb-5 text-[12px] text-black/70 leading-relaxed flex flex-col gap-1.5">
                <div><span className="font-bold text-black">Backend:</span> Java, Spring Boot, Node.js, NestJS, Express.js</div>
                <div><span className="font-bold text-black">Frontend:</span> React, TypeScript, HTML, CSS</div>
                <div><span className="font-bold text-black">Databases:</span> PostgreSQL, MongoDB, MySQL</div>
                <div><span className="font-bold text-black">DevOps:</span> Docker, Kubernetes, CI/CD, Linux</div>
                <div><span className="font-bold text-black">CMS:</span> TYPO3, PHP</div>
                <div><span className="font-bold text-black">Security:</span> Ethical Hacking, KQL, Threat Analysis, CTF</div>
                <div><span className="font-bold text-black">Other:</span> Git, REST APIs, Microservices, Networking</div>
              </div>
            </div>

            {/* LANGUAGES */}
            <div>
              <SideHeader>
                <FiGlobe size={12} /> Languages
              </SideHeader>
              <div className="px-4 pb-5 text-[12px] text-black/70 flex flex-col gap-1.5">
                {[
                  { lang: "English",     level: "Fluent" },
                  { lang: "Kinyarwanda", level: "Native" },
                  { lang: "French",      level: "Intermediate" },
                ].map(({ lang, level }) => (
                  <div key={lang} className="flex items-center justify-between">
                    <span className="font-semibold text-black">{lang}</span>
                    <span className="text-black/50">{level}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* INTERESTS */}
            <div>
              <SideHeader>
                <FiHeart size={12} /> Interests
              </SideHeader>
              <ul className="px-4 pb-6 text-[12px] text-black/70 flex flex-col gap-1">
                {cvInterests.map((item) => (
                  <li key={item.title} className="flex items-start gap-1.5">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-black/40 shrink-0" />
                    <span><span className="font-semibold text-black">{item.title}:</span> {item.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ══════════════ RIGHT MAIN ══════════════ */}
          <div className="flex-1 flex flex-col px-8 py-8 print:px-6 print:py-6 gap-8">

            {/* EDUCATION */}
            <section>
              <SectionHeader>Education</SectionHeader>
              <div className="flex flex-col gap-5">
                {cvEducation.map((ed) => (
                  <div key={ed.degree} className="flex gap-3">
                    <Dot />
                    <div>
                      <p className="text-[11px] text-black/45">{ed.period}</p>
                      <p className="font-bold text-[13px] text-black mt-0.5">{ed.degree}</p>
                      <p className="text-[12px] mt-0.5" style={{ color: ACCENT2 }}>
                        <span className="font-semibold">{ed.school}</span> · {ed.location}
                      </p>
                      <p className="text-[12px] text-black/55 mt-0.5">{ed.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* WORK EXPERIENCE */}
            <section>
              <SectionHeader>Work Experience</SectionHeader>
              <div className="flex flex-col gap-5">
                {cvExperience.map((item) => (
                  <div key={item.role + item.company} className="flex gap-3">
                    <Dot />
                    <div className="flex-1">
                      <p className="text-[11px] text-black/45">{item.period}</p>
                      <p className="font-bold text-[13px] text-black mt-0.5">
                        {item.company},{" "}
                        <span className="font-normal">{item.role}</span>
                      </p>
                      <ul className="mt-1.5 flex flex-col gap-1">
                        {item.points.map((pt) => (
                          <li key={pt} className="text-[12px] text-black/65 leading-relaxed">
                            — {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* PROJECTS */}
            <section>
              <SectionHeader>Projects</SectionHeader>
              <div className="flex flex-col gap-4">
                {cvProjects.map((proj) => (
                  <div key={proj.name} className="flex gap-3">
                    <Dot />
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <p className="font-bold text-[13px] text-black">{proj.name}</p>
                        <span className="text-[11px] text-black/40">{proj.type}</span>
                        {proj.url && (
                          <a
                            href={proj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] flex items-center gap-0.5 hover:underline print:text-black"
                            style={{ color: RED }}
                          >
                            <FiExternalLink size={10} /> {proj.url.replace(/^https?:\/\//, "")}
                          </a>
                        )}
                      </div>
                      <p className="text-[12px] text-black/60 leading-relaxed mt-0.5">{proj.description}</p>
                      <p className="text-[11px] text-black/35 mt-0.5">{proj.tech.join(" · ")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* CERTIFICATES */}
            <section>
              <SectionHeader>Certificates &amp; Achievements</SectionHeader>

              {/* Screen: clickable grid */}
              <div className="print:hidden grid sm:grid-cols-2 gap-2">
                {realCertificates.map((cert) => (
                  <button
                    key={cert.id}
                    onClick={() => setActiveCert(cert)}
                    className="text-left border border-black/10 p-3 flex items-start gap-2 hover:border-black/30 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-black leading-snug line-clamp-2">{cert.name}</p>
                      <p className="text-[11px] text-black/45 mt-0.5">{cert.issuer} · {cert.date}</p>
                    </div>
                    <FiEye size={13} className="text-black/25 shrink-0 mt-0.5" />
                  </button>
                ))}
              </div>

              {/* Print: simple list */}
              <div className="hidden print:flex flex-col gap-2">
                {realCertificates.map((cert) => (
                  <div key={cert.id} className="flex gap-3">
                    <Dot />
                    <div>
                      <p className="font-semibold text-[12px] text-black">{cert.name}</p>
                      <p className="text-[11px] text-black/50">{cert.issuer} · {cert.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* HONOURS & AWARDS */}
            <section>
              <SectionHeader>Honours &amp; Awards</SectionHeader>
              <div className="flex flex-col gap-4">
                {cvAchievements.map((ach) => (
                  <div key={ach.title} className="flex gap-3">
                    <Dot />
                    <div>
                      <p className="font-bold text-[13px] text-black">{ach.title}</p>
                      <p className="text-[12px] text-black/55 leading-relaxed mt-0.5">{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>

      <CertModal cert={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  );
}
