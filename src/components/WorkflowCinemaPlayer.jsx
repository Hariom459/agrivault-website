import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Zap, Video, Download, Smartphone, Layers } from 'lucide-react';

const TOTAL_MS = 48000;

const APP_VIDEO_CUES = [
  {
    seekSec: 0,
    timeLabel: '00:00',
    enTitle: 'Splash → Home Dashboard',
    hiTitle: 'स्प्लैश → होम डैशबोर्ड',
    enDesc: 'Monthly revenue, purchases, net cash & dues at a glance.',
    hiDesc: 'मासिक बिक्री, खरीद, शुद्ध शेष और बकाया तुरंत देखें।',
  },
  {
    seekSec: 5,
    timeLabel: '00:05',
    enTitle: 'Grain Refresh Loader & Activity',
    hiTitle: 'घूमता अनाज लोडर व हाल की प्रविष्टि',
    enDesc: 'Pull down for grain rotation & instant Recent Activity update.',
    hiDesc: 'नीचे खींचने पर अनाज लोडर व हालिया गतिविधियाँ रिफ्रेश।',
  },
  {
    seekSec: 10,
    timeLabel: '00:10',
    enTitle: 'Grain Trade: Sale vs Purchase',
    hiTitle: 'अनाज व्यापार: बिक्री बनाम खरीद',
    enDesc: 'Separate Cash In / Receivable from Cash Out / Payable.',
    hiDesc: 'आवक/लेनदारी व जावक/देनदारी का बिल्कुल अलग हिसाब।',
  },
  {
    seekSec: 15,
    timeLabel: '00:15',
    enTitle: 'History Search & Filters',
    hiTitle: 'इतिहास और मल्टी-फ़िल्टर खोज',
    enDesc: 'Filter by grain type, trade vs cleaning, and status.',
    hiDesc: 'अनाज, व्यापार/सफाई और भुगतान स्थिति से खोजें।',
  },
  {
    seekSec: 19,
    timeLabel: '00:19',
    enTitle: 'Unified Party Khata',
    hiTitle: 'एकीकृत व्यक्ति बहीखाता',
    enDesc: 'All / Grain Trade / Cleaning tabs + Health Score in one card.',
    hiDesc: 'एक ही पार्टी में व्यापार व सफाई टैब + स्वास्थ्य स्कोर।',
  },
  {
    seekSec: 25,
    timeLabel: '00:25',
    enTitle: '7-Day Weather & India MSP',
    hiTitle: '7-दिन मौसम व भारत MSP भाव',
    enDesc: 'Open-Meteo soil outlook alongside official CACP MSP rates.',
    hiDesc: 'मिट्टी-मौसम अनुमान के साथ सरकारी गेहूँ/धान/बाजरा MSP।',
  },
  {
    seekSec: 30,
    timeLabel: '00:30',
    enTitle: 'Live Hindi & Dark Mode',
    hiTitle: 'लाइव हिन्दी व डार्क मोड',
    enDesc: 'One-tap full app language and theme switch from the drawer.',
    hiDesc: 'साइड मेन्यू से पूरा ऐप तुरंत हिन्दी व डार्क मोड में बदलें।',
  },
];

