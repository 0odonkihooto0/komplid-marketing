/*
 * Поведение блоков эталона под первым экраном: «Все стройки — в одном окне» (org),
 * «Каждый видит своё» (ppl), «Сколько стоит» (cost), «Уже открыто» (free)
 * и «Что уже работает» (fair). Данные — home-sections-data.js, стили —
 * ../src/styles/home-sections.css (общие с сайтом). На сайте то же делают
 * React-компоненты: файл показывает, как блоки себя ведут, и в сборку не попадает.
 */
(function () {
  const H = window.KOMPLID_HOME;
  const SITE = 'https://komplid.ru'; // эталон открывают с диска — ссылки ведут на живой сайт
  const $ = (sel, root) => root.querySelector(sel);
  const $$ = (sel, root) => [...root.querySelectorAll(sel)];
  const each = (ref, fn) => document.querySelectorAll(`[data-ref="${ref}"]`).forEach(fn);
  const press = (buttons, index) => buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
  const plural = (n, forms) => forms[n % 10 === 1 && n % 100 !== 11 ? 0 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 1 : 2];
  const rub = (n) => Math.round(n).toLocaleString('ru-RU');

  /* ── Все стройки — в одном окне: то же окно приложения, но с общими разделами ── */
  each('org', (root) => {
    const O = H.org;
    root.innerHTML = `<div class="hs__in"><div class="hs__head"><h2 class="hs__title">${O.title}</h2><p class="hs__lead">${O.lead}</p></div><div class="org__window"><div data-app></div></div><p class="org__note">${O.note}</p></div>`;
    const open = window.KOMPLID_APPW.appWindow($('[data-app]', root), { modules: O.modules, crumb: O.crumb, today: O.today, label: 'Общие разделы', bar: true });
    open(O.start);
  });

  /* ── Акт не уйдёт на подпись неготовым: проверка перед согласованием, по шагам ── */
  each('ppl', (root) => {
    const A = H.people, act = A.act, gap = act.signers.findIndex((s) => s.gap);
    const chips = (list, free) => list.map((x) => `<li data-free="${free}">${x}</li>`).join('');
    root.innerHTML =
      `<div class="hs__in"><div class="hs__head"><h2 class="hs__title">${A.title}</h2><p class="hs__lead">${A.lead}</p></div>` +
      `<div class="ppl__grid"><div class="ppl__table"><div class="act"><div class="act__head"><h3>${act.name}</h3><small>пример</small></div><p class="act__sub">${act.sub}</p><div role="group" aria-label="Строки подписей"></div></div></div>` +
      `<div class="ppl-side"><div class="ppl-run"><p aria-live="polite"></p><button type="button" class="hs-btn hs-btn--main"></button></div><div class="ppl-who" aria-live="polite"></div></div></div>` +
      `<div class="ppl-roles"><div><h3>${A.roles.title}</h3><p>${A.roles.text}</p><ul class="ppl-chips">${chips(A.roles.staff, false)}${chips(A.roles.guests, true)}</ul><ul class="ppl-chips ppl-chips--legend">${chips([A.roles.legend[0]], false)}${chips([A.roles.legend[1]], true)}</ul></div>` +
      `<div><ul class="ppl-facts">${A.facts.map((f) => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ul></div></div></div>`;
    const lines = $('.act [role=group]', root), say = $('.ppl-run p', root), main = $('.ppl-run button', root), who = $('.ppl-who', root);
    let step = 0, cur = 0;
    /* Что написано справа в строке подписи на каждом шаге */
    const state = (s, i) =>
      s.skip ? ['none', s.skip]
      : step === 3 ? ['sign', `подписано ${s.signed}`]
      : i !== gap ? ['', act.waiting]
      : step === 2 ? ['ok', s.fix] : ['bad', s.gap];
    const paint = (fresh = false) => {
      lines.dataset.fresh = fresh; // печати появляются один раз — при отправке, а не при каждом щелчке по строке
      lines.innerHTML = act.signers
        .map((s, i) => { const [tone, text] = state(s, i); return `<button type="button" class="act__line" aria-pressed="${i === cur}" data-alarm="${step === 1 && i === gap}"><span>${i + 1}</span><span><b>${s.role}</b><small>${s.who}</small></span><span class="act__state" data-tone="${tone}" style="animation-delay:${i * 160}ms">${text}</span></button>`; })
        .join('');
      const s = act.signers[cur];
      who.innerHTML = `<h3>Строка ${cur + 1}. ${s.role}</h3><dl><div><dt>Кто подписывает в примере</dt><dd>${s.who}${s.guest ? ' — внешний участник' : ''}</dd></div><div><dt>Что подтверждает подпись</dt><dd>${s.confirms}</dd></div><div><dt>Откуда «Комплид» берёт подписанта</dt><dd>${s.from}</dd></div><div><dt>Нужна ли подпись</dt><dd>${s.need}</dd></div></dl>`;
      say.textContent = act.steps[step].say;
      main.textContent = act.steps[step].button;
    };
    lines.addEventListener('click', (e) => {
      const b = e.target.closest('.act__line');
      if (!b) return;
      cur = [...lines.children].indexOf(b);
      paint();
    });
    main.addEventListener('click', () => {
      step = (step + 1) % act.steps.length;
      if (step === 1) cur = gap; // отказ: сразу показываем строку, из-за которой акт не ушёл
      paint(true);
    });
    paint();
  });

  /* ── Сколько стоит: два ползунка подбирают тариф по лимитам приложения ── */
  each('cost', (root) => {
    const P = H.price;
    const limit = (n) => n || '<span class="cost-table__long">без ограничений</span><span class="cost-table__short" title="без ограничений">∞</span>';
    const upTo = (n, one, many) => (n === 1 ? `<b>1</b>${one}` : `<b>до ${n}</b>${many}`);
    root.innerHTML =
      `<div class="hs__in"><div class="cost__head"><div><h2 class="hs__title">${P.title}</h2><p class="hs__lead">${P.lead}</p></div>` +
      `<div class="hs-tabs" role="group" aria-label="Период оплаты"><button type="button">Помесячно</button><button type="button">За год, −${P.yearOff}%</button></div></div>` +
      `<div class="cost__grid"><div class="cost-pick">` +
      `<div><label for="cost-people">Сколько человек работает в системе</label><output for="cost-people"></output><input id="cost-people" type="range" min="0" max="${P.people.length - 1}" step="1"></div>` +
      `<div><label for="cost-objects">Сколько объектов идёт одновременно</label><output for="cost-objects"></output><input id="cost-objects" type="range" min="0" max="${P.objects.length - 1}" step="1"></div>` +
      `<p class="cost-pick__note">${P.guests}</p></div><div class="cost-plan" aria-live="polite"></div></div>` +
      `<div class="cost-table-wrap"><table class="cost-table"><thead><tr><th>Тариф</th><th>Люди</th><th>Объекты</th><th>Место под файлы</th><th>Вопросов ассистенту в месяц</th><th>Цена в месяц</th></tr></thead><tbody></tbody></table></div>` +
      `<p class="cost__notes">${P.solo.text} ${P.solo.links.map((l) => `<a href="${SITE}${l[1]}">${l[0]}</a>`).join(', ')}. ${P.notes.join(' ')}</p></div>`;
    const [people, objects] = $$('input', root), [peopleOut, objectsOut] = $$('output', root);
    const period = $$('.hs-tabs button', root), card = $('.cost-plan', root), body = $('tbody', root);
    let year = false;
    const fit = (n, k) => P.plans.find((p) => (!p.seats || (n && p.seats >= n)) && (!p.objects || (k && p.objects >= k)));
    const price = (p) => p.price * (year ? 1 - P.yearOff / 100 : 1);
    const show = () => {
      const n = P.people[people.value], k = P.objects[objects.value], plan = fit(n, k);
      [people, objects].forEach((el) => el.style.setProperty('--fill', `${(el.value / el.max) * 100}%`));
      // Крайнее деление — «больше», чем у старшего тарифа с лимитом: число из данных, как на сайте
      const label = (v, max, forms) => (v ? `${v} ${plural(v, forms)}` : `больше ${max} ${plural(max, forms)}`);
      peopleOut.textContent = label(n, Math.max(...P.plans.map((p) => p.seats)), ['человек', 'человека', 'человек']);
      objectsOut.textContent = label(k, Math.max(...P.plans.map((p) => p.objects)), ['объект', 'объекта', 'объектов']);
      const sum = [year && `${rub(price(plan) * 12)} ₽ за год`, n > 1 && `${rub(price(plan) / n)} ₽ на человека`].filter(Boolean).join(' · ');
      card.innerHTML =
        `<span>Вам подходит тариф</span><h3 class="cost-plan__name">«${plan.name}»</h3><span>${plan.who}</span>` +
        (plan.price
          ? `<div class="cost-plan__price"><b>${rub(price(plan))} ₽</b><span>в месяц${year ? ' при оплате за год' : ''}</span></div><p class="cost-plan__sum">${sum}</p>` +
            `<div class="cost-plan__limits"><div>${upTo(plan.seats, 'человек', 'человек')}</div><div>${upTo(plan.objects, 'объект', 'объектов')}</div><div><b>${plan.storage}</b>под файлы</div><div><b>${plan.assistant}</b>вопросов ассистенту в месяц</div></div>`
          : `<div class="cost-plan__price"><b>по счёту</b></div><p class="cost-plan__sum">Люди, объекты и место под файлы — без ограничений.</p><p>${plan.extra}</p><p>${plan.soon}</p>`) +
        `<div class="cost-plan__foot"><a class="hs-btn hs-btn--main" href="#cta">Получить ранний доступ</a>${plan.price ? `<span>${P.trial}</span>` : ''}</div>`;
      body.innerHTML = P.plans
        .map((p) => `<tr data-id="${p.id}" data-on="${p === plan}"><td><button type="button" class="cost-table__pick" aria-pressed="${p === plan}">${p.name}</button><small>${p.who}</small></td><td>${limit(p.seats)}</td><td>${limit(p.objects)}</td><td>${p.storage}</td><td>${p.assistant}</td><td>${p.price ? `${rub(price(p))} ₽` : 'по счёту'}</td></tr>`)
        .join('');
    };
    const stop = (list, value) => (list.includes(value) ? list.indexOf(value) : list.length - 1);
    const pick = (n, k) => { people.value = stop(P.people, n); objects.value = stop(P.objects, k); show(); };
    [people, objects].forEach((el) => el.addEventListener('input', show));
    period.forEach((b, i) => b.addEventListener('click', () => { year = i === 1; press(period, i); show(); }));
    // Название тарифа — кнопка: строку выбирают и с клавиатуры; нажатие всплывает сюда же
    body.addEventListener('click', (e) => {
      const row = e.target.closest('tr');
      if (!row) return;
      const byButton = e.target.closest('.cost-table__pick');
      const p = P.plans.find((x) => x.id === row.dataset.id);
      pick(p.seats, p.objects);
      // таблица перерисована — фокус возвращается на кнопку выбранной строки
      if (byButton) $(`tr[data-id="${p.id}"] .cost-table__pick`, body)?.focus();
    });
    press(period, 0);
    pick(P.start.people, P.start.objects);
  });

  /* ── Уже открыто: папка на полке открывает свой раздел сайта ── */
  each('free', (root) => {
    const F = H.free;
    root.innerHTML =
      `<div class="hs__in free__in"><div><h2 class="hs__title">${F.title}</h2><p class="hs__lead">${F.lead}</p>` +
      `<div class="free-shelf" role="group" aria-label="Открытые разделы сайта">${F.binders.map((b) => `<button type="button" class="free-binder" style="--c:${b.color};--h:${b.height}px" aria-label="${b.label}: ${b.count}"><span>${b.label}</span><b>${b.count}</b></button>`).join('')}</div></div>` +
      `<div class="free-card" aria-live="polite"></div></div>`;
    const card = $('.free-card', root), binders = $$('.free-binder', root);
    const open = (i) => {
      const b = F.binders[i];
      press(binders, i);
      card.innerHTML =
        `<h3>${b.count} ${plural(b.count, b.unit)}</h3><p>${b.text}</p>` +
        (b.search
          ? `<input type="search" placeholder="${b.search}" aria-label="Поиск по сводам правил"><ul class="free-list"></ul><p class="free-empty" hidden>Такого названия в примере нет — поищите по всей базе.</p>`
          : `<ul class="free-list free-list--plain">${b.items.map((it) => `<li><a href="${SITE}${it[1]}">${it[0]}${it[2] ? `<small>${it[2]}</small>` : ''}</a></li>`).join('')}</ul>`) +
        (b.groups ? `<ul class="free-groups">${b.groups.map((g) => `<li>${g[0]}<b>${g[1]}</b></li>`).join('')}</ul>` : '') +
        `<div class="free-card__more"><a class="hs-btn" href="${SITE}${b.href}">${b.more}</a></div>`;
      if (!b.search) return;
      /* На сайте поиск идёт по названиям всех документов базы; в эталоне — по примеру из неё */
      const input = $('input', card), list = $('.free-list', card), empty = $('.free-empty', card);
      const fill = () => {
        const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
        const found = b.docs.filter((d) => words.every((w) => `${d[1]} ${d[2]}`.toLowerCase().includes(w))).slice(0, 5);
        list.innerHTML = found.map((d) => `<li><a href="${SITE}/normativ/${d[0]}"><small>${d[1]}</small>${d[2]}</a></li>`).join('');
        empty.hidden = found.length > 0;
      };
      input.addEventListener('input', fill);
      fill();
    };
    binders.forEach((b, i) => b.addEventListener('click', () => open(i)));
    open(0);
  });

  /* ── Что уже работает ── */
  each('fair', (root) => {
    const A = H.fair;
    const column = (c, mod) => `<div class="fair__col ${mod}"><h3>${c.title}</h3><ul>${c.items.map((it) => `<li><span>${it[0]}${it[1] ? `<small>${it[1]}</small>` : ''}</span></li>`).join('')}</ul></div>`;
    root.innerHTML = `<div class="hs__in"><div class="hs__head"><h2 class="hs__title">${A.title}</h2><p class="hs__lead">${A.lead}</p></div><div class="fair__grid">${column(A.now, '')}${column(A.soon, 'fair__col--soon')}</div><p class="fair__note">${A.note}</p></div>`;
  });
})();
