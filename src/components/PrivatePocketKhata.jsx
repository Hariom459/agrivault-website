import { useEffect, useState } from 'react';
import { Check, Download, Lock, RotateCcw, Shield } from 'lucide-react';

const STORAGE_KEY = 'agrivault_private_khata_v1';

const DEFAULT_NOTES = {
  ratings: {
    ux: 5,
    accounting: 5,
    offline: 5,
    insights: 4,
  },
  reviewerTag: '',
  verdict: 'ready',
  liked: '',
  ideas: '',
  savedAt: null,
};

const RATING_CATEGORIES = [
  {
    key: 'ux',
    en: 'Ease of Replacing Paper Mandi Chits',
    hi: 'कागज़ी पर्चियों की जगह उपयोग में आसानी',
  },
  {
    key: 'accounting',
    en: 'Sale vs. Purchase Ledger Clarity',
    hi: 'बिक्री बनाम खरीद हिसाब की स्पष्टता',
  },
  {
    key: 'offline',
    en: 'Offline Speed & Multi-Account Privacy',
    hi: 'ऑफ़लाइन गति और अलग अकाउंट सुरक्षा',
  },
  {
    key: 'insights',
    en: 'Weather, MSP Rates & Health Score Utility',
    hi: 'मौसम, MSP भाव व हेल्थ स्कोर की उपयोगिता',
  },
];