const CHAPTERS = [
  {
    start: 0,
    end: 8000,
    enTitle: 'Account Vaults',
    hiTitle: 'खाता सुरक्षा',
    enCap: 'Scene 1: Multi-account isolation stores every user inside their own agrivault_<uid>.db file—zero leakage on shared phones.',
    hiCap: 'दृश्य 1: हर यूज़र का डेटा अपने अलग agrivault_<uid>.db में सुरक्षित रहता है—एक फ़ोन साझा करने पर भी कोई लीक नहीं।',
  },
  {
    start: 8000,
    end: 16000,
    enTitle: 'Sale vs Purchase',
    hiTitle: 'बिक्री बनाम खरीद',
    enCap: 'Scene 2: Grain Sales log Cash In / Receivables, Cleaning adds PP Bags & Medicine, and Grain Purchases track Cash Out / Payables.',
    hiCap: 'दृश्य 2: बिक्री से आवक/लेनदारी, सफाई से बोरे-दवाई शुल्क और खरीद से खर्च/देनदारी बिल्कुल अलग और सही गिने जाते हैं।',
  },
  {
    start: 16000,
    end: 24000,
    enTitle: 'Offline Sync',
    hiTitle: 'ऑफ़लाइन सिंक',
    enCap: 'Scene 3: WhatsApp-style sync writes to SQLite offline, queues a 2s Firebase upload when online, and auto-restores on new phones.',
    hiCap: 'दृश्य 3: बिना इंटरनेट के लोकल सेव, नेटवर्क आने पर 2 सेकंड में क्लाउड सिंक और नए फ़ोन पर स्वतः बैकअप रीस्टोर।',
  },
  {
    start: 24000,
    end: 32000,
    enTitle: 'People & Ledger',
    hiTitle: 'व्यक्ति बही',
    enCap: 'Scene 4: One Party card unifies Grain Trade & Cleaning segments, while partial & full settlements append to payment_events.',
    hiCap: 'दृश्य 4: एक ही व्यक्ति बही में व्यापार व सफाई दोनों दिखते हैं और हर आंशिक/पूरा भुगतान payment_events में सुरक्षित दर्ज होता है।',
  },
  {
    start: 32000,
    end: 40000,
    enTitle: 'Score & Weather',
    hiTitle: 'स्कोर व मौसम',
    enCap: 'Scene 5: Customer Intelligence scores accounts 0–100 (40/30/20/10 weights) beside Open-Meteo 7d weather & India MSP.',
    hiCap: 'दृश्य 5: ग्राहक विश्लेषण 0–100 स्कोर देता है और Open-Meteo 7-दिन मौसम व सरकारी MSP मंडी निर्णय में सहायता करते हैं।',
  },
  {
    start: 40000,
    end: 48000,
    enTitle: 'PDF & Excel Audit',
    hiTitle: 'PDF / Excel ऑडिट',
    enCap: 'Scene 6: Generates clean PDF statements & 3-sheet Excel workbooks verified with Audit Cross-Check: PASS (Matched).',
    hiCap: 'दृश्य 6: Audit Cross-Check: PASS (सत्यापित) के साथ PDF व 3-शीट Excel रिपोर्ट तैयार और शेयर करने के लिए उपलब्ध।',
  },
];

function drawRoundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawFlowLine(ctx, x1, y1, x2, y2, progress, color) {
  const px = x1 + (x2 - x1) * progress;
  const py = y1 + (y2 - y1) * progress;
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(px, py);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(px, py, 7, 0, Math.PI * 2);
  ctx.fill();
}

