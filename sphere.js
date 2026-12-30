const arena = document.getElementById('arena');
    const target = document.getElementById('target');
    const overlay = document.getElementById('overlay');
    const scoreEl = document.getElementById('score');
    const timeEl = document.getElementById('time');
    const bestEl = document.getElementById('best');
    const startBtn = document.getElementById('start');
    const message = document.getElementById('message');
    const submessage = document.getElementById('submessage');
    let score = 0, time = sphereDuration, timer = null, playing = false;
    timeEl.textContent=time;
    let best = Number(localStorage.getItem('gaming-best') || 0);
    let coins = Number(localStorage.getItem('gaming-coins') || 0);
    const coinsEl = document.getElementById('coins');
    const backgroundSelect = document.getElementById('backgroundSelect');
    const colorShop = document.getElementById('colorShop');
    const sphereColors = [
      { id:'cyan', name:'Бирюзовый', price:0, light:'#a7fff2', mid:'#56e0d1', dark:'#3285bb' },
      { id:'pink', name:'Розовый', price:10, light:'#ffd5f2', mid:'#ff62bd', dark:'#a92e82' },
      { id:'gold', name:'Золотой', price:20, light:'#fff1ad', mid:'#ffc83d', dark:'#b87912' },
      { id:'purple', name:'Фиолетовый', price:30, light:'#ead5ff', mid:'#a66bff', dark:'#6032b5' },
      { id:'red', name:'Красный', price:40, light:'#ffc1c1', mid:'#ff5555', dark:'#a51f35' }
    ];
    let selectedColor = localStorage.getItem('gaming-sphere-color') || 'cyan';
    let unlockedColors = JSON.parse(localStorage.getItem('gaming-unlocked-colors') || '["cyan"]');
    const savedBackground = localStorage.getItem('gaming-background') || 'night';
    backgroundSelect.value = savedBackground;
    arena.classList.add('bg-' + savedBackground);
    bestEl.textContent = best;
    coinsEl.textContent = coins;

    function applySphereColor() {
      const color = sphereColors.find(item => item.id === selectedColor) || sphereColors[0];
      target.style.background = `radial-gradient(circle at 35% 30%,#fff 0 5%,${color.light} 12%,${color.mid} 42%,${color.dark} 75%)`;
      target.style.boxShadow = `0 0 18px ${color.mid},0 0 45px ${color.mid}88`;
    }
    function renderShop() {
      colorShop.innerHTML = '';
      sphereColors.forEach(color => {
        const owned = unlockedColors.includes(color.id);
        const button = document.createElement('button');
        button.className = 'shop-item';
        button.innerHTML = `<span class="swatch" style="background:${color.mid};color:${color.mid}"></span><span>${color.name}</span><b>${owned ? (selectedColor === color.id ? 'Выбран' : 'Выбрать') : color.price + ' 🪙'}</b>`;
        button.disabled = selectedColor === color.id || (!owned && coins < color.price);
        button.addEventListener('click', () => {
          if (owned) {
            selectedColor = color.id;
          } else if (coins >= color.price) {
            coins -= color.price;
            unlockedColors.push(color.id);
            selectedColor = color.id;
            localStorage.setItem('gaming-coins', String(coins));
            coinsEl.textContent = coins;
          } else {
            return;
          }
          localStorage.setItem('gaming-sphere-color', selectedColor);
          localStorage.setItem('gaming-unlocked-colors', JSON.stringify(unlockedColors));
          applySphereColor();
          renderShop();
        });
        colorShop.appendChild(button);
      });
    }
    backgroundSelect.addEventListener('change', () => {
      arena.classList.remove('bg-night','bg-white','bg-purple','bg-sunset');
      arena.classList.add('bg-' + backgroundSelect.value);
      localStorage.setItem('gaming-background', backgroundSelect.value);
    });
    applySphereColor();
    renderShop();

    function moveTarget() {
      const pad = 32;
      const x = pad + Math.random() * Math.max(1, arena.clientWidth - pad * 2);
      const y = pad + Math.random() * Math.max(1, arena.clientHeight - pad * 2);
      target.style.left = x + 'px';
      target.style.top = y + 'px';
    }
    function finish() {
      playing = false;
      clearInterval(timer);
      target.style.display = 'none';
      overlay.style.display = 'grid';
      message.textContent = 'Время вышло!';
      submessage.textContent = 'Твой результат: ' + score + ' очков. Попробуешь ещё?';
      startBtn.textContent = 'Играть снова';
      if (score > best) {
        best = score;
        localStorage.setItem('gaming-best', String(best));
        bestEl.textContent = best;
      }
    }
    function start() {
      clearInterval(timer);
      score = 0; time = sphereDuration; playing = true;
      scoreEl.textContent = score;
      timeEl.textContent = time;
      overlay.style.display = 'none';
      target.style.display = 'block';
      startBtn.textContent = 'Заново';
      moveTarget();
      timer = setInterval(() => {
        if(!gameVisible("sphere"))return;
        time--;
        timeEl.textContent = time;
        if (time <= 0) finish();
      }, 1000);
    }
    target.addEventListener('click', () => {
      if (!playing) return;
      score++;
      awardPoints(1);
      coins++;
      scoreEl.textContent = score;
      coinsEl.textContent = coins;
      localStorage.setItem('gaming-coins', String(coins));
      renderShop();
      moveTarget();
    });
    startBtn.addEventListener('click', start);
