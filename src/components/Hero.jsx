import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Library,
  UserCircle,
} from 'lucide-react';

export default function Hero({ data, interests, publications }) {
  const journalCount = publications?.journals?.length || 0;
  const confCount = publications?.conferences?.length || 0;
  const totalPubs = journalCount + confCount;
  const latestPaper = publications?.journals?.find((p) => p.year.includes('Dec 2026')) || publications?.journals?.[0];

  const ledger = [
    {
      value: String(totalPubs).padStart(2, '0'),
      label: 'Published Papers',
      sub: `${journalCount} Q1 Journals · ${confCount} Conferences`,
    },
    {
      value: '15+',
      label: 'Platforms Shipped',
      sub: '10+ National E-Gov Systems',
    },
  ];

  const socials = [
    { label: 'GitHub', href: data.github, icon: <Github size={15} /> },
    { label: 'LinkedIn', href: data.linkedin, icon: <Linkedin size={15} /> },
    { label: 'Scholar', href: data.scholar, icon: <GraduationCap size={15} /> },
    { label: 'ResearchGate', href: data.researchgate, icon: <Library size={15} /> },
    { label: 'ORCID', href: data.orcid, icon: <UserCircle size={15} /> },
    { label: 'Email', href: `mailto:${data.email}`, icon: <Mail size={15} />, isEmail: true },
  ];

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow">{data.roleTag}</div>
            <h1 className="hero-name">{data.name}</h1>
            <p className="hero-subtitle">{data.title}</p>
            <p className="hero-bio">{data.about}</p>

            <div className="hero-actions">
              <a
                href={`${import.meta.env.BASE_URL}assets/Nadia_Sultana_CV.pdf`}
                download="Nadia_Sultana_CV.pdf"
                className="btn btn-primary"
              >
                <Download size={17} />
                Download CV
              </a>
              <a href="#publications" className="hero-text-link">
                Explore publications
                <ArrowDownRight size={17} />
              </a>
            </div>

            <div className="hero-socials" aria-label="Academic and social links">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.isEmail ? undefined : '_blank'}
                  rel={s.isEmail ? undefined : 'noopener noreferrer'}
                  className="hero-social-link"
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Academic and career highlights"
          >
            <div className="hero-ledger">
              {ledger.map((item) => (
                <div className="hero-ledger-row" key={item.label}>
                  <div className="hero-ledger-value tabular">{item.value}</div>
                  <div className="hero-ledger-meta">
                    <div className="hero-ledger-label">{item.label}</div>
                    <div className="hero-ledger-sub">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {latestPaper && (
              <a href="#publications" className="hero-featured-link">
                <span>
                  <strong style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--highlight)', marginBottom: '0.2rem' }}>
                    Latest Q1 Publication · {latestPaper.year}
                  </strong>
                  {latestPaper.title}
                </span>
                <ArrowUpRight size={18} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              </a>
            )}
          </motion.aside>
        </div>

        {interests && interests.length > 0 && (
          <div className="interests-strip" aria-label="Research interests">
            <span className="interests-label">Research Interests</span>
            <ul className="interests-list">
              {interests.map((item, idx) => (
                <li className="interests-item" key={item}>
                  <span>{item}</span>
                  {idx < interests.length - 1 && <span className="interests-dot" aria-hidden="true" />}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
