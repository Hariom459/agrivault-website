import React, { useState } from 'react';

function fmtInr(n) {
  return (
    '₹' +
    Number(n || 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export default function MandiTallyDesk({ t, lang }) {
  const [mode, setMode] = useState('sale');
  const [qty, setQty] = useState('25');
  const [rate, setRate] = useState('2585');
  const [extra, setExtra] = useState('750');
  const [method, setMethod] = useState('Cash');

  const nQty = Math.max(0, parseFloat(qty) || 0);
  const nRate = Math.max(0, parseFloat(rate) || 0);
  const nExtra = Math.max(0, parseFloat(extra) || 0);

  const base = nQty * nRate;
  const total = base + nExtra;
  const isPurchase = mode === 'purchase';
  const isCredit = method === 'Credit';

  const selectMode = (next) => {
    setMode(next);
    if (next === 'cleaning') {
      setRate('45');
      setExtra('300');
    } else if (next === 'purchase') {
      setRate('2441');
      setExtra('450');
    } else {
      setRate('2585');
      setExtra('750');
    }
  };

  let tagClass = 'tag-green';
  let tagText = 'Cash In · Received';
  let totalLbl = lang === 'hi' ? 'कुल प्राप्य (पैसा आएगा)' : 'Total Receivable (Cash In)';
  let impactText = '';

  if (isPurchase) {
    tagClass = 'tag-blue';
    tagText =
      lang === 'hi'
        ? isCredit
          ? 'खरीद उधार · देना है'
          : 'नकद बाहर · खरीद'
        : isCredit
          ? 'Cash Out · Payable'
          : 'Cash Out · Paid';
    totalLbl = lang === 'hi' ? 'कुल देय (पैसा जाएगा)' : 'Total Payable (Money Out)';
    impactText =
      lang === 'hi'
        ? isCredit
          ? `+${fmtInr(total)} खरीद · "देने हैं" में जुड़ा`
          : `+${fmtInr(total)} खरीद · ${method} से भुगतान`
        : isCredit
          ? `+${fmtInr(total)} Purchases · Added to To Pay`
          : `+${fmtInr(total)} Purchases · Paid Out via ${method}`;
  } else {
    tagClass = isCredit ? 'tag-red' : 'tag-green';
    tagText =
      lang === 'hi'
        ? isCredit
          ? 'बिक्री उधार · लेना है'
          : 'नकद आवक · प्राप्त'
        : isCredit
          ? 'Cash In · Receivable'
          : 'Cash In · Paid';
    if (mode === 'cleaning') {
      totalLbl = lang === 'hi' ? 'कुल सफाई शुल्क' : 'Total Cleaning Amount';
    }
    const bucket =
      mode === 'cleaning'
        ? lang === 'hi'
          ? 'सफाई कार्य आय'
          : 'Cleaning Revenue'
        : lang === 'hi'
          ? 'बिक्री आय'
          : 'Sales Revenue';
    impactText =
      lang === 'hi'
        ? isCredit
          ? `+${fmtInr(total)} ${bucket} · "लेने हैं" में जुड़ा`
          : `+${fmtInr(total)} ${bucket} · ${method} से प्राप्त`
        : isCredit
          ? `+${fmtInr(total)} ${bucket} · Added to To Receive`
          : `+${fmtInr(total)} ${bucket} · Collected via ${method}`;
  }

  return (
    <section id="tally" className="folio-band">
      <div className="sheet-wrap">
        <div className="folio-head">
          <span className="folio-code">SLIP 04</span>
          <h2>{t.tallyTitle}</h2>
          <p className="folio-caption">{t.tallySub}</p>
        </div>

        <div className="weighbridge-layout">
          <div className="desk-ruler">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--forest-mid)' }}>
                {lang === 'hi' ? 'लेन-देन प्रकार चुनें' : 'SELECT MANDI ENTRY TYPE'}
              </span>

              <div className="tab-pair">
                <button
                  type="button"
                  className={mode === 'sale' ? 'on' : ''}
                  onClick={() => selectMode('sale')}
                >
                  {t.saleMode}
                </button>
                <button
                  type="button"
                  className={mode === 'purchase' ? 'on' : ''}
                  onClick={() => selectMode('purchase')}
                >
                  {t.purchaseMode}
                </button>
                <button
                  type="button"
                  className={mode === 'cleaning' ? 'on' : ''}
                  onClick={() => selectMode('cleaning')}
                >
                  {t.cleaningMode}
                </button>
              </div>
            </div>

            <div className="ruler-inputs">
              <div className="lined-field">
                <label htmlFor="tQty">{t.qtyLbl}</label>
                <input id="tQty" type="number" min="0" step="0.5" value={qty} onChange={(e) => setQty(e.target.value)} />
              </div>
              <div className="lined-field">
                <label htmlFor="tRate">{t.rateLbl}</label>
                <input id="tRate" type="number" min="0" step="10" value={rate} onChange={(e) => setRate(e.target.value)} />
              </div>
              <div className="lined-field">
                <label htmlFor="tExtra">{t.extraLbl}</label>
                <input id="tExtra" type="number" min="0" step="50" value={extra} onChange={(e) => setExtra(e.target.value)} />
              </div>
              <div className="lined-field">
                <label htmlFor="tMethod">{t.methodLbl}</label>
                <select id="tMethod" value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="Cash">Cash / नकद</option>
                  <option value="Online">Online / ऑनलाइन</option>
                  <option value="Cheque">Cheque / चेक</option>
                  <option value="Credit">Credit / उधार</option>
                </select>
              </div>
            </div>
          </div>

          <div className="thermal-slip">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 8 }}>
                <strong className="mono" style={{ fontSize: '0.82rem', letterSpacing: '0.04em' }}>
                  {t.slipHeader}
                </strong>
                <span className={`tag ${tagClass}`}>{tagText}</span>
              </div>

              <div className="slip-line">
                <span>{t.grainValLbl}</span>
                <strong className="mono">{fmtInr(base)}</strong>
              </div>
              <div className="slip-line">
                <span>{t.extraValLbl}</span>
                <strong className="mono">{fmtInr(nExtra)}</strong>
              </div>
              <div className="slip-line">
                <span>{t.impactLbl}</span>
                <strong style={{ color: 'var(--forest-mid)', fontSize: '0.82rem', textAlign: 'right' }}>
                  {impactText}
                </strong>
              </div>
            </div>

            <div style={{ paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
              <strong style={{ fontSize: '0.88rem' }}>{totalLbl}</strong>
              <strong
                className="mono"
                style={{
                  fontSize: '1.38rem',
                  color: isPurchase ? 'var(--ledger-blue)' : 'var(--sage)',
                }}
              >
                {fmtInr(total)}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
