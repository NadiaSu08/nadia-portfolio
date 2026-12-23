import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, Copy, Check, ArrowUpRight } from 'lucide-react';

export default function Contact({ personal }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const links = [
    { label: 'GitHub', url: personal.github },
    { label: 'LinkedIn', url: personal.linkedin },
    { label: 'Google Scholar', url: personal.scholar },
    { label: 'ResearchGate', url: personal.researchgate },
    { label: 'ORCID', url: personal.orcid },
  ].filter((l) => Boolean(l.url));

  return (
    <footer id="contact" className="band band-dark" role="contentinfo">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow eyebrow-dark">Get In Touch</span>
          <h2 className="contact-heading">
            Open to <em>PhD opportunities</em>, research collaborations &amp; UX engineering roles.
          </h2>
          <p className="contact-sub">
            Whether you want to discuss explainable healthcare AI, human-centered system design, or an academic collaboration, feel free to reach out directly.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${personal.email}`} className="btn btn-light">
              <Mail size={17} />
              <span>{personal.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn btn-ghost-dark"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={16} />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`${import.meta.env.BASE_URL}assets/Nadia_Sultana_CV.pdf`}
              download="Nadia_Sultana_CV.pdf"
              className="btn btn-ghost-dark"
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </div>

          <div className="footer-bottom">
            <div className="footer-links" aria-label="External academic and professional profiles">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
            <p className="footer-credit">© {new Date().getFullYear()} {personal.name}</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
