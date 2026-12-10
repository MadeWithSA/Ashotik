import { useState, useEffect, useCallback, createContext, useContext, useRef } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  loadDB, saveDB, loadProfile, saveProfile, seedClinics,
  t as tr, dn as distName, fmt, pr, photoSrc, hav,
  SERVICES, DISTRICT_NAMES, DISTRICTS, LANDMARKS
} from './data';
import './index.css';

const LangCtx = createContext();
const DBCtx = createContext();
const LocCtx = createContext();
const ToastCtx = createContext();

const useLang = () => useContext(LangCtx);
const useDB = () => useContext(DBCtx);
const useLoc = () => useContext(LocCtx);
const useToast = () => useContext(ToastCtx);

const LOGO = (
  <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3C12.5 3 7 8.6 7 15.5 7 25 20 37 20 37s13-12 13-21.5C33 8.6 27.5 3 20 3z" fill="#5E8358" />
    <path d="M14 12c0-2 2-3 3.5-3 1 0 1.8.4 2.5.4s1.5-.4 2.5-.4C24 9 26 10 26 12c0 3-1 4-1.5 6-.4 1.8-.8 4-2 4-1 0-1-2.5-2.5-2.5S18.5 22 17.5 22c-1.2 0-1.6-2.2-2-4C15 16 14 15 14 12z" fill="#FBF9F5" />
    <path d="M16.5 14.5q3.5 2.5 7 0" stroke="#B07D56" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </svg>
);

/* ---------- Scroll Reveal Hook ---------- */
function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.rv:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const ob = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            ob.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach(el => ob.observe(el));
    return () => ob.disconnect();
  }, deps);
}

/* ---------- Animated Counter ---------- */
function AnimatedNumber({ to, suffix = '', decimals = 0 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let raf;
    const startAnim = () => {
      const t0 = performance.now();
      const dur = 1100;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(to * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window && ref.current) {
      const ob = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          startAnim();
          ob.disconnect();
        }
      });
      ob.observe(ref.current);
      return () => {
        ob.disconnect();
        cancelAnimationFrame(raf);
      };
    } else {
      startAnim();
      return () => cancelAnimationFrame(raf);
    }
  }, [to]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ---------- Clinic Details & Reviews Modal ---------- */
