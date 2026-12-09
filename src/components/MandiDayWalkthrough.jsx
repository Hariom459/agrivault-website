import React, { useState } from 'react';
import { MonitorSmartphone, Camera } from 'lucide-react';

const STORY_STEPS = {
  en: [
    {
      time: '08:30 AM',
      title: 'Gate Intake — Cleaning Work',
      fieldImage: './assets/hero-mandi.jpg',
      appImage: './assets/shot-home.png',
      heading: 'Cleaning Work & Extra Yard Charges',
      body: 'Log Raw Quantity × Rate/Qtl alongside PP Bags and Medicine Balls in seconds. Every customer is tracked in one unified People Ledger.',
      metrics: [
        ['Mode', 'Cleaning & Packaging'],
        ['Extras Tracked', 'PP Bags · Medicine Balls'],
        ['People Khata', 'Single Party Across All Work'],
        ['Payment Rule', 'Cash/Online → Paid · Credit → Due'],
      ],
    },
    {
      time: '12:15 PM',
      title: 'Mandi Trade — Sale vs. Purchase',
      fieldImage: './assets/app-showcase.jpg',
      appImage: './assets/shot-trade.png',
      heading: 'Sale (Cash In) Separate From Purchase (Cash Out)',
      body: 'Grain purchases build Total Payable and "To Pay" dues without inflating Sales Revenue—keeping daily profit honest.',
      metrics: [
        ['Sale Direction', 'Cash In · Receivable Due'],
        ['Purchase Direction', 'Cash Out · Payable Due'],
        ['Party Segments', 'All · Grain Trade · Cleaning'],
        ['Language Support', 'Live English / हिन्दी Toggle'],
      ],
    },
    {
      time: '04:00 PM',
      title: 'Zero-Signal Vault & Party Split',
      fieldImage: './assets/feature-workflow.jpg',
      appImage: './assets/shot-party.png',
      heading: 'Isolated SQLite Vault & Unified Party Card',
      body: 'Each Firebase account runs inside its own agrivault_<uid>.db file offline and switches between Grain Trade & Cleaning segments inside a single party card.',
      metrics: [
        ['Local Vault', 'agrivault_<uid>.db (v12)'],
        ['Sync States', 'Saved Locally → Syncing → Synced'],
        ['Payment Audit', 'Append-only payment_events'],
        ['Receipts', '1-Tap Clean PNG Voucher'],
      ],
    },
    {
      time: '07:30 PM',
      title: 'Weather, MSP & CA Audits',
      fieldImage: './assets/mandi-green.jpg',
      appImage: './assets/shot-insights.png',
      heading: 'Harvest Outlook + Verified PDF & Excel',
      body: 'Check 7-day Open-Meteo forecasts, India MSP benchmarks, 0–100 Party Health scores, and verified PDF / 3-sheet XLSX audits.',
      metrics: [
        ['Weather & Soil', 'Open-Meteo 7d (6 Indian Hubs)'],
        ['Market Benchmarks', 'Wheat, Paddy, Bajra, Tur MSP'],
        ['Health Score', '40% Pay · 30% Vol · 20% Freq · 10% Age'],
        ['Export Audit', 'Summary · Txns · Payment Ledger'],
      ],
    },
  ],
  hi: [
    {
      time: 'सुबह 08:30',
      title: 'गेट एंट्री — सफाई व पैकिंग',
      fieldImage: './assets/hero-mandi.jpg',
      appImage: './assets/shot-home.png',
      heading: 'अतिरिक्त यार्ड शुल्क सहित सफाई प्रविष्टि',
      body: 'कागज़ की पर्ची पर बोरे, दवाई गोली और सफाई शुल्क लिखने के बजाय कच्ची मात्रा × दर/क्विंटल + पीपी बोरे + दवाई तुरंत दर्ज करें। किसान ABC एक ही एकीकृत खाता बही में जुड़ जाते हैं।',
      metrics: [
        ['मोड', 'सफाई व पैकिंग कार्य'],
        ['अतिरिक्त शुल्क', 'पीपी बोरे · दवाई गोली'],
        ['व्यक्ति बही', 'सभी कार्यों के लिए एक खाता'],
        ['भुगतान नियम', 'नकद → पूर्ण · उधार → बाकी'],
      ],
    },
    {
      time: 'दोपहर 12:15',
      title: 'मंडी व्यापार — बिक्री बनाम खरीद',
      fieldImage: './assets/app-showcase.jpg',
      appImage: './assets/shot-trade.png',
      heading: 'बिक्री (आवक) और खरीद (जावक) कभी नहीं मिलते',
      body: 'किसानों से अनाज खरीदें तो ऐप उसे "कुल देय" मानकर खरीद व देने-बाकी में रखता है। मिलों को बेचें तो वह बिक्री आय व "लेने-बाकी" में जुड़ता है।',
      metrics: [
        ['बिक्री दिशा', 'पैसा आएगा · प्राप्य बाकी'],
        ['खरीद दिशा', 'पैसा जाएगा · देय बाकी'],
        ['बही टैब', 'सभी · अनाज व्यापार · सफाई'],
        ['भाषा सुविधा', 'तुरंत हिन्दी / English टॉगल'],
      ],
    },
    {
      time: 'शाम 04:00',
      title: 'निजी SQLite वॉल्ट व एकीकृत बही',
      fieldImage: './assets/feature-workflow.jpg',
      appImage: './assets/shot-party.png',
      heading: 'प्रति-यूज़र डेटा अलगाव व ग्राहक बही',
      body: 'हर खाता अपने अलग agrivault_<uid>.db में चलता है। बिना नेटवर्क डेटा तुरंत सेव होता है, और एक ही पार्टी कार्ड में अनाज व्यापार व सफाई दोनों अलग-अलग दिखते हैं।',
      metrics: [
        ['लोकल वॉल्ट', 'agrivault_<uid>.db (v12)'],
        ['सिंक चरण', 'लोकल सेव → सिंक जारी → सिंक हो गया'],
        ['भुगतान लेजर', 'अपरिवर्तनीय payment_events'],
        ['रसीद शेयर', 'साफ़ PNG रसीद / वाउचर'],
      ],
    },
    {
      time: 'शाम 07:30',
      title: 'मौसम अनुमान, MSP व ऑडिट',
      fieldImage: './assets/mandi-green.jpg',
      appImage: './assets/shot-insights.png',
      heading: 'सही मंडी निर्णय + सत्यापित PDF व Excel',
      body: 'नागपुर, इंदौर, करनाल आदि के 7-दिवसीय मौसम व सरकारी MSP/DGFT नीतियाँ देखें, 0–100 ग्राहक स्वास्थ्य स्कोर जांचें और PASS ऑडिट वाली PDF/Excel रिपोर्ट भेजें।',
      metrics: [
        ['मौसम व मिट्टी', 'Open-Meteo 7-दिन (6 केंद्र)'],
        ['सरकारी भाव', 'गेहूँ, धान, बाजरा, तुअर MSP'],
        ['स्वास्थ्य स्कोर', '40% भुगतान · 30% मात्रा · 20% आवृत्ति · 10% अवधि'],
        ['एक्सपोर्ट ऑडिट', 'Summary · Txns · Payment Ledger'],
      ],
    },
  ],
};

