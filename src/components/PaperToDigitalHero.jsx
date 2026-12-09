import React, { useState } from 'react';
import { ArrowDownToLine, Film, CheckCircle2, FileWarning, Sprout } from 'lucide-react';

export default function PaperToDigitalHero({ t, lang }) {
  const [viewMode, setViewMode] = useState('app');
  const isDigitized = viewMode === 'app';
  const items = isDigitized ? t.morphItemsApp : t.morphItemsPaper;

  return (
    <section id="overview" className="hero-broadsheet">
      <div className="sheet-wrap">
        <div className="dispatch-bar">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Sprout size={15} color="var(--wheat-deep)" />
            {t.ribbonLeft}
          </span>
          <span>{t.ribbonRight}</span>
        </div>

        {/* Open 2-Column Hero Split */}
        <div className="hero-open-split">
          <div className="hero-copy-col">
            <span className="hero-kicker mono">
              FOL. 01 · {t.kickerStamp}
            </span>

            <h1 className="hero-mega-title display-font">
              {t.heroTitlePre}
              <span className="italic-accent">{t.heroTitleEm}</span>
              {t.heroTitlePost}
            </h1>

            <p className="hero-open-lead">{t.heroLead}</p>

            <div className="hero-cta-row">
              <a href="#download" className="stamp-btn primary">
                <ArrowDownToLine size={17} />
                <span>{t.heroPrimaryCta}</span>
              </a>
              <a href="#workflow-video" className="stamp-btn amber">
                <Film size={17} />
                <span>{t.heroSecondaryCta}</span>
              </a>
            </div>
          </div>

          <div className="hero-visual-col">
            <figure className="courtyard-plate" style={{ margin: 0 }}>
              <img
                src="./assets/mandi-green.jpg"
                alt="Indian grain mandi yard shifting paper registers into AgriVault software"
              />
              <figcaption className="plate-caption">
                <span>PLATE 01 · MANDI DESK</span>
                <span></span>
              </figcaption>
            </figure>

            <div className="hero-stamp-float">
              <img src="./assets/grain.png" alt="AgriVault verified emblem" />
              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>{t.sealTitle}</strong>
                <span className="mono" style={{ fontSize: '0.71rem', color: 'var(--ink-muted)' }}>
                  {t.sealSub}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Breathable Horizontal Comparison Strip */}
        <div className="diff-strip-wrap">
          <div className="diff-strip-head">
            <strong
              style={{
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              {isDigitized ? (
                <CheckCircle2 size={17} color="var(--sage)" />
              ) : (
                <FileWarning size={17} color="var(--ledger-red)" />
              )}
              {isDigitized ? t.morphAppTitle : t.morphPaperTitle}
            </strong>

            <div className="tab-pair" role="tablist" aria-label="Paper vs App ledger">
              <button
                type="button"
                className={!isDigitized ? 'on' : ''}
                onClick={() => setViewMode('paper')}
              >
                {t.morphPaperTab}
              </button>
              <button
                type="button"
                className={isDigitized ? 'on' : ''}
                onClick={() => setViewMode('app')}
              >
                {t.morphAppTab}
              </button>
            </div>
          </div>

          <div className="diff-strip-grid">
            {items.map(([label, desc]) => (
              <div className="diff-tile" key={label}>
                <small className="mono">{label}</small>
                <strong>{desc}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