function ClinicModal({ clinic, onClose, onBook }) {
  const { lang } = useLang();
  const { db, setDB, save } = useDB();
  const toast = useToast();
  const t = (k) => tr(k, lang);

  const [revName, setRevName] = useState('');
  const [revText, setRevText] = useState('');
  const [revStars, setRevStars] = useState(5);

  if (!clinic) return null;
  const current = db.c.find(x => x.id === clinic.id) || clinic;

  const submitReview = (e) => {
    e.preventDefault();
    if (!revName.trim() || !revText.trim()) return;
    const w = Math.max(current.n || 1, 1);
    const nextRating = (Number(current.r) * w + revStars) / (w + 1);
    const nextClinics = db.c.map(c =>
      c.id === current.id
        ? {
            ...c,
            r: Number(nextRating.toFixed(2)),
            n: (c.n || 0) + 1,
            rev: [
              { n: revName.trim(), s: revStars, t: revText.trim(), dt: new Date().toISOString().slice(0, 10) },
              ...(c.rev || []),
            ],
          }
        : c
    );
    const nextDB = { ...db, c: nextClinics };
    setDB(nextDB);
    save(nextDB);
    setRevName('');
    setRevText('');
    setRevStars(5);
    toast(t('tr2'));
  };

  const priceKeys = Object.keys(current.s || {});

  return (
    <div className="ov" onClick={onClose}>
      <div className="pn" onClick={e => e.stopPropagation()}>
        <div className="row btw" style={{ alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontSize: 26 }}>{current.name}</h2>
            <div className="sm mt">
              <b className="star">{Number(current.r).toFixed(1)} ★</b>{' '}
              <span className="mu">({current.n} {t('rv')}) · <span className="pr">{pr(current)}</span></span>
            </div>
          </div>
          <button className="ib" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div style={{ marginTop: 14, borderRadius: 18, overflow: 'hidden', height: 210 }}>
          <img
            src={photoSrc(current.img)}
            alt={current.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div className="chips mt">
          {current.f?.h24 && <span className="chip">{t('h24')}</span>}
          {current.f?.inst && <span className="chip">{t('inst')}</span>}
          {current.f?.kids && <span className="chip">{t('kids')}</span>}
        </div>

        <p className="sm mt">{current.desc?.[lang] || current.desc?.ru}</p>

        <div className="grid g2 mt">
          <div className="sand pad" style={{ padding: 16 }}>
            <div className="col sm">
              <div>📍 <b>{t('addrs')}:</b> {distName(current.d, lang)}, {current.addr} ({current.lm})</div>
              <div>🕘 <b>{t('wh')}:</b> {current.f?.h24 ? '24/7' : '09:00 – 20:00'}</div>
              <div>☎ <b>{t('phone')}:</b> {current.ph}</div>
              <div>👨‍⚕️ <b>Главврач:</b> {current.dr}</div>
            </div>
          </div>

          <div className="card pad" style={{ padding: 16 }}>
            <b className="b">{t('pl')}</b>
            <div className="col sm mt">
              {priceKeys.map(k => (
                <div key={k} className="row btw">
                  <span className="mu">{t(k)}</span>
                  <b className="b">{fmt(current.s[k], lang)}</b>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row mt2">
          <button
            className="btn grow"
            onClick={() => {
              onClose();
              onBook(current);
            }}
          >
            📅 {t('book')}
          </button>
        </div>

        <hr className="hr mt2" />
        <h4>{t('rvs')} ({(current.rev || []).length})</h4>
        <div className="col mt" style={{ maxHeight: 190, overflowY: 'auto' }}>
          {(current.rev || []).map((r, idx) => (
            <div key={idx} className="sand sm" style={{ padding: 12, borderRadius: 14 }}>
              <div className="row btw">
                <b className="b">{r.n}</b>
                <span className="star">{'★'.repeat(r.s)}{'☆'.repeat(5 - r.s)}</span>
              </div>
              <p className="mt" style={{ marginTop: 4 }}>{r.t}</p>
              <span className="xs mu">{r.dt}</span>
            </div>
          ))}
        </div>

        <form className="col mt2" onSubmit={submitReview}>
          <h4>{t('addr')}</h4>
          <div className="row" style={{ fontSize: 24 }}>
            {[1, 2, 3, 4, 5].map(n => (
              <button
                type="button"
                key={n}
                className="star"
                onClick={() => setRevStars(n)}
                style={{ transition: 'transform 0.2s', transform: n <= revStars ? 'scale(1.1)' : 'scale(0.95)' }}
              >
                {n <= revStars ? '★' : '☆'}
              </button>
            ))}
          </div>
          <input
            className="in"
            placeholder={t('yourN')}
            value={revName}
            onChange={e => setRevName(e.target.value)}
            required
          />
          <textarea
            className="in"
            rows={2}
            placeholder={t('rtx')}
            value={revText}
            onChange={e => setRevText(e.target.value)}
            required
          />
          <button type="submit" className="b2">{t('snd')}</button>
        </form>
      </div>
    </div>
  );
}

/* ---------- Clinic Card ---------- */
function ClinicCard({ c, onFav, onBook, onDetails, delay = 0 }) {
  const { lang } = useLang();
  const { db } = useDB();
  const { loc } = useLoc();
  const t = (k) => tr(k, lang);
  const fav = db.f.includes(c.id);
  const src = photoSrc(c.img);
  const distKm = loc ? hav(loc.lat, loc.lng, c.lat, c.lng) : null;

  return (
    <article className="card cl hv rv" style={{ '--i': delay }}>
      <div className="ph" onClick={() => onDetails?.(c)} style={{ cursor: 'pointer' }}>
        <div
          className="pi"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="ph-overlay" />
        <span className="ph-badge">
          {distName(c.d, lang)}
          {distKm != null ? ` · ${distKm.toFixed(1)} км` : ''}
        </span>
        <button
          className={`fv ${fav ? 'on' : ''}`}
          onClick={e => {
            e.stopPropagation();
            onFav(c.id);
          }}
          aria-label="favorite"
        >
          ♥
        </button>
      </div>

      <div className="cb">
        <div className="chips">
          {c.f?.h24 && <span className="chip">{t('h24')}</span>}
          {c.f?.inst && <span className="chip">{t('inst')}</span>}
          {c.f?.kids && <span className="chip">{t('kids')}</span>}
        </div>

        <div className="row btw" style={{ alignItems: 'flex-start' }}>
          <h3 style={{ fontSize: 18, cursor: 'pointer' }} onClick={() => onDetails?.(c)}>
            {c.name}
          </h3>
          <span className="pr">{pr(c)}</span>
        </div>

        <div className="sm">
          <b className="star">{Number(c.r).toFixed(1)} ★</b>{' '}
          <span className="mu">({c.n} {t('rv')})</span>
        </div>

        <div className="sm mu">{c.addr} · {c.lm}</div>

        <ul className="sm" style={{ listStyle: 'none', padding: 0, marginTop: 4 }}>
          {['cons', 'caries', 'impl'].map(k => (
            <li key={k} className="row btw" style={{ padding: '2px 0' }}>
              <span className="mu">{t(k)}</span>
              <b className="b">
                {c.s?.[k] === 0 ? t('free') : `${t('from')} ${fmt(c.s?.[k] || 0, lang)}`}
              </b>
            </li>
          ))}
        </ul>

        <div className="row mt grow" style={{ alignItems: 'flex-end', gap: 8 }}>
          <button className="b2 grow sm" onClick={() => onDetails?.(c)}>
            {t('more')}
          </button>
          <button className="btn grow sm" onClick={() => onBook?.(c)}>
            {t('book')}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------- Layout with Animated Theme Switcher & 5 Pages ---------- */
function Layout({ children }) {
  const { lang, setLang, theme, toggleTheme } = useLang();
  const { db } = useDB();
  const location = useLocation();
  const t = (k) => tr(k, lang);

  return (
    <>
      <header className="nav">
        <div className="wrap nv">
          <NavLink to="/" className="logo" end>
            {LOGO}
            <span>
              Ashotik
              <small>Tashkent Dental Finder</small>
            </span>
          </NavLink>

          <nav className="links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'on' : '')}>
              {t('nv0')}
            </NavLink>
            <NavLink to="/clinics" className={({ isActive }) => (isActive ? 'on' : '')}>
              {t('nv1')}
            </NavLink>
            <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'on' : '')}>
              {t('nv2')}
              {db.f.length > 0 && <b className="badge">{db.f.length}</b>}
            </NavLink>
            <NavLink to="/booking" className={({ isActive }) => (isActive ? 'on' : '')}>
              {t('nv3')}
              {db.b.length > 0 && <b className="badge" style={{ background: 'var(--ac)', color: 'var(--on)' }}>{db.b.length}</b>}
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => (isActive ? 'on' : '')}>
              {t('nv4')}
            </NavLink>
          </nav>

          <div className="tools">
            <div className="seg">
              {['uz', 'ru', 'en'].map(l => (
                <button key={l} className={l === lang ? 'on' : ''} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`theme-toggle ${theme === 'dark' ? 'is-dark' : ''}`}
              onClick={e => toggleTheme(e)}
              title={theme === 'dark' ? t('light') : t('dark')}
              aria-label="Toggle Light/Dark Theme"
            >
              <span className="icon-sun">☀️</span>
              <span className="icon-moon">🌙</span>
              <span className="thumb">{theme === 'dark' ? '🌙' : '☀️'}</span>
            </button>

            <NavLink to="/admin" className={({ isActive }) => `ib ${isActive ? 'on' : ''}`} title="Admin Panel">
              🛡
            </NavLink>
          </div>
        </div>
      </header>

      <main key={location.pathname} className="page-enter">
        {children}
      </main>

      <footer className="foot">
        <div className="wrap fg">
          <div>
            <NavLink to="/" className="logo">
              {LOGO}
              <span>Ashotik</span>
            </NavLink>
            <p className="mu sm mt">{t('ftd')}</p>
          </div>
          <div>
            <b className="b">Навигация</b>
            <NavLink className="mu sm" to="/">{t('nv0')}</NavLink>
            <NavLink className="mu sm" to="/clinics">{t('nv1')}</NavLink>
            <NavLink className="mu sm" to="/favorites">{t('nv2')}</NavLink>
            <NavLink className="mu sm" to="/booking">{t('nv3')}</NavLink>
            <NavLink className="mu sm" to="/profile">{t('nv4')}</NavLink>
          </div>
          <div>
            <b className="b">{t('ftc')}</b>
            <p className="mu sm">+998 (71) 200-00-00</p>
            <p className="mu sm">info@ashotik.uz</p>
            <p className="mu sm">© 2026 Ashotik · Tashkent</p>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ========== 1. HOME PAGE (About Us, Stats, Locator Radar, Smart Match — NO clinic catalog dump) ========== */
function Home() {
  const { lang } = useLang();
  const { db } = useDB();
  const { loc, setLoc } = useLoc();
  const toast = useToast();
  const nav = useNavigate();
  const t = (k) => tr(k, lang);

  useScrollReveal([lang, loc]);

  const [lmModalOpen, setLmModalOpen] = useState(false);
  const [mSvc, setMSvc] = useState('caries');
  const [mBudget, setMBudget] = useState(500000);
  const [mPref, setMPref] = useState('r');

  const totalReviews = db.c.reduce((sum, c) => sum + (c.n || 0), 0);

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude, name: 'GPS' });
          toast(t('loca'));
        },
        () => setLmModalOpen(true),
        { timeout: 4500 }
      );
    } else {
      setLmModalOpen(true);
    }
  };

  const nearestClinic = loc
    ? [...db.c].sort((a, b) => hav(loc.lat, loc.lng, a.lat, a.lng) - hav(loc.lat, loc.lng, b.lat, b.lng))[0]
    : null;

  const handleSmartMatch = () => {
    const candidates = db.c.filter(c => c.s?.[mSvc] != null && c.s[mSvc] <= mBudget);
    const pool = candidates.length > 0 ? candidates : db.c;
    const maxP = Math.max(1, ...pool.map(c => c.s?.[mSvc] || 1));
    const weights = { r: [0.65, 0.2, 0.15], c: [0.2, 0.65, 0.15], n: [0.2, 0.2, 0.6] }[mPref];

    const best = [...pool].sort((a, b) => {
      const ka = loc ? hav(loc.lat, loc.lng, a.lat, a.lng) : 5;
      const kb = loc ? hav(loc.lat, loc.lng, b.lat, b.lng) : 5;
      const sa = weights[0] * (a.r / 5) + weights[1] * (1 - (a.s?.[mSvc] || 0) / maxP) + weights[2] * (1 - Math.min(ka, 20) / 20);
      const sb = weights[0] * (b.r / 5) + weights[1] * (1 - (b.s?.[mSvc] || 0) / maxP) + weights[2] * (1 - Math.min(kb, 20) / 20);
      return sb - sa;
    })[0];

    if (best) {
      sessionStorage.setItem('ash_pre_clinic', String(best.id));
      sessionStorage.setItem('ash_pre_service', mSvc);
      nav('/booking');
    }
  };

  // Radar projection
  const project = (la, ln) => [((ln - 69.18) / 0.18) * 240, ((41.37 - la) / 0.12) * 150];
  const [ux, uy] = loc ? project(loc.lat, loc.lng) : [120, 75];

  return (
    <div className="wrap">
      {/* Hero Section */}
      <section className="hero">
        <div className="rv in">
          <span className="chip" style={{ fontSize: 12, padding: '6px 14px' }}>
            ✨ {t('heroTag')}
          </span>
          <h1 className="h1 mt">{t('aboutTitle')}</h1>
          <p className="lead mt">{t('aboutSub')}</p>
          <div className="row mt2" style={{ gap: 12, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => nav('/clinics')}>
              🏥 {t('goCat')}
            </button>
            <button className="b2" onClick={() => nav('/booking')}>
              📅 {t('goBook')}
            </button>
          </div>
        </div>

        {/* Interactive Tashkent Radar Card */}
        <div className="card pad rv in float-slow">
          <div className="row btw">
            <h3>🧭 {t('locw')}</h3>
            <span className="chip">{db.c.length} {t('cnt')}</span>
          </div>

          <svg
            viewBox="0 0 240 150"
            style={{
              width: '100%',
              marginTop: 14,
              borderRadius: 16,
              border: '1px solid var(--bd)',
              background: 'var(--sand)',
            }}
          >
            {[28, 56, 84].map(r => (
              <circle
                key={r}
                cx={ux}
                cy={uy}
                r={r}
                fill="none"
                stroke="#B07D56"
                strokeOpacity="0.35"
                strokeDasharray="3 4"
              />
            ))}
            {db.c.map(c => {
              const [cx, cy] = project(c.lat, c.lng);
              return (
                <circle
                  key={c.id}
                  cx={Math.min(230, Math.max(10, cx))}
                  cy={Math.min(140, Math.max(10, cy))}
                  r="5"
                  fill="#B07D56"
                  stroke="#fff"
                  strokeWidth="1.5"
                />
              );
            })}
            <circle className="pulse" cx={ux} cy={uy} r="6" fill="#5E8358" />
            <circle cx={ux} cy={uy} r="6" fill="#5E8358" stroke="#fff" strokeWidth="2" />
          </svg>

          <div className="b sm mt">
            {loc ? `📍 ${loc.name}` : t('nloc')}
          </div>

          {nearestClinic && (
            <div className="sand pad mt" style={{ padding: 14, borderRadius: 16 }}>
              <div className="xs mu">{t('nst')}</div>
              <div className="row btw mt" style={{ marginTop: 4 }}>
                <b className="b">{nearestClinic.name}</b>
                <span className="star b">{nearestClinic.r} ★</span>
              </div>
              <div className="xs mu mt" style={{ marginTop: 4 }}>
                📍 {hav(loc.lat, loc.lng, nearestClinic.lat, nearestClinic.lng).toFixed(1)} {t('away')} · {nearestClinic.addr}
              </div>
            </div>
          )}

          <div className="row mt" style={{ gap: 8 }}>
            <button className="btn grow" onClick={detectLocation}>
              {loc ? `↻ ${loc.name}` : `📍 ${t('loc')}`}
            </button>
            <button className="b2" onClick={() => setLmModalOpen(true)} title={t('lmp')}>
              🗺
            </button>
          </div>
        </div>
      </section>

      {/* Animated Stats Strip */}
      <section className="grid g4 mt rv">
        <div className="card pad c hv">
          <div className="h2" style={{ color: 'var(--ac)' }}>
            <AnimatedNumber to={db.c.length} />
          </div>
          <p className="sm mu mt">{t('stClinics')}</p>
        </div>
        <div className="card pad c hv">
          <div className="h2" style={{ color: 'var(--ok)' }}>
            <AnimatedNumber to={8} />
          </div>
          <p className="sm mu mt">{t('stDistricts')}</p>
        </div>
        <div className="card pad c hv">
          <div className="h2" style={{ color: 'var(--ac)' }}>
            <AnimatedNumber to={totalReviews} suffix="+" />
          </div>
          <p className="sm mu mt">{t('stReviews')}</p>
        </div>
        <div className="card pad c hv">
          <div className="h2" style={{ color: 'var(--ok)' }}>0 UZS</div>
          <p className="sm mu mt">{t('stFree')}</p>
        </div>
      </section>

      {/* About Us Editorial Block */}
      <section className="sec rv">
        <div className="sand pad" style={{ padding: '36px 32px' }}>
          <div className="grid g2" style={{ alignItems: 'center', gap: 28 }}>
            <div>
              <span className="chip">Ashotik · Tashkent</span>
              <h2 className="h2 mt">{t('aboutStoryTitle')}</h2>
              <p className="mt">{t('aboutStory1')}</p>
              <p className="mt mu">{t('aboutStory2')}</p>
            </div>
            <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--sh)' }}>
              <img
                src="/photos/09_clinic_reception_clean.png"
                alt="Ashotik Dental Interior"
                style={{ width: '100%', height: 270, objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Ashotik (4 cards) */}
      <section className="sec rv" style={{ paddingTop: 12 }}>
        <h2 className="h2 c">{t('why')}</h2>
        <div className="grid g4 mt2">
          {[
            ['💰', 'w1', 'w1d'],
            ['🛡️', 'w2', 'w2d'],
            ['⚡', 'w3', 'w3d'],
            ['🧭', 'w4', 'w4d'],
          ].map(([emoji, title, desc], i) => (
            <div key={title} className="card pad hv st" style={{ '--i': i }}>
              <div style={{ fontSize: 34 }}>{emoji}</div>
              <h3 className="mt" style={{ fontSize: 18 }}>{t(title)}</h3>
              <p className="mu sm mt">{t(desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Smart Match Widget (leads to Booking without dumping clinic cards on Home) */}
      <section className="sec rv" style={{ paddingTop: 12 }}>
        <div className="card pad" style={{ padding: '32px' }}>
          <div className="row btw wr">
            <div>
              <h2 className="h2">🎯 {t('matcherTitle')}</h2>
              <p className="mu mt">{t('matcherSub')}</p>
            </div>
          </div>

          <div className="grid g3 mt2">
            <label className="f">
              {t('pickS')}
              <select className="in" value={mSvc} onChange={e => setMSvc(e.target.value)}>
                {SERVICES.map(([k]) => (
                  <option key={k} value={k}>{t(k)}</option>
                ))}
              </select>
            </label>

            <label className="f">
              {t('budgetLbl')}: <b className="b">{fmt(mBudget, lang)}</b>
              <input
                type="range"
                min={100000}
                max={15000000}
                step={100000}
                value={mBudget}
                onChange={e => setMBudget(+e.target.value)}
                style={{ marginTop: 14 }}
              />
            </label>

            <label className="f">
              {t('priorityLbl')}
              <select className="in" value={mPref} onChange={e => setMPref(e.target.value)}>
                <option value="r">{t('prRat')}</option>
                <option value="c">{t('prCost')}</option>
                <option value="n">{t('prNear')}</option>
              </select>
            </label>
          </div>

          <div className="row mt2" style={{ gap: 12, flexWrap: 'wrap' }}>
            <button className="btn" onClick={handleSmartMatch}>
              ✨ {t('matchBtn')} →
            </button>
            <button className="b2" onClick={() => nav('/clinics')}>
              {t('goCat')}
            </button>
          </div>
        </div>
      </section>

      {/* Landmark Picker Modal */}
      {lmModalOpen && (
        <div className="ov" onClick={() => setLmModalOpen(false)}>
          <div className="pn" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <div className="row btw">
              <h3>📍 {t('lmp')}</h3>
              <button className="ib" onClick={() => setLmModalOpen(false)}>✕</button>
            </div>
            <div className="col mt">
              {LANDMARKS.map(([label, lat, lng]) => (
                <button
                  key={label}
                  className="b2"
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => {
                    setLoc({ lat, lng, name: label });
                    setLmModalOpen(false);
                    toast(t('loca'));
                  }}
                >
                  📍 {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== 2. CLINICS PAGE (Full catalog, search, filters, tags, details modal) ========== */
function Clinics() {
  const { lang } = useLang();
  const { db, setDB, save, toggleFav } = useDB();
  const { loc } = useLoc();
  const nav = useNavigate();
  const t = (k) => tr(k, lang);

  const [q, setQ] = useState('');
  const [dist, setDist] = useState('');
  const [price, setPrice] = useState('');
  const [sort, setSort] = useState('rec');
  const [tagH24, setTagH24] = useState(false);
  const [tagInst, setTagInst] = useState(false);
  const [tagKids, setTagKids] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState(null);

  useScrollReveal([q, dist, price, sort, tagH24, tagInst, tagKids, lang]);

  const filtered = db.c
    .filter(c => {
      const hay = `${c.name} ${c.addr} ${c.lm} ${c.dr || ''} ${distName(c.d, lang)}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (dist && c.d !== dist) return false;
      if (price && c.p !== +price) return false;
      if (tagH24 && !c.f?.h24) return false;
      if (tagInst && !c.f?.inst) return false;
      if (tagKids && !c.f?.kids) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === 'rat') return b.r - a.r;
      if (sort === 'pri') return (a.s?.caries || 0) - (b.s?.caries || 0);
      if (sort === 'near' && loc) {
        return hav(loc.lat, loc.lng, a.lat, a.lng) - hav(loc.lat, loc.lng, b.lat, b.lng);
      }
      return b.r * 2 - b.p * 0.25 - (a.r * 2 - a.p * 0.25);
    });

  const openDetails = (c) => {
    const next = { ...db, v: (db.v || 0) + 1 };
    setDB(next);
    save(next);
    setSelectedClinic(c);
  };

  const resetFilters = () => {
    setQ('');
    setDist('');
    setPrice('');
    setSort('rec');
    setTagH24(false);
    setTagInst(false);
    setTagKids(false);
  };

  return (
    <div className="wrap sec">
      <div className="row btw wr rv in">
        <div>
          <h1 className="h2">{t('nv1')}</h1>
          <p className="mu sm mt" style={{ marginTop: 4 }}>
            {filtered.length} / {db.c.length} {t('cnt')}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="card pad mt rv in" style={{ padding: 16 }}>
        <div className="grid g4" style={{ gap: 12 }}>
          <input
            className="in"
            placeholder={`🔍 ${t('ph')}`}
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <select className="in" value={dist} onChange={e => setDist(e.target.value)}>
            <option value="">{t('alld')}</option>
            {Object.keys(DISTRICT_NAMES).map(k => (
              <option key={k} value={k}>{distName(k, lang)}</option>
            ))}
          </select>
          <select className="in" value={price} onChange={e => setPrice(e.target.value)}>
            <option value="">{t('allp')}</option>
            <option value="1">{t('p1')}</option>
            <option value="2">{t('p2')}</option>
            <option value="3">{t('p3')}</option>
          </select>
          <select className="in" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="rec">{t('s0')}</option>
            <option value="rat">{t('s1')}</option>
            <option value="pri">{t('s2')}</option>
            {loc && <option value="near">{t('s3')}</option>}
          </select>
        </div>

        <div className="row wr mt" style={{ gap: 8 }}>
          <button className={`tg ${tagH24 ? 'on' : ''}`} onClick={() => setTagH24(!tagH24)}>
            🕒 {t('h24')}
          </button>
          <button className={`tg ${tagInst ? 'on' : ''}`} onClick={() => setTagInst(!tagInst)}>
            💳 {t('inst')}
          </button>
          <button className={`tg ${tagKids ? 'on' : ''}`} onClick={() => setTagKids(!tagKids)}>
            🧸 {t('kids')}
          </button>
          {(q || dist || price || tagH24 || tagInst || tagKids) && (
            <button className="b2 sm" onClick={resetFilters}>
              ✕ {t('rst')}
            </button>
          )}
        </div>
      </div>

      {/* Clinics Grid */}
      <div className="grid g3 mt2">
        {filtered.map((c, i) => (
          <ClinicCard
            key={c.id}
            c={c}
            delay={i}
            onFav={toggleFav}
            onDetails={openDetails}
            onBook={cl => {
              sessionStorage.setItem('ash_pre_clinic', String(cl.id));
              nav('/booking');
            }}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card pad c mt2 rv in" style={{ maxWidth: 440, margin: '36px auto' }}>
          <div style={{ fontSize: 44 }}>🔎</div>
          <p className="mu mt">{t('empty')}</p>
          <button className="btn mt" onClick={resetFilters}>{t('rst')}</button>
        </div>
      )}

      <ClinicModal
        clinic={selectedClinic}
        onClose={() => setSelectedClinic(null)}
        onBook={cl => {
          sessionStorage.setItem('ash_pre_clinic', String(cl.id));
          nav('/booking');
        }}
      />
    </div>
  );
}

/* ========== 3. FAVORITES PAGE ========== */
function Favorites() {
  const { lang } = useLang();
  const { db, setDB, save, toggleFav } = useDB();
  const toast = useToast();
  const nav = useNavigate();
  const t = (k) => tr(k, lang);
  const [selectedClinic, setSelectedClinic] = useState(null);

  const list = db.c.filter(c => db.f.includes(c.id));
  useScrollReveal([list.length, lang]);

  const clearAll = () => {
    const next = { ...db, f: [] };
    setDB(next);
    save(next);
    toast(t('tu'));
  };

  return (
    <div className="wrap sec">
      <div className="row btw wr rv in">
        <div>
          <h1 className="h2">♥ {t('favs')}</h1>
          <p className="mu mt" style={{ marginTop: 6 }}>{t('favsSub')}</p>
        </div>
        {list.length > 0 && (
          <button className="b2 sm" onClick={clearAll}>
            🗑 {t('clearFav')}
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <div className="card pad c mt2 rv in" style={{ maxWidth: 460, margin: '44px auto', padding: 36 }}>
          <div style={{ fontSize: 56 }}>♡</div>
          <p className="mu mt">{t('noFav')}</p>
          <button className="btn mt2" onClick={() => nav('/clinics')}>
            🏥 {t('goCat')}
          </button>
        </div>
      ) : (
        <>
          <div className="grid g3 mt2">
            {list.map((c, i) => (
              <ClinicCard
                key={c.id}
                c={c}
                delay={i}
                onFav={toggleFav}
                onDetails={setSelectedClinic}
                onBook={cl => {
                  sessionStorage.setItem('ash_pre_clinic', String(cl.id));
                  nav('/booking');
                }}
              />
            ))}
          </div>

          {/* Quick Comparison Table when 2+ favorites */}
          {list.length >= 2 && (
            <div className="card pad mt2 rv">
              <h3>⚖️ Сравнение избранных клиник</h3>
              <div className="scroll mt">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>{t('cn')}</th>
                      <th>{t('ds')}</th>
                      <th>★</th>
                      <th>{t('caries')}</th>
                      <th>{t('impl')}</th>
                      <th>{t('clean')}</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map(c => (
                      <tr key={c.id}>
                        <td><b className="b">{c.name}</b></td>
                        <td>{distName(c.d, lang)}</td>
                        <td><b className="star">{Number(c.r).toFixed(1)} ★</b></td>
                        <td>{fmt(c.s?.caries || 0, lang)}</td>
                        <td>{fmt(c.s?.impl || 0, lang)}</td>
                        <td>{fmt(c.s?.clean || 0, lang)}</td>
                        <td>
                          <button
                            className="btn sm"
                            onClick={() => {
                              sessionStorage.setItem('ash_pre_clinic', String(c.id));
                              nav('/booking');
                            }}
                          >
                            {t('book')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      <ClinicModal
        clinic={selectedClinic}
        onClose={() => setSelectedClinic(null)}
        onBook={cl => {
          sessionStorage.setItem('ash_pre_clinic', String(cl.id));
          nav('/booking');
        }}
      />
    </div>
  );
}

/* ========== 4. BOOKING PAGE (Запись на стоматологию + управление записями) ========== */
function Booking() {
  const { lang } = useLang();
  const { db, setDB, save } = useDB();
  const toast = useToast();
  const t = (k) => tr(k, lang);

  const prof = loadProfile();
  const [clinicId, setClinicId] = useState('');
  const [service, setService] = useState('cons');
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [time, setTime] = useState('10:00');
  const [name, setName] = useState(prof.name || '');
  const [phone, setPhone] = useState(prof.phone || '+998');
  const [note, setNote] = useState('');

  useScrollReveal([db.b.length, lang]);

  useEffect(() => {
    const preC = sessionStorage.getItem('ash_pre_clinic');
    const preS = sessionStorage.getItem('ash_pre_service');
    if (preC) {
      setClinicId(preC);
      sessionStorage.removeItem('ash_pre_clinic');
    } else if (db.c[0] && !clinicId) {
      setClinicId(String(db.c[0].id));
    }
    if (preS) {
      setService(preS);
      sessionStorage.removeItem('ash_pre_service');
    }
  }, [db.c, clinicId]);

  const selectedClinicObj = db.c.find(c => String(c.id) === String(clinicId));
  const estimatedCost = selectedClinicObj?.s?.[service] ?? 0;

  const submit = (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (!name.trim() || !date || !clinicId) {
      toast(t('fillAll'));
      return;
    }
    if (!/^\+998\d{9}$/.test(cleanPhone)) {
      toast(t('badPhone'));
      return;
    }

    const next = {
      ...db,
      b: [
        ...db.b,
        {
          id: Date.now(),
          cid: +clinicId,
          s: service,
          d: date,
          tm: time,
          n: name.trim(),
          p: cleanPhone,
          note: note.trim(),
          st: 'new',
        },
      ],
    };
    setDB(next);
    save(next);
    setNote('');
    toast(t('bkOk'));
  };

  const updateBookingStatus = (id, st) => {
    const next = {
      ...db,
      b: db.b.map(item => (item.id === id ? { ...item, st } : item)),
    };
    setDB(next);
    save(next);
  };

  const times = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  const bookingsList = [...db.b].reverse();

  return (
    <div className="wrap sec">
      <div className="rv in">
        <h1 className="h2">📅 {t('bookT')}</h1>
        <p className="lead mt" style={{ marginTop: 6 }}>{t('bookD')}</p>
      </div>

      <div className="grid g2 mt2" style={{ alignItems: 'start', gap: 24 }}>
        {/* Booking Form */}
        <form className="card pad rv in" onSubmit={submit}>
          <label className="f">
            {t('pickC')}
            <select className="in" value={clinicId} onChange={e => setClinicId(e.target.value)} required>
              {db.c.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({distName(c.d, lang)})
                </option>
              ))}
            </select>
          </label>

          <label className="f mt">
            {t('pickS')}
            <select className="in" value={service} onChange={e => setService(e.target.value)}>
              {SERVICES.map(([k]) => (
                <option key={k} value={k}>
                  {t(k)}
                </option>
              ))}
            </select>
          </label>

          {selectedClinicObj && (
            <div className="sand pad mt" style={{ padding: '12px 16px', borderRadius: 16 }}>
              <div className="row btw sm">
                <span className="mu">{t('estPrice')}:</span>
                <b className="b" style={{ color: 'var(--ac)', fontSize: 15 }}>
                  {fmt(estimatedCost, lang)}
                </b>
              </div>
              <div className="xs mu mt" style={{ marginTop: 4 }}>
                📍 {selectedClinicObj.addr} · 👨‍⚕️ {selectedClinicObj.dr}
              </div>
            </div>
          )}

          <div className="grid g2 mt">
            <label className="f">
              {t('pickD')}
              <input
                type="date"
                className="in"
                value={date}
                min={new Date().toISOString().slice(0, 10)}
                onChange={e => setDate(e.target.value)}
                required
              />
            </label>
            <label className="f">
              {t('pickT')}
              <select className="in" value={time} onChange={e => setTime(e.target.value)}>
                {times.map(tm => (
                  <option key={tm} value={tm}>{tm}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid g2 mt">
            <label className="f">
              {t('yourN')}
              <input
                className="in"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                placeholder="Азиз"
              />
            </label>
            <label className="f">
              {t('phone')}
              <input
                className="in"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                required
                placeholder="+998901234567"
              />
            </label>
          </div>

          <label className="f mt">
            {t('comment')}
            <input
              className="in"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="..."
            />
          </label>

          <button type="submit" className="btn mt2" style={{ width: '100%' }}>
            ✅ {t('sendB')}
          </button>
        </form>

        {/* Active Appointments List */}
        <div className="card pad rv in">
          <div className="row btw">
            <h3>📋 {t('activeBookings')}</h3>
            <span className="chip">{bookingsList.length}</span>
          </div>

          {bookingsList.length === 0 ? (
            <div className="sand pad c mt" style={{ padding: 28, borderRadius: 18 }}>
              <div style={{ fontSize: 40 }}>🗓️</div>
              <p className="mu sm mt">{t('noBk')}</p>
            </div>
          ) : (
            <div className="col mt" style={{ maxHeight: 520, overflowY: 'auto' }}>
              {bookingsList.map(b => {
                const cl = db.c.find(x => x.id === b.cid);
                const statusColor =
                  b.st === 'conf' ? 'var(--ac)' : b.st === 'canc' ? '#B3261E' : 'var(--ok)';
                return (
                  <div
                    key={b.id}
                    className="sand pad"
                    style={{
                      padding: 16,
                      borderRadius: 18,
                      opacity: b.st === 'canc' ? 0.65 : 1,
                    }}
                  >
                    <div className="row btw wr">
                      <b className="b" style={{ fontSize: 16 }}>{cl?.name || 'Клиника'}</b>
                      <span
                        className="chip"
                        style={{ background: statusColor, color: '#fff' }}
                      >
                        {t({ new: 'stn', conf: 'stc', canc: 'stx' }[b.st] || 'stn')}
                      </span>
                    </div>
                    <div className="sm mt" style={{ marginTop: 6 }}>
                      🦷 <b>{t(b.s)}</b> · 📅 {b.d} в <b>{b.tm}</b>
                    </div>
                    <div className="xs mu mt" style={{ marginTop: 4 }}>
                      👤 {b.n} · 📞 {b.p}
                    </div>
                    {b.note && (
                      <div className="xs mu mt" style={{ marginTop: 4 }}>
                        💬 {b.note}
                      </div>
                    )}
                    {b.st !== 'canc' && (
                      <div className="row mt" style={{ gap: 8 }}>
                        {b.st === 'new' && (
                          <button
                            className="btn sm"
                            style={{ padding: '5px 12px', fontSize: 12 }}
                            onClick={() => updateBookingStatus(b.id, 'conf')}
                          >
                            ✓ {t('confirmBk')}
                          </button>
                        )}
                        <button
                          className="b2 sm"
                          style={{ padding: '5px 12px', fontSize: 12 }}
                          onClick={() => updateBookingStatus(b.id, 'canc')}
                        >
                          ✕ {t('cancelBk')}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ========== 5. PROFILE PAGE (Personal info, Dark/Light mode toggle, Language, Activity) ========== */
function Profile() {
  const { lang, setLang, theme, toggleTheme } = useLang();
  const { db } = useDB();
  const toast = useToast();
  const nav = useNavigate();
  const t = (k) => tr(k, lang);

  const [prof, setProf] = useState(() => loadProfile());

  const handleSave = (e) => {
    e.preventDefault();
    saveProfile(prof);
    toast(t('profileSaved'));
  };

  return (
    <div className="wrap sec">
      <div className="rv in">
        <h1 className="h2">👤 {t('profile')}</h1>
        <p className="lead mt" style={{ marginTop: 6 }}>{t('profileSub')}</p>
      </div>

      <div className="grid g2 mt2" style={{ alignItems: 'start', gap: 24 }}>
        {/* Patient Info Form */}
        <form className="card pad rv in" onSubmit={handleSave}>
          <div className="row" style={{ gap: 14, marginBottom: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'var(--soft)',
                color: 'var(--ac)',
                display: 'grid',
                placeItems: 'center',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              {(prof.name || 'A')[0].toUpperCase()}
            </div>
            <div>
              <h3 style={{ fontSize: 19 }}>{prof.name || 'Пациент'}</h3>
              <span className="sm mu">{distName(prof.district, lang)} · {prof.phone}</span>
            </div>
          </div>

          <label className="f mt">
            {t('yourN')}
            <input
              className="in"
              value={prof.name}
              onChange={e => setProf({ ...prof, name: e.target.value })}
            />
          </label>

          <label className="f mt">
            {t('phone')}
            <input
              className="in"
              value={prof.phone}
              onChange={e => setProf({ ...prof, phone: e.target.value })}
            />
          </label>

          <label className="f mt">
            {t('districtLbl')}
            <select
              className="in"
              value={prof.district}
              onChange={e => setProf({ ...prof, district: e.target.value })}
            >
              {Object.keys(DISTRICT_NAMES).map(k => (
                <option key={k} value={k}>{distName(k, lang)}</option>
              ))}
            </select>
          </label>

          <label className="f mt">
            {t('allergyLbl')}
            <textarea
              className="in"
              rows={2}
              value={prof.notes}
              onChange={e => setProf({ ...prof, notes: e.target.value })}
              placeholder="Например: аллергия на лидокаин..."
            />
          </label>

          <button type="submit" className="btn mt2" style={{ width: '100%' }}>
            💾 {t('saveProfile')}
          </button>
        </form>

        {/* Settings: Animated Dark/Light Mode + Language + Stats */}
        <div className="col" style={{ gap: 20 }}>
          <div className="card pad rv in">
            <h3>🎨 {t('settings')}</h3>

            <div className="mt">
              <div className="xs mu b" style={{ marginBottom: 8 }}>{t('theme')}</div>
              <div
                className="sand pad row btw"
                style={{ padding: '14px 18px', borderRadius: 18, cursor: 'pointer' }}
                onClick={e => toggleTheme(e)}
              >
                <div>
                  <b className="b">{theme === 'dark' ? `🌙 ${t('dark')}` : `☀️ ${t('light')}`}</b>
                  <div className="xs mu">
                    {theme === 'dark' ? 'Тёмная палитра для комфорта глаз' : 'Тёплая молочно-фисташковая палитра'}
                  </div>
                </div>
                <button
                  type="button"
                  className={`theme-toggle ${theme === 'dark' ? 'is-dark' : ''}`}
                  aria-label="Switch Theme"
                >
                  <span className="icon-sun">☀️</span>
                  <span className="icon-moon">🌙</span>
                  <span className="thumb">{theme === 'dark' ? '🌙' : '☀️'}</span>
                </button>
              </div>
            </div>

            <div className="mt2">
              <div className="xs mu b" style={{ marginBottom: 8 }}>{t('lang')}</div>
              <div className="seg" style={{ width: '100%' }}>
                {[
                  ['ru', '🇷🇺 Русский'],
                  ['uz', "🇺🇿 O'zbekcha"],
                  ['en', '🇬🇧 English'],
                ].map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    className={lang === code ? 'on grow' : 'grow'}
                    style={{ padding: '10px 12px', fontSize: 13 }}
                    onClick={() => setLang(code)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card pad rv in">
            <h3>📊 {t('statsTitle')}</h3>
            <div className="grid g2 mt">
              <div
                className="sand pad c hv"
                style={{ padding: 16, borderRadius: 18, cursor: 'pointer' }}
                onClick={() => nav('/favorites')}
              >
                <div className="h2" style={{ color: 'var(--ok)' }}>{db.f.length}</div>
                <div className="sm mu mt">♥ {t('favs')}</div>
              </div>
              <div
                className="sand pad c hv"
                style={{ padding: 16, borderRadius: 18, cursor: 'pointer' }}
                onClick={() => nav('/booking')}
              >
                <div className="h2" style={{ color: 'var(--ac)' }}>{db.b.length}</div>
                <div className="sm mu mt">📅 {t('myBk')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========== ADMIN PANEL (Bonus route /admin with left sidebar) ========== */
function Admin() {
  const { lang } = useLang();
  const { db, setDB, save } = useDB();
  const t = (k) => tr(k, lang);
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('ash_adm') === '1');
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('dash');
  const [search, setSearch] = useState('');
  const [confirmDel, setConfirmDel] = useState(null);

  const doLogin = () => {
    if (login === 'salom' && pass === '0000') {
      sessionStorage.setItem('ash_adm', '1');
      setAuthed(true);
      setErr('');
    } else setErr(t('bad'));
  };

  const logout = () => {
    sessionStorage.removeItem('ash_adm');
    setAuthed(false);
  };

  const resetDB = () => {
    const next = { c: seedClinics(), f: [], b: [], v: 0, fa: 0 };
    setDB(next);
    save(next);
    setConfirmDel(null);
  };

  const deleteClinic = (id) => {
    const next = { ...db, c: db.c.filter(x => x.id !== id), f: db.f.filter(x => x !== id) };
    setDB(next);
    save(next);
    setConfirmDel(null);
  };

  if (!authed) {
    return (
      <div className="wrap sec">
        <div className="card pad rv in" style={{ maxWidth: 400, margin: '48px auto' }}>
          <h2>🛡 Admin Panel</h2>
          <div className="col mt">
            <input className="in" placeholder={t('lg')} value={login} onChange={e => setLogin(e.target.value)} />
            <input
              type="password"
              className="in"
              placeholder={t('pw')}
              value={pass}
              onChange={e => setPass(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && doLogin()}
            />
            <div className="sm" style={{ color: '#B3261E', minHeight: 18 }}>{err}</div>
            <button className="btn" onClick={doLogin}>{t('ent')}</button>
            <div className="xs mu c">💡 {t('demo')}</div>
          </div>
        </div>
      </div>
    );
  }

  const C = db.c;
  const avg = C.length ? C.reduce((s, c) => s + Number(c.r), 0) / C.length : 0;
  const byDist = {};
  C.forEach(c => {
    byDist[c.d] = (byDist[c.d] || 0) + 1;
  });
  const mx = Math.max(1, ...Object.values(byDist));
  const byPrice = [0, 0, 0];
  C.forEach(c => {
    byPrice[(c.p || 1) - 1]++;
  });
  const mp = Math.max(1, ...byPrice);
  const filtered = C.filter(c => !search || (c.name + distName(c.d, lang)).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="wrap sec admin-layout">
      <aside className="card pad admin-side rv in">
        <h3 style={{ fontSize: 15, marginBottom: 10 }}>🛡 Admin</h3>
        {[
          ['dash', '📊', 'dash'],
          ['clinics', '🦷', 'clinics'],
          ['bookings', '📋', 'bookings'],
        ].map(([id, icon, label]) => (
          <button key={id} className={`tg side-btn ${tab === id ? 'on' : ''}`} onClick={() => setTab(id)}>
            {icon} {t(label)}
          </button>
        ))}
        <hr className="hr" />
        <button className="btn side-btn" onClick={() => setConfirmDel('reset')}>↺ {t('rdb')}</button>
        <button className="b2 side-btn" style={{ marginTop: 8 }} onClick={logout}>{t('out')}</button>
      </aside>

      <div className="admin-main">
        {tab === 'dash' && (
          <>
            <h2 className="rv in">🛡 Dashboard</h2>
            <div className="grid g5 mt">
              {[
                [t('k1'), C.length],
                [t('k2'), avg.toFixed(2)],
                [t('k3'), db.v],
                [t('k4'), db.b.length],
                [t('k5'), db.f.length],
              ].map(([label, val], i) => (
                <div key={i} className="card pad kpi rv in">
                  <b>{val}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="grid g2 mt">
              <div className="card pad rv in">
                <h3>{t('byd')}</h3>
                {Object.keys(DISTRICT_NAMES).map(d => (
                  <div key={d} className="bar">
                    <span>{distName(d, lang)}</span>
                    <i style={{ width: `${((byDist[d] || 0) / mx) * 100}%` }} />
                    <b>{byDist[d] || 0}</b>
                  </div>
                ))}
              </div>
              <div className="card pad rv in">
                <h3>{t('byp')}</h3>
                {byPrice.map((v, i) => (
                  <div key={i} className="bar">
                    <span>{'$'.repeat(i + 1)}</span>
                    <i className="k" style={{ width: `${(v / mp) * 100}%` }} />
                    <b>{v}</b>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'clinics' && (
          <>
            <div className="row btw wr rv in">
              <h2>{t('clinics')}</h2>
              <input className="in" style={{ maxWidth: 240 }} placeholder={t('srch')} value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="card pad mt rv in">
              <div className="scroll">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>{t('cn')}</th>
                      <th>{t('ds')}</th>
                      <th>★</th>
                      <th>{t('ac')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(c => (
                      <tr key={c.id}>
                        <td><b className="b">{c.name}</b></td>
                        <td>{distName(c.d, lang)}</td>
                        <td>{Number(c.r).toFixed(1)}</td>
                        <td>
                          <button className="b2" onClick={() => setConfirmDel(c.id)}>🗑</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'bookings' && (
          <>
            <h2 className="rv in">{t('lastb')}</h2>
            <div className="card pad mt rv in">
              <div className="scroll">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Дата</th>
                      <th>Имя</th>
                      <th>Телефон</th>
                      <th>Клиника</th>
                      <th>Статус</th>
                    </tr>
                  </thead>
                  <tbody>
                    {db.b.length === 0 ? (
                      <tr><td colSpan={5} className="mu">{t('noBk')}</td></tr>
                    ) : (
                      db.b.slice(-20).reverse().map(b => {
                        const cl = db.c.find(x => x.id === b.cid);
                        return (
                          <tr key={b.id}>
                            <td>{b.d} {b.tm}</td>
                            <td>{b.n}</td>
                            <td>{b.p}</td>
                            <td>{cl?.name || '—'}</td>
                            <td>
                              <span className="chip">
                                {t({ new: 'stn', conf: 'stc', canc: 'stx' }[b.st] || 'stn')}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {confirmDel && (
        <div className="ov" onClick={() => setConfirmDel(null)}>
          <div className="pn" onClick={e => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <h3>{confirmDel === 'reset' ? `${t('rdb')}?` : `${t('cfm')}?`}</h3>
            <div className="row mt">
              <button className="btn bd" onClick={() => (confirmDel === 'reset' ? resetDB() : deleteClinic(confirmDel))}>
                {confirmDel === 'reset' ? 'OK' : t('del')}
              </button>
              <button className="b2" onClick={() => setConfirmDel(null)}>{t('no')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========== APP ROOT ========== */
export default function App() {
  const [lang, setLangState] = useState(() => localStorage.getItem('ash_lang') || 'ru');
  const [theme, setTheme] = useState(() => localStorage.getItem('ash_th') || 'light');
  const [ripple, setRipple] = useState(null);
  const [db, setDB] = useState(() => loadDB());
  const [loc, setLocState] = useState(() => {
    try {
      const raw = sessionStorage.getItem('ash_loc');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((msg) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(x => x.id !== id)), 2800);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('ash_th', theme);
  }, [theme]);

  const setLang = (l) => {
    setLangState(l);
    localStorage.setItem('ash_lang', l);
  };

  // Animated theme switcher with radial ripple wave from click coordinates
  const toggleTheme = (e) => {
    const x = e?.clientX ? `${e.clientX}px` : '90%';
    const y = e?.clientY ? `${e.clientY}px` : '30px';
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setRipple({
      id: Date.now(),
      x,
      y,
      color: nextTheme === 'dark' ? '#141210' : '#FBF9F5',
    });
    setTheme(nextTheme);
    setTimeout(() => setRipple(null), 680);
  };

  const setLoc = (o) => {
    setLocState(o);
    sessionStorage.setItem('ash_loc', JSON.stringify(o));
  };

  const save = useCallback((next) => {
    saveDB(next || db);
  }, [db]);

  const toggleFav = (id) => {
    const isAdded = !db.f.includes(id);
    setDB(prev => {
      const f = prev.f.includes(id) ? prev.f.filter(x => x !== id) : [...prev.f, id];
      const next = { ...prev, f, fa: (prev.fa || 0) + (isAdded ? 1 : 0) };
      saveDB(next);
      return next;
    });
    toast(tr(isAdded ? 'tf' : 'tu', lang));
  };

  return (
    <LangCtx.Provider value={{ lang, setLang, theme, toggleTheme }}>
      <DBCtx.Provider value={{ db, setDB, save, toggleFav }}>
        <LocCtx.Provider value={{ loc, setLoc }}>
          <ToastCtx.Provider value={toast}>
            <BrowserRouter>
              {ripple && (
                <div
                  key={ripple.id}
                  className="theme-wave"
                  style={{
                    '--tx': ripple.x,
                    '--ty': ripple.y,
                    background: ripple.color,
                  }}
                />
              )}
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/clinics" element={<Clinics />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/booking" element={<Booking />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/admin" element={<Admin />} />
                </Routes>
              </Layout>
              <div id="tst">
                {toasts.map(item => (
                  <div key={item.id} className="toast">{item.msg}</div>
                ))}
              </div>
            </BrowserRouter>
          </ToastCtx.Provider>
        </LocCtx.Provider>
      </DBCtx.Provider>
    </LangCtx.Provider>
  );
}
