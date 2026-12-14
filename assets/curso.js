(() => {
  'use strict';

  const { lessons, agenda } = window.CURSO;
  const app = document.getElementById('app');

  const svg = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    left: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    external: '<path d="M13 4h7v7m0-7-8 8m6 2v6H4V6h6"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.8"/>',
    play: '<polygon points="6,4 20,12 6,20" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-3Z"/><path d="M12 8v4m0 4h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    mapPin: '<path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    spark: '<path d="M12 3v4m0 10v4M3 12h4m10 0h4m-2.6-6.4-2.8 2.8m-7.2 7.2-2.8 2.8m0-12.8 2.8 2.8m7.2 7.2 2.8 2.8"/>'
  };

  const tabNames = [
    ['guia', 'Guía paso a paso'],
    ['prompt', 'Prompts'],
    ['recursos', 'Recursos']
  ];

  const revision = location.protocol === 'file:' ? '' : '?v=20261214.10';
  const kit = (location.protocol==='file:'?'https://nestorguerra.github.io/ia-marketing-shionogi/':'')+'descargas/Taller-IA-Marketing-Shionogi.zip' + revision;
  const pb = 'descargas/Guia-IA-Marketing-Shionogi.pdf' + revision;
  const picAlt = {
    hero: 'Dos profesionales revisan ideas y datos de una campaña en la mesa de trabajo.',
    research: 'Una profesional compara una fuente impresa con un documento en su ordenador.',
    notebook: 'Dos profesionales dialogan ante los micrófonos de un pódcast.',
    agent: 'Dos profesionales de Marketing y Medical revisan en una tableta la propuesta de un evento.',
    coding: 'Una profesional revisa la página de un evento en su portátil.',
    imagen: 'Prueba de color y formas de papel para un concepto visual de campaña.'
  };
  const toolShort = {
    research:'Investigación',notebook:'Propuesta de valor',agent:'Eventos',
    coding:'Inscripciones',imagen:'Experiencia del paciente'
  };
  const trialURL='materiales/comparar.html';
  const PREVIEW_EXTS = new Set(['TXT', 'MD', 'JSON', 'CSV']);

  const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const icon = name =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg[name] || ''}</svg>`;

  const image = (name, alt = '', attributes = '') =>
    `<img src="assets/${e(name)}.webp" alt="${e(alt)}" ${attributes}>`;

  const href = (l, t = 'guia') => `#dinamica/${l.id}/${t}`;

  const btn = (label, url, cls = '', attribute = '', i = 'arrow') =>
    `<a class="btn ${cls}" href="${e(url)}" ${attribute}>${i ? icon(i) : ''}<span>${e(label)}</span></a>`;

  const downloads = () =>
    btn('Descargar materiales (ZIP)', kit, '', 'download', 'download') +
    btn('Descargar guía (PDF)', pb, 'outline', 'download', 'file');

  const getDurationLabel = idx => {
    const row = agenda.find(([, title]) => title === idx);
    return row ? row[2] : '25 min';
  };

  const getDurationMinutes = idx => {
    const match = getDurationLabel(idx).match(/(\d+)/);
    return match ? Number(match[1]) : 25;
  };

  const isPreviewable = kind => PREVIEW_EXTS.has(String(kind || '').toUpperCase());

  // =========================================================================
  // Keep the new exercises separate from earlier progress.
  // =========================================================================
  const saveKey = 'ia-marketing-shionogi-dic-2026-v2';
  const stepsVersion = 2;
  let done = new Set();
  let last = null;
  let stepsDone = {};
  const copiedUrls = new Set();
  const fileCache = new Map();

  try {
    const v = JSON.parse(localStorage.getItem(saveKey));
    if (Array.isArray(v?.done)) {
      done = new Set(v.done.filter(id => lessons.some(l => l.id === id)));
    }
    if (lessons.some(l => l.id === v?.last)) {
      last = v.last;
    }
    if (v?.stepsVersion === stepsVersion && v.steps && typeof v.steps === 'object') {
      for (const l of lessons) {
        if (Array.isArray(v.steps[l.id])) {
          stepsDone[l.id] = v.steps[l.id].filter(n => Number.isInteger(n) && n >= 0 && n < l.steps.length);
        }
      }
    }
  } catch (_) {}

  const persist = () => {
    try {
      localStorage.setItem(saveKey, JSON.stringify({
        done: [...done],
        last,
        stepsVersion,
        steps: stepsDone
      }));
    } catch (_) {}
  };

  const getCheckedSteps = id => new Set(stepsDone[id] || []);

  // =========================================================================
  // Toast Notifications & Clipboard Helpers
  // =========================================================================
  let toastTimer;
  const toast = m => {
    const n = document.getElementById('notice');
    n.textContent = m;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { n.textContent = ''; }, 2800);
  };

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (_) {
      const t = document.createElement('textarea');
      t.value = value;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      finally { t.remove(); }
      if (!ok) {
        toast('No se pudo copiar automáticamente. Selecciona el texto y usa Copiar.');
        return false;
      }
      return true;
    }
  }

  function flashCopiedButton(button, doneLabel = 'Copiado') {
    if (!button) return;
    if (!button.dataset.origHtml) {
      button.dataset.origHtml = button.innerHTML;
    }
    clearTimeout(button._copyTimer);
    button.classList.add('is-copied');
    button.innerHTML = `${icon('check')}<span>${e(doneLabel)}</span>`;
    button._copyTimer = setTimeout(() => {
      button.classList.remove('is-copied');
      if (button.dataset.origHtml) {
        button.innerHTML = button.dataset.origHtml;
      }
    }, 2200);
  }

  async function fetchLocalFile(url) {
    if (fileCache.has(url)) return fileCache.get(url);
    if (location.protocol==='file:' && Object.prototype.hasOwnProperty.call(window.ARCHIVOS || {},url)) return window.ARCHIVOS[url];
    const res = await fetch(url + revision);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    fileCache.set(url, text);
    return text;
  }

  // =========================================================================
  // Built-in Live Exercise Timer
  // =========================================================================
  const timerState = {
    lessonId: null,
    totalSeconds: 0,
    remaining: 0,
    running: false,
    interval: null
  };

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimerInterval() {
    if (timerState.interval) {
      clearInterval(timerState.interval);
      timerState.interval = null;
    }
    timerState.running = false;
  }

  function syncTimerForLesson(lesson) {
    const idx = lessons.indexOf(lesson);
    if (timerState.lessonId !== lesson.id) {
      stopTimerInterval();
      timerState.lessonId = lesson.id;
      timerState.totalSeconds = getDurationMinutes(idx) * 60;
      timerState.remaining = timerState.totalSeconds;
    }
  }

  function updateTimerDOM() {
    const widget = app.querySelector('[data-timer-widget]');
    if (!widget) return;
    const disp = widget.querySelector('[data-timer-display]');
    const toggleBtn = widget.querySelector('[data-timer-toggle]');
    if (disp) disp.textContent = formatTimer(timerState.remaining);
    widget.classList.toggle('is-running', timerState.running);
    widget.classList.toggle('is-finished', timerState.remaining === 0);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-label', timerState.running ? 'Pausar temporizador' : 'Iniciar temporizador');
      toggleBtn.setAttribute('title', timerState.running ? 'Pausar' : 'Iniciar');
      toggleBtn.innerHTML = icon(timerState.running ? 'pause' : 'play');
    }
  }

  function toggleTimer() {
    if (timerState.running) {
      stopTimerInterval();
      updateTimerDOM();
      return;
    }
    if (timerState.remaining <= 0) {
      timerState.remaining = timerState.totalSeconds;
    }
    timerState.running = true;
    updateTimerDOM();
    const endTime = Date.now()+timerState.remaining*1000;
    timerState.interval = setInterval(() => {
      timerState.remaining = Math.max(0,Math.ceil((endTime-Date.now())/1000));
      updateTimerDOM();
      if (timerState.remaining === 0) {
        stopTimerInterval();
        updateTimerDOM();
        toast('Tiempo de la dinámica completado');
      }
    }, 1000);
  }

  function resetTimer() {
    stopTimerInterval();
    timerState.remaining = timerState.totalSeconds;
    updateTimerDOM();
  }

  // =========================================================================
  // Calendar (.ics) Export for Agenda
  // =========================================================================
  function downloadCalendarEvent() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//NCompany//IA para Marketing//ES',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:ia-marketing-shionogi-20261214@nestorguerra.github.io',
      'DTSTAMP:20261213T180000Z',
      'DTSTART:20261214T090000Z',
      'DTEND:20261214T130000Z',
      'SUMMARY:Taller de IA aplicada al marketing · Shionogi',
      'DESCRIPTION:Trae tu portátil y descarga el paquete de práctica.',
      'URL:https://nestorguerra.github.io/ia-marketing-shionogi/',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'taller-ia-marketing-shionogi.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Evento de calendario descargado (.ics)');
  }

  // =========================================================================
  // Resource Row Renderer
  // =========================================================================
  function renderResourceList(items) {
    return `<ul class="resource-list">${items.map(([label, url, kind]) => {
      const ext = /^https?:/.test(url);
      const resourceURL = !ext && isPreviewable(kind) ? url + revision : url;
      const upperKind = String(kind || '').toUpperCase();
      const preview = !ext && isPreviewable(upperKind);
      const isHtmlOrPdf = !ext && ['HTML','PDF','PNG'].includes(upperKind);

      return `<li class="resource-row">
        <div class="resource-main">
          <span class="file-badge" data-ext="${e(upperKind)}">${e(kind)}</span>
          <div class="resource-link-title">
            <a href="${e(resourceURL)}" ${ext || isHtmlOrPdf ? 'target="_blank" rel="noopener noreferrer"' : 'download'}>${e(label)}</a>
          </div>
        </div>
        <div class="resource-btns">
          ${preview ? `<button type="button" class="btn soft xs" data-preview-url="${e(url)}" data-preview-title="${e(label)}" data-preview-kind="${e(upperKind)}">${icon('eye')}<span>Ver y copiar</span></button>` : ''}
          ${isHtmlOrPdf ? `<a class="btn soft xs" href="${e(resourceURL)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${e(label)}">${icon('external')}<span>Abrir</span></a>` : ''}
          ${!ext ? `<a class="btn outline xs" href="${e(resourceURL)}" download aria-label="Descargar ${e(label)}" title="Descargar ${e(label)}">${icon('download')}<span>${preview || isHtmlOrPdf ? '' : 'Descargar'}</span></a>` : ''}
          ${ext ? `<a class="btn outline xs" href="${e(url)}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>Abrir</span></a>` : ''}
        </div>
      </li>`;
    }).join('')}</ul>`;
  }

  // =========================================================================
  // Views: Home, Program, Materials, Lesson
  // =========================================================================
  function home() {
    const startLesson = lessons.find(l => l.id === last) || lessons[0];
    const allDone = done.size === lessons.length;
    const primaryLabel = allDone
      ? 'Revisar dinámicas'
      : last
        ? `Continuar: ${startLesson.short}`
        : 'Empezar el curso';

    return `<div class="wrap home">
      <section class="hero">
        <div class="hero-copy">
          <div class="hero-kicker">Lunes 14 de diciembre de 2026</div>
          <h1>IA aplicada <span>al marketing</span></h1>
          <p class="hero-lead">Investiga una campaña, compara productos y organiza un evento. Crea su página de inscripción y dibuja el recorrido del paciente.</p>
          <div class="hero-meta-row">
            <span>${icon('clock')} 10:00–14:00</span>
            <span>${icon('users')} Marketing · Shionogi España</span>
          </div>
          <div class="hero-actions">
            ${btn(primaryLabel, href(startLesson), 'lime', '', 'arrow')}
            ${btn('Ver programa', '#agenda', 'ghost-dark', '', 'calendar')}
          </div>
        </div>

        <div class="hero-media">
          <div class="hero-poster-wrap">
            <img class="hero-poster-img" src="assets/portada-taller.webp" alt="" width="1280" height="720" fetchpriority="high">
            <button type="button" class="video-open" data-video aria-haspopup="dialog" aria-controls="presentacion">
              <span class="video-label">
                <span class="video-play">${icon('play')}</span>
                <span><strong>Ver presentación</strong><small>2:42 · Subtítulos en español</small></span>
              </span>
            </button>
          </div>
        </div>
      </section>

      <div class="overview-bar">
        <div class="overview-facts">
          <span>${icon('spark')} 5 dinámicas guiadas</span>
          <span>${icon('clock')} 4 horas de taller</span>
          <span>${icon('users')} Trabajo por parejas</span>
          <span>${icon('laptop')} Trae tu portátil</span>
        </div>
        <div class="sponsors">
          <span>Taller para</span>
          <span class="sponsors-logo-wrap">
            <img src="assets/shionogi.png" alt="Shionogi">
          </span>
        </div>
      </div>

      ${allDone ? `<div class="complete-banner" role="status">
        <div>
          <strong>¡Has completado las 5 dinámicas del taller!</strong>
          <p>Puedes volver a consultar los prompts y descargar la guía y los materiales.</p>
        </div>
        <a class="btn small complete-done" href="#materiales">${icon('download')}<span>Ir a materiales</span></a>
      </div>` : ''}

      <div class="section-head">
        <div>
          <h2>Contenido del curso</h2>
          <p>Abre una dinámica para ver el encargo, seguir los pasos y copiar los prompts.</p>
        </div>
      </div>

      <div class="trial-links">
        <a class="text-link" href="#casos">${icon('spark')} 14 casos de Shionogi</a>
        <a class="text-link" href="${trialURL}" target="_blank" rel="noopener">${icon('clock')} Prueba inicial y final</a>
        <button type="button" class="text-link" data-preview-url="materiales/brief-inicial.txt" data-preview-title="Primer brief en Copilot" data-preview-kind="TXT">${icon('file')} Primer brief</button>
        <a class="text-link" href="${pb}" target="_blank" rel="noopener">${icon('file')} Guía PDF</a>
      </div>

      <div class="module-grid">
        ${lessons.map((l, i) => {
          const isDone = done.has(l.id);
          const checkedCount = getCheckedSteps(l.id).size;
          const totalSteps = l.steps.length;
          const isWide = i >= 3;
          const statusText = isDone
            ? 'Completada'
            : checkedCount > 0
              ? `${checkedCount} de ${totalSteps} pasos`
              : `${totalSteps} pasos · ${l.prompts.length} ${l.prompts.length === 1 ? 'prompt' : 'prompts'}`;

          return `<a class="module-card ${isWide ? 'is-wide' : ''} ${isDone ? 'is-done' : ''}" href="${href(l)}">
            <div class="module-card-media">
              ${image(l.id, picAlt[l.id], 'loading="lazy"')}
              <span class="module-badge-overlay">0${i + 1} · ${e(getDurationLabel(i))}</span>
              ${isDone ? `<span class="module-done-badge">${icon('check')} Completada</span>` : ''}
            </div>
            <div class="module-card-body">
              <div class="module-meta-line">
                <span class="when">${e(l.times)}</span>
                <span class="tool-tag">${e(toolShort[l.id] || 'Práctica')}</span>
              </div>
              <h3 class="card-module-name"><img src="assets/icono-${i+1}.webp" width="44" height="44" alt="" loading="lazy">${e(l.short)}</h3>
              <p class="module-summary">${e(l.title)}</p>
              <p class="module-desc">${e(l.desc)}</p>
              <div class="card-foot">
                <span class="card-step-status ${isDone ? 'is-done' : ''}">${e(statusText)}</span>
                <span class="card-cta">${isDone ? 'Repasar' : checkedCount > 0 ? 'Continuar' : 'Abrir'} ${icon('arrow')}</span>
              </div>
            </div>
          </a>`;
        }).join('')}
      </div>

      <section class="offline-strip">
        <div>
          <h2>Guía y materiales sin conexión</h2>
          <p>Descarga el ZIP, descomprímelo y abre index.html. Podrás ver el vídeo, consultar la guía, los 60 trucos y los 14 casos, ensayar la entrevista y probar la página del evento. Las herramientas de IA y los enlaces externos requieren conexión.</p>
        </div>
        <div class="head-actions">
          ${downloads()}
        </div>
      </section>
    </div>`;
  }

  function program() {
    return `<section class="wrap page">
      <div class="page-hero-bar">
        <div>
          <h1 class="page-title">Programa de la jornada</h1>
          <p class="page-lead">Compara una tarea con y sin asistente. Entre ambos intentos, completa cinco ejercicios en pareja.</p>
        </div>
      </div>

      <div class="event-info-card">
        ${image('hero', picAlt.hero)}
        <div class="event-info-details">
          <h2>IA aplicada al marketing · Shionogi España</h2>
          <div class="event-meta-list">
            <span>${icon('calendar')} Lunes 14 de diciembre de 2026</span>
            <span>${icon('clock')} 10:00–14:00 · Hora de Madrid</span>
            <span>${icon('users')} Néstor Guerra · NCompany</span>
            <span>${icon('laptop')} Trae tu portátil</span>
          </div>
        </div>
        <div class="event-info-actions">
          <button type="button" class="btn small" data-download-ics>${icon('calendar')}<span>Descargar calendario</span></button>
          <a class="btn outline small" href="${trialURL}" target="_blank" rel="noopener noreferrer">${icon('clock')}<span>Abrir prueba X/Y</span></a>
        </div>
      </div>

      <ol class="timeline">
        ${agenda.map(([t, title, duration]) => {
          if (Number.isInteger(title)) {
            const l = lessons[title];
            const isDone = done.has(l.id);
            return `<li class="timeline-item">
              <div class="timeline-time">${e(t)}<small>${e(duration)}</small></div>
              <a class="timeline-card is-lesson ${isDone ? 'is-done' : ''}" href="${href(l)}">
                <div class="timeline-lesson-left">
                  <img class="timeline-thumb" src="assets/${e(l.id)}.webp" alt="" loading="lazy">
                  <div class="timeline-copy">
                    <span class="timeline-kicker">Dinámica 0${title + 1} · ${e(toolShort[l.id] || '')}</span>
                    <strong>${e(l.short)} — ${e(l.title)}</strong>
                    <p>${e(l.desc)}</p>
                  </div>
                </div>
                <div class="timeline-right">
                  <span class="timeline-pill">${isDone ? `${icon('check')} Completada` : `Abrir ${icon('arrow')}`}</span>
                </div>
              </a>
            </li>`;
          }

          const isBreak = /pausa/i.test(String(title));
          return `<li class="timeline-item">
            <div class="timeline-time">${e(t)}<small>${e(duration)}</small></div>
            <div class="timeline-card ${isBreak ? 'is-break' : ''}">
              <div class="timeline-copy">
                <strong>${e(title)}</strong>
              </div>
              <span class="when">${e(duration)}</span>
            </div>
          </li>`;
        }).join('')}
      </ol>
    </section>`;
  }

  // Materials filter state
  let matFilter = 'all';
  let matQuery = '';

  const generalFiles = window.CURSO.generalFiles;
  const caseFiles = [
    ['14 fichas con 32 prompts', 'materiales/casos/14-casos.txt', 'TXT'],
    ...Object.values(window.CASOS_SHIONOGI.links).filter(([,url])=>url.startsWith('materiales/casos/'))
      .map(([label,url])=>[label.split(' · ')[0],url,url.split('.').pop().toUpperCase()])
  ];
  const norm = s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();

  function renderMaterialsGrid() {
    const q = norm(matQuery);
    const groups = [
      ...lessons.map((l, i) => ({
        id: l.id,
        eyebrow: `Dinámica 0${i + 1}`,
        title: l.short,
        note: l.title,
        link: href(l, 'recursos'),
        linkLabel: `Abrir recursos de la dinámica ${i + 1}`,
        files: l.files
      })),
      {
        id: 'casos',
        eyebrow: 'Prácticas complementarias',
        title: '14 casos de Shionogi',
        note: 'Descarga todas las fichas o abre un ejemplo de aula para trabajarlo en pareja.',
        link: '#casos',
        linkLabel: 'Abrir los casos',
        files: caseFiles
      },
      {
        id: 'general',
        eyebrow: 'Generales',
        title: 'Antes de empezar',
        note: 'Empieza por la prueba X/Y y el brief de seis líneas. Al terminar, vuelve a la misma prueba y registra también la revisión.',
        link: null,
        files: generalFiles
      }
    ];

    const filtered = groups
      .filter(g => matFilter === 'all' || g.id === matFilter)
      .map(g => ({
        ...g,
        files: q
          ? g.files.filter(([label, url, kind]) =>
              norm(label).includes(q) ||
              norm(kind).includes(q) ||
              norm(url).includes(q) ||
              norm(g.title).includes(q)
            )
          : g.files
      }))
      .filter(g => g.files.length > 0);

    if (!filtered.length) {
      return `<div class="empty-state">
        <strong>No hay archivos que coincidan con «${e(matQuery)}»</strong>
        <p>Prueba con Senshio, evento o PDF, o cambia el filtro.</p>
      </div>`;
    }

    return `<div class="materials-grid ${filtered.length === 1 ? 'is-single' : ''}">
      ${filtered.map(g => `<section class="panel">
        <span class="panel-eyebrow">${e(g.eyebrow)}</span>
        <div class="panel-head">
          <h2>${e(g.title)}</h2>
          <span class="prompt-stats">${g.files.length} ${g.files.length === 1 ? 'archivo' : 'archivos'}</span>
        </div>
        ${g.note ? `<p class="source-note">${e(g.note)}</p>` : ''}
        ${renderResourceList(g.files)}
        ${g.link ? `<div class="panel-foot-link"><a class="text-link" href="${e(g.link)}">${e(g.linkLabel)} ${icon('arrow')}</a></div>` : ''}
      </section>`).join('')}
    </div>`;
  }

  function materials() {
    const filterButtons = [
      ['all', 'Todos'],
      ...lessons.map((l, i) => [l.id, `0${i + 1} ${l.short}`]),
      ['casos', '14 casos'],
      ['general', 'Generales']
    ];

    return `<section class="wrap page">
      <div class="page-hero-bar">
        <div>
          <h1 class="page-title">Materiales del taller</h1>
          <p class="page-lead">Elige una dinámica para ver sus archivos. En los 14 casos también puedes descargar las fichas de práctica.</p>
        </div>
        <div class="head-actions">
          <a class="btn outline" href="#casos">${icon('spark')} Ver los 14 casos</a>
          <button type="button" class="btn outline" data-video aria-haspopup="dialog" aria-controls="presentacion">${icon('play')}<span>Ver presentación</span></button>
          ${downloads()}
        </div>
      </div>

      <div class="materials-toolbar">
        <div class="filter-pills" role="group" aria-label="Filtrar materiales por dinámica">
          ${filterButtons.map(([id, label]) =>
            `<button type="button" class="filter-pill" data-mat-filter="${e(id)}" aria-pressed="${matFilter === id}">${e(label)}</button>`
          ).join('')}
        </div>
        <div class="materials-search">
          ${icon('search')}
          <input type="search" id="materials-search-input" value="${e(matQuery)}" placeholder="Filtrar por nombre o formato" aria-label="Filtrar archivos por nombre o formato">
        </div>
      </div>

      <div id="materials-grid-host">${renderMaterialsGrid()}</div>
    </section>`;
  }

  function sidebar(l) {
    const rail = `<ul class="rail-list">${lessons.map((x, i) => {
      const isDone = done.has(x.id);
      const checked = getCheckedSteps(x.id).size;
      const sub = isDone ? 'Completada' : checked > 0 ? `${checked}/${x.steps.length} pasos` : x.times;
      return `<li><a class="${isDone ? 'is-done' : ''}" ${x.id === l.id ? 'aria-current="page"' : ''} href="${href(x)}">
        <span class="rail-num">0${i + 1}</span>
        <span class="rail-info">
          <span class="rail-title">${e(x.short)}</span>
          <span class="rail-sub">${e(sub)}</span>
        </span>
        <span class="rail-check">${isDone ? icon('check') : ''}</span>
      </a></li>`;
    }).join('')}</ul>`;

    return `<aside class="course-outline" aria-label="Índice de dinámicas">
      <div class="outline-card">
        <div class="outline-head">
          <h2>Contenido del curso</h2>
          <p>Cinco dinámicas prácticas</p>
        </div>
        ${rail}
      </div>
      <div class="rail-safety">
        <strong>${icon('shield')} Datos de práctica</strong>
        ${e(l.safety)}
      </div>
    </aside>
    <details class="outline-mobile">
      <summary><span>Cambiar de dinámica (${lessons.indexOf(l) + 1} de 5)</span> ${icon('down')}</summary>
      ${rail}
    </details>`;
  }

  function notebookSources(l) {
    const sourceRow = code => {
      const row = l.sources[code];
      const copied = copiedUrls.has(row.url);
      const label = code + ' · ' + row.label;
      return `<li class="nb-row">
        <div class="nb-row-details">
          <a class="nb-doc" href="${e(row.local || row.url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>
          <span class="nb-credit">${e(row.by)}${row.original ? ` · <a href="${e(row.original)}" target="_blank" rel="noopener noreferrer">Original ↗</a>` : ''}</span>
        </div>
        <div class="nb-row-actions">
          ${row.local ? `<a class="btn outline xs" href="${e(row.local)}" download aria-label="Descargar ${e(label)}">${icon('download')}<span>PDF</span></a>` : ''}
          <button type="button" class="btn soft xs" data-copy-url="${e(row.url)}" aria-label="Copiar URL de ${e(label)}">${icon(copied ? 'check' : 'copy')}<span>${copied ? 'Copiada' : 'Copiar URL'}</span></button>
        </div>
      </li>`;
    };
    return `<section class="panel nb-tools">
      <div class="panel-head"><h2>Herramientas</h2></div>
      ${renderResourceList(l.tools)}
    </section>
    <div class="nb-intro">
      <h2>Fuentes por cuaderno</h2>
      <p class="source-note">Elige un grupo y copia sus enlaces. En «Añadir fuentes» → «Sitio web», pega la lista completa. Gemini Notebook importa también los PDF. Si falta uno, descárgalo aquí y súbelo como archivo. Evita añadir dos veces el mismo documento.</p>
    </div>
    <div class="resource-zone nb-grid">
      ${l.kits.map((group,i) => {
        const pdf = group.sources.filter(c => l.sources[c].kind === 'PDF');
        const web = group.sources.filter(c => l.sources[c].kind === 'WEB');
        const copied = group.sources.every(c => copiedUrls.has(l.sources[c].url));
        return `<section class="panel nb-kit">
          <div class="nb-label">Cuaderno 0${i+1} · ${pdf.length} PDF · ${web.length} ${web.length===1 ? 'web' : 'webs'}</div>
          <h2>${e(group.name)}</h2>
          <p class="source-note">Para el primer prompt selecciona solo ${e(group.first)}.</p>
          <button type="button" class="btn small" data-copy-kit="${i}">${icon(copied?'check':'copy')}<span>Copiar los ${group.sources.length} enlaces</span></button>
          <h3>Documentos PDF</h3>
          <ul class="resource-list">${pdf.map(sourceRow).join('')}</ul>
          <h3>Páginas web</h3>
          <ul class="resource-list">${web.map(sourceRow).join('')}</ul>
          <p class="source-note nb-note">${e(group.note)}</p>
        </section>`;
      }).join('')}
    </div>
    <p class="source-note">S1 está en los dos cuadernos. Son ocho fuentes distintas en total. Los PDF se ofrecen íntegros para la práctica. Las fechas indican la actualización en EMA o CIMA, o la publicación del informe de la AEMPS. Comprueba el original antes de utilizarlo en tu trabajo.</p>`;
  }

  const resourceAction = {
    research: 'Archivos', notebook: 'Ver las fuentes', agent: 'Ofertas y solución',
    coding: 'Ver el ejemplo', imagen: 'Ver los cuatro mapas'
  };

  function journeyGuide(row) {
    return `<details class="practice-review journey-guide">
      <summary>Completar el mapa de ${e(row.persona.split(',')[0])}</summary>
      <p>Ejemplo de aula. Añade estos textos debajo de las imágenes una vez revisadas.</p>
      <ol>${row.stages.map(([stage,question,barrier,idea]) => `<li>
        <strong>${e(stage)}</strong> · ${e(question)}
        <span>${e(barrier)} <b>Posible apoyo</b> · ${e(idea)}</span>
      </li>`).join('')}</ol>
      <p><b>Pregunta para validar la hipótesis</b><br>${e(row.validate)}</p>
    </details>`;
  }

  function renderLessonTabContent(l, t) {
    const primaryTool = l.tools?.[0];
    const firstCode = l.prompts[0][3];
    const start = l.kits ? href(l, 'recursos') : href(l, 'prompt') + (l.journeys ? '' : '/' + firstCode);
    const jumpLabels = l.kits
      ? ['Diferencias', 'Propuesta de valor', 'Pódcast', 'Infografía', 'Vídeo corto', 'Vídeo largo', 'Informe', 'Mapa mental']
      : l.journeys ? ['Senshio', 'Anaomi', 'Ceciliana', 'Fetcroja', 'Editar una escena'] : null;

    if (t === 'prompt') {
      return `<div class="prompts-intro">
        <div>
          <h2>${l.event ? 'Un encargo para tu dot' : 'Prompts listos para copiar'}</h2>
          <p class="source-note">${e(l.promptIntro)}</p>
        </div>
        ${primaryTool ? `<a class="btn soft small" href="${e(primaryTool[1])}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>Abrir ${e(primaryTool[0])}</span></a>` : ''}
      </div>

      ${jumpLabels ? `<nav class="nb-jump" aria-label="Ir a un prompt">
        ${jumpLabels.map((name,i) => `<a href="${href(l,'prompt')}/${l.prompts[i][3]}">${l.prompts[i][3]} · ${e(name)}</a>`).join('')}
      </nav>` : ''}

      <div class="prompt-list">
        ${l.prompts.map(([label, p, , code, hint, path], idx) => {
          const clean = p.trim();
          const words = clean.split(/\s+/).length;
          const block = !l.kits ? '' : idx === 0 ? '<h2 class="nb-section">Chat · Dos prompts</h2>' : idx === 2 ? '<h2 class="nb-section">Studio · Seis formatos</h2>' : '';
          return `${block}<section class="prompt-item" id="prompt-${e(code)}" tabindex="-1">
            <div class="prompt-head">
              <div class="prompt-title-wrap">
                <h3>${e(label)}</h3>
                <span class="prompt-stats">${words} palabras</span>
              </div>
              <div class="prompt-actions">
                <button type="button" class="btn small" data-copy-prompt="${idx}">${icon('copy')}<span>Copiar prompt</span></button>
              </div>
            </div>
            <p class="prompt-hint">${e(hint)}</p>
            <pre class="prompt-body">${e(clean)}</pre>
            ${l.journeyInfo?.[idx] ? journeyGuide(l.journeyInfo[idx]) : ''}
            <div class="prompt-foot">
              <a class="text-link" href="${e(path)}${revision}" download>${icon('download')} Descargar ${e(code)} en TXT</a>
              <a class="text-link" href="${href(l,'prompt')}/${e(code)}">Enlace al prompt ${icon('arrow')}</a>
            </div>
          </section>`;
        }).join('')}
      </div>`;
    }

    if (t === 'recursos') {
      if (l.kits) return notebookSources(l);
      return `<div class="resource-zone">
        <section class="panel">
          <div class="panel-head"><h2>Herramientas</h2></div>
          <p class="source-note">${e(l.toolsNote)}</p>
          ${renderResourceList(l.tools)}
          ${l.event ? `<a class="text-link first-action" href="${start}">${icon('copy')} Abrir el prompt 3A</a>` : ''}
        </section>
        <section class="panel">
          <div class="panel-head"><h2>${e(l.filesTitle)}</h2></div>
          ${l.event ? `<p class="source-note">Precios ficticios con IVA. Las tres propuestas cubren el horario, el aforo, la accesibilidad y el wifi.</p>
            ${l.offers.map(([id,text])=>`<p class="offer-line"><strong>${e(id)}</strong><span>${e(text)}</span></p>`).join('')}
            <details class="practice-review"><summary>Ver la solución al terminar</summary>
              ${l.solution.map(([title,text])=>`<p><b>${e(title)}</b><br>${e(text)}</p>`).join('')}
            </details>` : `<p class="source-note">${e(l.filesNote)}</p>
            ${renderResourceList(l.files)}`}
        </section>
      </div>`;
    }

    // Default tab: 'guia'
    const checked = getCheckedSteps(l.id);
    const total = l.steps.length;
    const pct = Math.round((checked.size / total) * 100);
    const example = ['coding', 'imagen'].includes(l.id) ? l.files[0]?.[1] : null;

    return `<section class="case-brief">
      <div class="brief-start">
        <h2>Encargo de práctica</h2><p>${e(l.brief)}</p>
        <a class="text-link first-action" href="${start}">${icon(l.kits ? 'file' : 'copy')} ${e(l.startLabel)}</a>
      </div>
      <details class="tool-details" open><summary>Qué vas a aprender</summary><p>${e(l.goal)}</p><p>${e(l.toolInfo)}</p></details>
    </section>
    <div class="content-pair">
      <section class="steps-card">
        <div class="steps-card-head">
          <h2>Guía paso a paso</h2>
          <span class="steps-progress-pill ${checked.size === total ? 'is-all-done' : ''}" data-steps-pill>${checked.size} de ${total} pasos</span>
        </div>
        <div class="steps-mini-bar" aria-hidden="true"><span data-steps-bar style="width:${pct}%"></span></div>
        <ol class="steps">
          ${l.steps.map(([title, desc], n) => {
            const isChecked = checked.has(n);
            return `<li class="step-item ${isChecked ? 'is-checked' : ''}">
              <button type="button" class="step-btn" data-toggle-step="${n}" aria-pressed="${isChecked}">
                <span class="step-order">${isChecked ? icon('check') : n + 1}</span>
                <span class="step-text">
                  <strong>${e(title)}</strong>
                  <p>${e(desc)}</p>
                </span>
              </button>
            </li>`;
          }).join('')}
        </ol>
      </section>

      <aside class="side-stack">
        <div class="outcome">
          <div class="outcome-kicker">Entregable esperado</div>
          <h2>Qué debe quedar al final</h2>
          <p>${e(l.out)}</p>
          <p class="case-check">${e(l.check)}</p>
        </div>

        <div class="quick-box">
          <h3>Accesos rápidos</h3>
          <div class="quick-actions-col">
            ${l.shortcuts.map(([name, url], i) => `<a class="btn${i ? ' outline' : ''} small" href="${e(url)}" target="_blank" rel="noopener noreferrer"><span>${e(name)}</span>${icon('external')}</a>`).join('')}
            ${l.id === 'research' ? '' : `<a class="btn outline small" href="${href(l, 'prompt')}"><span>${l.event ? 'Ver el prompt' : 'Ver los prompts'}</span>${icon('arrow')}</a>`}
            <a class="btn soft small" href="${example ? e(example) : href(l, 'recursos')}" ${example ? 'target="_blank" rel="noopener noreferrer"' : ''}><span>${e(resourceAction[l.id])}</span>${icon(example ? 'external' : 'file')}</a>
          </div>
        </div>
      </aside>
    </div>`;
  }

  function showLesson(l, t) {
    syncTimerForLesson(l);
    const i = lessons.indexOf(l);
    const tabs = tabNames;
    const isDone = done.has(l.id);
    const primaryTool = l.tools?.[0];
    const duration = getDurationLabel(i);

    const tabCountFor = id => {
      if (id === 'prompt') return l.event ? null : l.prompts.length;
      if (id === 'recursos') return l.kits ? Object.keys(l.sources).length : null;
      return null;
    };

    return `<div class="wrap page">
      <div class="lesson-topbar-row">
        <nav aria-label="Ruta" class="lesson-crumb">
          <a href="#inicio">Curso</a>
          <span aria-hidden="true">›</span>
          <span>Dinámica 0${i + 1} de 5</span>
        </nav>

        <div class="timer-widget ${timerState.running ? 'is-running' : ''} ${timerState.remaining === 0 ? 'is-finished' : ''}" data-timer-widget>
          <span class="timer-label">Tiempo</span>
          <span class="timer-display" data-timer-display aria-live="off">${formatTimer(timerState.remaining)}</span>
          <button type="button" class="timer-btn" data-timer-toggle aria-label="${timerState.running ? 'Pausar temporizador' : 'Iniciar temporizador'}" title="${timerState.running ? 'Pausar' : 'Iniciar'}">${icon(timerState.running ? 'pause' : 'play')}</button>
          <button type="button" class="timer-btn" data-timer-reset aria-label="Reiniciar temporizador" title="Reiniciar">${icon('reset')}</button>
        </div>
      </div>

      <div class="lesson-layout">
        ${sidebar(l)}
        <article class="lesson-main">
          <header class="lesson-header-card">
            <div>
              <div class="lesson-eyebrow">
                <span class="lesson-tag">DINÁMICA 0${i + 1}</span>
                <span class="lesson-time">${icon('clock')} ${e(l.times)} (${e(duration)})</span>
                <span class="lesson-time">${icon('users')} Trabajo por parejas</span>
              </div>
              <h1 class="lesson-title">${e(l.title)}</h1>
              <p class="lesson-lead">${e(l.desc)}</p>
              <div class="lesson-quick-launch">
                <a class="btn soft small" href="#casos/dinamica/${e(l.id)}" data-case-access>${icon('spark')}<span>${casebook.listFor(l.id).length} casos de Shionogi</span></a>
                ${primaryTool ? `<a class="btn small" href="${e(primaryTool[1])}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>Abrir ${e(primaryTool[0])}</span></a>` : ''}
                ${t === 'prompt'
                  ? `<a class="btn outline small" href="${href(l, 'recursos')}" data-header-secondary>${icon('file')}<span>Ver recursos</span></a>`
                  : `<a class="btn outline small" href="${href(l, 'prompt')}" data-header-secondary>${icon('copy')}<span>${l.event ? 'Ver prompt' : 'Ver prompts'}</span></a>`}
              </div>
            </div>
            <figure class="lesson-thumb">
              ${image(l.id, picAlt[l.id])}
              <figcaption>${e(l.short)}</figcaption>
            </figure>
          </header>

          <nav class="lesson-tabs" aria-label="Secciones de la dinámica">
            ${tabs.map(([id, label]) => {
              const cnt = tabCountFor(id);
              return `<a href="${href(l, id)}" data-tab-id="${e(id)}" ${id === t ? 'aria-current="page"' : ''}>
                <span>${l.event && id === 'prompt' ? 'Prompt' : e(label)}</span>
                ${cnt !== null ? `<span class="tab-count">${cnt}</span>` : ''}
              </a>`;
            }).join('')}
          </nav>

          <div class="tab-content" id="lesson-tab-content">${renderLessonTabContent(l, t)}</div>

          <div class="lesson-footer-bar ${isDone ? 'is-done' : ''}" data-lesson-footer>
            <div class="lesson-footer-copy">
              <strong>${isDone ? 'Dinámica marcada como completada' : '¿Has terminado esta práctica?'}</strong>
              <span>${isDone ? 'Puedes repasar los pasos o continuar con la siguiente dinámica.' : 'Marca esta dinámica para registrar tu avance en el taller.'}</span>
            </div>
            <button type="button" class="btn ${isDone ? 'complete-done' : 'outline'}" data-complete aria-pressed="${isDone}">
              ${icon('check')}<span>${isDone ? 'Completada' : 'Marcar como completada'}</span>
            </button>
          </div>

          <a class="t-go" href="#trucos/bloque/${e(l.id)}"><img src="assets/icono-${i+1}.webp" width="36" height="36" alt=""><span>10 trucos para esta dinámica</span>${icon('arrow')}</a>
          <nav class="pager" aria-label="Navegación entre dinámicas">
            ${i > 0 ? `<a class="pager-card" href="${href(lessons[i - 1])}">
              <span class="pager-dir">${icon('left')} Anterior</span>
              <strong>0${i}. ${e(lessons[i - 1].short)}</strong>
            </a>` : ''}
            ${i < lessons.length - 1 ? `<a class="pager-card pager-next" href="${href(lessons[i + 1])}">
              <span class="pager-dir">Siguiente ${icon('arrow')}</span>
              <strong>0${i + 2}. ${e(lessons[i + 1].short)}</strong>
            </a>` : `<a class="pager-card pager-next" href="${trialURL}" target="_blank" rel="noopener">
              <span class="pager-dir">Finalizar ${icon('arrow')}</span>
              <strong>Comparar la tarea con y sin IA</strong>
            </a>`}
          </nav>
        </article>
      </div>
    </div>`;
  }

  // =========================================================================
  // Progress Header Sync
  // =========================================================================
  function updateHeaderProgress(activeLesson) {
    const count = document.getElementById('course-count');
    const prog = document.getElementById('course-progress');
    const wrap = document.getElementById('header-progress-wrap');
    const segs = document.querySelectorAll('#course-segments span');

    count.textContent = `${done.size} de 5`;
    prog.value = done.size;
    wrap.classList.toggle('is-complete', done.size === lessons.length);
    wrap.title = `${done.size} de 5 dinámicas completadas`;

    lessons.forEach((l, idx) => {
      const seg = segs[idx];
      if (!seg) return;
      seg.classList.toggle('is-done', done.has(l.id));
      seg.classList.toggle('is-active', !done.has(l.id) && (activeLesson?.id === l.id || getCheckedSteps(l.id).size > 0));
    });
  }

  // =========================================================================
  // Router (with Partial Tab Updates to preserve Timer & Scroll!)
  // =========================================================================
  const tips = window.crearTrucos({ app, lessons, e, norm, icon, copyText, flashCopiedButton, toast });
  const casebook = window.crearCasos({ app, lessons, e, norm, icon, copyText, flashCopiedButton, toast });
  let route = {};
  let prevRouteKey = null;

  function render() {
    const hash = location.hash.replace(/^#/, '');
    const [sect, id, sub, requestedCode] = hash.split('/');
    const pcode = id === 'notebook' && requestedCode === '2A2' ? '2A'
      : id === 'agent' && ['3B', '3C'].includes(requestedCode) ? '3A' : requestedCode;
    if(sect==='contenido-principal'&&app.children.length)return;

    const lesson = sect === 'dinamica' ? lessons.find(l => l.id === id) : null;
    const tab = lesson && tabNames.some(([k]) => k === sub) ? sub : 'guia';
    if (lesson && sub && tab !== sub) {
      history.replaceState(null, '', href(lesson));
    } else if (lesson && tab === 'prompt' && requestedCode &&
               (pcode !== requestedCode || !lesson.prompts.some(p => p[3] === pcode))) {
      const validCode = lesson.prompts.some(p => p[3] === pcode);
      history.replaceState(null, '', href(lesson, 'prompt') + (validCode ? '/' + pcode : ''));
    }
    const view = lesson ? 'inicio' : (['agenda', 'materiales', 'trucos', 'casos'].includes(sect) ? sect : 'inicio');
    const routeKey = lesson ? `lesson:${lesson.id}` : view === 'casos' ? hash : view;
    if (route.view === 'casos') casebook.stop();

    const sameLessonTabChange = lesson && prevRouteKey === routeKey && app.querySelector('#lesson-tab-content');

    route = { lesson, tab, view };
    if (lesson) {
      last = lesson.id;
      persist();
    } else {
      stopTimerInterval();
    }

    if (sameLessonTabChange) {
      const tabHost = app.querySelector('#lesson-tab-content');
      tabHost.innerHTML = renderLessonTabContent(lesson, tab);
      for (const a of app.querySelectorAll('.lesson-tabs a')) {
        if (a.dataset.tabId === tab) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
      const sec = app.querySelector('[data-header-secondary]');
      if (sec) {
        if (tab === 'prompt') {
          sec.href = href(lesson, 'recursos');
          sec.innerHTML = `${icon('file')}<span>Ver recursos</span>`;
        } else {
          sec.href = href(lesson, 'prompt');
          sec.innerHTML = `${icon('copy')}<span>${lesson.event ? 'Ver prompt' : 'Ver prompts'}</span>`;
        }
      }
    } else {
      if (prevRouteKey !== null && prevRouteKey !== routeKey) {
        clearTimeout(toastTimer);
        document.getElementById('notice').textContent = '';
      }
      app.innerHTML = lesson
        ? showLesson(lesson, tab)
        : view === 'agenda'
          ? program()
          : view === 'materiales'
            ? materials()
            : view === 'casos' ? casebook.page(id, sub)
            : view === 'trucos' ? tips.page() : home();
      if (view === 'casos') casebook.mount(id, sub);
      if (view === 'trucos') tips.mount(id, sub);
      if (prevRouteKey !== null && prevRouteKey !== routeKey) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }

    updateHeaderProgress(lesson);

    for (const a of document.querySelectorAll('[data-nav]')) {
      if (a.dataset.nav === view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }

    document.title = `${lesson ? lesson.short : view === 'agenda' ? 'Programa' : view === 'materiales' ? 'Materiales' : view === 'trucos' ? 'Trucos' : view === 'casos' ? casebook.title(sub) : 'Curso'} · IA aplicada al marketing · Shionogi`;
    if (lesson && tab==='prompt' && pcode && lesson.prompts.some(x=>x[3]===pcode)) {
      requestAnimationFrame(()=>{const target=document.getElementById('prompt-'+pcode);if(!target)return;target.classList.add('target-prompt');target.scrollIntoView({block:'start',behavior:'instant'})});
    } else if (sameLessonTabChange) {
      requestAnimationFrame(()=>{const tabs=app.querySelector('.lesson-tabs');if(!tabs)return;
        const active=tabs.querySelector('[aria-current]');if(active && tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft=Math.max(0,active.offsetLeft-tabs.offsetLeft-30);
        const y=tabs.getBoundingClientRect().top+scrollY-document.querySelector('.topbar').getBoundingClientRect().height-5;
        if(tabs.getBoundingClientRect().top < 10 || window.innerWidth<700)window.scrollTo({top:y,behavior:'instant'});
      });
    }
    prevRouteKey = routeKey;
  }

  // =========================================================================
  // Inline File Preview Drawer
  // =========================================================================
  const drawer = document.getElementById('file-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBadge = document.getElementById('drawer-badge');
  const drawerMeta = document.getElementById('drawer-meta');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCopyBtn = document.getElementById('drawer-copy');
  const drawerDownload = document.getElementById('drawer-download');
  const drawerCloseBtn = document.getElementById('drawer-close');

  let drawerRawText = '';
  let drawerTriggerEl = null;

  function renderSimpleMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let html = '';
    let inList = false;

    const inline = s => e(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    const closeList = () => {
      if (inList) { html += '</ul>'; inList = false; }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (/^#{1,3}\s+/.test(line)) {
        closeList();
        const level = Math.min(3, line.match(/^#+/)[0].length);
        html += `<h${level}>${inline(line.replace(/^#+\s+/, ''))}</h${level}>`;
      } else if (/^>\s?/.test(line)) {
        closeList();
        html += `<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`;
      } else if (/^[-*]\s+/.test(line)) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${inline(line.replace(/^[-*]\s+/, ''))}</li>`;
      } else {
        closeList();
        html += `<p>${inline(line)}</p>`;
      }
    }
    closeList();
    return `<div class="drawer-prose">${html}</div>`;
  }

  async function openFileDrawer(url, title, kind, triggerEl) {
    drawerTriggerEl = triggerEl || document.activeElement;
    drawerRawText = '';
    const upper = String(kind || 'TXT').toUpperCase();
    drawerTitle.textContent = title;
    drawerBadge.textContent = upper;
    drawerBadge.setAttribute('data-ext', upper);
    drawerDownload.href = url;
    drawerMeta.textContent = 'Cargando archivo...';
    drawerBody.innerHTML = '<p class="source-note">Cargando contenido...</p>';
    drawerCopyBtn.disabled = true;

    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    drawerCloseBtn.focus();

    try {
      const text = await fetchLocalFile(url);
      drawerRawText = text;
      const lineCount = text.split('\n').length;
      drawerMeta.textContent = `${lineCount} líneas · ${text.length.toLocaleString('es-ES')} caracteres`;
      drawerCopyBtn.disabled = false;
      if (upper === 'MD') {
        drawerBody.innerHTML = renderSimpleMarkdown(text);
      } else {
        drawerBody.innerHTML = `<pre class="drawer-pre">${e(text)}</pre>`;
      }
    } catch (_) {
      drawerMeta.textContent = 'Vista previa no disponible en este entorno';
      drawerBody.innerHTML = `<div class="empty-state">
        <strong>No se pudo cargar la vista previa directa</strong>
        <p>Descarga el archivo con el botón superior o ábrelo desde la carpeta de materiales.</p>
      </div>`;
    }
  }

  function closeFileDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    drawerTriggerEl?.focus?.();
  }

  drawerCloseBtn.addEventListener('click', closeFileDrawer);
  drawerBackdrop.addEventListener('click', closeFileDrawer);
  drawerCopyBtn.addEventListener('click', async () => {
    if (!drawerRawText) return;
    if (await copyText(drawerRawText)) {
      flashCopiedButton(drawerCopyBtn, 'Contenido copiado');
      toast('Contenido del archivo copiado');
    }
  });

  // =========================================================================
  // Command Palette Search (⌘K / Ctrl+K)
  // =========================================================================
  const searchModal = document.getElementById('search-modal');
  const searchBackdrop = document.getElementById('search-backdrop');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const openSearchBtn = document.getElementById('open-search');
  const closeSearchBtn = document.getElementById('search-close');

  const searchIndex = [{
    group:'Taller', title:'Trucos para marketing', sub:'60 ejemplos con pasos y fuentes',
    keywords:'trucos para marketing ejemplos consejos', action:()=>{location.hash='#trucos'}
  }];
  lessons.forEach((l, i) => {
    searchIndex.push({
      group: 'Dinámicas',
      title: `0${i + 1} · ${l.short}`,
      sub: `${l.title} (${l.times})`,
      keywords: `${l.short} ${l.title} ${l.desc} ${l.times}`.toLowerCase(),
      action: () => { location.hash = href(l); }
    });
    l.prompts.forEach(([pLabel, pBody]) => {
      searchIndex.push({
        group: 'Prompts',
        title: pLabel,
        sub: `Dinámica 0${i + 1} · ${l.short}`,
        keywords: `${pLabel} ${pBody} ${l.short}`.toLowerCase(),
        action: () => { location.hash = href(l,'prompt')+'/'+pLabel.split(' ')[0]; }
      });
    });
    l.files.forEach(([fLabel, fUrl, fKind]) => {
      searchIndex.push({
        group: 'Archivos',
        title: fLabel,
        sub: `Dinámica 0${i + 1} · ${fKind}`,
        badge: fKind,
        keywords: `${fLabel} ${fKind} ${l.short} ${fUrl}`.toLowerCase(),
        action: () => {
          if (isPreviewable(fKind)) {
            openFileDrawer(fUrl, fLabel, fKind);
          } else {
            window.open(fUrl, '_blank', 'noopener,noreferrer');
          }
        }
      });
    });
    l.refs.forEach(([rLabel, rUrl]) => {
      searchIndex.push({
        group: 'Fuentes oficiales',
        title: rLabel,
        sub: `Dinámica 0${i + 1} · Enlace externo`,
        keywords: `${rLabel} ${l.short}`.toLowerCase(),
        action: () => { window.open(rUrl, '_blank', 'noopener,noreferrer'); }
      });
    });
  });

  generalFiles.forEach(([label,url,ext])=>searchIndex.push({
    group:'Materiales generales',title:label,sub:'Apertura y cierre',badge:ext,keywords:label+' '+url,
    action:()=>isPreviewable(ext)?openFileDrawer(url,label,ext):window.open(url,'_blank','noopener,noreferrer')
  }));
  searchIndex.push(...casebook.index());
  caseFiles.forEach(([label,url,ext])=>searchIndex.push({
    group:'Materiales de los casos',title:label,sub:'Casos de Shionogi',badge:ext,keywords:label+' '+url,
    action:()=>openFileDrawer(url,label,ext)
  }));
  searchIndex.push(...tips.index());
  let activeSearchItems = [];
  let activeSearchIdx = 0;

  function renderSearchResults(query) {
    const q = norm(query);
    const matches = q
      ? searchIndex.filter(item => norm(item.keywords).includes(q)).slice(0, 14)
      : searchIndex.filter(item => item.group === 'Dinámicas' || item.group === 'Prompts').slice(0, 10);

    activeSearchItems = matches;
    activeSearchIdx = 0;

    if (!matches.length) {
      searchResults.innerHTML = `<div class="empty-state"><strong>Sin resultados para «${e(query)}»</strong><p>Prueba con Te Toca, Senshio, BOE, entrevista u objeciones.</p></div>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    matches.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="search-group-title">${e(item.group)}</div>`;
        lastGroup = item.group;
      }
      html += `<button type="button" class="search-item" role="option" data-search-idx="${idx}" aria-selected="${idx === 0}">
        <span class="search-item-main">
          <strong>${e(item.title)}</strong>
          <span>${e(item.sub)}</span>
        </span>
        ${item.badge ? `<span class="file-badge" data-ext="${e(item.badge)}">${e(item.badge)}</span>` : icon('arrow')}
      </button>`;
    });
    searchResults.innerHTML = html;
  }

  function openSearch() {
    closeFileDrawer();
    searchBackdrop.hidden = false;
    searchModal.hidden = false;
    document.body.style.overflow = 'hidden';
    searchInput.value = '';
    renderSearchResults('');
    searchInput.focus();
  }

  function closeSearch() {
    if (searchModal.hidden) return;
    searchModal.hidden = true;
    searchBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function setSearchSelection(nextIdx) {
    if (!activeSearchItems.length) return;
    activeSearchIdx = (nextIdx + activeSearchItems.length) % activeSearchItems.length;
    for (const el of searchResults.querySelectorAll('.search-item')) {
      const selected = Number(el.dataset.searchIdx) === activeSearchIdx;
      el.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) el.scrollIntoView({ block: 'nearest' });
    }
  }

  openSearchBtn.addEventListener('click', openSearch);
  closeSearchBtn.addEventListener('click', closeSearch);
  searchBackdrop.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
  searchInput.addEventListener('keydown', ev => {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); setSearchSelection(activeSearchIdx + 1); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); setSearchSelection(activeSearchIdx - 1); }
    else if (ev.key === 'Enter' && activeSearchItems[activeSearchIdx]) {
      ev.preventDefault();
      const chosen = activeSearchItems[activeSearchIdx];
      closeSearch();
      chosen.action();
    }
  });
  searchResults.addEventListener('click', ev => {
    const btnEl = ev.target.closest('[data-search-idx]');
    if (!btnEl) return;
    const chosen = activeSearchItems[Number(btnEl.dataset.searchIdx)];
    if (chosen) {
      closeSearch();
      chosen.action();
    }
  });

  // Cargar el MP4 solo cuando alguien solicita la presentación.
  const panel = document.getElementById('presentacion');
  const player = document.getElementById('video-taller');
  const playerError = document.getElementById('video-error');
  function openVideo() {
    playerError.hidden = true;
    panel.showModal();
    player.src = document.getElementById('video-download').href;
    player.play().catch(() => {
      // Los controles permiten iniciar el vídeo si el navegador bloquea el arranque.
      if (panel.open && player.error) playerError.hidden = false;
    });
  }
  player.addEventListener('error', () => {
    if (panel.open && player.hasAttribute('src')) playerError.hidden = false;
  });
  document.getElementById('video-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', ev => {
    if (ev.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    if (panel.open) return;
    player.pause();
    player.removeAttribute('src');
    player.load();
  });
  window.addEventListener('hashchange', () => { if (panel.open) panel.close(); });

  // Global keyboard shortcuts
  window.addEventListener('keydown', ev => {
    if (panel.open) return;
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      if (searchModal.hidden) openSearch();
      else closeSearch();
      return;
    }
    if (ev.key === 'Escape') {
      if (!searchModal.hidden) closeSearch();
      else if (!drawer.hidden) closeFileDrawer();
    }
  });

  // =========================================================================
  // Event Delegation on #app
  // =========================================================================
  app.addEventListener('click', async ev => {
    const b = ev.target.closest('button');
    if (!b) return;

    if (b.hasAttribute('data-video')) return openVideo();

    // 2. Step checklist toggle
    if (b.dataset.toggleStep !== undefined && route.lesson) {
      const idx = Number(b.dataset.toggleStep);
      const id = route.lesson.id;
      const set = getCheckedSteps(id);
      if (set.has(idx)) set.delete(idx);
      else set.add(idx);
      stepsDone[id] = [...set].sort((a, z) => a - z);
      persist();

      // Update UI cleanly in-place
      const item = b.closest('.step-item');
      const isChecked = set.has(idx);
      item?.classList.toggle('is-checked', isChecked);
      b.setAttribute('aria-pressed', String(isChecked));
      const orderEl = b.querySelector('.step-order');
      if (orderEl) orderEl.innerHTML = isChecked ? icon('check') : String(idx + 1);

      const total = route.lesson.steps.length;
      const pill = app.querySelector('[data-steps-pill]');
      const bar = app.querySelector('[data-steps-bar]');
      if (pill) {
        pill.textContent = `${set.size} de ${total} pasos`;
        pill.classList.toggle('is-all-done', set.size === total);
      }
      if (bar) bar.style.width = `${Math.round((set.size / total) * 100)}%`;

      // Update sidebar subtitle
      const currentSideLink = app.querySelector(`.course-outline a[aria-current="page"] .rail-sub`);
      if (currentSideLink && !done.has(id)) {
        currentSideLink.textContent = set.size > 0 ? `${set.size}/${total} pasos` : route.lesson.times;
      }
      updateHeaderProgress(route.lesson);

      if (set.size === total && !done.has(id)) {
        toast('¡Todos los pasos completados! Puedes marcar la dinámica abajo.');
      }
      return;
    }

    // 3. Complete dynamic toggle
    if (b.hasAttribute('data-complete') && route.lesson) {
      const id = route.lesson.id;
      if (done.has(id)) done.delete(id);
      else done.add(id);
      persist();
      prevRouteKey = null; // refresh full lesson chrome cleanly
      render();
      app.querySelector('[data-complete]')?.focus({ preventScroll: true });
      toast(done.has(id)
        ? (done.size === lessons.length ? '¡Has completado las 5 dinámicas del taller!' : 'Dinámica marcada como completada')
        : 'Marca de completada eliminada');
      return;
    }

    // 4. Copy prompt
    if (b.dataset.copyPrompt !== undefined && route.lesson) {
      const p = route.lesson.prompts[Number(b.dataset.copyPrompt)]?.[1];
      if (p && await copyText(p.trim())) {
        flashCopiedButton(b, 'Copiado');
        toast('Prompt copiado al portapapeles');
      }
      return;
    }

    // Copy one source or the entire group for this notebook.
    if (b.dataset.copyUrl || b.hasAttribute('data-copy-kit')) {
      const l = route.lesson;
      const group = l?.kits?.[Number(b.dataset.copyKit)];
      const urls = group ? group.sources.map(c => l.sources[c].url) : [b.dataset.copyUrl];
      if (!urls[0] || !(await copyText(urls.join('\n')))) return;
      urls.forEach(url => copiedUrls.add(url));
      flashCopiedButton(b, group ? 'Enlaces copiados' : 'Copiada');
      toast(group ? `${urls.length} enlaces copiados · ${group.name}` : 'URL copiada para pegar en Gemini Notebook');
      return;
    }

    // 8. Inline File Preview Drawer
    if (b.dataset.previewUrl) {
      openFileDrawer(b.dataset.previewUrl, b.dataset.previewTitle || 'Archivo', b.dataset.previewKind || 'TXT', b);
      return;
    }

    // 9. Timer Controls
    if (b.hasAttribute('data-timer-toggle')) {
      toggleTimer();
      return;
    }
    if (b.hasAttribute('data-timer-reset')) {
      resetTimer();
      toast('Temporizador reiniciado');
      return;
    }

    // 10. Download Calendar (.ics)
    if (b.hasAttribute('data-download-ics')) {
      downloadCalendarEvent();
      return;
    }

    // 11. Materials Filter Pills
    if (b.dataset.matFilter) {
      matFilter = b.dataset.matFilter;
      for (const pill of app.querySelectorAll('[data-mat-filter]')) {
        pill.setAttribute('aria-pressed', pill.dataset.matFilter === matFilter ? 'true' : 'false');
      }
      const host = app.querySelector('#materials-grid-host');
      if (host) host.innerHTML = renderMaterialsGrid();
      return;
    }
  });

  // Materials search input handler
  app.addEventListener('input', ev => {
    if (ev.target.id === 'materials-search-input') {
      matQuery = ev.target.value;
      const host = app.querySelector('#materials-grid-host');
      if (host) host.innerHTML = renderMaterialsGrid();
    }
  });

  document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();document.getElementById('contenido-principal').focus()});
  if(location.protocol==='file:'){
    document.addEventListener('click',ev=>{
      const a=ev.target.closest('a[download]');
      if(!a||!a.href.startsWith('file:'))return;
      const name=a.getAttribute('href');
      if(!Object.prototype.hasOwnProperty.call(window.ARCHIVOS||{},name))return;
      ev.preventDefault();
      const f=document.createElement('a');
      f.download=name.split('/').pop();
      f.href=URL.createObjectURL(new Blob([window.ARCHIVOS[name]],{type:name.endsWith('csv')?'text/csv;charset=utf-8':'text/plain;charset=utf-8'}));
      document.body.appendChild(f);f.click();
      setTimeout(()=>{URL.revokeObjectURL(f.href);f.remove()},4000);
    })
  }
  window.addEventListener('hashchange', render);
  render();
})();
