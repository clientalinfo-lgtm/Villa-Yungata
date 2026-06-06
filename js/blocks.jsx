/* ============================================================
   Yungata Resorts — Blocks (search, cards, gallery, calendar, table, form)
   ============================================================ */

/* ---------- date helpers ---------- */
function ymd(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function parseISO(s){ const [y,m,d]=s.split('-').map(Number); return new Date(y, m-1, d); }
function addDays(d,n){ const x=new Date(d); x.setDate(x.getDate()+n); return x; }
function fmtDate(s, lang){ if(!s) return ''; const d=parseISO(s); const t=I18N[lang];
  return d.getDate()+' '+t.months[d.getMonth()].slice(0,3).toLowerCase()+' '+d.getFullYear(); }
function isBooked(id, dateStr){
  const av = AVAILABILITY[id]; if(!av) return false;
  if(av.booked==='ALL') return true;
  return av.booked.some(r => dateStr>=r.from && dateStr<=r.to);
}
function anyBookedBetween(id, aStr, bStr){
  let d = addDays(parseISO(aStr),1); const end = parseISO(bStr);
  while(d < end){ if(isBooked(id, ymd(d))) return true; d=addDays(d,1); }
  return false;
}
function nightsBetween(a,b){ return Math.round((parseISO(b)-parseISO(a))/86400000); }

/* ---------- SearchBar (hero) ---------- */
function SearchBar() {
  const { t, lang, currency, navigate } = useApp();
  const [where, setWhere] = useState('');
  const [ci, setCi] = useState('');
  const [co, setCo] = useState('');
  const [guests, setGuests] = useState(2);
  const submit = (e) => {
    e.preventDefault();
    const id = where || 'vila-yungata';
    const q = new URLSearchParams();
    if(ci) q.set('in', ci); if(co) q.set('out', co); q.set('guests', guests);
    navigate('/stay/' + id + (q.toString() ? '?' + q.toString() : ''));
  };
  const today = ymd(new Date());
  return (
    <form className="searchbar" onSubmit={submit}>
      <div className="searchbar__gold"></div>
      <div style={{display:'contents'}}>
        <div className="field">
          <label><Icon name="map-pin" />{t.sb_where}</label>
          <select value={where} onChange={e=>setWhere(e.target.value)}>
            <option value="">{t.sb_where_any}</option>
            {PROP_ORDER.map(id => <option key={id} value={id}>{L(PROPERTIES[id].name, lang)} · {L(PROPERTIES[id].place, lang).split(',')[0]}</option>)}
          </select>
        </div>
        <div className="field">
          <label><Icon name="calendar" />{t.sb_checkin}</label>
          <input type="date" value={ci} min={today} onChange={e=>{setCi(e.target.value); if(co && e.target.value>=co) setCo('');}} />
        </div>
        <div className="field">
          <label><Icon name="calendar" />{t.sb_checkout}</label>
          <input type="date" value={co} min={ci||today} onChange={e=>setCo(e.target.value)} />
        </div>
        <div className="field">
          <label><Icon name="users" />{t.sb_guests}</label>
          <select value={guests} onChange={e=>setGuests(+e.target.value)}>
            {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n===1?t.guests_one:t.guests_many}</option>)}
          </select>
        </div>
        <button className="btn btn--primary btn--lg" type="submit"><Icon name="search" />{t.sb_search}</button>
      </div>
    </form>
  );
}

