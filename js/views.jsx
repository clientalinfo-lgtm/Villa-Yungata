/* ============================================================
   Yungata Resorts — Views
   ============================================================ */

/* ---------- HOME ---------- */
function HomeView() {
  const { t, lang, navigate } = useApp();
  return (
    <React.Fragment>
      <section className="hero">
        <div className="hero__media">
          <img src={wixImg(HERO_IMG, 1920, 1080)} alt="Sinemorets beach" />
        </div>
        <div className="hero__inner">
          <div className="wrap">
            <span className="hero__eyebrow"><Icon name="waves" />{t.hero_eyebrow}</span>
            <h1 className="serif">{t.hero_title}</h1>
            <p className="lede">{t.hero_lede}</p>
            <div className="hero__actions">
              <a className="btn btn--gold btn--lg" href="#/stays" onClick={(e)=>{e.preventDefault();navigate('/stays');}}>{t.stays_kicker}<Icon name="arrow-right" /></a>
              <a className="btn btn--lg hero__ghost" href={'tel:'+CONTACT.phones[0].replace(/\s/g,'')}><Icon name="phone" />{t.call_us}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="kicker">{t.stays_kicker}</div>
            <h2>{t.stays_title}</h2>
            <p>{t.stays_sub}</p>
          </div>
          <div className="cards">
            {PROP_ORDER.map(id => <PropertyCard key={id} id={id} />)}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="kicker">{t.why_kicker}</div>
            <h2>{t.why_title}</h2>
          </div>
          <div className="features">
            {[['waves','f1_t','f1_d'],['heart','f2_t','f2_d'],['wifi','f3_t','f3_d'],['trees','f4_t','f4_d']].map(([ic,tt,dd])=>(
              <div className="feature" key={tt}>
                <div className="ficon"><Icon name={ic} /></div>
                <h4>{t[tt]}</h4>
                <p>{t[dd]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="kicker">{t.loc_kicker}</div>
            <h2>{t.loc_title}</h2>
          </div>
          <div className="locgrid">
            {LOCATIONS.map((loc,i)=>(
              <a className="loccard" key={i} href={loc.url} target="_blank" rel="noopener">
                <img src={wixImg(loc.img, 900, 520)} alt={L(loc.name, lang)} loading="lazy" />
                <div className="loccard__cap">
                  <h3 className="serif">{L(loc.name, lang)}</h3>
                  <p>{L(loc.desc, lang)}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap center">
          <div className="sec-head center">
            <div className="kicker">Yungata Resorts</div>
            <h2 className="serif">{t.cta_title}</h2>
            <p>{t.cta_sub}</p>
          </div>
          <div style={{display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap'}}>
            <a className="btn btn--gold btn--lg" href={'tel:'+CONTACT.phones[0].replace(/\s/g,'')}><Icon name="phone" />{t.call_us}</a>
            <a className="btn btn--ghost btn--lg" href="#/contact" onClick={(e)=>{e.preventDefault();navigate('/contact');}} style={{background:'transparent',color:'#fff',borderColor:'rgba(255,255,255,.5)'}}><Icon name="mail" />{t.write_us}</a>
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}

/* ---------- STAYS (listing) ---------- */
function StaysView() {
  const { t } = useApp();
  return (
    <section className="section">
      <div className="wrap">
        <div className="breadcrumb"><a href="#/">{t.bc_home}</a><span className="sep">/</span><span>{t.nav_stays}</span></div>
        <div className="sec-head">
          <div className="kicker">{t.stays_kicker}</div>
          <h2>{t.stays_title}</h2>
          <p>{t.stays_sub}</p>
        </div>
        <div className="cards">
          {PROP_ORDER.map(id => <PropertyCard key={id} id={id} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROPERTY DETAIL ---------- */
function PropertyView({ id, query }) {
  const { t, lang, currency, navigate } = useApp();
  const p = PROPERTIES[id];
  const [sel, setSel] = useState({
    ci: query && query.in || null,
    co: query && query.out || null
  });
  useEffect(()=>{ window.scrollTo(0,0); }, [id]);
  if(!p) return <div className="section"><div className="wrap">Not found</div></div>;
  const m = money(p.fromBGN, p.fromEUR, currency);
  const nights = (sel.ci && sel.co) ? nightsBetween(sel.ci, sel.co) : 0;
  const reserveTop = p.fromBGN != null
    ? (<React.Fragment><div className="from">{t.from}</div><div className="amt">{m.main} <span className="cur">{m.sub}</span></div><div className="per">/ {t.per_night}</div></React.Fragment>)
    : (<React.Fragment><div className="from">2026</div><div className="amt" style={{fontSize:'21px'}}>{t.sold_2026}</div></React.Fragment>);

  return (
    <div className="section" style={{paddingTop:'0'}}>
      <div className="wrap">
        <div className="breadcrumb">
          <a href="#/" onClick={(e)=>{e.preventDefault();navigate('/');}}>{t.bc_home}</a><span className="sep">/</span>
          <a href="#/stays" onClick={(e)=>{e.preventDefault();navigate('/stays');}}>{t.bc_stays}</a><span className="sep">/</span>
          <span>{L(p.name, lang)}</span>
        </div>

        <div className="prop-head">
          <div>
            <Stars n={p.stars} />
            <h1 className="serif">{L(p.name, lang)}</h1>
            <div className="loc"><Icon name="map-pin" />{L(p.address, lang)}</div>
          </div>
          <div className="prop-reserve-cta">
            {p.available2026
              ? <span className="badge badge--green" style={{fontSize:'13.5px',padding:'8px 14px'}}><Icon name="check" />{t.available}</span>
              : <span className="badge badge--red" style={{fontSize:'13.5px',padding:'8px 14px'}}><Icon name="info" />{t.sold_2026}</span>}
          </div>
        </div>

        <Gallery images={p.gallery} alt={L(p.name, lang)} />

        <div className="detail-grid">
          <div className="detail-main">
            <section>
              <h2>{t.overview}</h2>
              <p className="lede-text">{L(p.long, lang)}</p>
            </section>

            <section>
              <h2>{t.amenities}</h2>
              <AmenityList items={p.amenities} />
            </section>

            {p.rooms && p.rooms.length > 0 && (
              <section>
                <h2>{t.rooms_prices}</h2>
                <RoomTable />
                <div className="price-note">
                  <div className="pn"><Icon name="credit-card" /><span>{L(POLICY.deposit, lang)} {L(POLICY.payment, lang)}</span></div>
                  <div className="pn"><Icon name="info" /><span>{L(POLICY.pos, lang)}</span></div>
                  <div className="pn"><Icon name="clock" /><span>{L(POLICY.checkin, lang)}</span></div>
                </div>
              </section>
            )}

            <section>
              <h2>{t.availability}</h2>
              {!p.available2026 && (
                <div className="sold-banner"><Icon name="info" />{t.sold_banner}</div>
              )}
              <Calendar id={id} sel={sel} setSel={setSel} />
            </section>
          </div>

          <aside>
            <div className="reserve">
              <div className="reserve__top">{reserveTop}</div>
              <div className="reserve__body">
                <div className="reserve__row">
                  <div className="dt"><label>{t.f_in}</label><div className={'v'+(sel.ci?'':' empty')}>{sel.ci?fmtDate(sel.ci,lang):t.sb_adddate}</div></div>
                  <div className="dt"><label>{t.f_out}</label><div className={'v'+(sel.co?'':' empty')}>{sel.co?fmtDate(sel.co,lang):t.sb_adddate}</div></div>
                </div>
                {nights>0 && (
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:'13.5px',color:'var(--muted)',marginBottom:'4px'}}>
                    <span>{t.your_stay}: <b style={{color:'var(--navy)'}}>{nights} {nights===1?t.night1:t.nights}</b></span>
                    <button onClick={()=>setSel({ci:null,co:null})} style={{background:'none',border:'none',color:'var(--blue)',fontWeight:600,fontSize:'13px',cursor:'pointer'}}>{t.clear}</button>
                  </div>
                )}
                <a className="btn btn--primary btn--block btn--lg" href={'tel:'+CONTACT.phones[0].replace(/\s/g,'')}>
                  <Icon name="phone" />{t.book_by_phone}</a>
                <div className="reserve__note"><Icon name="check-circle" />{t.reserve_note}</div>
                <div className="reserve__contacts">
                  {CONTACT.phones.map(ph=>(
                    <a key={ph} href={'tel:'+ph.replace(/\s/g,'')}><Icon name="phone" />{ph}</a>
                  ))}
                  <a href={'mailto:'+CONTACT.email}><Icon name="mail" />{CONTACT.email}</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div className="mobile-bar">
        <div className="mb-price">
          {p.fromBGN != null
            ? <React.Fragment><small>{t.from}</small><b>{m.main} <span className="cur">{m.sub}</span></b></React.Fragment>
            : <b style={{fontSize:'16px'}}>{t.book_now}</b>}
        </div>
        <a className="btn btn--primary" href={'tel:'+CONTACT.phones[0].replace(/\s/g,'')}><Icon name="phone" />{t.call_us}</a>
      </div>
    </div>
  );
}

/* ---------- OFFERS ---------- */
function OffersView() {
  const { t, lang, navigate } = useApp();
  return (
    <section className="section">
      <div className="wrap">
        <div className="breadcrumb"><a href="#/" onClick={(e)=>{e.preventDefault();navigate('/');}}>{t.bc_home}</a><span className="sep">/</span><span>{t.nav_offers}</span></div>
        <div className="sec-head">
          <div className="kicker">{t.off_kicker}</div>
          <h2>{t.off_title}</h2>
          <p>{t.off_sub}</p>
        </div>
        <div className="cards">
          {OFFERS.map((o,i)=>(
            <article className="pcard" key={i}>
              <div className="pcard__media">
                <img src={wixImg(PROPERTIES[o.prop].cover, 720, 540)} alt="" loading="lazy" />
                <div className="pcard__tag"><span className="badge badge--gold"><Icon name="percent" />{L(o.tag, lang)}</span></div>
                <div style={{position:'absolute',top:'12px',right:'12px',background:'var(--gold)',color:'var(--navy-900)',fontWeight:800,fontSize:'20px',borderRadius:'12px',padding:'8px 12px',boxShadow:'var(--shadow-md)'}}>{o.pct}</div>
              </div>
              <div className="pcard__body">
                <h3>{L(o.title, lang)}</h3>
                <p className="pcard__desc">{L(o.body, lang)}</p>
                <div className="pcard__foot">
                  <span className="muted" style={{fontSize:'13.5px',display:'flex',alignItems:'center',gap:'6px'}}><Icon name="map-pin" style={{width:'15px',height:'15px',color:'var(--blue)'}} />{L(PROPERTIES[o.prop].place, lang)}</span>
                  <button className="btn btn--ghost btn--sm" onClick={()=>navigate('/stay/'+o.prop)}>{t.view_details}<Icon name="arrow-right" /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="form-card" style={{marginTop:'32px'}}>
          <h3 className="serif" style={{fontSize:'20px',marginBottom:'14px'}}>{t.good_to_know}</h3>
          <div className="price-note">
            {OFFER_FINE[lang].map((line,i)=>(
              <div className="pn" key={i}><Icon name="info" /><span>{line}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- CONTACT ---------- */
function ContactView() {
  const { t, lang, navigate } = useApp();
  return (
    <section className="section">
      <div className="wrap">
        <div className="breadcrumb"><a href="#/" onClick={(e)=>{e.preventDefault();navigate('/');}}>{t.bc_home}</a><span className="sep">/</span><span>{t.nav_contact}</span></div>
        <div className="sec-head">
          <div className="kicker">{t.contact_kicker}</div>
          <h2>{t.contact_title}</h2>
          <p>{t.contact_sub}</p>
        </div>
        <div className="detail-grid">
          <div>
            <div className="features" style={{gridTemplateColumns:'1fr 1fr', marginBottom:'24px'}}>
              <div className="feature">
                <div className="ficon"><Icon name="phone" /></div>
                <h4>{t.phone}</h4>
                {CONTACT.phones.map(p=> <p key={p}><a href={'tel:'+p.replace(/\s/g,'')} style={{color:'var(--blue)',fontWeight:600}}>{p}</a></p>)}
              </div>
              <div className="feature">
                <div className="ficon"><Icon name="mail" /></div>
                <h4>{t.email}</h4>
                <p><a href={'mailto:'+CONTACT.email} style={{color:'var(--blue)',fontWeight:600}}>{CONTACT.email}</a></p>
              </div>
            </div>
            <h3 className="sub serif" style={{fontSize:'20px',marginBottom:'14px'}}>{t.our_locations}</h3>
            <div style={{display:'flex',flexDirection:'column',gap:'12px',marginBottom:'24px'}}>
              {PROP_ORDER.map(id=>(
                <div key={id} style={{display:'flex',gap:'14px',alignItems:'center',background:'#fff',border:'1px solid var(--line)',borderRadius:'12px',padding:'12px',cursor:'pointer'}} onClick={()=>navigate('/stay/'+id)}>
                  <img src={wixImg(PROPERTIES[id].cover, 160, 160)} alt="" style={{width:'66px',height:'66px',objectFit:'cover',borderRadius:'8px',flex:'none'}} />
                  <div>
                    <div style={{fontWeight:700,color:'var(--navy)'}}>{L(PROPERTIES[id].name, lang)}</div>
                    <div className="loc" style={{color:'var(--muted)',fontSize:'14px',display:'flex',alignItems:'center',gap:'6px',marginTop:'3px'}}><Icon name="map-pin" style={{width:'15px',height:'15px',color:'var(--blue)'}} />{L(PROPERTIES[id].address, lang)}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="foot-social" style={{gap:'12px'}}>
              <a href={CONTACT.instagram} target="_blank" rel="noopener" className="chip"><Icon name="instagram" />Instagram</a>
              <a href={CONTACT.facebook} target="_blank" rel="noopener" className="chip"><Icon name="facebook" />Facebook</a>
              <a href={CONTACT.tiktok} target="_blank" rel="noopener" className="chip"><Icon name="music" />TikTok</a>
            </div>
          </div>
          <div>
            <div className="reserve" style={{position:'static'}}>
              <div className="reserve__top">
                <div className="from">Yungata Resorts</div>
                <div className="amt" style={{fontSize:'22px'}}>{t.book_by_phone}</div>
              </div>
              <div className="reserve__body">
                <a className="btn btn--primary btn--block btn--lg" href={'tel:'+CONTACT.phones[0].replace(/\s/g,'')}><Icon name="phone" />{CONTACT.phones[0]}</a>
                <a className="btn btn--ghost btn--block btn--lg" href={'mailto:'+CONTACT.email} style={{marginTop:'10px'}}><Icon name="mail" />{t.write_us}</a>
                <div className="reserve__note"><Icon name="check-circle" />{t.reserve_note}</div>
              </div>
            </div>
            <div className="form-card" style={{marginTop:'20px'}}>
              <h3 className="serif" style={{fontSize:'19px',marginBottom:'14px'}}>{t.good_to_know}</h3>
              <div className="price-note">
                <div className="pn"><Icon name="credit-card" /><span>{L(POLICY.deposit, lang)}</span></div>
                <div className="pn"><Icon name="info" /><span>{L(POLICY.payment, lang)} {L(POLICY.pos, lang)}</span></div>
                <div className="pn"><Icon name="clock" /><span>{L(POLICY.checkin, lang)}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { HomeView, StaysView, PropertyView, OffersView, ContactView });
