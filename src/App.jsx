import { useEffect, useState } from 'react';
import { Download, Languages, Moon, Sun } from 'lucide-react';
import { TRANSLATIONS } from './data/translations.js';
import PaperToDigitalHero from './components/PaperToDigitalHero.jsx';
import MandiDayWalkthrough from './components/MandiDayWalkthrough.jsx';
import WorkflowCinemaPlayer from './components/WorkflowCinemaPlayer.jsx';
import MandiTallyDesk from './components/MandiTallyDesk.jsx';
import ApkGatePassHub from './components/ApkGatePassHub.jsx';
import PrivatePocketKhata from './components/PrivatePocketKhata.jsx';

const THEME_STORAGE_KEY = 'agrivault_site_theme';
const LANG_STORAGE_KEY = 'agrivault_site_lang';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'hi' || saved === 'en') return saved;
    } catch {
      // Ignore storage access errors.
    }
    return 'en';
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access errors.
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors.
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors.
    }
  }, [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const railLinks = [
    { href: '#overview', num: '01', label: t.navOverview },
    { href: '#workflow-video', num: '02', label: t.navVideo },
    { href: '#how-it-works', num: '03', label: t.navDay },
    { href: '#tally', num: '04', label: t.navTally },
    { href: '#download', num: '05', label: t.navDownload },
    { href: '#private-review', num: '06', label: t.navPrivate },
  ];

  return (
    <div className="broadsheet-shell">
      {/* Left Architectural Index Rail (Desktop) */}
      <aside className="folio-rail" aria-label="Section folio index">
        <a href="#overview" className="rail-brand" title="AgriVault">
          <img src="./assets/logo.png" alt="AgriVault logo" />
          <span className="rail-word">AV·26</span>
        </a>

        <nav className="rail-index" aria-label="Folio jump index">
          {railLinks.map((item) => (
            <a key={item.href} href={item.href} className="rail-link" title={item.label}>
              <span className="rail-num">{item.num}</span>
              <span style={{ textAlign: 'center', lineHeight: 1.15 }}>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="rail-tools">
          <button
            type="button"
            className="rail-switch"
            onClick={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
            title="Switch English / Hindi"
          >
            <Languages size={13} />
            <span>{lang === 'en' ? 'HI' : 'EN'}</span>
          </button>

          <button
            type="button"
            className="rail-switch"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            title="Switch Light / Night Mandi mode"
            aria-label="Toggle Light / Night Mandi theme"
          >
            {theme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
            <span>{theme === 'light' ? 'DARK' : 'DAY'}</span>
          </button>

          <a href="#download" className="rail-switch" style={{ background: '#d88e38', color: '#0e2b1c', borderColor: '#f4b46c' }}>
            <Download size={13} />
            <span>APK</span>
          </a>
        </div>
      </aside>

      <div className="main-sheet">
        {/* Compact Sticky Strip for Mobile / Narrow Viewports */}
        <header className="mobile-masthead">
          <div className="mobile-masthead-top">
            <a href="#overview" style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
              <img
                src="./assets/logo.png"
                alt="AgriVault"
                style={{ width: 32, height: 32, borderRadius: 5, background: '#f9f6ee' }}
              />
              <div>
                <strong style={{ display: 'block', lineHeight: 1.05 }}>AgriVault</strong>
                <span className="mono" style={{ fontSize: '0.67rem', color: '#f4b46c' }}>
                  {t.brandSub}
                </span>
              </div>
            </a>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="rail-switch"
                style={{ width: 'auto', padding: '5px 9px' }}
                onClick={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
              >
                {lang === 'en' ? 'हिन्दी' : 'EN'}
              </button>
              <button
                type="button"
                className="rail-switch"
                style={{ width: 'auto', padding: '5px 8px' }}
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
              </button>
            </div>
          </div>

          <nav className="mobile-nav-strip" aria-label="Mobile sections">
            {railLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.num}·{item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Notice Placement Shift: Hero -> Actual App Video Booth -> Day Folio -> Weighbridge Tally -> APK Manifest -> Private Notebook */}
        <main>
          <PaperToDigitalHero t={t} lang={lang} />
          <WorkflowCinemaPlayer t={t} lang={lang} />
          <MandiDayWalkthrough t={t} lang={lang} />
          <MandiTallyDesk t={t} lang={lang} />
          <ApkGatePassHub t={t} lang={lang} />
          <PrivatePocketKhata t={t} lang={lang} />
        </main>

        <footer className="colophon-footer">
          <div className="sheet-wrap footer-flex">
            <div>
              <strong style={{ display: 'block', fontSize: '0.98rem', marginBottom: 4 }}>
                AgriVault · Krishi Upaj Mandi Digital Broadsheet
              </strong>
              <span>
                Created by <strong>Hariom Pareek</strong> (
                <a
                  href="https://github.com/Hariom459"
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  @Hariom459
                </a>
                ) · Apache-2.0 License with attribution (
                <a
                  href="https://github.com/Hariom459/agrivault/blob/main/NOTICE"
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  NOTICE
                </a>
                ).
              </span>
            </div>

            <nav className="footer-links" aria-label="Footer links">
              <a href="https://github.com/Hariom459/agrivault" target="_blank" rel="noreferrer">
                GITHUB REPO
              </a>
              <a href="https://github.com/Hariom459/agrivault/releases" target="_blank" rel="noreferrer">
                APK RELEASES
              </a>
              <a href="https://github.com/Hariom459/agrivault/blob/main/LICENSE" target="_blank" rel="noreferrer">
                APACHE-2.0
              </a>
              <a href="https://github.com/Hariom459/agrivault/blob/main/docs/CITATIONS.md" target="_blank" rel="noreferrer">
                CITATIONS
              </a>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
}
