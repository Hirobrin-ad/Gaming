const engineStages = [
      {q:'Что станет основой двигателя?',hint:'Начинаем с главной детали, в которой размещаются остальные элементы.',correct:'block',options:[['🧱','Блок цилиндров','block'],['🔋','Аккумулятор','battery'],['🛞','Колесо','wheel'],['💡','Фара','lamp']],ok:'Отлично! Основа готова.'},
      {q:'Что движется внутри цилиндров?',hint:'Эти детали ходят вверх и вниз.',correct:'piston',options:[['🔩','Поршни','piston'],['🪛','Болты','bolts'],['⚙️','Шестерни','gear'],['🧲','Магнит','magnet']],ok:'Верно! Поршни на месте.'},
      {q:'Что связывает движение поршней?',hint:'Эта деталь превращает движение вверх-вниз во вращение.',correct:'crank',options:[['🔧','Коленвал','crank'],['⛓️','Цепь','chain'],['🛞','Диск колеса','disc'],['🧰','Домкрат','jack']],ok:'Есть! Коленвал установлен.'},
      {q:'Чем закрывают верхнюю часть блока?',hint:'Эта массивная деталь находится над цилиндрами.',correct:'head',options:[['🧩','Головка блока','head'],['🪟','Стекло','glass'],['🛡️','Защита бампера','guard'],['🪫','Батарея','battery2']],ok:'Хорошо! Головка блока установлена.'},
      {q:'Что поджигает топливно-воздушную смесь в бензиновом двигателе?',hint:'Небольшая деталь создаёт электрическую искру.',correct:'spark',options:[['✨','Свеча зажигания','spark'],['🌡️','Термометр','thermo'],['🔌','Розетка','socket'],['🔦','Фонарь','torch']],ok:'Искра есть! Свечи установлены.'},
      {q:'Финальный штрих — что передаёт вращение вспомогательным механизмам?',hint:'Эта гибкая деталь охватывает несколько шкивов.',correct:'belt',options:[['〰️','Ремень','belt'],['🪢','Верёвка','rope'],['🧵','Нить','thread'],['📎','Скрепка','clip']],ok:'Готово! Двигатель собран.'}
    ];
    let engineStage=0, engineScore=0, engineLocked=false;
    let engineBest=Number(localStorage.getItem('gaming-engine-time-v2')||0);
    let engineStart=0, engineErrors=0, engineFinish=0, engineHiddenSince=0;
    function syncEngineClock(){const now=Date.now();if(!engineStart||engineFinish){engineHiddenSince=0;return;}if(!gameVisible('engine')){if(!engineHiddenSince)engineHiddenSince=now;}else if(engineHiddenSince){engineStart+=now-engineHiddenSince;engineHiddenSince=0;}}
    window.addEventListener('scroll',syncEngineClock,{passive:true});document.addEventListener('visibilitychange',syncEngineClock);window.addEventListener('game-navigation',syncEngineClock);window.addEventListener('resize',syncEngineClock);
    const engineOptions=document.getElementById('engineOptions');
    const engineQuestion=document.getElementById('engineQuestion');
    const engineHint=document.getElementById('engineHint');
    const engineFeedback=document.getElementById('engineFeedback');
    const engineNext=document.getElementById('engineNext');
    const engineProgress=document.getElementById('engineProgress');
    const engineVisual=document.getElementById('engineVisual');
    function renderEngine(){
      document.getElementById('engineStage').textContent=Math.min(engineStage+1,6)+'/6';
      document.getElementById('engineParts').textContent=engineStage+'/6';
      document.getElementById('engineBest').textContent=engineBest ? engineBest+' сек.' : '—';
      engineProgress.style.width=(engineStage/6*100)+'%';
      engineOptions.innerHTML='';
      engineNext.hidden=true;
      engineLocked=false;
      engineVisual.classList.toggle('built',engineStage>0);
      if(engineStage>=6){
        engineQuestion.textContent='Двигатель собран! 🏁';
        engineHint.textContent='Ты прошёл все этапы мастерской.';
        const resultTime=Math.max(1,Math.ceil((engineFinish-engineStart)/1000))+engineErrors*5;
        engineFeedback.textContent='Время: '+resultTime+' сек. | Ошибок: '+engineErrors+' | Очки: '+engineScore;
        engineOptions.innerHTML='<div class="engine-option correct"><span>🏆</span>Сборка завершена</div>';
        engineProgress.style.width='100%';
        document.getElementById('engineStage').textContent='6/6';
        document.getElementById('engineParts').textContent='6/6';
        if(!engineBest || resultTime<engineBest){engineBest=resultTime;localStorage.setItem('gaming-engine-time-v2',String(engineBest));document.getElementById('engineBest').textContent=engineBest+' сек.';}
        engineNext.hidden=false;engineNext.textContent='Собрать ещё раз';return;
      }
      const stage=engineStages[engineStage];
      engineQuestion.textContent=stage.q;engineHint.textContent=stage.hint;engineFeedback.textContent='';
      const shuffled=stage.options.slice();
      for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const tmp=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=tmp;}
      shuffled.forEach(option=>{
        const button=document.createElement('button');button.className='engine-option';
        const icon=document.createElement('span');icon.textContent=option[0];
        button.append(icon,document.createTextNode(option[1]));
        button.addEventListener('click',()=>{
          if(engineLocked)return;
          syncEngineClock();if(!engineStart)engineStart=Date.now();
          if(option[2]===stage.correct){
            engineLocked=true;engineScore+=10;engineStage++;
            if(engineStage===6){
              engineFinish=Date.now();
              const finalTime=Math.max(1,Math.ceil((engineFinish-engineStart)/1000))+engineErrors*5;
              if(!engineBest||finalTime<engineBest){engineBest=finalTime;localStorage.setItem('gaming-engine-time-v2',String(engineBest));}
              document.getElementById('engineBest').textContent=engineBest+' сек.';
            }
            awardPoints(hasPerk('engineBonus')?20:10);
            button.classList.add('correct');
            engineFeedback.textContent=stage.ok+' +10 очков';
            engineHint.textContent='Этап пройден!';
            engineNext.hidden=false;engineNext.textContent=engineStage===6?'Завершить сборку':'Следующий этап';
            engineOptions.querySelectorAll('button').forEach(b=>b.disabled=true);
            document.getElementById('engineParts').textContent=engineStage+'/6';
            engineProgress.style.width=(engineStage/6*100)+'%';
            engineVisual.classList.add('built');
          }else{
            engineErrors++;
            button.classList.add('wrong');button.disabled=true;
            engineFeedback.textContent='Ошибка! +5 секунд.';
          }
        });
        engineOptions.appendChild(button);
      });
    }
    engineNext.addEventListener('click',()=>{
      if(engineStage>=6 && !engineLocked){engineStage=0;engineScore=0;engineStart=0;engineHiddenSince=0;engineErrors=0;engineFinish=0;}
      renderEngine();
    });
    document.getElementById('engineRestart').addEventListener('click',()=>{engineStage=0;engineScore=0;engineStart=0;engineHiddenSince=0;engineErrors=0;engineFinish=0;renderEngine();});
    renderEngine();
