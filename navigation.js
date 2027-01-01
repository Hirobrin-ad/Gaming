(() => {
  const ids=['sphere','clicker','engine','parkour','racing','aviation','cosmos','metro','miner','business','calculator','space','help'];
  const homeGames=ids.slice(0,5), panels=new Map(ids.map(id=>[id,document.getElementById('game-'+id)]));
  const pool=document.getElementById('gamePool'), feed=document.getElementById('homeFeed'), detail=document.getElementById('detailContent');
  const home=document.getElementById('homePage'),catalog=document.getElementById('catalogPage'),settings=document.getElementById('settingsPanel'),detailPage=document.getElementById('detailPage'),nav=document.querySelector('.bottom-nav');
  const admin=document.getElementById('adminPanel');document.querySelector('.app-top').after(admin);
  let page='',currentGame='',returnPage='catalog',homeScroll=0;
  const playableArea={sphere:'arena',clicker:'clickerTap',engine:'engineOptions',parkour:'parkourCanvas',racing:'raceCanvas',calculator:'calculatorDisplay',space:'nebulaCanvas'};
  function visibleRect(el){const r=el.getBoundingClientRect(),limit=nav.getBoundingClientRect().top;return r.width>0&&Math.min(r.bottom,limit,innerHeight)-Math.max(r.top,0)>Math.min(32,r.height*.5);}
  window.gameVisible=id=>{const panel=panels.get(id);return !!panel&&!document.hidden&&panel.classList.contains('active')&&visibleRect(document.getElementById(playableArea[id])||panel);};
  window.keyboardGame=id=>{if(!gameVisible(id))return false;const focused=document.activeElement?.closest('.game-screen');if(focused&&gameVisible(focused.id.slice(5)))return focused===panels.get(id);const candidates=['parkour','racing','calculator'].filter(gameVisible);return candidates.sort((a,b)=>{const center=x=>{const r=document.getElementById(playableArea[x]).getBoundingClientRect();return Math.abs((r.top+r.bottom)/2-innerHeight/2);};return center(a)-center(b);})[0]===id;};
  function show(next,game='',restore=true){
    if(page==='home')homeScroll=scrollY;
    if(next==='detail'&&page!=='detail')returnPage=page==='settings'?'settings':page==='home'?'home':'catalog';
    page=next;currentGame=game;
    home.hidden=next!=='home';catalog.hidden=next!=='catalog';settings.classList.toggle('open',next==='settings');detailPage.hidden=next!=='detail';
    for(const [id,panel] of panels){const active=next==='home'&&homeGames.includes(id)||next==='detail'&&id===game;panel.classList.toggle('active',active);if(active){(next==='home'?feed:detail).append(panel);}else if(panel.parentNode!==pool){pool.append(panel);}}
    const selected=next==='detail'?returnPage:next;
    nav.querySelectorAll('button').forEach(button=>button.setAttribute('aria-current',button.dataset.tab===selected?'page':'false'));
    window.scrollTo(0,next==='home'&&restore?homeScroll:0);
    window.dispatchEvent(new Event('game-navigation'));
  }
  function navigate(next,game=''){const hash=next==='detail'?'#game/'+game:'#'+next;if(location.hash!==hash)history.pushState({page:next,game},'',hash);show(next,game);}
  function readRoute(){const route=location.hash.slice(1);if(route.startsWith('game/')&&panels.has(route.slice(5)))show('detail',route.slice(5),false);else show(['home','catalog','settings'].includes(route)?route:'home');}
  nav.addEventListener('click',e=>{const button=e.target.closest('[data-tab]');if(!button)return;navigate(button.dataset.tab);});
  catalog.addEventListener('click',e=>{const button=e.target.closest('[data-game]');if(button)navigate('detail',button.dataset.game);});
  document.getElementById('helpLink').onclick=()=>navigate('detail','help');
  document.getElementById('backToCatalog').onclick=()=>navigate(returnPage);
  window.addEventListener('popstate',readRoute);
  readRoute();
  // Admin panel still opens from the existing logo; keep it reachable on every page.
  new MutationObserver(()=>{if(admin.classList.contains('open'))admin.scrollIntoView({block:'start'});}).observe(admin,{attributes:true,attributeFilter:['class']});
})();
