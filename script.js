/* ==============================
   INVITACIÓN XV AÑOS – XIMENA
   script.js
   ============================== */

// ======== REVEAL ON SCROLL ========
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const tlItems   = document.querySelectorAll('.tl-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for timeline items
        const delay = entry.target.classList.contains('tl-item')
          ? Array.from(tlItems).indexOf(entry.target) * 150
          : 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
  tlItems.forEach(el  => observer.observe(el));
}

// ======== COUNTDOWN ========
function initCountdown() {
  const target = new Date('2026-03-14T18:00:00');

  function update() {
    const now  = new Date();
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('countdown').innerHTML = '<p style="color:var(--rose-dark);font-family:\'Great Vibes\',cursive;font-size:1.5rem;">¡Hoy es el gran día! 🎉</p>';
      return;
    }

    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs  = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent  = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent  = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// ======== CALENDAR ========
function buildCalendar() {
  const year  = 2026;
  const month = 2; // 0-indexed = Marzo
  const special = 14;

  // First day of month (0=Sun…6=Sat), shifted to Mon-first
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = (firstDay === 0 ? 6 : firstDay - 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const tbody = document.getElementById('cal-body');
  let html = '';
  let day = 1;
  let cell = 0;

  while (day <= daysInMonth) {
    html += '<tr>';
    for (let col = 0; col < 7; col++) {
      if (cell < startOffset || day > daysInMonth) {
        html += '<td></td>';
      } else {
        const cls = day === special ? ' class="today"' : '';
        html += `<td${cls}>${day}</td>`;
        day++;
      }
      cell++;
    }
    html += '</tr>';
    cell = startOffset > 0 ? cell - startOffset : cell; // reset offset after first row
    startOffset > 0 && (cell = 7); // clear offset trick – simpler below
  }

  // Rebuild properly
  tbody.innerHTML = '';
  let cells = [];
  for (let i = 0; i < startOffset; i++) cells.push('');
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  // Pad to multiple of 7
  while (cells.length % 7 !== 0) cells.push('');

  let tableHtml = '';
  for (let r = 0; r < cells.length / 7; r++) {
    tableHtml += '<tr>';
    for (let c = 0; c < 7; c++) {
      const val = cells[r * 7 + c];
      if (val === '') {
        tableHtml += '<td></td>';
      } else {
        const cls = val === special ? ' class="today"' : '';
        tableHtml += `<td${cls}>${val}</td>`;
      }
    }
    tableHtml += '</tr>';
  }
  tbody.innerHTML = tableHtml;
}

// ======== MUSIC PLAYER ========
let playing = false;
const audio = document.getElementById('audio');

function togglePlay() {
  const btn = document.querySelector('.ctrl-btn');
  if (audio.src && audio.src !== window.location.href) {
    if (playing) {
      audio.pause();
      btn.textContent = '▶';
    } else {
      audio.play().catch(() => {});
      btn.textContent = '⏸';
    }
    playing = !playing;
  } else {
    // No audio loaded – show placeholder animation
    btn.textContent = playing ? '▶' : '⏸';
    playing = !playing;

    // Animate progress bar as demo
    const fill = document.getElementById('fill');
    if (playing) {
      fill.style.transition = 'width 30s linear';
      fill.style.width = '100%';
    } else {
      fill.style.transition = 'none';
      fill.style.width = '0%';
    }
  }
}

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const pct = (audio.currentTime / audio.duration) * 100;
    document.getElementById('fill').style.width = pct + '%';
  }
});

// ======== SMOOTH ENTRANCE ========
function animateEntrance() {
  const cover = document.querySelector('.cover .reveal');
  if (cover) {
    setTimeout(() => cover.classList.add('visible'), 300);
  }
}

// ======== INIT ========
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initCountdown();
  buildCalendar();
  animateEntrance();

  // Gentle parallax on scroll for petals
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    document.querySelectorAll('.petal').forEach((p, i) => {
      p.style.transform = `translateY(${scrollY * (0.1 + i * 0.05)}px)`;
    });
  }, { passive: true });
});


document.addEventListener('DOMContentLoaded', () => {
  const btnAbrir = document.getElementById('btn-abrir-invitacion');
  const introScreen = document.getElementById('intro-screen');
  const mainContent = document.getElementById('main-content');

  if (btnAbrir) {
    btnAbrir.addEventListener('click', () => {
      // Ocultar pantalla de inicio
      introScreen.style.opacity = '0';
      
      setTimeout(() => {
        introScreen.style.display = 'none';
        
        // Mostrar contenido original
        mainContent.style.display = 'block';
        setTimeout(() => {
          mainContent.style.opacity = '1';
          
          // Ejecutamos tus funciones originales que ya existen en tu script
          if (typeof initReveal === 'function') initReveal();
          if (typeof initCountdown === 'function') initCountdown();
          if (typeof buildCalendar === 'function') buildCalendar();
          if (typeof animateEntrance === 'function') animateEntrance();
          
          // Lanzar los pétalos originales
          const petalContainer = document.querySelector('.petal-container'); 
          if (petalContainer) petalContainer.style.opacity = '1';
        }, 50);
      }, 800);
    });
  }
});

