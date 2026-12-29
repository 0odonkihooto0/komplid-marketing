/*
 * Поведение двух блоков эталона: «Вся стройка на одном столе» (data-ref="desk")
 * и «Записали один раз, увидели все» (data-ref="rec"). Данные — home-desk-data.js,
 * стили — ../src/styles/home-desk.css (общие с сайтом), рисунки —
 * ../public/images/home/desk/. На сайте то же самое делают React-компоненты:
 * этот файл показывает, как блоки должны себя вести, и в сборку не попадает.
 */
(function () {
  const D = window.KOMPLID_DESK;
  const IMG = '../public/images/home/desk/';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root) => root.querySelector(sel);
  const $$ = (sel, root) => [...root.querySelectorAll(sel)];
  const byId = Object.fromEntries(D.modules.map((m) => [m.id, m]));
  const press = (buttons, index) => buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));

  /* ── Экран модуля ── */
  const cell = (c) => (Array.isArray(c) ? `<span class="appw-chip" data-tone="${c[0]}">${c[1]}</span>` : c);
  const blocks = {
    kpi: (m) => `<div class="appw__kpi">${m.kpi.map((k) => `<div>${k[0]}<b>${k[1]}</b>${k[2]}</div>`).join('')}</div>`,
    rows: (m) =>
      `<table><thead><tr>${m.columns.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${m.rows
        .map((r, i) => `<tr data-new="${Boolean(m.fresh && i === 0)}">${r.map((c) => `<td>${cell(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody></table>`,
    decisions: (m) =>
      `<p class="appw__sub">${m.listTitle || 'Требует решения'}</p><ol class="appw-todo">${m.decisions
        .map((d) => `<li data-late="${Boolean(d.late)}"><time>${d.date}</time><p>${d.title}<span>${d.note}</span></p><button type="button" data-done="${d.done || ''}">${d.action}</button></li>`)
        .join('')}</ol>`,
    photos: (m) =>
      `<div class="appw-photos">${m.photos.map((p, i) => `<div><img src="${IMG}photo-${i + 1}.svg" alt=""><b>${p[0]}</b>${p[1]}, координаты есть</div>`).join('')}</div>`,
    messages: (m) =>
      `<div class="appw-chat">${m.messages.map((t) => `<p data-me="${Boolean(t[2])}">${t[0] ? `<small>${t[0]}</small>` : ''}${t[1]}</p>`).join('')}</div>`,
    gantt: (m) =>
      `<div class="appw-gantt"><div><span></span><span class="appw-gantt__months">${['июн', 'июл', 'авг', 'сен', 'окт', 'ноя'].map((x) => `<span>${x}</span>`).join('')}</span></div>${m.gantt
        .map((g) => `<div data-late="${Boolean(g.late)}"><span>${g.name}<small>${g.volume}</small></span><span class="appw-gantt__line"><i style="left:${g.start}%;width:${g.length}%"><b style="width:${g.done}%"></b></i><u></u></span></div>`)
        .join('')}</div>`,
    /* Портфель: по объекту — отставание и три полоски (график, комплектность ИД, оплачено) */
    sites: (m) =>
      `<div class="appw-sites">${m.sites
        .map((s) => `<article><header><b>${s.name}</b>${cell(s.state)}</header><p>${s.sub}</p>${s.bars.map((b) => `<div class="appw-sites__bar"><span>${b[0]}</span><i><b style="width:${b[1]}%"></b></i><span>${b[1]}%</span></div>`).join('')}<footer>${s.tags.map((t) => `<span class="appw-chip">${t}</span>`).join('')}</footer></article>`)
        .join('')}</div>`,
  };
  const view = (m, today = D.today, crumb = D.object) =>
    `<div class="appw__crumb"><span>${crumb}</span><span>${today}</span></div><h3>${m.title || m.name}</h3>` +
    (m.sub ? `<p class="appw__note">${m.sub}</p>` : '') +
    (m.tabs ? `<div class="appw__tabs">${m.tabs.map((t, i) => `<span data-on="${i === (m.activeTab || 0)}">${t}</span>`).join('')}</div>` : '<div class="appw__gap"></div>') +
    Object.keys(blocks).filter((key) => m[key]).map((key) => blocks[key](m)).join('');

  /**
   * Окно приложения: меню модулей и экран. Возвращает open(id, другой модуль, дата).
   * По умолчанию — 17 модулей объекта; блок «Все стройки — в одном окне» передаёт
   * свои семь общих разделов и просит меню строкой (set.bar).
   */
  function appWindow(host, set = {}) {
    const modules = set.modules || D.modules;
    const find = Object.fromEntries(modules.map((m) => [m.id, m]));
    host.className = set.bar ? 'appw appw--bar' : 'appw';
    host.innerHTML =
      `<div class="appw__menu" role="group" aria-label="${set.label || 'Модули объекта'}">${modules
        .map((m) => `<button type="button" data-id="${m.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${m.icon}</svg><span>${m.name}</span>${m.badge ? `<em>${m.badge}</em>` : ''}</button>`)
        .join('')}</div><div class="appw__view" aria-live="polite"></div>`;
    const buttons = $$('.appw__menu button', host);
    const open = (id, module = find[id], today) => {
      host.dataset.id = id;
      host.dataset.closed = Boolean(today); // объект сдан — счётчики дел в меню гаснут
      press(buttons, modules.findIndex((m) => m.id === id));
      $('.appw__view', host).innerHTML = view(module, today || set.today, set.crumb);
    };
    buttons.forEach((b) => b.addEventListener('click', () => open(b.dataset.id)));
    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-done]:is(button)');
      if (!b || !b.dataset.done) return;
      b.closest('li').dataset.done = 'true';
      b.textContent = b.dataset.done;
      b.dataset.done = '';
    });
    return open;
  }
  window.KOMPLID_APPW = { appWindow }; // тем же окном пользуется home-sections.js

  /* ── Стол ── */
  const REST = [[-7, -5, 1], [5, 6, -2], [-4, -8, -3], [8, 4, 2], [3, 9, -5]]; // поворот и сдвиг листа в стопке
  const sheet = (s, i) => {
    const rows = (s.rows || []).map((r) => `<span class="desk-sheet__row${r[2] ? ' desk-sheet__row--hot' : ''}"><span>${r[0]}</span><span>${r[1]}</span></span>`).join('');
    const fields = (s.fields || []).map((f) => `<span class="desk-sheet__row desk-sheet__row--field"><span>${f[0]}</span><span>${f[1]}</span></span>`).join('');
    const stamp = s.stamp ? `<span class="desk-sheet__stamp">${s.stamp.join('<br>')}</span>` : s.round ? `<span class="desk-sheet__stamp desk-sheet__stamp--round">${s.round}</span>` : '';
    return `<button type="button" class="desk-sheet${s.kit ? ' desk-sheet--kit' : ''}" style="--r:${REST[i][0]}deg;--dx:${REST[i][1]}%;--dy:${REST[i][2]}%" aria-label="${s.title}: этап «${D.stages[i].name}»">${s.kit ? `<span><b>${s.title}</b>${s.sub}</span>` : `<b>${s.title}</b><small>${s.sub}</small>${rows}${fields}${stamp}`}</button>`;
  };
  const prop = (name) => `<div class="desk__item desk__${name}"><img src="${IMG}${name}.svg" alt=""></div>`;

  document.querySelectorAll('[data-ref="desk"]').forEach((root) => {
    const desk = $('.desk', root), seat = $('.desk-seat', root), scene = $('.desk__in', root);
    scene.innerHTML =
      `<div class="desk__wood"></div><div class="desk__item desk__shelf"></div>` +
      `<button type="button" class="desk__item desk__binders" aria-label="Папки: открыть исполнительную на мониторе"><img src="${IMG}binders.svg" alt=""></button>` +
      `<button type="button" class="desk__item desk__helmet" aria-label="Каска: открыть охрану труда на мониторе"><img src="${IMG}helmet.svg" alt=""></button>` +
      `<button type="button" class="desk__item desk__house" aria-label="Макет дома: следующий этап">${D.stages.map((_, i) => `<img src="${IMG}house-${i + 1}.svg" alt="">`).join('')}</button>` +
      `<div class="desk__item desk__monitor"><div class="desk__screen"><div data-app></div><button type="button" class="desk__tap" aria-label="Монитор: открыть программу крупно"></button></div></div>` +
      `<div class="desk__item desk__pile">${D.sheets.map(sheet).join('')}</div>` +
      `<button type="button" class="desk__item desk__phone" aria-label="Телефон прораба: открыть журнал на мониторе"><span><b>${D.phone.title}</b>${D.phone.fields.map((f) => `<i>${f}</i>`).join('')}<em>${D.phone.button}</em></span></button>` +
      ['pencil', 'keyboard', 'mouse', 'mug'].map(prop).join('');

    const app = $('[data-app]', scene), open = appWindow(app), openSeat = appWindow($('[data-seat]', seat));
    const screen = $('.desk__screen', scene);
    new ResizeObserver(() => app.style.setProperty('--k', screen.clientWidth / 960)).observe(screen);
    const narrow = matchMedia('(max-width: 640px)');
    const lock = () => (app.inert = narrow.matches);
    narrow.addEventListener('change', lock);
    lock();

    const strip = $('.desk-stages', root), note = $('.desk-note__in', root);
    strip.innerHTML = D.stages.map((s) => `<button type="button"><b>${s.name}</b>${s.sub}</button>`).join('');
    const tabs = $$('button', strip), sheets = $$('.desk-sheet', scene), houses = $$('.desk__house img', scene);
    let stage = 0;
    const done = { ...byId['02'], ...D.handover };
    const go = (i) => {
      stage = i;
      const s = D.stages[i];
      press(tabs, i);
      sheets.forEach((el, k) => {
        el.setAttribute('aria-current', k === i);
        el.style.setProperty('--z', k === i ? 9 : k < i ? k + 1 : 5 - k);
      });
      houses.forEach((el, k) => (el.dataset.on = k === i));
      if (i === 4) open('02', done, D.handover.today);
      else open(s.screen);
      note.innerHTML = `<h2>${s.title}</h2><div><p>${s.text}</p><ul>${s.modules.map((id) => `<li>${byId[id].name}</li>`).join('')}</ul><small>Объект и цифры на экранах — пример.</small></div>`;
    };
    tabs.forEach((b, i) => b.addEventListener('click', () => go(i)));
    sheets.forEach((b, i) => b.addEventListener('click', () => go(i)));
    $('.desk__house', scene).addEventListener('click', () => go((stage + 1) % D.stages.length));
    $('.desk__phone', scene).addEventListener('click', () => open('05'));
    $('.desk__helmet', scene).addEventListener('click', () => open('15'));
    $('.desk__binders', scene).addEventListener('click', () => open('02'));

    /* «Сесть за компьютер»: монитор приближается, и вместо стола — окно в полный размер */
    const sit = $('[data-sit]', root), back = $('[data-back]', seat);
    sit.addEventListener('click', () => {
      desk.classList.add('desk--zoom');
      setTimeout(() => {
        desk.classList.remove('desk--zoom');
        desk.hidden = true;
        seat.hidden = false;
        openSeat(app.dataset.id);
        back.focus({ preventScroll: true });
        seat.scrollIntoView({ block: 'nearest' });
      }, still ? 0 : 420);
    });
    $('.desk__tap', scene).addEventListener('click', () => sit.click());
    back.addEventListener('click', () => {
      seat.hidden = true;
      desk.hidden = false;
      sit.focus({ preventScroll: true });
    });
    go(2);
  });

  /* ── Запись смены ── */
  const R = D.record;
  document.querySelectorAll('[data-ref="rec"]').forEach((root) => {
    const main = $('[data-next]', root), say = $('.rec__say', root), stage = $('.rec__stage', root);
    stage.innerHTML =
      `<svg class="rec-wires" aria-hidden="true">${R.updates.map(() => '<path pathLength="1"/>').join('')}</svg>` +
      `<div class="rec-form"><p>Журналы, день</p><h3>Запись смены</h3>${R.form.map((f) => `<div class="rec-form__field"><span>${f[0]}</span>${f[1]}</div>`).join('')}<button type="button"></button></div>` +
      `<div class="rec-wall">${D.modules.map((m) => `<button type="button" class="rec-tile${R.tiles[m.id].wide ? ' rec-tile--wide' : ''}" data-id="${m.id}"><span class="rec-tile__name">${m.name}</span><span class="rec-tile__body"></span></button>`).join('')}</div>` +
      `<div class="rec-feed"></div><div class="rec-open" hidden></div>`;
    const wires = $$('.rec-wires path', stage), form = $('.rec-form', stage), send = $('button', form), wall = $('.rec-wall', stage), feed = $('.rec-feed', stage), big = $('.rec-open', stage);
    const tile = (id) => $(`[data-id="${id}"]`, wall);
    let step = 0, touched = false, timer = 0, last = null;
    const hit = (id) => R.updates.find((u) => u.module === id && u.step <= step);

    /* Один ствол от формы, ветки к окнам: в левый край или через просвет под первым рядом */
    const box = (el) => {
      let x = 0, y = 0;
      for (let n = el; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };
    const draw = () => {
      if (!form.offsetWidth) return;
      const f = box(form), first = box(tile('01')), x0 = f.x + f.w + 4, y0 = f.y + f.h / 2, bus = (x0 + first.x) / 2, gap = first.y + first.h + 7.5;
      wires.forEach((p, i) => {
        const t = box(tile(R.updates[i].module)), left = t.x - first.x < 4, y1 = left ? t.y + t.h / 2 : gap;
        const v = Math.sign(y1 - y0) || 1, r = Math.min(9, Math.abs(y1 - y0) / 2);
        let d = `M${x0} ${y0}H${bus - r}q${r} 0 ${r} ${v * r}V${y1 - v * r}q0 ${v * r} ${r} ${v * r}`;
        if (left) d += `H${t.x - 3}`;
        else {
          const cx = t.x + t.w / 2, s = t.y > gap ? 1 : -1;
          d += `H${cx - 6}q6 0 6 ${s * 6}V${s > 0 ? t.y - 2 : t.y + t.h + 2}`;
        }
        p.setAttribute('d', d);
      });
    };
    const fill = () =>
      D.modules.forEach((m) => {
        const base = R.tiles[m.id], t = hit(m.id) ? { ...base, ...base.after } : base, el = tile(m.id);
        const value = t.value ? `<b>${t.value}</b>` : '';
        el.dataset.new = Boolean(hit(m.id));
        $('.rec-tile__body', el).innerHTML = t.wide
          ? `<span>${value}${t.label}</span>${t.bar ? `<span class="rec-bar">${t.bar.map((w) => `<i style="width:${w}%"></i>`).join('')}</span>` : `<span>${t.text}</span>`}`
          : `${value}<span>${t.label}</span>`;
      });
    const set = (next) => {
      const back = next < step;
      const shown = back ? 0 : step;
      step = next;
      close();
      main.textContent = R.steps[step].button;
      say.textContent = R.steps[step].say;
      send.textContent = step ? 'Записано в 17:40' : 'Записать смену';
      send.dataset.done = step > 0;
      wall.dataset.sent = step > 0;
      draw();
      wires.forEach((p, i) => (p.dataset.on = R.updates[i].step <= step));
      feed.innerHTML = R.updates.filter((u) => u.step <= step)
        .map((u, i) => `<article class="rec-card" style="${u.step <= shown ? 'animation:none' : `animation-delay:${(i % 4) * 140}ms`}"><header><span>${u.kind}</span>${u.chip ? `<span class="appw-chip" data-tone="${u.tone}">${u.chip}</span>` : ''}</header><h3>${u.title}</h3>${u.text}</article>`)
        .join('');
      clearTimeout(timer);
      if (still || back || !form.offsetWidth) fill();
      else timer = setTimeout(fill, 650); // цифры меняются, когда провод дошёл до окна
    };
    /** Экран модуля до или после записи: сама запись стоит первой строкой */
    const state = (id) => {
      const m = { ...byId[id] }, u = hit(id);
      if (!u && R.before[id]) {
        m.kpi = [[m.kpi[0][0], R.before[id], m.kpi[0][2]], ...m.kpi.slice(1)];
        if (m.gantt) m.gantt = m.gantt.map((g) => (g.name.startsWith('Наплавляемое') ? { ...g, done: 47 } : g));
      }
      if (id === '05') m.rows = m.rows.slice(1);
      if (u && u.row) { m.rows = [u.row, ...m.rows].slice(0, 4); m.fresh = true; }
      return m;
    };
    const close = (focusBack) => {
      if (big.hidden) return;
      big.hidden = true;
      if (focusBack && last) last.focus({ preventScroll: true });
    };
    wall.addEventListener('click', (e) => {
      last = e.target.closest('.rec-tile');
      if (!last) return;
      touched = true;
      big.innerHTML = `<div class="rec-open__head"><span>${byId[last.dataset.id].name}</span><button type="button">Закрыть</button></div><div class="appw__view">${view(state(last.dataset.id))}</div>`;
      big.hidden = false;
      const x = $('button', big);
      x.addEventListener('click', () => close(true));
      x.focus({ preventScroll: true });
      if (!form.offsetWidth) big.scrollIntoView({ block: 'nearest' });
    });
    root.addEventListener('keydown', (e) => e.key === 'Escape' && close(true));
    main.addEventListener('click', () => { touched = true; set((step + 1) % R.steps.length); });
    send.addEventListener('click', () => { touched = true; if (!step) set(1); });
    new ResizeObserver(draw).observe(stage);
    set(0);
    fill();
    /* Первый шаг показывается сам, если человек дошёл до блока и ничего не нажал */
    if (!still)
      new IntersectionObserver((entries, io) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        setTimeout(() => !touched && set(1), 3000);
      }, { threshold: 0.4 }).observe(stage);
  });
})();
