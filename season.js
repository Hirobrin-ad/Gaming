(function(){
  const target = new Date(2027,0,1,0,0,0).getTime();
  const label = document.getElementById('newYearLabel');
  const display = document.getElementById('newYearTime');
  function tick(){
    const now=Date.now();
    document.getElementById('newYearCountdown').hidden=now>=new Date(2027,0,2).getTime();
    document.body.classList.toggle('holiday-ended', now>=new Date(2027,0,8).getTime());
    if(now>=new Date(2027,0,8).getTime()&&backgroundEffectSelect.value==='christmas')applyBackgroundEffect('none');
    const lang = document.documentElement.lang;
    const en = lang === 'en', uk = lang === 'uk' || lang === 'ua';
    const remaining = Math.max(0, Math.ceil((target-Date.now())/1000));
    label.textContent = en ? '🎄 Until New Year 2027' : uk ? '🎄 До Нового року 2027' : '🎄 До Нового года 2027';
    if (!remaining) {label.textContent='🎄 2027';display.textContent = en ? 'Happy New Year!' : uk ? 'З Новим роком!' : 'С Новым годом!'; return;}
    const d=Math.floor(remaining/86400), h=Math.floor(remaining/3600)%24, m=Math.floor(remaining/60)%60, sec=remaining%60;
    const pad=n=>String(n).padStart(2,'0');
    display.textContent=d+(en?'d ':uk?'д ': 'д ')+pad(h)+':'+pad(m)+':'+pad(sec);
  }
  tick(); setInterval(tick,1000);
})();