export default function MandiDayWalkthrough({ t, lang }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [photoMode, setPhotoMode] = useState('app'); // 'app' real Android shot | 'field' illustration
  const steps = STORY_STEPS[lang] || STORY_STEPS.en;
  const active = steps[activeIdx] || steps[0];

  const imgSrc = photoMode === 'app' ? active.appImage : active.fieldImage;

  return (
    <section id="how-it-works" className="folio-band tinted-sheet">
      <div className="sheet-wrap">
        <div className="folio-head">
          <span className="folio-code">SHEET 03</span>
          <h2>{t.dayTitle}</h2>
          <p className="folio-caption">{t.daySub}</p>
        </div>

        {/* Clipped Ledger Folder Tabs */}
        <div className="folder-tabs" role="tablist" aria-label="Mandi daily stages">
          {steps.map((step, idx) => (
            <button
              key={step.time}
              type="button"
              className={`folder-tab ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="mono" style={{ marginRight: 7, color: 'var(--forest-mid)' }}>
                {step.time}
              </span>
              {step.title}
            </button>
          ))}
        </div>

        {/* Open 2-Page Folio Spread */}
        <div className="ledger-spread">
          <div className="spread-left">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--ink-soft)' }}>
                {photoMode === 'app'
                  ? lang === 'hi'
                    ? 'असली एंड्रॉइड ऐप स्क्रीन'
                    : 'LIVE PIXEL 5 SCREENSHOT'
                  : lang === 'hi'
                    ? 'मंडी फील्ड दृश्य'
                    : 'MANDI FIELD PLATE'}
              </span>

              <div className="tab-pair">
                <button
                  type="button"
                  className={photoMode === 'app' ? 'on' : ''}
                  onClick={() => setPhotoMode('app')}
                >
                  <MonitorSmartphone size={12} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  {lang === 'hi' ? 'ऐप स्क्रीन' : 'App Screen'}
                </button>
                <button
                  type="button"
                  className={photoMode === 'field' ? 'on' : ''}
                  onClick={() => setPhotoMode('field')}
                >
                  <Camera size={12} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  {lang === 'hi' ? 'मंडी दृश्य' : 'Field View'}
                </button>
              </div>
            </div>

            <img
              src={imgSrc}
              alt={active.heading}
              style={{
                objectFit: photoMode === 'app' ? 'contain' : 'cover',
                background: photoMode === 'app' ? '#0e2b1c' : 'transparent',
                maxHeight: '380px',
              }}
            />
          </div>

          <div className="spread-right">
            <div>
              <span
                className="mono"
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: 'var(--forest-mid)',
                }}
              >
                {active.time} · STAGE 0{activeIdx + 1}
              </span>
              <h3 className="display-font" style={{ margin: '6px 0 12px', fontSize: '1.5rem' }}>
                {active.heading}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.96rem' }}>
                {active.body}
              </p>
            </div>

            <div className="spec-matrix">
              {active.metrics.map(([k, v]) => (
                <div className="spec-cell" key={k}>
                  <small>{k}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
