/* ============================================================
   Yungata Resorts — UI primitives, Header, Footer, SearchBar
   ============================================================ */
const { useState, useEffect, useRef, createContext, useContext, useCallback } = React;

/* ---------- Icons (inline, uniform line set) ---------- */
const ICONS = {
  menu:'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'chevron-left':'<polyline points="15 18 9 12 15 6"/>',
  'chevron-right':'<polyline points="9 18 15 12 9 6"/>',
  'chevron-down':'<polyline points="6 9 12 15 18 9"/>',
  search:'<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  'map-pin':'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  'check-circle':'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  'arrow-right':'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  'arrow-up-down':'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
  info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  wifi:'<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  wind:'<path d="M9.59 4.59A2 2 0 1 1 11 8H2"/><path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"/><path d="M9.59 19.41A2 2 0 1 0 11 16H2"/>',
  tv:'<rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17 2 12 7 7 2"/>',
  refrigerator:'<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="5" y1="10" x2="19" y2="10"/><line x1="9" y1="5" x2="9" y2="7"/><line x1="9" y1="13" x2="9" y2="16"/>',
  bath:'<path d="M4 12V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2"/><circle cx="6" cy="6" r="0.5"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M4 12v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3"/><line x1="7" y1="19" x2="6" y2="22"/><line x1="17" y1="19" x2="18" y2="22"/>',
  sun:'<circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/>',
  'utensils-crossed':'<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  baby:'<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M17.5 8a9 9 0 0 1 3.3 4.2 2 2 0 0 1 0 3.6A9 9 0 0 1 12 21a9 9 0 0 1-8.8-5.2 2 2 0 0 1 0-3.6A9 9 0 0 1 12 7"/>',
  waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1"/>',
  trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
  car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  coffee:'<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
  'washing-machine':'<rect x="3" y="2" width="18" height="20" rx="2"/><path d="M6 6h.01"/><path d="M10 6h.01"/><circle cx="12" cy="14" r="5"/><path d="M12 19a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"/>',
  home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  percent:'<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'credit-card':'<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21l8.84-8.61a5.5 5.5 0 0 0 0-7.78z"/>',
};
function Icon({ name, fill, className, style }) {
  const inner = ICONS[name] || '';
  return (
    <svg className={'ic ' + (className||'')} viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" style={style}
      dangerouslySetInnerHTML={{ __html: inner }} />
  );
}

/* ---------- App context ---------- */
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

/* ---------- helpers ---------- */
function money(bgn, eur, cur) {
  if (bgn == null) return { main: '—', sub: '' };
  if (cur === 'EUR') return { main: '€' + eur, sub: bgn.toFixed(2) + ' лв' };
  return { main: bgn.toFixed(2) + ' лв', sub: '€' + eur };
}
function L(obj, lang) { return obj ? (obj[lang] != null ? obj[lang] : obj.bg) : ''; }

/* ---------- StarRating ---------- */
function Stars({ n }) {
  return (
    <span className="stars" aria-label={n + ' stars'}>
      {Array.from({ length: n }).map((_, i) => <Icon key={i} name="star" fill />)}
    </span>
  );
}

