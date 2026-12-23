import React, { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Publications from './components/Publications';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Training from './components/Training';
import Leadership from './components/Leadership';
import References from './components/References';
import Contact from './components/Contact';
import cvData from './data/cvData.json';

const NAV_ITEMS = [
  { id: 'publications', label: 'Publications', num: '01' },
  { id: 'experience', label: 'Experience', num: '02' },
  { id: 'education', label: 'Education', num: '03' },
  { id: 'projects', label: 'Projects', num: '04' },
  { id: 'skills', label: 'Skills', num: '05' },
  { id: 'achievements', label: 'Honors', num: '06' },
  { id: 'contact', label: 'Contact', num: '07' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container">
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#hero" className="brand-mark" onClick={closeMenu}>
              Nadia Sultana<span>.</span>
            </a>

            <ul className="desktop-nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={`${import.meta.env.BASE_URL}assets/Nadia_Sultana_CV.pdf`}
              download="Nadia_Sultana_CV.pdf"
              className="nav-cv-btn"
              aria-label="Download Curriculum Vitae PDF"
            >
              <Download size={13} />
              <span>CV</span>
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>

        {menuOpen && (
          <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation menu">
            <ul className="mobile-drawer-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                    onClick={closeMenu}
                  >
                    <span>{item.label}</span>
                    <span className="mobile-drawer-index">{item.num}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`${import.meta.env.BASE_URL}assets/Nadia_Sultana_CV.pdf`}
              download="Nadia_Sultana_CV.pdf"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={closeMenu}
            >
              <Download size={16} />
              <span>Download Updated CV</span>
            </a>
          </div>
        )}
      </header>

      <main id="main-content">
        <Hero
          data={cvData.personal}
          interests={cvData.researchInterests}
          publications={cvData.publications}
        />
        <Philosophy />
        <Publications data={cvData.publications} />
        <Experience data={cvData.experience} />
        <Education data={cvData.education} />
        <Projects data={cvData.projects} />
        <Skills data={cvData.skillGroups} />
        <Achievements
          featured={cvData.featuredHonors}
          archive={cvData.achievements}
        />
        <Training data={cvData.training} />
        <Leadership data={cvData.leadership} />
        <References data={cvData.references} />
      </main>

      <Contact personal={cvData.personal} />
    </>
  );
}

export default App;
