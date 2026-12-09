import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

const RELEASES_FALLBACK = 'https://github.com/Hariom459/agrivault/releases/latest';
const IOS_DOCS_URL = 'https://github.com/Hariom459/agrivault/blob/main/docs/DEPLOYMENT.md';

const FEATURED_BUILD = {
  id: 'arm64',
  file: 'downloads/app-arm64-v8a-release.apk',
  filename: 'app-arm64-v8a-release.apk',
  size: '23.5 MB',
  en: {
    badge: 'RECOMMENDED · MODERN ANDROID PHONES',
    title: 'Android ARM64 Release APK (arm64-v8a)',
    desc: 'Built for 95%+ of Android phones (Android 8+). Complete AgriVault ledger, Market Insights, Offline Sync & PDF/Excel exports in half the size.',
    cta: 'Download ARM64 APK (23.5 MB)',
  },
  hi: {
    badge: 'अनुशंसित · आधुनिक एंड्रॉइड फ़ोन',
    title: 'Android ARM64 रिलीज़ APK (arm64-v8a)',
    desc: 'लगभग सभी आधुनिक एंड्रॉइड फ़ोन (Android 8+) के लिए सर्वोत्तम। पूरी सुविधाएँ, कम डाउनलोड आकार।',
    cta: 'ARM64 APK डाउनलोड करें (23.5 MB)',
  },
};

const OTHER_BUILDS = [
  {
    id: 'universal',
    file: 'downloads/app-release.apk',
    filename: 'app-release.apk',
    size: '59.9 MB',
    badgeClass: 'tag tag-wheat',
    en: {
      badge: 'ALL DEVICES',
      title: 'Universal Android APK (Fat Build)',
      desc: 'Bundles ARM64, ARMv7, and x86_64 inside one APK for any handset.',
      cta: 'Download Universal',
    },
    hi: {
      badge: 'सभी उपकरण',
      title: 'यूनिवर्सल एंड्रॉइड APK',
      desc: 'एक ही फ़ाइल में ARM64, ARMv7 और x86_64 शामिल।',
      cta: 'Universal डाउनलोड',
    },
  },
  {
    id: 'armv7',
    file: 'downloads/app-armeabi-v7a-release.apk',
    filename: 'app-armeabi-v7a-release.apk',
    size: '21.3 MB',
    badgeClass: 'tag tag-blue',
    en: {
      badge: '32-BIT LEGACY',
      title: 'Android 32-bit (armeabi-v7a)',
      desc: 'Compact binary tuned for older budget 32-bit Android phones.',
      cta: 'Download ARMv7',
    },
    hi: {
      badge: '32-बिट पुराने फ़ोन',
      title: 'Android 32-bit (armeabi-v7a)',
      desc: 'पुराने या किफायती 32-बिट फ़ोन के लिए हल्का बिल्ड।',
      cta: 'ARMv7 डाउनलोड',
    },
  },
  {
    id: 'x86_64',
    file: 'downloads/app-x86_64-release.apk',
    filename: 'app-x86_64-release.apk',
    size: '24.7 MB',
    badgeClass: 'tag tag-blue',
    en: {
      badge: 'PC EMULATOR',
      title: 'Android x86_64 Build',
      desc: 'For desktop Android Studio emulators and x86_64 Chromebooks.',
      cta: 'Download x86_64',
    },
    hi: {
      badge: 'पीसी एमुलेटर',
      title: 'Android x86_64 बिल्ड',
      desc: 'डेस्कटॉप एमुलेटर और x86_64 Chromebook के लिए।',
      cta: 'x86_64 डाउनलोड',
    },
  },
];

