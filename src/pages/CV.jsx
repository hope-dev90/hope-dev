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

// ── Palette — matches Hero section ───────────────────────────────────────────
const MAROON   = "#7a0a0d";
const MAROON_D = "#5e070a";
const INK      = "#1f2233";
const BG       = "#faf7f4";
const SIDEBAR  = "#f3eeeb";

// ── Section banner header (right column) ─────────────────────────────────────
function SectionHeader({ children }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5 mb-5 text-white text-xs font-black uppercase tracking-[0.16em]"
      style={{ backgroundColor: INK }}
    >
      {children}
    </div>
  );
}

// ── Sidebar section header ────────────────────────────────────────────────────
function SideHeader({ children }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5 mb-4 text-white text-xs font-black uppercase tracking-[0.16em]"
      style={{ backgroundColor: MAROON }}
    >
      {children}
    </div>
  );
}

// ── Timeline dot ──────────────────────────────────────────────────────────────
function Dot() {
  return (
    <span
      className="mt-2 h-3 w-3 shrink-0 rounded-full border-2 border-white"
      style={{ backgroundColor: MAROON, boxShadow: `0 0 0 1.5px ${MAROON}` }}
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
              style={{ color: MAROON, borderColor: MAROON }}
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
    <div className="min-h-screen print:bg-white" style={{ backgroundColor: BG, fontFamily: "'Arial', 'Helvetica', sans-serif" }}>

      {/* ── Top bar (screen only) ── */}
      <div className="border-b border-black/10 bg-white print:hidden">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="inline-flex items-center gap-2 text-sm font-bold hover:text-black transition-colors" style={{ color: INK }}>
            <FiArrowLeft size={15} /> Back to Portfolio
          </a>
          <div className="flex items-center gap-3">
            <span className="text-xs text-black/40 hidden sm:block">
              Use <kbd className="px-1.5 py-0.5 rounded bg-black/8 font-mono text-[11px]">Ctrl+P</kbd> → Save as PDF
            </span>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 text-white text-sm font-bold px-5 py-2 rounded-full transition-colors"
              style={{ backgroundColor: MAROON }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = MAROON_D}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = MAROON}
            >
              <FiPrinter size={14} /> Save as PDF
            </button>
          </div>
        </div>
      </div>

      {/* ── CV Sheet ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 print:py-0 print:px-0 print:max-w-none">
        <div className="bg-white shadow-md print:shadow-none flex flex-col lg:flex-row min-h-[1100px] print:min-h-0">

          {/* ══════════════ LEFT SIDEBAR ══════════════ */}
          <div
            className="w-full lg:w-[270px] shrink-0 flex flex-col pt-8 print:pt-6"
            style={{ backgroundColor: SIDEBAR, borderRight: `3px solid ${MAROON}` }}
          >
            {/* Photo + name */}
            <div className="flex flex-col items-center px-6 pb-7 border-b-2" style={{ borderColor: `${MAROON}40` }}>
              <img
                src="/pof.png"
                alt="Hope Mutimutuje"
                className="w-32 h-32 rounded-full object-cover object-top border-4 border-white shadow-lg"
                style={{ boxShadow: `0 0 0 3px ${MAROON}` }}
              />
              <h1 className="mt-5 text-xl font-black text-center tracking-tight leading-tight uppercase" style={{ color: INK }}>
                {profile.name}
              </h1>
              <p className="text-sm font-black mt-1 text-center uppercase tracking-widest" style={{ color: MAROON }}>
                {profile.role}
              </p>
            </div>

            {/* CONTACTS */}
            <div className="pt-5">
              <SideHeader><FiMail size={12} /> Contacts</SideHeader>
              <div className="flex flex-col gap-3 px-4 pb-6 text-[13px] font-semibold" style={{ color: INK }}>
                <a href={`mailto:${profile.email}`} className="flex items-start gap-2 break-all hover:opacity-70 print:text-black">
                  <FiMail size={13} className="shrink-0 mt-0.5" style={{ color: MAROON }} /> {profile.email}
                </a>
                <a href={`tel:${profile.phone}`} className="flex items-center gap-2 hover:opacity-70 print:text-black">
                  <FiPhone size={13} className="shrink-0" style={{ color: MAROON }} /> {profile.phone}
                </a>
                <span className="flex items-center gap-2">
                  <FiMapPin size={13} className="shrink-0" style={{ color: MAROON }} /> {profile.location}
                </span>
                <a href="https://github.com/hope-dev90" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70 print:text-black">
                  <FiGithub size={13} className="shrink-0" style={{ color: MAROON }} /> github.com/hope-dev90
                </a>
                <a href="https://www.linkedin.com/in/mutimutujehope" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70 print:text-black">
                  <FiLinkedin size={13} className="shrink-0" style={{ color: MAROON }} /> linkedin.com/in/mutimutujehope
                </a>
                <a href="https://hope-dev.vercel.app" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-70 print:text-black">
                  <FiGlobe size={13} className="shrink-0" style={{ color: MAROON }} /> hope-dev.vercel.app
                </a>
              </div>
            </div>

            {/* OBJECTIVE */}
            <div>
              <SideHeader><FiInfo size={12} /> Objective</SideHeader>
              <p className="px-4 pb-6 text-[13px] font-semibold leading-relaxed" style={{ color: INK }}>
                To apply my backend development and cybersecurity knowledge to build robust, secure,
                and scalable systems — while growing as a developer, problem-solver, and entrepreneur
                who creates real-world impact.
              </p>
            </div>

            {/* SKILLS */}
            <div>
              <SideHeader><FiCode size={12} /> Skills</SideHeader>
              <div className="px-4 pb-6 text-[13px] font-semibold leading-relaxed flex flex-col gap-2" style={{ color: INK }}>
                <div><span className="font-black" style={{ color: MAROON }}>Backend:</span> Java, Spring Boot, Node.js, NestJS, Express.js</div>
                <div><span className="font-black" style={{ color: MAROON }}>Frontend:</span> React, TypeScript, HTML, CSS</div>
                <div><span className="font-black" style={{ color: MAROON }}>Databases:</span> PostgreSQL, MongoDB, MySQL</div>
                <div><span className="font-black" style={{ color: MAROON }}>DevOps:</span> Docker, Kubernetes, CI/CD, Linux</div>
                <div><span className="font-black" style={{ color: MAROON }}>CMS:</span> TYPO3, PHP</div>
                <div><span className="font-black" style={{ color: MAROON }}>Security:</span> Ethical Hacking, KQL, Threat Analysis, CTF</div>
                <div><span className="font-black" style={{ color: MAROON }}>Other:</span> Git, REST APIs, Microservices, Networking</div>
              </div>
            </div>

            {/* LANGUAGES */}
            <div>
              <SideHeader><FiGlobe size={12} /> Languages</SideHeader>
              <div className="px-4 pb-6 text-[13px] font-semibold flex flex-col gap-2" style={{ color: INK }}>
                {[
                  { lang: "English",     level: "Fluent" },
                  { lang: "Kinyarwanda", level: "Native" },
                  { lang: "French",      level: "Intermediate" },
                ].map(({ lang, level }) => (
                  <div key={lang} className="flex items-center justify-between">
                    <span className="font-black">{lang}</span>
                    <span className="text-[12px]" style={{ color: MAROON }}>{level}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* INTERESTS */}
            <div>
              <SideHeader><FiHeart size={12} /> Interests</SideHeader>
              <ul className="px-4 pb-8 text-[13px] font-semibold flex flex-col gap-2" style={{ color: INK }}>
                {cvInterests.map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="mt-1.5 w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: MAROON }} />
                    <span>
                      <span className="font-black">{item.title}:</span>{" "}
                      <span style={{ color: `${INK}cc` }}>{item.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ══════════════ RIGHT MAIN ══════════════ */}
          <div className="flex-1 flex flex-col px-8 py-8 print:px-6 print:py-6 gap-9" style={{ color: INK }}>

            {/* EDUCATION */}
            <section>
              <SectionHeader>Education</SectionHeader>
              <div className="flex flex-col gap-6">
                {cvEducation.map((ed) => (
                  <div key={ed.degree} className="flex gap-3">
                    <Dot />
                    <div>
                      <p className="text-[12px] font-bold" style={{ color: MAROON }}>{ed.period}</p>
                      <p className="font-black text-[15px] mt-0.5" style={{ color: INK }}>{ed.degree}</p>
                      <p className="text-[13px] font-bold mt-0.5" style={{ color: INK }}>
                        {ed.school} · <span className="font-semibold opacity-70">{ed.location}</span>
                      </p>
                      <p className="text-[13px] font-semibold mt-1 leading-relaxed opacity-70">{ed.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* WORK EXPERIENCE */}
            <section>
              <SectionHeader>Work Experience</SectionHeader>
              <div className="flex flex-col gap-6">
                {cvExperience.map((item) => (
                  <div key={item.role + item.company} className="flex gap-3">
                    <Dot />
                    <div className="flex-1">
                      <p className="text-[12px] font-bold" style={{ color: MAROON }}>{item.period}</p>
                      <p className="font-black text-[15px] mt-0.5" style={{ color: INK }}>{item.role}</p>
                      <p className="text-[13px] font-bold mt-0.5" style={{ color: MAROON }}>{item.company} · {item.location}</p>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {item.points.map((pt) => (
                          <li key={pt} className="text-[13px] font-semibold leading-relaxed flex items-start gap-2" style={{ color: INK }}>
                            <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: MAROON }} />
                            {pt}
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
              <div className="flex flex-col gap-5">
                {cvProjects.map((proj) => (
                  <div key={proj.name} className="flex gap-3">
                    <Dot />
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <p className="font-black text-[15px]" style={{ color: INK }}>{proj.name}</p>
                        <span className="text-[12px] font-bold" style={{ color: MAROON }}>{proj.type}</span>
                        {proj.url && (
                          <a href={proj.url} target="_blank" rel="noopener noreferrer"
                            className="text-[12px] font-bold flex items-center gap-0.5 hover:underline"
                            style={{ color: MAROON }}>
                            <FiExternalLink size={11} /> {proj.url.replace(/^https?:\/\//, "")}
                          </a>
                        )}
                      </div>
                      <p className="text-[13px] font-semibold leading-relaxed mt-1 opacity-75">{proj.description}</p>
                      <p className="text-[12px] font-bold mt-1" style={{ color: MAROON }}>{proj.tech.join(" · ")}</p>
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
                    className="text-left p-3 flex items-start gap-2 transition-colors rounded"
                    style={{ border: `1.5px solid ${MAROON}30` }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = MAROON}
                    onMouseLeave={e => e.currentTarget.style.borderColor = `${MAROON}30`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-black leading-snug line-clamp-2" style={{ color: INK }}>{cert.name}</p>
                      <p className="text-[12px] font-bold mt-0.5" style={{ color: MAROON }}>{cert.issuer} · {cert.date}</p>
                    </div>
                    <FiEye size={14} className="shrink-0 mt-0.5" style={{ color: MAROON }} />
                  </button>
                ))}
              </div>

              {/* Print: simple list */}
              <div className="hidden print:flex flex-col gap-2">
                {realCertificates.map((cert) => (
                  <div key={cert.id} className="flex gap-3">
                    <Dot />
                    <div>
                      <p className="font-black text-[13px]" style={{ color: INK }}>{cert.name}</p>
                      <p className="text-[12px] font-bold" style={{ color: MAROON }}>{cert.issuer} · {cert.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* HONOURS & AWARDS */}
            <section>
              <SectionHeader>Honours &amp; Awards</SectionHeader>
              <div className="flex flex-col gap-5">
                {cvAchievements.map((ach) => (
                  <div key={ach.title} className="flex gap-3">
                    <Dot />
                    <div>
                      <p className="font-black text-[15px]" style={{ color: INK }}>{ach.title}</p>
                      <p className="text-[13px] font-semibold leading-relaxed mt-0.5 opacity-75">{ach.desc}</p>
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