export default function WorkflowCinemaPlayer({ t, lang }) {
  const [boothTab, setBoothTab] = useState('realVideo'); // 'realVideo' | 'diagram'
  const videoRef = useRef(null);
  const [videoTime, setVideoTime] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);

  // Diagram state
  const canvasRef = useRef(null);
  const currentMsRef = useRef(0);
  const playingRef = useRef(false);
  const speedRef = useRef(1.0);
  const lastTsRef = useRef(null);
  const [currentMs, setCurrentMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [isRecording, setIsRecording] = useState(false);

  const activeCueIdx = APP_VIDEO_CUES.reduce(
    (acc, cue, idx) => (videoTime >= cue.seekSec ? idx : acc),
    0
  );

  const seekRealVideo = (sec) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = sec;
    vid.play().catch(() => {});
  };

  const toggleRealPlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const activeIdx = CHAPTERS.reduce((acc, ch, i) => (currentMs >= ch.start ? i : acc), 0);
  const activeChapter = CHAPTERS[activeIdx];

  const renderScene = (ms) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0C2417');
    grad.addColorStop(1, '#143825');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(229, 161, 83, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    const idx = CHAPTERS.reduce((acc, ch, i) => (ms >= ch.start ? i : acc), 0);
    const ch = CHAPTERS[idx];
    const p = Math.min(1, Math.max(0, (ms - ch.start) / (ch.end - ch.start)));

    ctx.fillStyle = 'rgba(11, 31, 20, 0.9)';
    ctx.fillRect(0, 0, W, 82);
    ctx.fillStyle = '#E5A153';
    ctx.font = 'bold 20px "Space Mono", monospace';
    ctx.fillText(`0${idx + 1} / 06 · AGRIVAULT ARCHITECTURE`, 46, 50);

    ctx.fillStyle = '#EBF3EE';
    ctx.font = 'bold 26px "IBM Plex Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(lang === 'hi' ? ch.hiTitle : ch.enTitle, W - 46, 50);
    ctx.textAlign = 'left';

    if (idx === 0) {
      drawRoundRect(ctx, 80, 145, 310, 420, 14, '#183C29', '#387A56');
      ctx.fillStyle = '#E5A153';
      ctx.font = 'bold 22px "IBM Plex Sans", sans-serif';
      ctx.fillText('Shared Android Phone', 110, 195);
      drawRoundRect(ctx, 110, 235, 250, 74, 10, '#224E37', '#499F6D');
      ctx.fillStyle = '#F3EFE4';
      ctx.font = 'bold 18px "IBM Plex Sans", sans-serif';
      ctx.fillText('User A · Hariom', 130, 280);
      drawRoundRect(ctx, 110, 340, 250, 74, 10, '#2A3E33', '#D99242');
      ctx.fillStyle = '#F3EFE4';
      ctx.fillText('User B · Brother', 130, 385);
      drawRoundRect(ctx, 540, 155, 650, 175, 14, '#133121', '#53B87E');
      ctx.fillStyle = '#75DDA0';
      ctx.font = 'bold 24px "Space Mono", monospace';
      ctx.fillText('agrivault_uidA.db', 575, 222);
      ctx.fillStyle = '#C9DDD0';
      ctx.font = '19px "IBM Plex Sans", sans-serif';
      ctx.fillText('Wheat Sale, Cleaning & Party Totals (Isolated)', 575, 272);
      drawRoundRect(ctx, 540, 375, 650, 175, 14, '#133121', '#D99242');
      ctx.fillStyle = '#F2AF5E';
      ctx.font = 'bold 24px "Space Mono", monospace';
      ctx.fillText('agrivault_uidB.db', 575, 442);
      ctx.fillStyle = '#C9DDD0';
      ctx.font = '19px "IBM Plex Sans", sans-serif';
      ctx.fillText('Empty Clean Ledger on Register/Login', 575, 492);
      drawFlowLine(ctx, 360, 272, 540, 242, Math.min(1, p * 1.5), '#53B87E');
      drawFlowLine(ctx, 360, 377, 540, 462, Math.min(1, p * 1.5), '#E5A153');
    } else if (idx === 1) {
      const cols = [
        { title: 'GRAIN SALE', val: '+ ₹65,375', sub: 'Revenue & Cash In', border: '#53B87E' },
        { title: 'CLEANING WORK', val: '+ ₹3,600', sub: 'PP Bags + Med + Labour', border: '#E5A153' },
        { title: 'GRAIN PURCHASE', val: '- ₹61,025', sub: 'Cost Out / To Pay', border: '#65AFF5' },
      ];
      cols.forEach((c, i) => {
        const x = 66 + i * 392;
        const lift = Math.max(0, Math.min(1, (p - i * 0.16) * 2.5));
        ctx.globalAlpha = 0.25 + 0.75 * lift;
        drawRoundRect(ctx, x, 170, 355, 340, 14, '#143423', c.border);
        ctx.fillStyle = c.border;
        ctx.font = 'bold 19px "Space Mono", monospace';
        ctx.fillText(c.title, x + 28, 225);
        ctx.fillStyle = '#F8F5EB';
        ctx.font = 'bold 34px "Space Mono", monospace';
        ctx.fillText(c.val, x + 28, 305);
        ctx.fillStyle = '#BFD1C5';
        ctx.font = '18px "IBM Plex Sans", sans-serif';
        ctx.fillText(c.sub, x + 28, 365);
        drawRoundRect(ctx, x + 28, 415, 295, 52, 8, '#0D2418', c.border);
        ctx.fillStyle = '#F3EFE4';
        ctx.font = 'bold 17px "IBM Plex Sans", sans-serif';
        ctx.fillText(i === 2 ? 'Cash Out / Payable' : 'Cash In / Receivable', x + 46, 447);
      });
      ctx.globalAlpha = 1;
    } else if (idx === 2) {
      drawRoundRect(ctx, 75, 210, 320, 240, 14, '#183B28', '#53B87E');
      ctx.fillStyle = '#F4F0E6';
      ctx.font = 'bold 23px "IBM Plex Sans", sans-serif';
      ctx.fillText('Local SQLite DB', 108, 270);
      ctx.fillStyle = '#8BE0AE';
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText('Saved Offline < 10ms', 108, 320);
      drawRoundRect(ctx, 480, 210, 320, 240, 14, '#183B28', '#E5A153');
      ctx.fillStyle = '#F4F0E6';
      ctx.font = 'bold 23px "IBM Plex Sans", sans-serif';
      ctx.fillText('2s Debounce Sync', 513, 270);
      ctx.fillStyle = '#F4B46C';
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText('Offline Queue → Online', 513, 320);
      drawRoundRect(ctx, 885, 210, 320, 240, 14, '#183B28', '#65AFF5');
      ctx.fillStyle = '#F4F0E6';
      ctx.font = 'bold 23px "IBM Plex Sans", sans-serif';
      ctx.fillText('Cloud Auto-Restore', 918, 270);
      ctx.fillStyle = '#8DC5FA';
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText('New Device Sync Complete', 918, 320);
      drawFlowLine(ctx, 395, 330, 480, 330, Math.min(1, p * 2.1), '#53B87E');
      drawFlowLine(ctx, 800, 330, 885, 330, Math.max(0, Math.min(1, (p - 0.35) * 2.1)), '#E5A153');
    } else if (idx === 3) {
      drawRoundRect(ctx, 75, 165, 515, 385, 14, '#143423', '#E5A153');
      ctx.fillStyle = '#F8F5EB';
      ctx.font = 'bold 28px "IBM Plex Sans", sans-serif';
      ctx.fillText('Customer: Patel Krishi Farm', 108, 230);
      drawRoundRect(ctx, 108, 265, 195, 52, 8, '#1B4930', '#53B87E');
      ctx.fillStyle = '#7CE0A6';
      ctx.font = 'bold 18px "IBM Plex Sans", sans-serif';
      ctx.fillText('Grain Trade (1)', 125, 297);
      drawRoundRect(ctx, 325, 265, 195, 52, 8, '#1B4930', '#E5A153');
      ctx.fillStyle = '#F4B46C';
      ctx.fillText('Cleaning (1)', 355, 297);
      ctx.fillStyle = '#C7D9CE';
      ctx.font = '18px "IBM Plex Sans", sans-serif';
      ctx.fillText('Unified history inside one profile.', 108, 385);
      drawRoundRect(ctx, 645, 165, 555, 385, 14, '#143423', '#53B87E');
      ctx.fillStyle = '#7CE0A6';
      ctx.font = 'bold 21px "Space Mono", monospace';
      ctx.fillText('APPEND-ONLY PAYMENT EVENTS', 680, 225);
      ctx.fillStyle = '#F3EFE4';
      ctx.font = '20px "Space Mono", monospace';
      ctx.fillText('#1  ₹45,000   Cash Paid   Day 01', 680, 295);
      ctx.fillText('#2  ₹15,000   Online NEFT Day 08', 680, 355);
      ctx.fillText('Status: PAID · Zero Drift', 680, 420);
    } else if (idx === 4) {
      drawRoundRect(ctx, 75, 155, 520, 405, 14, '#133121', '#53B87E');
      ctx.fillStyle = '#F4F0E6';
      ctx.font = 'bold 22px "IBM Plex Sans", sans-serif';
      ctx.fillText('Customer Health Intelligence', 110, 212);
      ctx.lineWidth = 18;
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.arc(335, 355, 92, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#53B87E';
      ctx.beginPath();
      ctx.arc(335, 355, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.92 * Math.min(1, p * 1.4));
      ctx.stroke();
      ctx.fillStyle = '#F4B46C';
      ctx.font = 'bold 42px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(92 * Math.min(1, p * 1.4))}`, 335, 368);
      ctx.textAlign = 'left';
      drawRoundRect(ctx, 645, 155, 560, 405, 14, '#133121', '#E5A153');
      ctx.fillStyle = '#F4B46C';
      ctx.font = 'bold 22px "IBM Plex Sans", sans-serif';
      ctx.fillText('7d Weather & India MSP', 680, 212);
      ctx.fillStyle = '#E4EEE7';
      ctx.font = '20px "IBM Plex Sans", sans-serif';
      ctx.fillText('Nagpur Outlook: Favorable Harvest Boom', 680, 285);
      ctx.fillText('Wheat MSP: ₹2,585 / ₹2,610 per qtl', 680, 345);
      ctx.fillText('Paddy Grade A: ₹2,461 per qtl', 680, 405);
    } else {
      drawRoundRect(ctx, 75, 160, 620, 395, 14, '#143423', '#65AFF5');
      ctx.fillStyle = '#F4F0E6';
      ctx.font = 'bold 24px "IBM Plex Sans", sans-serif';
      ctx.fillText('CA-Ready 3-Sheet Excel & PDF', 110, 220);
      ctx.fillStyle = '#C6DAD0';
      ctx.font = '19px "Space Mono", monospace';
      ctx.fillText('1. Executive Summary & Audit Verdict', 110, 290);
      ctx.fillText('2. Complete Transaction Ledger', 110, 345);
      ctx.fillText('3. Exact Payment Events History', 110, 400);
      drawRoundRect(ctx, 745, 160, 460, 395, 14, '#123823', '#53B87E');
      ctx.fillStyle = '#7CE0A6';
      ctx.font = 'bold 26px "Space Mono", monospace';
      ctx.fillText('AUDIT CROSS-CHECK', 785, 265);
      ctx.fillStyle = '#F8F5EB';
      ctx.font = 'bold 54px "Space Mono", monospace';
      ctx.fillText('PASS', 785, 360);
      ctx.fillStyle = '#C9DDD0';
      ctx.font = '19px "IBM Plex Sans", sans-serif';
      ctx.fillText('Ledger Cash == Total Collected', 785, 425);
    }

    ctx.fillStyle = '#091B11';
    ctx.fillRect(0, H - 70, W, 70);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(0, H - 70, W, 5);
    ctx.fillStyle = '#E5A153';
    ctx.fillRect(0, H - 70, (W * ms) / TOTAL_MS, 5);
    ctx.fillStyle = '#EBF3EE';
    ctx.font = '18px "Space Mono", monospace';
    ctx.fillText(
      `00:${String(Math.floor(ms / 1000)).padStart(2, '0')} / 00:48`,
      46,
      H - 25
    );
  };

  useEffect(() => {
    if (boothTab === 'diagram') {
      renderScene(currentMs);
    }
  });

  useEffect(() => {
    let rafId;
    const step = (ts) => {
      if (!playingRef.current) return;
      if (lastTsRef.current !== null) {
        const dt = (ts - lastTsRef.current) * speedRef.current;
        let next = currentMsRef.current + dt;
        if (next >= TOTAL_MS) next = 0;
        currentMsRef.current = next;
        setCurrentMs(next);
      }
      lastTsRef.current = ts;
      rafId = requestAnimationFrame(step);
    };
    if (isPlaying && boothTab === 'diagram') {
      playingRef.current = true;
      lastTsRef.current = null;
      rafId = requestAnimationFrame(step);
    } else {
      playingRef.current = false;
    }
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, boothTab]);

  const handleSpeedToggle = () => {
    const next = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
    setSpeed(next);
    speedRef.current = next;
  };

  const handleSeek = (ms) => {
    currentMsRef.current = ms;
    setCurrentMs(ms);
  };

  const handleExportVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.captureStream || isRecording) return;
    setIsRecording(true);
    setIsPlaying(false);
    const stream = canvas.captureStream(30);
    const chunks = [];
    const rec = new MediaRecorder(stream, {
      mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm',
    });
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'agrivault-architecture-walkthrough.webm';
      a.click();
      URL.revokeObjectURL(url);
      setIsRecording(false);
    };
    rec.start();
    let recMs = 0;
    const iv = setInterval(() => {
      renderScene(recMs);
      setCurrentMs(recMs);
      recMs += 33.3 * 4;
      if (recMs >= TOTAL_MS) {
        clearInterval(iv);
        setTimeout(() => rec.stop(), 200);
      }
    }, 33);
  };

  return (
    <section id="workflow-video" className="folio-band forest-stage">
      <div className="sheet-wrap">
        <div className="folio-head">
          <span className="folio-code">REEL 02</span>
          <h2>{t.cinemaTitle}</h2>
          <p className="folio-caption">{t.cinemaSub}</p>
        </div>

        {/* Mode Switcher: Actual Phone Screen Video vs Technical Diagram Film */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
          <div className="booth-switcher" role="tablist">
            <button
              type="button"
              className={boothTab === 'realVideo' ? 'on' : ''}
              onClick={() => setBoothTab('realVideo')}
            >
              <Smartphone size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              {lang === 'hi' ? 'असली एंड्रॉइड ऐप वीडियो (MP4)' : 'Actual App Video (Pixel 5 MP4)'}
            </button>
            <button
              type="button"
              className={boothTab === 'diagram' ? 'on' : ''}
              onClick={() => setBoothTab('diagram')}
            >
              <Layers size={14} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              {lang === 'hi' ? 'सिस्टम आर्किटेक्चर एनिमेशन' : 'System Flow Diagram (.webm)'}
            </button>
          </div>

          {boothTab === 'realVideo' && (
            <a
              href="./assets/agrivault-app-demo.mp4"
              download="agrivault-app-demo.mp4"
              className="stamp-btn sm amber"
            >
              <Download size={15} />
              <span>{lang === 'hi' ? 'ऐप वीडियो डाउनलोड (.mp4)' : 'Download App Video (.mp4)'}</span>
            </a>
          )}
        </div>

        {boothTab === 'realVideo' ? (
          <div className="cinema-booth-grid">
            {/* Real Pixel 5 Frame with Real Android App Recording */}
            <div>
              <div className="phone-rig">
                <div className="phone-screen-wrap">
                  <video
                    ref={videoRef}
                    src="./assets/agrivault-app-demo.mp4"
                    poster="./assets/shot-home.png"
                    controls
                    playsInline
                    loop
                    muted
                    preload="metadata"
                    onTimeUpdate={(e) => setVideoTime(e.currentTarget.currentTime)}
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                  />
                </div>
              </div>
              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <button type="button" className="stamp-btn sm amber" onClick={toggleRealPlay}>
                  {videoPlaying ? <Pause size={14} /> : <Play size={14} />}
                  {videoPlaying ? t.pause : t.play}
                </button>
              </div>
            </div>

            {/* Scene Cue Manifest synced with Real MP4 */}
            <div className="chapter-manifest">
              <div style={{ marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: '0.74rem', color: '#f4b46c' }}>
                  {lang === 'hi'
                    ? 'नीचे किसी भी चरण पर क्लिक करके सीधे वीडियो में उस स्क्रीन पर जाएं:'
                    : 'CLICK ANY WORKFLOW CUE BELOW TO JUMP TO THAT SCREEN IN THE REAL APP:'}
                </span>
              </div>

              {APP_VIDEO_CUES.map((cue, idx) => (
                <button
                  key={cue.timeLabel}
                  type="button"
                  className={`scene-cue-row ${idx === activeCueIdx ? 'active' : ''}`}
                  onClick={() => seekRealVideo(cue.seekSec)}
                >
                  <span className="cue-time">{cue.timeLabel}</span>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.94rem', marginBottom: 2 }}>
                      {lang === 'hi' ? cue.hiTitle : cue.enTitle}
                    </strong>
                    <span style={{ fontSize: '0.82rem', color: '#bfd2c6' }}>
                      {lang === 'hi' ? cue.hiDesc : cue.enDesc}
                    </span>
                  </div>
                  <Play size={15} color="#f4b46c" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="cinema-booth-grid diagram-wide">
            <div>
              <div className="canvas-frame-box">
                <canvas ref={canvasRef} width={1280} height={720} />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 12 }}>
                <button type="button" className="stamp-btn sm amber" onClick={() => setIsPlaying((v) => !v)}>
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  {isPlaying ? t.pause : t.play}
                </button>
                <button type="button" className="stamp-btn sm" onClick={() => handleSeek(0)}>
                  <RotateCcw size={14} />
                  {t.restart}
                </button>
                <button type="button" className="stamp-btn sm" onClick={handleSpeedToggle}>
                  <Zap size={14} />
                  {speed}x
                </button>
                <button type="button" className="stamp-btn sm" onClick={handleExportVideo} disabled={isRecording}>
                  <Video size={14} />
                  {isRecording ? t.recording : t.exportVideo}
                </button>
              </div>
            </div>

            <div className="chapter-manifest">
              <div style={{ padding: '12px 14px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.04)' }}>
                <span className="mono" style={{ fontSize: '0.73rem', color: '#f4b46c' }}>
                  ACTIVE SCENE
                </span>
                <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: '#dfece4' }}>
                  {lang === 'hi' ? activeChapter.hiCap : activeChapter.enCap}
                </p>
              </div>
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.enTitle}
                  type="button"
                  className={`scene-cue-row ${idx === activeIdx ? 'active' : ''}`}
                  onClick={() => handleSeek(ch.start)}
                >
                  <span className="cue-time">0{idx + 1}</span>
                  <strong>{lang === 'hi' ? ch.hiTitle : ch.enTitle}</strong>
                  <span className="mono" style={{ fontSize: '0.73rem', color: '#a9c1b2' }}>
                    {ch.start / 1000}s
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