export default function PrivatePocketKhata({ t, lang }) {
  const [notes, setNotes] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_NOTES, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage read errors.
    }
    return DEFAULT_NOTES;
  });

  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (!justSaved) return undefined;
    const timer = setTimeout(() => setJustSaved(false), 2600);
    return () => clearTimeout(timer);
  }, [justSaved]);

  const persistLocal = (nextNotes) => {
    const stamped = { ...nextNotes, savedAt: new Date().toISOString() };
    setNotes(stamped);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stamped));
      setJustSaved(true);
    } catch {
      // Ignore storage write errors.
    }
  };

  const setRating = (key, stars) => {
    setNotes((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [key]: stars },
    }));
  };

  const exportMarkdown = () => {
    const avg = (
      Object.values(notes.ratings).reduce((a, b) => a + b, 0) / 4
    ).toFixed(1);
    const md = [
      '# My Private AgriVault Evaluation Notes',
      '',
      `- **Personal Tag / Device**: ${notes.reviewerTag || 'Self / Local Browser'}`,
      `- **Overall Impression**: ${notes.verdict}`,
      `- **Average Self Score**: ${avg} / 5.0`,
      `- **Saved At**: ${notes.savedAt || new Date().toISOString()}`,
      '',
      '## Criteria Ratings',
      ...RATING_CATEGORIES.map((cat) => `- ${cat.en}: ${notes.ratings[cat.key]} / 5`),
      '',
      '## What Worked Best For Me',
      notes.liked.trim() || '_No notes added yet._',
      '',
      '## Ideas or Follow-Ups For Myself',
      notes.ideas.trim() || '_No notes added yet._',
      '',
      '> Kept strictly private on my own device — generated locally from AgriVault Showcase.',
      '',
    ].join('\n');

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-agrivault-private-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetNotes = () => {
    setNotes(DEFAULT_NOTES);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore errors.
    }
  };

  const avgScore = (
    Object.values(notes.ratings).reduce((sum, val) => sum + val, 0) / 4
  ).toFixed(1);

  return (
    <section id="private-review" className="folio-band">
      <div className="sheet-wrap">
        <div className="folio-head">
          <span className="folio-code">NOTEBOOK 06</span>
          <h2>{t.revTitle}</h2>
          <p className="folio-caption">{t.revDesc}</p>
        </div>

        <div className="marginalia-grid">
          <aside className="privacy-manifest-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f4b46c', marginBottom: 12 }}>
              <Lock size={18} />
              <strong className="mono" style={{ fontSize: '0.78rem' }}>LOCAL BROWSER SEAL</strong>
            </div>

            <p style={{ margin: '0 0 18px', fontSize: '0.89rem', color: '#d0e0d5' }}>
              {t.revBanner}
            </p>

            <div style={{ borderTop: '1px dashed rgba(255,255,255,0.22)', paddingTop: 14 }}>
              <span className="mono" style={{ fontSize: '0.72rem', color: '#b4c9bc', display: 'block' }}>
                {lang === 'hi' ? 'निजी औसत स्कोर' : 'PERSONAL AVERAGE'}
              </span>
              <strong className="mono" style={{ fontSize: '2.1rem', color: '#f4b46c' }}>
                {avgScore} / 5.0
              </strong>
            </div>

            {notes.savedAt && (
              <div className="mono" style={{ marginTop: 12, fontSize: '0.73rem', color: '#a8bfb0' }}>
                <Shield size={13} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />
                {new Date(notes.savedAt).toLocaleString()}
              </div>
            )}
          </aside>

          <div className="spiral-pad">
            <div className="rating-strip">
              {RATING_CATEGORIES.map((cat) => (
                <div key={cat.key} className="rating-item">
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 4 }}>
                    {lang === 'hi' ? cat.hi : cat.en}
                  </div>
                  <div>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`star-btn ${notes.ratings[cat.key] >= star ? 'on' : ''}`}
                        onClick={() => setRating(cat.key, star)}
                        aria-label={`${star} stars for ${cat.en}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="ruler-inputs" style={{ marginBottom: 16 }}>
              <div className="lined-field">
                <label htmlFor="pk-tag">
                  {lang === 'hi' ? 'फ़ोन या खुद के लिए पहचान' : 'Your Device / Personal Tag'}
                </label>
                <input
                  id="pk-tag"
                  type="text"
                  placeholder={lang === 'hi' ? 'उदा. मेरा फ़ोन / टेस्ट नोट्स' : 'e.g. My Android Phone / Yard Notes'}
                  value={notes.reviewerTag}
                  onChange={(e) => setNotes((prev) => ({ ...prev, reviewerTag: e.target.value }))}
                />
              </div>

              <div className="lined-field">
                <label htmlFor="pk-verdict">
                  {lang === 'hi' ? 'आपका निजी निष्कर्ष' : 'Personal Verdict'}
                </label>
                <select
                  id="pk-verdict"
                  value={notes.verdict}
                  onChange={(e) => setNotes((prev) => ({ ...prev, verdict: e.target.value }))}
                >
                  <option value="ready">
                    {lang === 'hi' ? 'दैनिक मंडी उपयोग के लिए तैयार' : 'Ready for Daily Mandi Yard Use'}
                  </option>
                  <option value="promising">
                    {lang === 'hi' ? 'मज़बूत आधार — अतिरिक्त सुधार' : 'Strong Core — Extra Customization Wanted'}
                  </option>
                  <option value="testing">
                    {lang === 'hi' ? 'अभी फ़ोन पर परीक्षण जारी है' : 'Still Testing on My Android Device'}
                  </option>
                </select>
              </div>

              <div className="lined-field">
                <label htmlFor="pk-liked">
                  {lang === 'hi' ? 'सबसे अच्छा क्या लगा?' : 'What stood out most?'}
                </label>
                <textarea
                  id="pk-liked"
                  rows={3}
                  placeholder={lang === 'hi' ? 'केवल आपके ब्राउज़र में सुरक्षित...' : 'Stays strictly inside your own browser...'}
                  value={notes.liked}
                  onChange={(e) => setNotes((prev) => ({ ...prev, liked: e.target.value }))}
                />
              </div>

              <div className="lined-field">
                <label htmlFor="pk-ideas">
                  {lang === 'hi' ? 'भविष्य के विचार / यादें' : 'Private Follow-Up Ideas'}
                </label>
                <textarea
                  id="pk-ideas"
                  rows={3}
                  placeholder={lang === 'hi' ? 'कोई विचार जो आप नोट करना चाहते हैं...' : 'Any idea or note to keep with yourself...'}
                  value={notes.ideas}
                  onChange={(e) => setNotes((prev) => ({ ...prev, ideas: e.target.value }))}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="stamp-btn primary"
                onClick={() => persistLocal(notes)}
              >
                {justSaved ? <Check size={16} /> : <Lock size={16} />}
                {justSaved
                  ? lang === 'hi'
                    ? 'ब्राउज़र में सहेजा गया'
                    : 'Saved Locally in Browser'
                  : t.revSave}
              </button>

              <button type="button" className="stamp-btn amber" onClick={exportMarkdown}>
                <Download size={16} />
                {t.revDownload}
              </button>

              <button type="button" className="stamp-btn" onClick={resetNotes}>
                <RotateCcw size={15} />
                {t.revClear}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