/* ---------- PropertyCard ---------- */
function PropertyCard({ id }) {
  const { t, lang, currency, navigate } = useApp();
  const p = PROPERTIES[id];
  const m = money(p.fromBGN, p.fromEUR, currency);
  return (
    <article className="pcard" onClick={()=>navigate('/stay/'+id)} style={{cursor:'pointer'}}>
      <div className="pcard__media">
        <img src={wixImg(p.cover, 720, 540)} alt={L(p.name, lang)} loading="lazy" />
        <div className="pcard__tag">
          {p.available2026
            ? <span className="badge badge--green"><Icon name="check" />{t.available}</span>
            : <span className="badge badge--red"><Icon name="info" />{t.sold_2026}</span>}
        </div>
        <div className="pcard__loc"><Icon name="map-pin" />{L(p.place, lang)}</div>
      </div>
      <div className="pcard__body">
        <div className="pcard__rate"><Stars n={p.stars} /></div>
        <h3>{L(p.name, lang)}</h3>
        <p className="pcard__desc">{L(p.short, lang)}</p>
        <div className="pcard__amen">
          {p.amenities.slice(0,4).map((a,i)=>(
            <span className="mini" key={i}><Icon name={a.ic} />{L(a, lang)}</span>
          ))}
        </div>
        <div className="pcard__foot">
          {p.fromBGN != null ? (
            <div className="price">
              <small>{t.from}</small>
              <b>{m.main} <span className="cur">{m.sub}</span></b>
              <span className="per">/ {t.per_night}</span>
            </div>
          ) : <div className="price"><small>2026</small><b style={{fontSize:'15px'}}>{t.sold_2026}</b></div>}
          <span className="btn btn--ghost btn--sm">{t.view_details}<Icon name="arrow-right" /></span>
        </div>
      </div>
    </article>
  );
}

/* ---------- Gallery + Lightbox ---------- */
function Gallery({ images, alt }) {
  const { t } = useApp();
  const [lb, setLb] = useState(-1);
  const show = images.slice(0, 5);
  return (
    <React.Fragment>
      <div className="gallery">
        {show.map((img, i) => (
          <div key={i}
            className={'g' + (i===0?' g--main':'') + (i===4 && images.length>5?' g--more':'')}
            data-more={'+'+(images.length-5)}
            onClick={()=>setLb(i)}>
            <img src={wixImg(img, i===0?900:460, i===0?700:360)} alt={alt+' '+(i+1)} loading="lazy" />
          </div>
        ))}
        <button className="gallery-allbtn" onClick={()=>setLb(0)}><Icon name="search" />{images.length} {t.photos}</button>
      </div>
      {lb>=0 && <Lightbox images={images} index={lb} setIndex={setLb} alt={alt} />}
    </React.Fragment>
  );
}
function Lightbox({ images, index, setIndex, alt }) {
  const close = ()=>setIndex(-1);
  const prev = (e)=>{ e&&e.stopPropagation(); setIndex((index-1+images.length)%images.length); };
  const next = (e)=>{ e&&e.stopPropagation(); setIndex((index+1)%images.length); };
  useEffect(() => {
    const onKey = (e) => { if(e.key==='Escape') close(); if(e.key==='ArrowLeft') prev(); if(e.key==='ArrowRight') next(); };
    window.addEventListener('keydown', onKey);
    return ()=>window.removeEventListener('keydown', onKey);
  });
  return (
    <div className="lightbox" onClick={close}>
      <button className="lightbox__close" onClick={close} aria-label="Close"><Icon name="x" /></button>
      <button className="lightbox__nav prev" onClick={prev} aria-label="Previous"><Icon name="chevron-left" /></button>
      <img src={wixImg(images[index], 1400, 1000, 'fit')} alt={alt} onClick={e=>e.stopPropagation()} />
      <button className="lightbox__nav next" onClick={next} aria-label="Next"><Icon name="chevron-right" /></button>
      <div className="lightbox__count">{index+1} / {images.length}</div>
    </div>
  );
}

/* ---------- Amenities ---------- */
function AmenityList({ items }) {
  const { lang } = useApp();
  return (
    <div className="amen-grid">
      {items.map((a,i)=>(
        <div className="amen" key={i}><Icon name={a.ic} /><span>{L(a, lang)}</span></div>
      ))}
    </div>
  );
}

