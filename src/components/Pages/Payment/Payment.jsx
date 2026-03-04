import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'https://forexpayment-production.up.railway.app/api/payments/create-intent';

const Payment = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sucOverlay, setSucOverlay] = useState(false);
  const [sucAmt, setSucAmt] = useState('0');
  const [activeChip, setActiveChip] = useState(null);
  const confettiRef = useRef(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get('payment') === 'success') {
      window.history.replaceState({}, '', window.location.pathname);
      const amt = sessionStorage.getItem('fitme_amt') || '0';
      sessionStorage.removeItem('fitme_amt');
      setSucAmt(amt);
      setSucOverlay(true);
      runConfetti();
    }
    if (p.get('payment') === 'cancel') {
      window.history.replaceState({}, '', window.location.pathname);
      setError('Payment was cancelled. You can try again.');
    }
  }, []);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape' && sucOverlay) goHome(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [sucOverlay]);

  const setChipAmt = (val) => { setAmount(String(val)); setActiveChip(val); setError(''); };
  const handleAmtChange = (e) => { setAmount(e.target.value); setActiveChip(null); setError(''); };
  const getSummary = () => { const v = parseFloat(amount); if (isNaN(v) || v <= 0) return null; return '$' + v.toFixed(2); };

  const doCheckout = async () => {
    setError('');
    const emailTrim = email.trim();
    const numAmt = parseFloat(amount);
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) { setError('Please enter a valid email address.'); return; }
    if (isNaN(numAmt) || numAmt < 10) { setError('Minimum deposit amount is $10.'); return; }
    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailTrim, amount: numAmt, currency: 'usd', useCheckout: true }),
      });
      if (!res.ok) {
        let msg = 'Payment gateway error. Please try again.';
        try { const d = await res.json(); if (d.message) msg = d.message; else if (d.error) msg = d.error; } catch (e) {}
        throw new Error(msg);
      }
      const data = await res.json();
      setLoading(false);
      if (data.checkoutUrl) { sessionStorage.setItem('fitme_amt', numAmt); window.location.href = data.checkoutUrl; return; }
      if (data.success || data.status === 'succeeded') { setSucAmt(String(numAmt)); setSucOverlay(true); runConfetti(); return; }
      throw new Error('Unexpected response. Please try again.');
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Something went wrong. Please try again.');
    }
  };

  const goHome = () => { setSucOverlay(false); setEmail(''); setAmount(''); setActiveChip(null); setError(''); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const runConfetti = () => {
    setTimeout(() => {
      const canvas = confettiRef.current;
      if (!canvas) return;
      const modal = canvas.parentElement;
      canvas.width = modal.offsetWidth; canvas.height = modal.offsetHeight;
      const ctx = canvas.getContext('2d');
      const cols = ['#E35D49', '#ff8a78', '#ffd166', '#fff0ee', '#ffb3a7', '#fb923c'];
      const bits = Array.from({ length: 90 }, () => ({
        x: Math.random() * canvas.width, y: -(Math.random() * canvas.height * 0.5),
        w: Math.random() * 10 + 4, h: Math.random() * 5 + 2,
        c: cols[Math.floor(Math.random() * cols.length)],
        r: Math.random() * 360, vx: (Math.random() - 0.5) * 2.5,
        vy: Math.random() * 3.5 + 1.5, vr: (Math.random() - 0.5) * 7,
      }));
      let f = 0;
      const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        bits.forEach((p) => {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.r * Math.PI) / 180);
          ctx.fillStyle = p.c; ctx.globalAlpha = 0.9; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
          p.x += p.vx; p.y += p.vy; p.r += p.vr;
        });
        if (++f < 150) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
      };
      draw();
    }, 100);
  };

  const summary = getSummary();
  const chips = [50, 100, 250, 500, 1000];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');
        :root {
          --primary: #E35D49;
          --primary-dark: #c94a37;
          --primary-light: #fff0ee;
          --primary-border: #f5c4bc;
          --green: #00b87a;
          --red: #e53e3e;
          --bg: #fff8f7;
          --text: #1a202c;
          --muted: #6b7a99;
          --border: #ede0de;
          --white: #ffffff;
        }
        .fp * { box-sizing: border-box; font-family: 'Poppins', sans-serif; }
        .fp { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; }

        /* NAV */
        .fp-nav { padding: 14px 50px; background: #fff; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 10; box-shadow: 0 2px 8px rgba(227,93,73,0.08); }
        .fp-back { display: flex; align-items: center; gap: 7px; color: var(--muted); cursor: pointer; font-size: 13px; font-weight: 500; border: none; background: none; font-family: 'Poppins', sans-serif; transition: color 0.2s; }
        .fp-back:hover { color: var(--primary); }
        .fp-logo { background: var(--primary); color: #fff; font-weight: 800; font-size: 16px; padding: 5px 13px; border-radius: 8px; letter-spacing: 0.5px; text-decoration: none; }
        .fp-ssl { font-size: 11px; color: var(--muted); display: flex; align-items: center; gap: 4px; }

        /* BODY */
        .fp-body { flex: 1; display: flex; justify-content: center; padding: 44px 20px; }
        .fp-wrap { width: 100%; max-width: 520px; }
        .fp-title { font-size: 28px; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 6px; color: var(--text); }
        .fp-title span { color: var(--primary); }
        .fp-sub { color: var(--muted); font-size: 14px; margin-bottom: 28px; }
        .fp-sub a { color: var(--primary); font-weight: 600; text-decoration: none; }

        /* BADGE */
        .fp-badge { display: inline-flex; align-items: center; gap: 8px; background: var(--primary-light); border: 1px solid var(--primary-border); border-radius: 100px; padding: 6px 16px; font-size: 12px; font-weight: 600; color: var(--primary); margin-bottom: 24px; }
        .fp-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); display: inline-block; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.5)} }

        /* CARD */
        .fp-card { background: #fff; border-radius: 14px; padding: 24px; border: 1px solid var(--border); margin-bottom: 16px; box-shadow: 0 2px 10px rgba(227,93,73,0.05); }
        .fp-ctit { font-size: 11px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1.2px; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
        .fp-step { width: 20px; height: 20px; border-radius: 50%; background: var(--primary); color: #fff; font-size: 10px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }

        /* FIELD */
        .fp-fld { margin-bottom: 14px; }
        .fp-fld label { display: block; font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 7px; text-transform: uppercase; letter-spacing: 0.8px; }
        .fp-fld input { width: 100%; background: #fff; border: 1.5px solid var(--border); color: var(--text); border-radius: 10px; padding: 13px 15px; font-family: 'Poppins', sans-serif; font-size: 14px; outline: none; transition: border-color 0.2s; }
        .fp-fld input:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(227,93,73,0.1); }
        .fp-fld input::placeholder { color: #c9b8b6; }
        .fp-pfx { position: relative; }
        .fp-pfxs { position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: var(--primary); font-weight: 700; font-size: 15px; pointer-events: none; }
        .fp-pfx input { padding-left: 34px; }

        /* CHIPS */
        .fp-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
        .fp-chip { background: var(--bg); border: 1.5px solid var(--border); border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 600; color: var(--muted); cursor: pointer; transition: all 0.2s; font-family: 'Poppins', sans-serif; }
        .fp-chip:hover, .fp-chip.active { background: var(--primary-light); border-color: var(--primary); color: var(--primary); }

        /* STRIPE BANNER */
        .fp-stripe { display: flex; align-items: center; gap: 14px; background: linear-gradient(135deg,#635bff10,#635bff05); border: 1.5px solid #635bff30; border-radius: 12px; padding: 16px 20px; }
        .fp-stripe-logo { background: #635bff; border-radius: 8px; padding: 6px 12px; font-weight: 800; font-size: 13px; color: #fff; letter-spacing: 0.5px; flex-shrink: 0; }
        .fp-stripe-txt { font-size: 13px; color: var(--muted); line-height: 1.5; }
        .fp-stripe-txt strong { color: var(--text); }

        /* SUMMARY */
        .fp-sum { background: #fff; border-radius: 12px; padding: 16px; border: 1px solid var(--border); margin-bottom: 18px; }
        .fp-srow { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
        .fp-srow:last-child { border-bottom: none; padding-top: 12px; }
        .fp-srow span:first-child { color: var(--muted); }
        .fp-sval { font-weight: 600; }
        .fp-srow.tot span:first-child { font-weight: 700; color: var(--text); font-size: 14px; }
        .fp-srow.tot .fp-sval { color: var(--primary); font-size: 19px; font-weight: 800; }

        /* BUTTON */
        .fp-btn { width: 100%; background: var(--primary); color: #fff; border: none; border-radius: 12px; padding: 17px; font-family: 'Poppins', sans-serif; font-weight: 800; font-size: 15px; cursor: pointer; transition: all 0.25s; box-shadow: 0 6px 20px rgba(227,93,73,0.35); display: flex; align-items: center; justify-content: center; gap: 9px; }
        .fp-btn:hover:not(:disabled) { background: var(--primary-dark); transform: translateY(-2px); box-shadow: 0 10px 28px rgba(227,93,73,0.4); }
        .fp-btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }

        /* SEC NOTE */
        .fp-secnote { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 12px; color: var(--muted); font-size: 11px; }
        .fp-secnote a { color: var(--primary); text-decoration: none; }

        /* ERROR */
        .fp-err { background: #fff5f5; border: 1px solid #fed7d7; border-radius: 10px; padding: 12px 16px; color: var(--red); font-size: 13px; font-weight: 500; margin-bottom: 14px; }

        /* LOADING */
        .fp-loading { position: fixed; inset: 0; z-index: 300; background: rgba(255,255,255,0.92); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 16px; }
        .fp-spinner { width: 48px; height: 48px; border: 4px solid var(--primary-light); border-top-color: var(--primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg) } }
        .fp-loading-txt { font-size: 15px; font-weight: 600; color: var(--primary); }
        .fp-loading-sub { font-size: 12px; color: var(--muted); }

        /* SUCCESS */
        .fp-suc-overlay { position: fixed; inset: 0; z-index: 500; background: rgba(30,10,8,0.72); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; padding: 20px; animation: fo 0.3s ease; }
        @keyframes fo { from{opacity:0} to{opacity:1} }
        .fp-suc-modal { background: #fff; border-radius: 28px; padding: 48px 36px 40px; max-width: 430px; width: 100%; text-align: center; box-shadow: 0 40px 100px rgba(0,0,0,0.25); position: relative; overflow: hidden; animation: su 0.4s cubic-bezier(0.34,1.56,0.64,1); }
        @keyframes su { from{transform:translateY(50px) scale(0.9);opacity:0} to{transform:translateY(0) scale(1);opacity:1} }
        .fp-suc-ico { width: 86px; height: 86px; border-radius: 50%; background: linear-gradient(135deg, #E35D49, #ff8a78); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; box-shadow: 0 12px 36px rgba(227,93,73,0.4); animation: pop 0.5s 0.15s cubic-bezier(0.34,1.56,0.64,1) both; }
        @keyframes pop { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }
        .fp-suc-ico svg { width: 42px; height: 42px; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
        .fp-suc-modal h2 { font-size: 26px; font-weight: 800; letter-spacing: -0.5px; color: var(--text); margin-bottom: 8px; }
        .fp-suc-sub { color: var(--muted); font-size: 14px; line-height: 1.7; margin-bottom: 20px; }
        .fp-suc-amt { background: linear-gradient(135deg, #fff0ee, #fff8f7); border: 2px solid var(--primary-border); border-radius: 16px; padding: 18px 24px; margin-bottom: 24px; }
        .fp-suc-amt-label { font-size: 10px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px; }
        .fp-suc-amt-val { font-size: 36px; font-weight: 800; color: var(--primary); letter-spacing: -1.5px; }
        .fp-suc-amt-cur { font-size: 13px; font-weight: 600; color: var(--muted); margin-top: 2px; }
        .fp-suc-homebtn { width: 100%; background: var(--primary); color: #fff; border: none; border-radius: 14px; padding: 18px; font-family: 'Poppins', sans-serif; font-weight: 800; font-size: 15px; cursor: pointer; transition: all 0.25s; box-shadow: 0 8px 24px rgba(227,93,73,0.35); display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 12px; }
        .fp-suc-homebtn:hover { background: var(--primary-dark); transform: translateY(-2px); }
        .fp-suc-note { font-size: 11px; color: var(--muted); }
        #fp-confetti { position: absolute; inset: 0; pointer-events: none; border-radius: 28px; }

        @media(max-width:600px) {
          .fp-nav { padding: 12px 16px; }
          .fp-body { padding: 24px 12px; }
          .fp-suc-modal { padding: 36px 22px 28px; }
          .fp-suc-amt-val { font-size: 28px; }
        }
      `}</style>

      <div className="fp">
        {/* NAVBAR */}
        <div className="fp-nav">
          <button className="fp-back" onClick={() => navigate('/')}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Back to Home
          </button>
          <span className="fp-logo">FitMe</span>
          <div className="fp-ssl">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
            256-bit SSL
          </div>
        </div>

        {/* BODY */}
        <div className="fp-body">
          <div className="fp-wrap">

            <div className="fp-badge">
              <span className="fp-dot"></span>
              Secure Payment · FitMe Stylist
            </div>

            <div className="fp-title">Deposit <span>Funds</span></div>
            <div className="fp-sub">
              Add funds securely to your <a href="#">FitMe Stylist</a> account via Stripe
            </div>

            {error && <div className="fp-err">⚠️ {error}</div>}

            {/* Card 1 */}
            <div className="fp-card">
              <div className="fp-ctit">
                <span className="fp-step">1</span> Your Account Details
              </div>
              <div className="fp-fld">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="fp-card">
              <div className="fp-ctit">
                <span className="fp-step">2</span> Enter Deposit Amount
              </div>
              <div className="fp-chips">
                {chips.map((c) => (
                  <button
                    key={c}
                    className={`fp-chip${activeChip === c ? ' active' : ''}`}
                    onClick={() => setChipAmt(c)}
                  >
                    ${c.toLocaleString()}
                  </button>
                ))}
              </div>
              <div className="fp-fld">
                <label>Custom Amount (USD)</label>
                <div className="fp-pfx">
                  <span className="fp-pfxs">$</span>
                  <input
                    type="number"
                    placeholder="Or enter custom amount"
                    min="10"
                    step="1"
                    value={amount}
                    onChange={handleAmtChange}
                  />
                </div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '-6px' }}>
                Minimum deposit: $10
              </div>
            </div>

            {/* Card 3 */}
            <div className="fp-card">
              <div className="fp-ctit">
                <span className="fp-step">3</span> Payment Method
              </div>
              <div className="fp-stripe">
                <div className="fp-stripe-logo">stripe</div>
                <div className="fp-stripe-txt">
                  <strong>Secure Stripe Checkout</strong><br />
                  You'll be redirected to Stripe's encrypted payment page to complete your deposit safely.
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="fp-sum">
              <div className="fp-srow">
                <span>Deposit Amount</span>
                <span className="fp-sval">{summary || '—'}</span>
              </div>
              <div className="fp-srow">
                <span>Processing Fee</span>
                <span className="fp-sval" style={{ color: 'var(--green)' }}>FREE</span>
              </div>
              <div className="fp-srow tot">
                <span>Total to Pay</span>
                <span className="fp-sval">{summary || '—'}</span>
              </div>
            </div>

            <button className="fp-btn" onClick={doCheckout} disabled={loading}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
              {summary ? `Pay ${summary} via Stripe →` : 'Proceed to Stripe Checkout'}
            </button>

            <div className="fp-secnote">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
              Powered by Stripe · 256-bit SSL · <a href="#">fitme.com</a>
            </div>

          </div>
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="fp-loading">
          <div className="fp-spinner"></div>
          <div className="fp-loading-txt">Connecting to Stripe...</div>
          <div className="fp-loading-sub">Please wait, do not close this page</div>
        </div>
      )}

      {/* SUCCESS POPUP */}
      {sucOverlay && (
        <div className="fp-suc-overlay">
          <div className="fp-suc-modal">
            <canvas ref={confettiRef} id="fp-confetti"></canvas>
            <div className="fp-suc-ico">
              <svg viewBox="0 0 24 24" fill="none"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2>Payment Successful! 🎉</h2>
            <p className="fp-suc-sub">
              Your deposit has been received. Funds will appear in your FitMe Stylist account shortly.
            </p>
            <div className="fp-suc-amt">
              <div className="fp-suc-amt-label">Amount Deposited</div>
              <div className="fp-suc-amt-val">${parseFloat(sucAmt).toFixed(2)}</div>
              <div className="fp-suc-amt-cur">United States Dollar · USD</div>
            </div>
            <button className="fp-suc-homebtn" onClick={goHome}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Go Back to Home
            </button>
            <div className="fp-suc-note">Thank you for using <strong>FitMe Stylist</strong></div>
          </div>
        </div>
      )}
    </>
  );
};

export default Payment;