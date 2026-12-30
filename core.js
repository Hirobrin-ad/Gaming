// Скрытый вход: пять нажатий по логотипу GAME.
    const ADMIN_PASSWORD = 'GHTfc3medLvFTY';
    const adminPanel = document.getElementById('adminPanel');
    let logoTapCount = 0, logoTapTimer = null;
    document.querySelector('.logo').addEventListener('click', () => {
      logoTapCount++;
      clearTimeout(logoTapTimer);
      logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 1800);
      if (logoTapCount >= 5) {
        logoTapCount = 0;
        const entered = prompt('Введите пароль администратора:');
        if (entered === ADMIN_PASSWORD) {
          adminPanel.classList.add('open');
          refreshAdminPanel();
        } else if (entered !== null) {
          alert('Неверный пароль.');
        }
      }
    });
    function refreshAdminPanel() {
      document.getElementById('adminBalance').textContent = Number(localStorage.getItem('gaming-shared-points') || 0).toLocaleString('ru-RU');
      document.getElementById('adminEarned').textContent = Number(localStorage.getItem('gaming-points-earned') || 0).toLocaleString('ru-RU');
      document.getElementById('adminSpent').textContent = Number(localStorage.getItem('gaming-points-spent') || 0).toLocaleString('ru-RU');
    }
    function changeAdminPoints(direction, preset) {
      const amount = preset ?? Number(prompt(direction > 0 ? 'Сколько баллов начислить?' : 'Сколько баллов снять?'));
      if (!Number.isSafeInteger(amount) || amount <= 0) return;
      let balance = Number(localStorage.getItem('gaming-shared-points') || 0);
      let earned = Number(localStorage.getItem('gaming-points-earned') || 0);
      let spent = Number(localStorage.getItem('gaming-points-spent') || 0);
      if (direction < 0 && amount > balance) { alert('Нельзя снять больше доступного баланса.'); return; }
      balance += direction * amount;
      if (direction > 0) earned += amount; else spent += amount;
      localStorage.setItem('gaming-shared-points', String(balance));
      localStorage.setItem('gaming-points-earned', String(earned));
      localStorage.setItem('gaming-points-spent', String(spent));
      // Синхронизируем значения в памяти, чтобы игра не перезаписывала баланс старыми данными.
      sharedPoints = balance;
      pointsEarned = earned;
      pointsSpent = spent;
      updatePointsTable();
      renderPerkShop();
      refreshAdminPanel();
    }
    document.getElementById('adminResetBalance').addEventListener('click',()=>{if(!confirm('Обнулить только доступный баланс? Статистика останется.'))return;sharedPoints=0;localStorage.setItem('gaming-shared-points','0');updatePointsTable();renderPerkShop();refreshAdminPanel();});
    document.getElementById('adminRandom').addEventListener('click', () => {
      const amount = 100 + Math.floor(Math.random() * 9901);
      changeAdminPoints(1, amount);
    });
    document.getElementById('adminSetBalance').addEventListener('click', () => {
      const input = prompt('Введите новый баланс:', String(sharedPoints));
      if (input === null || !input.trim()) return;
      const amount = Number(input);
      if (!Number.isSafeInteger(amount) || amount < 0) return alert('Введите целое неотрицательное число.');
      sharedPoints = amount;
      localStorage.setItem('gaming-shared-points', String(amount));
      updatePointsTable(); renderPerkShop(); refreshAdminPanel();
    });
    document.getElementById('adminResetStats').addEventListener('click', () => {
      if (!confirm('Сбросить статистику, сохранив баланс?')) return;
      pointsEarned = 0; pointsSpent = 0;
      localStorage.setItem('gaming-points-earned', '0');
      localStorage.setItem('gaming-points-spent', '0');
      updatePointsTable(); refreshAdminPanel();
    });
    document.getElementById('adminAdd').addEventListener('click', () => changeAdminPoints(1));
    document.getElementById('adminSubtract').addEventListener('click', () => changeAdminPoints(-1));
    document.getElementById('closeAdmin').addEventListener('click', () => adminPanel.classList.remove('open'));
    document.getElementById('adminCloseButton').addEventListener('click', () => adminPanel.classList.remove('open'));

    const settingsPanel = document.getElementById("settingsPanel");
    let sharedPoints=Number(localStorage.getItem('gaming-shared-points')||0);
    let pointsEarned=Number(localStorage.getItem('gaming-points-earned')||0);
    let pointsSpent=Number(localStorage.getItem('gaming-points-spent')||0);
    const PERK_DURATION_SECONDS=60;
    let sphereDuration=Math.min(89,Math.max(30,Number(localStorage.getItem('gaming-sphere-duration'))||30));
    let perkExpirations=JSON.parse(localStorage.getItem('gaming-perk-expirations')||'{}');
    let purchasedPerks=JSON.parse(localStorage.getItem('gaming-purchased-perks')||'[]').filter(id=>(perkExpirations[id]||0)>Date.now());
    function hasPerk(id){return (perkExpirations[id]||0)>Date.now();}
    function savePerks(){purchasedPerks=perkItems.filter(item=>hasPerk(item.id)).map(item=>item.id);localStorage.setItem('gaming-purchased-perks',JSON.stringify(purchasedPerks));localStorage.setItem('gaming-perk-expirations',JSON.stringify(perkExpirations));}
    const perkItems=[
      {id:'turbo',name:'🚀 Турбо-клик',desc:'+1 дополнительный балл за каждый клик в кликере.',price:50},
      {id:'bigTarget',name:'🎯 Большая сфера',desc:'Мишень в игре «Поймай сферу» станет крупнее.',price:80},
      {id:'extraTime',name:'⏱️ Дополнительное время',desc:'Постоянное увеличение времени раунда до 89 секунд.',price:100},
      {id:'engineBonus',name:'⚙️ Мастер двигателя',desc:'За верный этап сборки двигателя начисляется вдвое больше.',price:120},
      {id:'neon',name:'💎 Неоновая мастерская',desc:'Добавляет яркое неоновое свечение в мастерской.',price:150}
    ];
    function updatePointsTable(){
      document.getElementById('pointsEarned').textContent=pointsEarned.toLocaleString('ru-RU');
      document.getElementById('pointsBalance').textContent=sharedPoints.toLocaleString('ru-RU');
      document.getElementById('topBalance').textContent=sharedPoints.toLocaleString('ru-RU');
      document.getElementById('pointsSpent').textContent=pointsSpent.toLocaleString('ru-RU');
    }
    function awardPoints(amount){
      sharedPoints+=amount;pointsEarned+=amount;
      localStorage.setItem('gaming-shared-points',String(sharedPoints));
      localStorage.setItem('gaming-points-earned',String(pointsEarned));
      updatePointsTable();renderPerkShop();
    }
    function renderPerkShop(){
      const shop=document.getElementById('perkShop');if(!shop)return;shop.innerHTML='';
      perkItems.forEach(perk=>{
        const card=document.createElement('div');card.className='perk-card';
        const title=document.createElement('b');title.textContent=perk.name;
        const desc=document.createElement('p');desc.textContent=perk.desc;
        const button=document.createElement('button');
        if(perk.id==='extraTime'){
          const extra=Math.min(15,89-sphereDuration);
          desc.textContent='Время раунда: '+sphereDuration+' / 89 сек. Улучшение навсегда.';
          button.textContent=extra>0?'+'+extra+' сек. · '+perk.price+' баллов':'Максимум · 89 сек.';
          button.disabled=extra===0||sharedPoints<perk.price;
          button.addEventListener('click',()=>{
            if(sphereDuration>=89||sharedPoints<perk.price)return;
            sphereDuration=Math.min(89,sphereDuration+15);
            sharedPoints-=perk.price;pointsSpent+=perk.price;
            localStorage.setItem('gaming-sphere-duration',String(sphereDuration));
            localStorage.setItem('gaming-shared-points',String(sharedPoints));
            localStorage.setItem('gaming-points-spent',String(pointsSpent));
            if(!playing){time=sphereDuration;timeEl.textContent=time;}
            updatePointsTable();renderPerkShop();
          });
          card.append(title,desc,button);shop.appendChild(card);return;
        }
        const remaining=Math.max(0,Math.ceil(((perkExpirations[perk.id]||0)-Date.now())/1000));
        const owned=remaining>0;
        button.textContent=owned?('Активно · '+remaining+' сек.'):'Купить · '+perk.price+' баллов';
        button.disabled=owned||sharedPoints<perk.price;
        button.addEventListener('click',()=>{
          if(owned||sharedPoints<perk.price)return;
          sharedPoints-=perk.price;pointsSpent+=perk.price;perkExpirations[perk.id]=Date.now()+PERK_DURATION_SECONDS*1000;savePerks();
          localStorage.setItem('gaming-shared-points',String(sharedPoints));
          localStorage.setItem('gaming-points-spent',String(pointsSpent));
          applyPerks();updatePointsTable();renderPerkShop();
        });
        card.append(title,desc,button);shop.appendChild(card);
      });
    }
    function applyPerks(){
      document.getElementById('target')?.classList.toggle('big-target',hasPerk('bigTarget'));
      document.getElementById('engineVisual')?.classList.toggle('neon',hasPerk('neon'));
    }
    setInterval(()=>{const oldCount=purchasedPerks.length;savePerks();if(oldCount!==purchasedPerks.length)applyPerks();if(settingsPanel.classList.contains('open'))renderPerkShop();},1000);
    updatePointsTable();renderPerkShop();applyPerks();

    const languageSelect=document.getElementById('languageSelect');
    const translations={
"Home":["Home", "Головна"],"Каталог":["Catalog", "Каталог"],"Рекомендации":["Recommendations", "Рекомендації"],"Дополнительно":["Extras", "Додатково"],"Двигатель":["Engine", "Двигун"],"⚙️ Двигатель":["⚙️ Engine", "⚙️ Двигун"],"Кликер":["Clicker", "Клікер"],"Настройки":["Settings", "Налаштування"],"Навигация":["Navigation", "Навігація"],"Назад":["Back", "Назад"],"Правила и подсказки":["Rules and tips", "Правила та підказки"],"История":["History", "Історія"],"Очистить историю":["Clear history", "Очистити історію"],"История пуста":["No history yet", "Історія порожня"],"баллов":["points", "балів"],"очков":["points", "балів"],"В разработке":["In development", "У розробці"],"в разработке":["in development", "у розробці"],"Разработчик":["Developer", "Розробник"],"Всего нажатий:":["Total taps:", "Усього натискань:"],"кликов":["taps", "натискань"],"Достижения":["Achievements", "Досягнення"],"Достижение!":["Achievement!", "Досягнення!"],"Улучшить клик":["Upgrade click", "Покращити клік"],"Время раунда:":["Round time:", "Час раунду:"],"Улучшение навсегда.":["Permanent upgrade.", "Покращення назавжди."],"Максимум":["Maximum", "Максимум"],"сек.":["sec.", "сек."],"Ошибка":["Error", "Помилка"],"За верный этап сборки двигателя начисляется вдвое больше.":["Double points for the correct engine step.", "Подвійні бали за правильний етап складання."],"ТВОЙ ДВИГАТЕЛЬ":["YOUR ENGINE", "ТВІЙ ДВИГУН"],"Ошибок:":["Errors:", "Помилок:"],"Сборка завершена":["Assembly complete", "Складання завершено"],"Нажми «Начать игру»":["Press Start", "Натисни «Почати гру»"],

"Космос":["Space","Космос"],"Метро":["Metro","Метро"],"Шахтёр":["Miner","Шахтар"],
"Автогонки":["Racing","Автоперегони"],"Авиация":["Aviation","Авіація"],"В разработке":["In development","У розробці"],"Паркур":["Parkour","Паркур"],"🚗 Автогонки":["🚗 Racing","🚗 Автоперегони"],"Выбери автомобиль в гараже и нажми «Старт». Перестраивайся между тремя полосами стрелками, A/D или экранными кнопками. Избегай столкновений и собирай монеты: каждая приносит 5 общих баллов. Скорость постепенно растёт. Рекорд дистанции и купленные автомобили сохраняются на устройстве. В гараже пять машин, первая бесплатная, остальные стоят от 100 до 1000 баллов.":["Choose a car in the garage and press Start. Change between three lanes with arrow keys, A/D or on-screen buttons. Avoid collisions and collect coins: each earns 5 shared points. Speed gradually increases. Your distance record and purchased cars are saved on this device. The garage has five cars; the first is free and the others cost 100 to 1000 points.","Обери автомобіль у гаражі та натисни «Старт». Перестроюйся між трьома смугами стрілками, A/D або екранними кнопками. Уникай зіткнень і збирай монети: кожна дає 5 спільних балів. Швидкість поступово зростає. Рекорд дистанції та придбані автомобілі зберігаються на пристрої. У гаражі п’ять машин: перша безкоштовна, решта коштують від 100 до 1000 балів."],
      "🏃 Паркур":["🏃 Parkour","🏃 Паркур"],"Перепрыгивай через пропасти, собирай монеты и доберись до флага. Управление: стрелки или A/D, пробел для прыжка; на телефоне — кнопки. За монету 5 баллов, за финиш 50 баллов.":["Jump across gaps, collect coins and reach the flag. Use arrows or A/D, space to jump; on phones use the buttons. Earn 5 points per coin and 50 for finishing.","Перестрибуй через провалля, збирай монети та дістанься прапора. Керування: стрілки або A/D, пробіл для стрибка; на телефоні — кнопки. За монету 5 балів, за фініш 50 балів."],
      "💾 Резервные копии":["💾 Backups","💾 Резервні копії"],
      "Сохрани прогресс в файл для переноса на другой домен или устройство.":["Save progress to a file to move to another domain or device.","Збережи прогрес у файл для перенесення на інший домен або пристрій."],
      "Скачать сохранения":["Download save","Завантажити збереження"],
      "Восстановить сохранения":["Restore save","Відновити збереження"],
      "С Новым 2027 годом!":["Happy New Year 2027!","З Новим 2027 роком!"],
      "2026 год подходит к концу!":["2026 is coming to an end!","2026 рік добігає кінця!"],
      "Пояснения":["Help & Guide","Пояснення"],"СПРАВКА":["HELP","ДОВІДКА"],"Добро пожаловать! Здесь собраны правила и подсказки ко всем разделам сайта.":["Welcome! Here are the rules and tips for every section of the site.","Ласкаво просимо! Тут зібрані правила й підказки до всіх розділів сайту."],
      "Нажми «Начать игру» и успей поймать как можно больше сфер за 30–89 секунд. За каждое попадание получаешь монеты и общие баллы. В магазине можно открывать новые цвета сферы и менять фон арены.":["Press “Start game” and catch as many spheres as possible in 30–89 seconds. Each hit earns coins and shared points. Unlock sphere colors and change the arena background in the shop.","Натисни «Почати гру» та спіймай якомога більше сфер за 30–89 секунд. За кожне влучання отримуєш монети й спільні бали. У крамниці можна відкривати нові кольори сфери та змінювати тло арени."],
      "Нажимай на большую сферу, чтобы зарабатывать очки. Трать очки на улучшение силы клика: чем выше уровень, тем больше очков за одно нажатие.":["Tap the large sphere to earn points. Spend points to increase click power: the higher the level, the more points each tap earns.","Натискай на велику сферу, щоб заробляти бали. Витрачай бали на покращення сили кліку: що вищий рівень, то більше балів за одне натискання."],
      "На каждом этапе выбери правильную деталь из четырёх вариантов. За правильный ответ начисляется 10 очков. Пройди все шесть этапов и установи рекорд!":["Choose the correct part from four options at each stage. Each correct answer earns 10 points. Complete all six stages and set a record!","На кожному етапі обери правильну деталь із чотирьох варіантів. За правильну відповідь нараховується 10 балів. Пройди всі шість етапів і встанови рекорд!"],
      "Поддерживает сложение, вычитание, умножение, деление, проценты и смену знака. Можно нажимать кнопки на экране или использовать клавиатуру: Enter — равно, Escape и Backspace — сброс.":["Supports addition, subtraction, multiplication, division, percentages and sign changes. Use the on-screen buttons or keyboard: Enter = equals, Escape and Backspace = clear.","Підтримує додавання, віднімання, множення, ділення, відсотки та зміну знака. Можна натискати кнопки на екрані або використовувати клавіатуру: Enter — дорівнює, Escape і Backspace — скидання."],
      "Общие баллы начисляются за действия в играх и доступны для покупки временных улучшений. Временные улучшения действуют 60 секунд, дополнительное время сферы сохраняется навсегда. Баланс и прогресс сохраняются в памяти браузера на этом устройстве.":["Shared points are earned by playing and can be spent on temporary upgrades. Temporary upgrades last 60 seconds; extra sphere time is permanent. Balance and progress are saved in this browser on this device.","Спільні бали нараховуються за гру та доступні для придбання тимчасових покращень. Тимчасові покращення діють 60 секунд, додатковий час сфери зберігається назавжди. Баланс і прогрес зберігаються в браузері на цьому пристрої."],
      "Выбирай тему, шрифт, язык сайта и фоновый эффект. Можно сбросить игровой прогресс. Изменения оформления и сохранённые результаты остаются на устройстве.":["Choose the theme, font, site language and background effect. You can reset game progress. Appearance settings and saved results stay on this device.","Обирай тему, шрифт, мову сайту та фоновий ефект. Можна скинути ігровий прогрес. Налаштування оформлення й збережені результати залишаються на пристрої."],
      "Приятной игры! 🤤":["Have fun! 🤤","Гарної гри! 🤤"],
      "Поймай сферу":["Catch the Sphere","Спіймай сферу"],"Собери двигатель":["Build an Engine","Збери двигун"],"Калькулятор":["Calculator","Калькулятор"],"Обычный калькулятор для быстрых вычислений.":["A simple calculator for quick calculations.","Звичайний калькулятор для швидких обчислень."],"Настройки":["Settings","Налаштування"],
      "Настройки сайта":["Site settings","Налаштування сайту"],"Язык":["Language","Мова"],"Язык сайта":["Site language","Мова сайту"],
      "Русский":["Russian","Російська"],"Тёмная":["Dark","Темна"],"Светлая":["Light","Світла"],"Синяя":["Blue","Синя"],"Зелёная":["Green","Зелена"],"Радужная":["Rainbow","Веселкова"],
      "Шрифт":["Font","Шрифт"],"Системный":["System","Системний"],"Моноширинный":["Monospace","Моноширинний"],"Фоновый эффект":["Background effect","Фоновий ефект"],"Без эффекта":["None","Без ефекту"],"Падающие смайлики":["Falling emojis","Падаючі смайлики"],"Новогодний":["Christmas","Новорічний"],"Хэллоуинский":["Halloween","Гелловінський"],
      "🎮 Игровой прогресс":["🎮 Game progress","🎮 Ігровий прогрес"],"Сбросить очки и рекорды. Монеты и покупки останутся.":["Reset scores and records. Coins and purchases will remain.","Скинути очки та рекорди. Монети й покупки залишаться."],"Обнулить все очки":["Reset all scores","Обнулити всі очки"],
      "🏆 Общие баллы":["🏆 Shared points","🏆 Спільні бали"],"Всего заработано":["Total earned","Усього зароблено"],"Доступно сейчас":["Available now","Доступно зараз"],"Потрачено в магазине":["Spent in shop","Витрачено в крамниці"],"Баллы начисляются во всех играх, поддерживающих общую систему баллов, и сохраняются на этом устройстве.":["Points are earned in all games that support shared points and saved on this device.","Бали нараховуються в усіх іграх, що підтримують спільну систему балів, і зберігаються на цьому пристрої."],
      "🛒 Магазин улучшений":["🛒 Upgrade shop","🛒 Крамниця покращень"],"Пять бонусов за игровые баллы — никаких реальных платежей.":["Five bonuses for game points — no real payments.","П'ять бонусів за ігрові бали — жодних реальних платежів."],
      "🎨 Оформление":["🎨 Appearance","🎨 Оформлення"],"Тема сайта":["Site theme","Тема сайту"],"Шрифт":["Font","Шрифт"],
      "🔐 Админ-панель":["🔐 Admin panel","🔐 Панель адміністратора"],"Управление игровыми баллами на этом устройстве.":["Manage game points on this device.","Керування ігровими балами на цьому пристрої."],"Баланс":["Balance","Баланс"],"Потрачено":["Spent","Витрачено"],"➕ Начислить баллы":["➕ Add points","➕ Додати бали"],"➖ Снять баллы":["➖ Remove points","➖ Зняти бали"],"🧹 Обнулить баланс":["🧹 Reset balance","🧹 Обнулити баланс"],"Закрыть панель":["Close panel","Закрити панель"],"🎲 Случайные баллы":["🎲 Random points","🎲 Випадкові бали"],"💰 Установить баланс":["💰 Set balance","💰 Встановити баланс"],"📊 Сбросить статистику":["📊 Reset statistics","📊 Скинути статистику"],
      "Очки":["Score","Очки"],"Время":["Time","Час"],"Рекорд":["Best","Рекорд"],"Готов начать?":["Ready to start?","Готовий почати?"],"Жми кнопку ниже — и погнали.":["Press the button below and let's go.","Тисни кнопку нижче — і вперед."],"Начать игру":["Start game","Почати гру"],"Играть снова":["Play again","Грати знову"],"Заново":["Restart","Заново"],"Подсказка: игра работает и на телефоне.":["Tip: the game works on phones too.","Підказка: гра працює і на телефоні."],
      "🛍️ Магазинчик":["🛍️ Mini shop","🛍️ Крамничка"],"Фон арены:":["Arena background:","Тло арени:"],"Ночной город":["Night city","Нічне місто"],"Белый":["White","Білий"],"Фиолетовый":["Purple","Фіолетовий"],"Закат":["Sunset","Захід сонця"],"Монеты:":["Coins:","Монети:"],"Лови сферы — получай монеты. Купленные цвета сохраняются на устройстве.":["Catch spheres to earn coins. Purchased colors are saved on this device.","Лови сфери — отримуй монети. Придбані кольори зберігаються на пристрої."],
      "КЛИКЕР":["CLICKER","КЛІКЕР"],"Нажимай на сферу, собирай очки и улучшай силу клика.":["Tap the sphere, collect points and upgrade your click power.","Натискай на сферу, збирай очки та покращуй силу кліку."],"За клик":["Per click","За клік"],"Уровень":["Level","Рівень"],"ЖМИ!":["TAP!","ТИЦЯЙ!"],"Улучшить клик · 25 очков":["Upgrade click · 25 points","Покращити клік · 25 балів"],"Каждое нажатие приносит очки.":["Every tap earns points.","Кожне натискання приносить бали."],
      "СОБЕРИ":["BUILD","ЗБЕРИ"],"ДВИГАТЕЛЬ":["ENGINE","ДВИГУН"],"Мастерская открыта. Выбирай нужную деталь и собери двигатель по этапам.":["The workshop is open. Choose the right part and assemble the engine step by step.","Майстерню відкрито. Обирай потрібну деталь і збери двигун поетапно."],"Этап":["Stage","Етап"],"Детали":["Parts","Деталі"],"ТВОЙ ДВИГАТЕЛЬ":["YOUR ENGINE","ТВІЙ ДВИГУН"],"С чего начнём сборку?":["Where should we start?","З чого почнемо складання?"],"Выбери первую деталь.":["Choose the first part.","Обери першу деталь."],"Следующий этап":["Next stage","Наступний етап"],"За правильный выбор — +10 очков.":["Correct choice — +10 points.","За правильний вибір — +10 балів."],"Начать заново":["Start over","Почати знову"],"GAME — маленький уголок для больших рекордов":["GAME — a little corner for big records","GAME — маленький куточок для великих рекордів"],"Разработчик":["Developer","Розробник"],
      "Время вышло!":["Time's up!","Час вийшов!"],"Твой результат: ":"Your score: "," очков. Попробуешь ещё?":[" points. Want to try again?"," балів. Спробуєш ще?"],"Улучшение куплено! Теперь за клик +":["Upgrade purchased! Click power is now +","Покращення придбано! Тепер за клік +"],"Не подходит. Попробуй другую деталь!":["Not a match. Try another part!","Не підходить. Спробуй іншу деталь!"],"Этап пройден!":["Stage complete!","Етап пройдено!"],"Готово! Двигатель собран.":["Done! The engine is assembled.","Готово! Двигун зібрано."],"Сборка завершена":["Assembly complete","Складання завершено"],"Двигатель собран! 🏁":["Engine assembled! 🏁","Двигун зібрано! 🏁"],"Ты прошёл все этапы мастерской.":["You completed all workshop stages.","Ти пройшов усі етапи майстерні."],"Собрать ещё раз":["Build again","Зібрати ще раз"],"Отлично! Основа готова.":["Great! The foundation is ready.","Чудово! Основа готова."],"Верно! Поршни на месте.":["Correct! The pistons are in place.","Правильно! Поршні на місці."],"Есть! Коленвал установлен.":["Great! The crankshaft is installed.","Є! Колінвал встановлено."],"Хорошо! Головка блока установлена.":["Good! The cylinder head is installed.","Добре! Головку блока встановлено."],"Искра есть! Свечи установлены.":["There's a spark! Spark plugs installed.","Іскра є! Свічки встановлено."],
      "Блок цилиндров":["Cylinder block","Блок циліндрів"],"Аккумулятор":["Battery","Акумулятор"],"Колесо":["Wheel","Колесо"],"Фара":["Headlight","Фара"],"Поршни":["Pistons","Поршні"],"Болты":["Bolts","Болти"],"Шестерни":["Gears","Шестерні"],"Магнит":["Magnet","Магніт"],"Коленвал":["Crankshaft","Колінвал"],"Цепь":["Chain","Ланцюг"],"Диск колеса":["Wheel disc","Колісний диск"],"Домкрат":["Jack","Домкрат"],"Головка блока":["Cylinder head","Головка блока"],"Стекло":["Glass","Скло"],"Защита бампера":["Bumper guard","Захист бампера"],"Батарея":["Battery","Батарея"],"Свеча зажигания":["Spark plug","Свічка запалювання"],"Термометр":["Thermometer","Термометр"],"Розетка":["Socket","Розетка"],"Фонарь":["Flashlight","Ліхтар"],"Ремень":["Belt","Ремінь"],"Верёвка":["Rope","Мотузка"],"Нить":["Thread","Нитка"],"Скрепка":["Paper clip","Скріпка"],
      "Бирюзовый":["Turquoise","Бірюзовий"],"Розовый":["Pink","Рожевий"],"Золотой":["Gold","Золотий"],"Красный":["Red","Червоний"],"Выбран":["Selected","Обрано"],"Выбрать":["Select","Обрати"],"Купить":["Buy","Купити"],"Активно":["Active","Активно"]," сек.":[" sec."," с."]," баллов":[" points"," балів"]
    };
    const translationPattern=new RegExp(Object.keys(translations).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
    const reverseTranslations={};
    Object.entries(translations).forEach(([ru,values])=>{reverseTranslations[values[0]]=ru;reverseTranslations[values[1]]=ru;});
    let currentLanguage=localStorage.getItem('gaming-language')||'ru';
    function translateValue(value){
      const trimmed=value.trim();const source=reverseTranslations[trimmed]||trimmed;const translated=translations[source]?.[currentLanguage==='en'?0:1];
      if(translated)return value.replace(trimmed,translated);
      let result=value;
      if(currentLanguage!=='ru'){
        result=result.replace('Купить · ','Buy · ').replace('Купить · ','Купити · ');
        if(currentLanguage==='uk')result=result.replace('Buy · ','Купити · ');
        result=result.replace('Активно · ','Active · ');
        if(currentLanguage==='uk')result=result.replace('Active · ','Активно · ');
      }
      return result;
    }
    function translateNode(node){
      if(node.nodeType!==Node.TEXT_NODE||!node.nodeValue.trim())return;
      if(typeof node.__ruText==='undefined')node.__ruText=node.nodeValue;
      const raw=node.__ruText;
      if(currentLanguage==='ru'){node.nodeValue=raw;return;}
      const index=currentLanguage==='en'?0:1;
      let output=raw;
      output=raw.replace(translationPattern,source=>translations[source][index]);
      node.nodeValue=output;
    }
    function applyLanguage(language){
      currentLanguage=language;localStorage.setItem('gaming-language',language);languageSelect.value=language;
      document.documentElement.lang=language;document.title=language==='en'?'GAME — game':language==='uk'?'GAME — гра':'GAME — игра';
      const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
      while(node=walker.nextNode())translateNode(node);
      document.querySelectorAll('[aria-label]').forEach(el=>{
        const raw=el.getAttribute('data-label-source')||el.getAttribute('aria-label');
        if(!el.hasAttribute('data-label-source'))el.setAttribute('data-label-source',raw);
        const t=translations[raw]?.[language==='en'?0:1];el.setAttribute('aria-label',language==='ru'?raw:(t||raw));
      });
      if(typeof renderPerkShop==='function')renderPerkShop();
      if(typeof renderShop==='function')renderShop();
      if(typeof renderClicker==='function')renderClicker();
      // Keep the current engine stage and its selected answers intact when switching languages.
    }
    languageSelect.addEventListener('change',()=>applyLanguage(languageSelect.value));
    const languageObserver=new MutationObserver(records=>{for(const record of records){record.addedNodes?.forEach(n=>{if(n.nodeType===Node.TEXT_NODE)translateNode(n);else if(n.nodeType===Node.ELEMENT_NODE){const walker=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let child;while(child=walker.nextNode())translateNode(child);}});}});
    languageObserver.observe(document.body,{childList:true,subtree:true});
    languageSelect.value=currentLanguage;
    
    const themeSelect=document.getElementById('themeSelect'),fontSelect=document.getElementById('fontSelect');
    function applyTheme(theme){document.body.classList.remove('theme-dark','theme-light','theme-blue','theme-green','theme-rainbow');document.body.classList.add('theme-'+theme);themeSelect.value=theme;localStorage.setItem('gaming-theme',theme)}
    function applyFont(font){document.body.classList.remove('font-arial','font-georgia','font-mono');if(font!=='system')document.body.classList.add('font-'+font);fontSelect.value=font;localStorage.setItem('gaming-font',font)}
    applyTheme(localStorage.getItem('gaming-theme')||'dark');applyFont(localStorage.getItem('gaming-font')||'system');
    themeSelect.addEventListener('change',()=>applyTheme(themeSelect.value));fontSelect.addEventListener('change',()=>applyFont(fontSelect.value));
    document.getElementById('resetScores').addEventListener('click',()=>{if(!confirm('Обнулить очки и рекорды во всех играх? Это нельзя отменить.'))return;localStorage.setItem('gaming-best','0');localStorage.setItem('gaming-clicker-score','0');localStorage.setItem('gaming-shared-points','0');localStorage.setItem('gaming-points-earned','0');localStorage.setItem('gaming-points-spent','0');sharedPoints=0;pointsEarned=0;pointsSpent=0;updatePointsTable();renderPerkShop();best=0;clickerScore=0;score=0;scoreEl.textContent='0';bestEl.textContent='0';clickerScoreEl.textContent='0';clickerBigCount.textContent='0';renderClicker();engineBest=0;localStorage.removeItem('gaming-engine-time-v2');localStorage.removeItem('gaming-race-best');window.dispatchEvent(new Event('game-reset-records'));document.getElementById('engineBest').textContent='—';alert('Очки и рекорды обнулены!')});

    const backgroundEffectSelect=document.getElementById('backgroundEffectSelect');
    let emojiTimer=null;
    const seasonalParticles={emojis:["😀","🤤","✨","🌈","💀","😎","⭐","🎮"],christmas:["❄️","❄️","❄️","🎄","🎁","⛄","⭐"],halloween:["🎃","👻","🦇","🍂","🕸️","🌙"]};
    function spawnFallingEmoji(){
      if(Object.prototype.hasOwnProperty.call(seasonalParticles,backgroundEffectSelect.value) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        const emoji=document.createElement('span');emoji.className='falling-emoji';
        const particles=seasonalParticles[backgroundEffectSelect.value];emoji.textContent=particles[Math.floor(Math.random()*particles.length)];
        emoji.style.left=Math.random()*100+'vw';emoji.style.fontSize=(18+Math.random()*22)+'px';
        emoji.style.animationDuration=(5+Math.random()*6)+'s';
        emoji.style.setProperty('--drift',(Math.random()*160-80)+'px');
        emoji.style.setProperty('--spin',(Math.random()*360-180)+'deg');
        document.getElementById('ambientEffects').appendChild(emoji);
        setTimeout(()=>emoji.remove(),12000);
      }
    }
    function applyBackgroundEffect(effect){
      if(!Object.prototype.hasOwnProperty.call(seasonalParticles,effect))effect='none';
      document.body.classList.remove('effect-emojis','effect-christmas','effect-halloween');
      document.getElementById('ambientEffects').replaceChildren();
      if(effect!=='none')document.body.classList.add('effect-'+effect);
      backgroundEffectSelect.value=effect;
      localStorage.setItem('gaming-background-effect',effect);
      if(emojiTimer){clearInterval(emojiTimer);emojiTimer=null}
      if(effect!=='none'){spawnFallingEmoji();emojiTimer=setInterval(spawnFallingEmoji,effect==='christmas'?350:650);}
    }
    const holidayDefaultApplied=localStorage.getItem('gaming-christmas-2026-default')==='1';
    const holidayActive=Date.now()<new Date(2027,0,8).getTime();
    const savedEffect=holidayDefaultApplied?(localStorage.getItem('gaming-background-effect')||'none'):(holidayActive?'christmas':'none');
    applyBackgroundEffect(savedEffect==='rainbow'||(savedEffect==='christmas'&&!holidayActive)?'none':savedEffect);
    localStorage.setItem('gaming-christmas-2026-default','1');
    backgroundEffectSelect.addEventListener('change',()=>applyBackgroundEffect(backgroundEffectSelect.value));