/* ---------- Availability Calendar ---------- */
function MonthGrid({ id, year, month, sel, onPick }) {
  const { lang } = useApp();
  const t = I18N[lang];
  const today = new Date(); today.setHours(0,0,0,0);
  const first = new Date(year, month, 1);
  let startDow = (first.getDay() + 6) % 7; // Mon=0
  const days = new Date(year, month+1, 0).getDate();
  const cells = [];
  for(let i=0;i<startDow;i++) cells.push(null);
  for(let d=1; d<=days; d++) cells.push(new Date(year, month, d));
  const inSeason = (ds) => ds >= SEASON_RANGE.start && ds <= SEASON_RANGE.end;
  return (
    <div className="cal">
      <div className="cal__head"><span className="m">{t.months[month]} {year}</span></div>
      <div className="cal__grid">
        {t.dow.map(d => <div className="cal__dow" key={d}>{d}</div>)}
        {cells.map((c, i) => {
          if(!c) return <div key={i} className="cal__day empty"></div>;
          const ds = ymd(c);
          const past = c < today || !inSeason(ds);
          const booked = isBooked(id, ds);
          let cls = 'cal__day';
          if(past){ cls += ' past'; }
          else if(booked){ cls += ' booked'; }
          else { cls += ' free'; }
          if(sel.ci===ds){ cls += ' sel start'; }
          else if(sel.co===ds){ cls += ' sel end'; }
          else if(sel.ci && sel.co && ds>sel.ci && ds<sel.co){ cls += ' inrange'; }
          return (
            <div key={i} className={cls}
              onClick={(!past && !booked) ? ()=>onPick(ds) : undefined}>{c.getDate()}</div>
          );
        })}
      </div>
    </div>
  );
}
function Calendar({ id, sel, setSel }) {
  const { t } = useApp();
  const [base, setBase] = useState(0); // 0=>Jun, max so right month <= Sep
  const months = [[2026,5],[2026,6],[2026,7],[2026,8]]; // Jun..Sep
  const left = months[base], right = months[base+1];
  const pick = (ds) => {
    if(!sel.ci || (sel.ci && sel.co)) { setSel({ ci: ds, co: null }); return; }
    if(ds <= sel.ci) { setSel({ ci: ds, co: null }); return; }
    if(anyBookedBetween(id, sel.ci, ds)) { setSel({ ci: ds, co: null }); return; }
    setSel({ ci: sel.ci, co: ds });
  };
  return (
    <div>
      <div className="cal__nav" style={{justifyContent:'space-between', marginBottom:'12px', display:'flex'}}>
        <button onClick={()=>setBase(Math.max(0, base-1))} disabled={base===0} aria-label="prev"><Icon name="chevron-left" /></button>
        <button onClick={()=>setBase(Math.min(months.length-2, base+1))} disabled={base>=months.length-2} aria-label="next"><Icon name="chevron-right" /></button>
      </div>
      <div className="cal-wrap">
        <MonthGrid id={id} year={left[0]} month={left[1]} sel={sel} onPick={pick} />
        <MonthGrid id={id} year={right[0]} month={right[1]} sel={sel} onPick={pick} />
      </div>
      <div className="cal-legend">
        <span className="lg"><span className="sw free"></span>{t.legend_free}</span>
        <span className="lg"><span className="sw booked"></span>{t.legend_booked}</span>
        <span className="lg"><span className="sw sel"></span>{t.legend_sel}</span>
      </div>
    </div>
  );
}

/* ---------- Room / price table ---------- */
function RoomTable() {
  const { t, lang } = useApp();
  return (
    <div style={{overflowX:'auto'}}>
      <table className="room-table">
        <thead>
          <tr>
            <th style={{textAlign:'left'}}>{t.room_type}</th>
            {SEASONS.map((s,i)=>(
              <th key={i} className={s.peak?'col-peak':''}>{L(s.label, lang)}{s.peak && <small>★ {lang==='bg'?'силен сезон':'peak'}</small>}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PRICE_ROWS.map(row => (
            <tr key={row.key}>
              <th>{L(row.name, lang)}<small>{L(row.sub, lang)}</small></th>
              {row.bgn.map((b,i)=>(
                <td key={i} className={SEASONS[i].peak?'peak':''}>
                  <b>{b.toFixed(2)} лв</b><span className="eur">€{row.eur[i]}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Inquiry form ---------- */
Object.assign(window, {
  ymd, parseISO, addDays, fmtDate, isBooked, anyBookedBetween, nightsBetween,
  SearchBar, PropertyCard, Gallery, Lightbox, AmenityList, Calendar, MonthGrid, RoomTable
});
