let clickerScore = Number(localStorage.getItem('gaming-clicker-score') || 0);
    let clickPower = Number(localStorage.getItem('gaming-clicker-power') || 1);
    let clickLevel = Number(localStorage.getItem('gaming-clicker-level') || 1);
    const clickerScoreEl = document.getElementById('clickerScore');
    const clickerBigCount = document.getElementById('clickerBigCount');
    const clickPowerEl = document.getElementById('clickPower');
    const clickLevelEl = document.getElementById('clickLevel');
    const clickerTap = document.getElementById('clickerTap');
    const clickUpgrade = document.getElementById('clickUpgrade');
    const clickerHint = document.getElementById('clickerHint');
    var clickTotal=Number(localStorage.getItem('gaming-click-total')||0);
    var clickGoals=[[100,25],[500,100],[1000,250],[2500,500],[5000,1000]];
    function renderClickMilestones(){
      const box=document.getElementById('clickMilestones');
      if(!box||!clickGoals)return;
      document.getElementById('clickMilestoneProgress').textContent='Всего нажатий: '+clickTotal;
      box.textContent=clickGoals.map(function(g){return (clickTotal>=g[0]?'🏆 ':'🔒 ')+g[0]+' кликов · +'+g[1]+' очков';}).join(' | ');
    }
    function renderClicker() {
      renderClickMilestones();
      clickerScoreEl.textContent = clickerScore.toLocaleString('ru-RU');
      clickerBigCount.textContent = clickerScore.toLocaleString('ru-RU');
      clickPowerEl.textContent = clickPower;
      clickLevelEl.textContent = clickLevel;
      clickUpgrade.textContent = 'Улучшить клик · ' + (clickLevel * 25) + ' очков';
      clickUpgrade.disabled = clickerScore < clickLevel * 25;
    }
    clickerTap.addEventListener('click', () => {
      clickTotal++;
      localStorage.setItem('gaming-click-total',String(clickTotal));
      clickGoals.forEach(function(g){if(clickTotal===g[0]){clickerScore+=g[1];awardPoints(g[1]);clickerHint.textContent='Достижение! +'+g[1]+' очков';}});
      clickerScore += clickPower;
      awardPoints(clickPower + (hasPerk('turbo') ? 1 : 0));
      localStorage.setItem('gaming-clicker-score', String(clickerScore));
      renderClicker();
    });
    clickUpgrade.addEventListener('click', () => {
      const cost = clickLevel * 25;
      if (clickerScore < cost) return;
      clickerScore -= cost;
      clickPower++;
      clickLevel++;
      localStorage.setItem('gaming-clicker-score', String(clickerScore));
      localStorage.setItem('gaming-clicker-power', String(clickPower));
      localStorage.setItem('gaming-clicker-level', String(clickLevel));
      clickerHint.textContent = 'Улучшение куплено! Теперь за клик +' + clickPower + '.';
      renderClicker();
    });
    renderClicker();
