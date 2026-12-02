{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- DATOS (edita aquí) ---------- */
  const FECHA = '2026-12-12';              // ej.: '2026-12-19'  (año-mes-día) — muestra calendario y cuenta regresiva
  const HORA = '18:30';           // hora de la fiesta
  const WHATSAPP = '';           // ej.: '59170000000' — muestra la sección de confirmación


  /* ---------- ANIMACIONES ---------- */
  const animBtn = $('#anim-toggle');
  let animOn = !reduced;
  const animState = () => {
    document.body.classList.toggle('still', !animOn);
    animBtn.setAttribute('aria-pressed', String(animOn));
    animBtn.setAttribute('aria-label', animOn ? 'Pausar animaciones' : 'Reanudar animaciones');
    document.querySelectorAll('#bg-commits .commit-track').forEach(t => {
      t.style.setProperty('--spd', animOn ? t.dataset.spd + 's' : (t.dataset.spd * 7) + 's');
    });
  };
  animBtn.addEventListener('click', () => { animOn = !animOn; animState(); });

  /* red de nodos de fondo (tipo constelación de datos) */
  const cv = $('#red'), ctx = cv.getContext('2d');
  let W, H, pts = [];
  function resize() { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  resize(); addEventListener('resize', resize);
  for (let i = 0; i < 34; i++) pts.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 });
  function net() {
    if (animOn && !document.hidden) {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(94,200,232,${(1 - d / 130) * .35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      for (const p of pts) { ctx.fillStyle = 'rgba(129,140,248,.75)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill(); }
    }
    requestAnimationFrame(net);
  }
  if (!reduced) net();

  /* ---------- TERMINAL DE PORTADA ---------- */
  const cmd = 'sudo graduar --ing-sistemas', typed = $('#typed');
  let k = 0;
  const typer = setInterval(() => { typed.textContent = cmd.slice(0, ++k); if (k >= cmd.length) clearInterval(typer); }, reduced ? 0 : 70);
  let prog = 0;
  const msgs = ['compilando años de esfuerzo...', 'cargando desvelos y café...', 'ejecutando pruebas finales...', '¡build exitoso! toca el birrete'];
  const pr = setInterval(() => {
    prog = Math.min(100, prog + 3 + Math.random() * 6); $('#bar').style.width = prog + '%';
    $('#status').textContent = prog >= 100 ? msgs[3] : msgs[Math.min(2, Math.floor(prog / 34))];
    if (prog >= 100) clearInterval(pr);
  }, 120);

  /* ---------- COMMIT BANNERS ---------- */
  const COMMITS_A = [
    'git commit -m "fix"', 'git commit -m "fix fix"', 'git commit -m "fix fix fix"',
    'git commit -m "WHY WORKS???"', 'git commit -m "no tocar o explota"',
    'git commit -m "FINAL"', 'git commit -m "FINAL_FINAL"', 'git commit -m "FINAL_v2_USE_THIS"',
    'git commit -m "último cambio juro"', 'git commit -m "PLEASE WORK"',
    'git commit -m "no sé pero funciona"', 'git commit -m "."', 'git commit -m "asdfghjkl"',
  ];
  const COMMITS_B = [
    'git commit -m "arreglo del arreglo"', 'git commit -m "cambios varios"',
    'git commit -m "temporal"', 'git commit -m "prueba"', 'git commit -m "prueba2"',
    'git commit -m "ok ya listo"', 'git commit -m "pequeño cambio"',
    'git commit -m "hotfix"', 'git commit -m "hotfix del hotfix"',
    'git commit -m "funcionaaaaaa"', 'git commit -m "last one i promise"',
    'git commit -m "borré algo y no sé qué"', 'git commit -m "🙏"',
  ];
  function makeTrack(msgs, spd, rev) {
    const t = document.createElement('div');
    t.className = 'commit-track' + (rev ? ' rev' : '');
    t.style.setProperty('--spd', spd + 's');
    [...msgs, ...msgs].forEach(m => {
      const s = document.createElement('span');
      s.className = 'commit-item'; s.textContent = m; t.appendChild(s);
    });
    return t;
  }
  const all = [...COMMITS_A, ...COMMITS_B];
  const wrap = document.createElement('div');
  wrap.id = 'bg-commits'; wrap.setAttribute('aria-hidden', 'true');
  const rows = Math.ceil(window.innerHeight / 28) + 2;
  for (let i = 0; i < rows; i++) {
    const shuffled = [...all].sort(() => Math.random() - .5);
    const spd = 20 + (i % 5) * 6;
    const tr = makeTrack(shuffled, spd, i % 2 === 1);
    tr.dataset.spd = spd;
    wrap.appendChild(tr);
  }
  document.body.prepend(wrap);

  /* ---------- ENTRADA DE SECCIONES ---------- */
  $$('.reveal').forEach(sec => [...sec.children].forEach((c, i) => c.style.setProperty('--d', (i * .1).toFixed(2) + 's')));
  const observer = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }), { threshold: .08 });

  /* ---------- ABRIR: lanzar el birrete ---------- */
  let opened = false;
  function confetti() {
    const box = $('#confeti'), cols = ['#818cf8', '#c7d2fe', '#38bdf8', '#ffffff', '#152d6e'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('i');
      c.style.cssText = `--x:${Math.random() * 100}%;--c:${cols[i % cols.length]};--d:${2.5 + Math.random() * 2.5}s;--delay:${Math.random() * .8}s;--dx:${-80 + Math.random() * 160}px;--r:${Math.random() * 900}deg`;
      c.addEventListener('animationend', () => c.remove()); box.append(c);
    }
  }
  function openInvitation() {
    if (opened) return; opened = true;
    const music = $('#music');
    if (music) { music.currentTime = 53; music.play().catch(() => { }); }
    $('#cover').classList.add('opening'); if (!reduced) setTimeout(confetti, 500);
    setTimeout(() => $('#cover').classList.add('leaving'), reduced ? 50 : 1300);
    setTimeout(() => {
      $('#cover').hidden = true; $('#invitation').hidden = false; $('#controls').hidden = false;
      document.body.classList.add('entered'); animState(); window.scrollTo(0, 0); $('.name').focus({ preventScroll: true });
      $$('.reveal').forEach(s => observer.observe(s));
    }, reduced ? 200 : 2100);
  }
  $('#open').addEventListener('click', openInvitation);

  /* ---------- FECHA ---------- */
  const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  if (FECHA) {
    const [y, m, d] = FECHA.split('-').map(Number);
    $('#fecha').hidden = false;
    $('#cal-month').textContent = `${MESES[m - 1]} ${y}`;
    const first = (new Date(y, m - 1, 1).getDay() + 6) % 7, last = new Date(y, m, 0).getDate(), cal = $('#cal-days');
    for (let i = 0; i < first + last; i++) {
      const s = document.createElement('span'); s.style.setProperty('--i', i);
      if (i >= first) { const day = i - first + 1; s.textContent = day; if (day === d) s.className = 'chosen'; }
      cal.append(s);
    }
    $('#cal-note').textContent = `${DIAS[new Date(y, m - 1, d).getDay()]} ${d} · ${HORA}`;
    const target = new Date(`${FECHA}T${HORA}:00-04:00`).getTime();
    const units = [['days', 864e5], ['hours', 36e5], ['minutes', 6e4], ['seconds', 1e3]];
    const count = () => {
      let n = target - Date.now();
      if (n <= 0) { $('#countdown').hidden = true; $('#today').hidden = false; return; }
      units.forEach(([id, ms]) => {
        const el = document.getElementById(id), v = String(Math.floor(n / ms)).padStart(2, '0'); n %= ms;
        if (el.textContent !== v) { el.textContent = v; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      });
    };
    count(); setInterval(count, 1000);
  }

  /* ---------- FOTOS ---------- */
  const box = $('#lightbox');
  $$('[data-full]').forEach(b => b.addEventListener('click', () => { const img = $('#lb-img'); img.src = b.dataset.full; img.alt = b.querySelector('img').alt; box.showModal(); }));
  $('.close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });

  /* ---------- CONFIRMACIÓN ---------- */
  if (WHATSAPP) {
    $('#confirmar').hidden = false; $('#phone').textContent = '+' + WHATSAPP.replace(/^(\d{3})/, '$1 ');
    $('#rsvp').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#guest').value.trim(), people = $('#people').value;
      let msg = '¡Hola! ' + (name ? `Soy ${name}. ` : '') + 'Confirmo mi asistencia a la fiesta de graduación de Nathanael.';
      msg += people === '1' ? ' Asistiré 1 persona.' : ` Asistiremos ${people} personas.`;
      window.open(`https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }
}