export default function ApkGatePassHub({ t, lang }) {
  const [localApksAvailable, setLocalApksAvailable] = useState(true);

  useEffect(() => {
    if (window.location.protocol === 'file:') {
      return;
    }
    let active = true;
    fetch('downloads/app-arm64-v8a-release.apk', { method: 'HEAD' })
      .then((res) => {
        if (active) setLocalApksAvailable(res.ok);
      })
      .catch(() => {
        if (active) setLocalApksAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const installSteps =
    lang === 'hi'
      ? [
          ['01', 'APK चुनें', 'अपने फ़ोन के अनुसार ARM64 (23.5 MB) या Universal (59.9 MB) डाउनलोड करें।'],
          ['02', 'इंस्टॉल अनुमति', 'एंड्रॉइड पूछने पर "Install Unknown Apps" एक बार चालू करें।'],
          ['03', 'ऑफ़लाइन शुरू करें', 'अपना खाता बनाएं—आपका SQLite लेजर तुरंत अलग व सुरक्षित शुरू हो जाएगा।'],
        ]
      : [
          ['01', 'Pick & Download APK', 'Choose ARM64 (23.5 MB) for modern phones, or Universal (59.9 MB) for mixed devices.'],
          ['02', 'Allow App Sideload', 'Enable "Allow from this source" in Android Settings when prompted.'],
          ['03', 'Trade Offline Safely', 'Open AgriVault—each user receives an isolated local SQLite vault.'],
        ];

  const featCopy = FEATURED_BUILD[lang] || FEATURED_BUILD.en;
  const featHref = localApksAvailable ? FEATURED_BUILD.file : RELEASES_FALLBACK;

  return (
    <section id="download" className="folio-band tinted-sheet">
      <div className="sheet-wrap">
        <div className="folio-head">
          <span className="folio-code">MANIFEST 05</span>
          <h2>{t.dlTitle}</h2>
          <p className="folio-caption">{t.dlSub}</p>
        </div>

        {/* Express Gate Pass Banner */}
        <div className="featured-pass-row">
          <div>
            <span className="mono" style={{ fontSize: '0.72rem', color: '#f4b46c', fontWeight: 700 }}>
              {featCopy.badge}
            </span>
            <h3 className="display-font" style={{ margin: '6px 0 8px', fontSize: '1.42rem' }}>
              {featCopy.title}
            </h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: '#c8d9ce' }}>
              {featCopy.desc}
            </p>
            <code className="mono" style={{ fontSize: '0.76rem', color: '#f4b46c' }}>
              {FEATURED_BUILD.filename} · {FEATURED_BUILD.size}
            </code>
          </div>

          <a
            href={featHref}
            download={localApksAvailable ? FEATURED_BUILD.filename : undefined}
            target={localApksAvailable ? undefined : '_blank'}
            rel={localApksAvailable ? undefined : 'noreferrer'}
            className="stamp-btn amber"
            style={{ width: '100%', padding: '14px 18px' }}
          >
            {localApksAvailable ? <Download size={18} /> : <ExternalLink size={18} />}
            {localApksAvailable
              ? featCopy.cta
              : lang === 'hi'
                ? 'GitHub Releases से डाउनलोड करें'
                : 'Open GitHub Releases'}
          </a>
        </div>

        {/* Dispatch Manifest Table for Alternative Architectures */}
        <div className="manifest-table">
          {OTHER_BUILDS.map((build) => {
            const copy = build[lang] || build.en;
            const href = localApksAvailable ? build.file : RELEASES_FALLBACK;
            return (
              <div className="manifest-row" key={build.id}>
                <div>
                  <span className={build.badgeClass} style={{ display: 'inline-block', marginBottom: 4 }}>
                    {copy.badge}
                  </span>
                  <strong style={{ display: 'block', fontSize: '0.98rem' }}>{copy.title}</strong>
                </div>

                <span className="mono" style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                  {build.size}
                </span>

                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  <div>{copy.desc}</div>
                  <code className="mono" style={{ fontSize: '0.73rem', color: 'var(--ink-soft)' }}>
                    {build.filename}
                  </code>
                </div>

                <a
                  href={href}
                  download={localApksAvailable ? build.filename : undefined}
                  target={localApksAvailable ? undefined : '_blank'}
                  rel={localApksAvailable ? undefined : 'noreferrer'}
                  className="stamp-btn sm"
                  style={{ width: '100%' }}
                >
                  {localApksAvailable ? <Download size={15} /> : <ExternalLink size={15} />}
                  {copy.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* 3-Step Wire Strip */}
        <div className="install-wire-strip">
          {installSteps.map(([num, heading, body]) => (
            <div className="install-wire-cell" key={num}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className="folio-code" style={{ fontSize: '0.7rem' }}>{num}</span>
                <strong style={{ fontSize: '0.92rem' }}>{heading}</strong>
              </div>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--ink-muted)' }}>{body}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 14,
            padding: '12px 16px',
            border: '1px solid var(--border-strong)',
            background: 'var(--paper-card)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: '0.84rem',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={16} color="var(--sage)" />
            {lang === 'hi'
              ? 'Apple iOS (.ipa) बिल्ड के लिए macOS व Xcode आवश्यक है (Flutter कोड तैयार है)।'
              : 'Need Apple iOS (.ipa)? The Flutter source is iOS-ready and builds cleanly on macOS with Xcode.'}
          </span>
          <a href={IOS_DOCS_URL} target="_blank" rel="noreferrer" className="stamp-btn sm">
            <Smartphone size={14} />
            {lang === 'hi' ? 'बिल्ड गाइड' : 'Build Guide'}
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
