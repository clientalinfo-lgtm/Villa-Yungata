/* ============================================================
   Yungata Resorts — App (router + global state)
   ============================================================ */
function parseHash() {
  let h = location.hash.replace(/^#/, '');
  if (!h || h === '/') return { view: 'home' };
  const [path, qs] = h.split('?');
  const query = {};
  if (qs) new URLSearchParams(qs).forEach((v, k) => query[k] = v);
  const parts = path.replace(/^\//, '').split('/');
  if (parts[0] === 'stays') return { view: 'stays' };
  if (parts[0] === 'offers') return { view: 'offers' };
  if (parts[0] === 'contact') return { view: 'contact' };
  if (parts[0] === 'stay' && parts[1]) return { view: 'property', id: parts[1], query };
  return { view: 'home' };
}

function App() {
  const [route, setRoute] = useState(parseHash());
  const [lang, setLangState] = useState(localStorage.getItem('yg_lang') || 'bg');
  const [currency, setCurrencyState] = useState(localStorage.getItem('yg_cur2') || 'EUR');
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onHash = () => { setRoute(parseHash()); setMenu(false); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (l) => { setLangState(l); localStorage.setItem('yg_lang', l); };
  const setCurrency = (c) => { setCurrencyState(c); localStorage.setItem('yg_cur2', c); };
  const navigate = useCallback((path) => {
    const target = '#' + (path.startsWith('/') ? path : '/' + path);
    if (location.hash === target) { setRoute(parseHash()); }
    else { location.hash = target; }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const t = I18N[lang];
  const ctx = { lang, setLang, currency, setCurrency, route, navigate, t };

  let view;
  if (route.view === 'home') view = <HomeView />;
  else if (route.view === 'stays') view = <StaysView />;
  else if (route.view === 'property') view = <PropertyView id={route.id} query={route.query} />;
  else if (route.view === 'offers') view = <OffersView />;
  else if (route.view === 'contact') view = <ContactView />;
  else view = <HomeView />;

  return (
    <AppCtx.Provider value={ctx}>
      <Header onMenu={() => setMenu(true)} />
      <Drawer open={menu} onClose={() => setMenu(false)} />
      <main>{view}</main>
      <Footer />
    </AppCtx.Provider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