/* ---------- Header ---------- */
function Header({ onMenu }) {
  const { lang, setLang, currency, setCurrency, route, navigate, t } = useApp();
  const items = [
    ['home', t.nav_home, ''],
    ['stays', t.nav_stays, 'stays'],
    ['offers', t.nav_offers, 'offers'],
    ['contact', t.nav_contact, 'contact'],
  ];
  const isActive = (key) => {
    if (key === 'home') return route.view === 'home';
    if (key === 'stays') return route.view === 'stays' || route.view === 'property';
    return route.view === key;
  };
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="#/" onClick={(e)=>{e.preventDefault();navigate('/');}}>
          <img src={LOGO} alt="Yungata Resorts" />
          <span className="bk"><b>Yungata</b><span>Resorts · since 2008</span></span>
        </a>
        <nav className="nav">
          {items.map(([key, label, path]) => (
            <a key={key} href={'#/' + path} className={isActive(key) ? 'active' : ''}
               onClick={(e)=>{e.preventDefault();navigate('/' + path);}}>{label}</a>
          ))}
        </nav>
        <div className="header-tools">
          <div className="toggle">
            <button className={currency==='BGN'?'on':''} onClick={()=>setCurrency('BGN')}>лв</button>
            <button className={currency==='EUR'?'on':''} onClick={()=>setCurrency('EUR')}>€</button>
          </div>
          <div className="toggle lang">
            <button className={lang==='bg'?'on':''} onClick={()=>setLang('bg')}>BG</button>
            <button className={lang==='en'?'on':''} onClick={()=>setLang('en')}>EN</button>
          </div>
          <a className="btn btn--gold btn--sm hide-sm" href="#/contact"
             onClick={(e)=>{e.preventDefault();navigate('/contact');}}>{t.book_now}</a>
          <button className="hamburger" onClick={onMenu} aria-label="Menu"><Icon name="menu" /></button>
        </div>
      </div>
    </header>
  );
}

/* ---------- Mobile drawer ---------- */
function Drawer({ open, onClose }) {
  const { t, navigate } = useApp();
  const items = [['', t.nav_home], ['stays', t.nav_stays], ['offers', t.nav_offers], ['contact', t.nav_contact]];
  return (
    <div className={'drawer' + (open ? ' open' : '')}>
      <div className="drawer__scrim" onClick={onClose}></div>
      <div className="drawer__panel">
        <div className="drawer__head">
          <img src={LOGO} alt="" style={{height:'42px'}} />
          <button onClick={onClose} aria-label="Close"><Icon name="x" /></button>
        </div>
        {items.map(([path, label]) => (
          <a key={path} href={'#/' + path} onClick={(e)=>{e.preventDefault();navigate('/' + path);onClose();}}>{label}</a>
        ))}
      </div>
    </div>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  const { t, lang, navigate } = useApp();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src={LOGO} alt="Yungata Resorts" />
            <p>{t.foot_tag}</p>
            <div className="foot-social">
              <a href={CONTACT.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Icon name="instagram" /></a>
              <a href={CONTACT.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href={CONTACT.tiktok} target="_blank" rel="noopener" aria-label="TikTok"><Icon name="music" /></a>
            </div>
          </div>
          <div className="foot-col">
            <h5>{t.foot_stays}</h5>
            <ul>
              {PROP_ORDER.map(id => (
                <li key={id}><a href={'#/stay/'+id} onClick={(e)=>{e.preventDefault();navigate('/stay/'+id);}}>{L(PROPERTIES[id].name, lang)}</a></li>
              ))}
            </ul>
          </div>
          <div className="foot-col">
            <h5>{t.foot_explore}</h5>
            <ul>
              <li><a href="#/stays" onClick={(e)=>{e.preventDefault();navigate('/stays');}}>{t.nav_stays}</a></li>
              <li><a href="#/offers" onClick={(e)=>{e.preventDefault();navigate('/offers');}}>{t.nav_offers}</a></li>
              <li><a href="#/contact" onClick={(e)=>{e.preventDefault();navigate('/contact');}}>{t.nav_contact}</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>{t.foot_contact}</h5>
            <ul>
              {CONTACT.phones.map(p => (
                <li key={p} className="row"><Icon name="phone" /><a href={'tel:'+p.replace(/\s/g,'')}>{p}</a></li>
              ))}
              <li className="row"><Icon name="mail" /><a href={'mailto:'+CONTACT.email}>{CONTACT.email}</a></li>
              <li className="row"><Icon name="map-pin" /><span>Синеморец · Ахтопол · Гърция</span></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Yungata Resorts. {t.rights}</span>
          <span>{t.made}</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, ICONS, AppCtx, useApp, money, L, Stars, Header, Drawer, Footer });
