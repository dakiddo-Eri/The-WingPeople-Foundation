(() => {
  const C = window.COURSES || [], SITE = window.SITE || {}, LC = SITE.license || {};
  const app = document.getElementById('app'), who = document.getElementById('who');
  let S = { user: null, done: {}, spent: {}, lock: {}, licenses: [], next: '#/' }, tick = null, cur = null;
  try { Object.assign(S, JSON.parse(localStorage.getItem('wingpeople') || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem('wingpeople', JSON.stringify(S)); } catch (e) {} };
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const key = l => l.id || l.title, course = id => C.find(c => c.id === id), doneList = c => S.done[c.id] || [];
  const isDone = (c, l) => doneList(c).includes(key(l)), allDone = c => c.lessons.every(l => isDone(c, l));
  const open = (c, i) => c.lessons.slice(0, i).every(l => isDone(c, l));
  const licOf = c => S.licenses.find(x => x.course === c.id && x.name === S.user?.name);
  const needs = c => c.requires && course(c.requires) && !licOf(course(c.requires));
  const need = l => l.minSeconds ?? SITE.defaultMinSeconds ?? 60;
  const left = (c, l) => isDone(c, l) ? 0 : Math.max(0, need(l) - (S.spent[c.id + '/' + key(l)] || 0));
  const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = s => { let x = 5381; for (const ch of s) x = ((x << 5) + x + ch.charCodeAt(0)) >>> 0; return x.toString(36).toUpperCase().padStart(7, '0'); };
  const embed = v => { if (!v) return ''; let m = v.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
    if (m) return `<iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe>`;
    m = v.match(/vimeo\.com\/(\d+)/); if (m) return `<iframe src="https://player.vimeo.com/video/${m[1]}" allowfullscreen></iframe>`;
    return `<video controls preload="metadata" src="${h(v)}"></video>`; };

  const views = {
    home: () => `<h2 class="title">Our Courses</h2><p class="lede">${h(SITE.tagline)}</p>` + (C.map(c => {
      const lk = needs(c), d = doneList(c).length;
      return `<a class="card" href="#/course/${c.id}"><b>${h(c.title)}</b>${h(c.blurb)}<br><small>${lk ? 'Locked · earn the “' + h(course(c.requires).title) + '” license first' : d + ' of ' + c.lessons.length + ' lessons read' + (licOf(c) ? ' · License earned ❦' : '')}</small></a>`; }).join('') || '<p class="lede">No courses yet.</p>'),

    signup: () => `<h2 class="title">Sign the Register</h2><p class="lede">Your name will be written on your license.</p>
      <form data-act="signup"><label>Your full name</label><input type="text" name="name" required maxlength="60" autofocus>
      <label>Email (optional)</label><input type="email" name="email"><button class="btn">Enter the Academy</button></form>
      <p class="small">Your progress is kept in this web browser on this device.</p>`,

    course: c => { const lic = licOf(c);
      if (needs(c)) return `<p class="crumbs"><a href="#/">Courses</a> › ${h(c.title)}</p><h2 class="title">${h(c.title)}</h2><p class="note">This course is locked. First earn the license for “${h(course(c.requires).title)}”.</p><a class="btn" href="#/course/${c.requires}">Go to that course</a>`;
      return `<p class="crumbs"><a href="#/">Courses</a> › ${h(c.title)}</p><h2 class="title">${h(c.title)}</h2><p class="lede">${h(c.blurb)}</p>
      <h3>Lessons</h3><ul class="toc">${c.lessons.map((l, i) => `<li>${open(c, i) ? `<a href="#/course/${c.id}/lesson/${i}">${h(l.title)}</a>` : `<span class="locked">${h(l.title)} — finish the previous lesson first</span>`}${isDone(c, l) ? '<span class="tick">✓</span>' : ''}</li>`).join('')}</ul>
      <h3>Licensing Examination</h3>${lic ? `<p>You hold this license.</p><a class="btn" href="#/license/${lic.code}">View License</a>`
        : `<p class="small">${c.quizSize || c.quiz.length} questions · ${c.passMark || 70}% to pass${allDone(c) ? '' : ' · read every lesson first'}</p><a class="btn ${allDone(c) ? '' : 'off'}" href="#/course/${c.id}/test">Sit the Examination</a>`}`; },

    lesson: (c, i) => { const l = c.lessons[i]; if (!l) return views.nf();
      return `<p class="crumbs"><a href="#/">Courses</a> › <a href="#/course/${c.id}">${h(c.title)}</a> › Lesson ${i + 1}</p><h2 class="title">${h(l.title)}</h2>${embed(l.video)}<div>${l.text || ''}</div>
      <p style="margin-top:1.6rem">${i > 0 ? `<a class="btn" href="#/course/${c.id}/lesson/${i - 1}">‹ Previous</a>` : ''}<a class="btn off" href="#" id="doneBtn" data-act="done" data-c="${c.id}" data-i="${i}" data-label="${i < c.lessons.length - 1 ? 'Finished · Next ›' : 'Finished · Complete Lessons'}">…</a></p>`; },

    test: c => { const lock = S.lock[c.id] || 0;
      if (lock > Date.now()) return `<p class="crumbs"><a href="#/course/${c.id}">${h(c.title)}</a></p><h2 class="title">Please Wait</h2><p class="note">You may sit the examination again in about ${Math.ceil((lock - Date.now()) / 60000)} minute(s). Use the time to review the lessons.</p><a class="btn" href="#/course/${c.id}">Review Lessons</a>`;
      cur = { cid: c.id, qs: shuffle(c.quiz).slice(0, c.quizSize || c.quiz.length).map(q => ({ q, opts: shuffle(q.options.map((t, i) => ({ t, i }))) })) };
      return `<p class="crumbs"><a href="#/course/${c.id}">${h(c.title)}</a> › Examination</p><h2 class="title">Licensing Examination</h2>
      <form data-act="grade" data-c="${c.id}">${cur.qs.map((x, n) => `<div class="q"><b>${n + 1}. ${h(x.q.q)}</b>${x.opts.map(o => `<label><input type="radio" name="q${n}" value="${o.i}" required>${h(o.t)}</label>`).join('')}</div>`).join('')}<button class="btn">Hand in my paper</button></form>`; },

    result: (c, ans) => { let r = 0; const items = cur.qs.map((x, n) => { const ok = ans[n] === x.q.answer; if (ok) r++; return { x, ok, n }; });
      const pct = Math.round(100 * r / items.length), pass = pct >= (c.passMark || 70); let lic = licOf(c);
      if (pass && !lic) { const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        lic = { code: hash(S.user.name + '|' + c.id + '|' + date), course: c.id, name: S.user.name, score: pct, date }; S.licenses.push(lic); delete S.lock[c.id]; save(); }
      if (!pass) { S.lock[c.id] = Date.now() + (c.retryMinutes ?? SITE.retryMinutes ?? 10) * 60000; save(); }
      const body = items.map(({ x, ok, n }) => `<div class="q"><b>${n + 1}. ${h(x.q.q)}</b><br><span class="${ok ? 'right' : 'wrong'}">${ok ? '✓ Correct' : '✗ Not quite' + (pass ? ' — the answer was: ' + h(x.q.options[x.q.answer]) : '')}</span>${pass && x.q.why ? `<br><span class="why">${h(x.q.why)}</span>` : ''}</div>`).join('');
      return `<h2 class="title">${pass ? 'Well Done!' : 'Not Quite Yet'}</h2><p class="lede">You scored ${pct}% (${r} of ${items.length}). The pass mark is ${c.passMark || 70}%.</p>${body}
      ${pass ? `<a class="btn" href="#/license/${lic.code}">Receive License</a>` : `<p class="note">Review the lessons and try again in ${c.retryMinutes ?? SITE.retryMinutes ?? 10} minutes. The questions will be shuffled.</p><a class="btn" href="#/course/${c.id}">Review Lessons</a>`}`; },

    licenses: () => `<h2 class="title">My Licenses</h2>` + (S.licenses.filter(x => x.name === S.user?.name).map(x => `<a class="card" href="#/license/${x.code}"><b>${h(course(x.course)?.title || x.course)}</b><small>Issued ${h(x.date)} · ${x.score}%</small></a>`).join('') || '<p class="lede">None yet. Pass a course examination to earn one.</p>'),

    license: (code, preview) => { const x = preview ? 1 : S.licenses.find(z => z.code === code); if (!x) return views.nf();
      return `${preview ? '<p class="note">Preview with sample text. Tweak the numbers in <b>courses.js</b> (SITE.license) and refresh.</p>' : ''}<canvas id="lic" class="lic"></canvas><p id="licNote" class="small"></p>
      <p class="noprint" style="text-align:center"><a class="btn" href="#" data-act="download">Download PNG</a><a class="btn" href="#" data-act="print">Print</a></p>`; },

    nf: () => `<h2 class="title">Page Not Found</h2><p class="lede"><a href="#/">Return to the courses</a></p>`
  };

  function drawLicense(data) {
    const cv = document.getElementById('lic'); if (!cv) return;
    const F = (k, d) => LC[k] === null ? null : { ...d, ...(LC[k] || {}) };
    const fields = [[F('name', { x: .5, y: .5, size: .07, font: 'Caveat', maxWidth: .7 }), data.name], [F('course', { x: .5, y: .62, size: .032, italic: true, maxWidth: .7 }), data.title],
      [F('date', { x: .5, y: .8, size: .024 }), data.date], [F('number', { x: .93, y: .94, size: .016, align: 'right', color: '#7b6650' }), 'No. ' + data.code]];
    const img = new Image();
    const paint = ok => { const W = ok ? img.naturalWidth : 1600, H = ok ? img.naturalHeight : 1130; cv.width = W; cv.height = H; const g = cv.getContext('2d');
      if (ok) g.drawImage(img, 0, 0, W, H); else { g.fillStyle = '#f6eedb'; g.fillRect(0, 0, W, H); g.strokeStyle = '#7a2e2e'; g.lineWidth = W * .006; g.strokeRect(W * .04, H * .06, W * .92, H * .88);
        document.getElementById('licNote').textContent = 'Note: ' + (LC.file || 'certificate.png') + ' was not found next to index.html, so a plain license is shown.'; }
      fields.forEach(([f, t]) => { if (!f || !t) return; let s = f.size * W; const fam = `"${f.font || 'IM Fell English'}", Georgia, serif`;
        g.fillStyle = f.color || '#33261a'; g.textAlign = f.align || 'center'; g.textBaseline = 'middle';
        const fit = () => { g.font = `${f.italic ? 'italic ' : ''}${Math.round(s)}px ${fam}`; };
        fit(); while (f.maxWidth && g.measureText(t).width > f.maxWidth * W && s > 12) { s -= 2; fit(); }
        g.fillText(t, f.x * W, f.y * H); }); };
    const go = () => { img.onload = () => paint(true); img.onerror = () => paint(false); img.src = LC.file || 'certificate.png'; };
    Promise.all([document.fonts.load('64px Caveat'), document.fonts.load('32px "IM Fell English"')]).then(go, go);
  }

  function render() {
    clearInterval(tick); who.innerHTML = S.user ? `Signed in as ${h(S.user.name)} · <a href="#" data-act="signout">sign out</a>` : '<a href="#/signup">Sign in</a>';
    const [, a, b, c2, d] = location.hash.split('/'); const c = course(b);
    if ((a === 'course' && (c2 === 'lesson' || c2 === 'test') || a === 'licenses' || a === 'license') && !S.user) { S.next = location.hash; save(); location.hash = '#/signup'; return; }
    if (a === 'course' && c && (c2 === 'lesson' || c2 === 'test') && (needs(c) || (c2 === 'lesson' && !open(c, +d)) || (c2 === 'test' && !allDone(c)))) { location.hash = '#/course/' + c.id; return; }
    let out;
    if (!a) out = views.home(); else if (a === 'signup') out = views.signup(); else if (a === 'licenses') out = views.licenses();
    else if (a === 'license') out = views.license(b); else if (a === 'preview') out = views.license('', true);
    else if (a === 'course' && c) out = c2 === 'lesson' ? views.lesson(c, +d) : c2 === 'test' ? views.test(c) : views.course(c); else out = views.nf();
    app.innerHTML = out; window.scrollTo(0, 0);
    if (a === 'preview') drawLicense({ name: 'Sample Name', title: C[0]?.title || 'Course Title', date: 'January 1, 2027', code: 'ABC1234' });
    if (a === 'license') { const x = S.licenses.find(z => z.code === b); if (x) drawLicense({ name: x.name, title: course(x.course)?.title || x.course, date: x.date, code: x.code }); }
    if (a === 'course' && c2 === 'lesson' && c?.lessons[+d]) { const l = c.lessons[+d], btn = document.getElementById('doneBtn'), k = c.id + '/' + key(l);
      const upd = () => { const t = left(c, l); btn.classList.toggle('off', t > 0); btn.textContent = t > 0 ? `Please read on… (${mmss(t)})` : btn.dataset.label; };
      upd(); if (left(c, l) > 0) tick = setInterval(() => { if (!document.hidden) { S.spent[k] = (S.spent[k] || 0) + 1; save(); } upd(); }, 1000); }
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); if (!t || t.tagName === 'FORM') return; e.preventDefault(); const act = t.dataset.act;
    if (act === 'print') window.print();
    if (act === 'download') { try { document.getElementById('lic').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'WingPeople-License.png'; a.click(); }); } catch (err) { alert('Download needs the site to be served over http(s) (GitHub Pages or Live Server), not opened as a file.'); } }
    if (act === 'signout') { S.user = null; save(); location.hash = '#/'; render(); }
    if (act === 'done') { const c = course(t.dataset.c), i = +t.dataset.i; if (left(c, c.lessons[i]) > 0) return;
      S.done[c.id] = [...new Set([...(S.done[c.id] || []), key(c.lessons[i])])]; save();
      location.hash = i < c.lessons.length - 1 ? `#/course/${c.id}/lesson/${i + 1}` : `#/course/${c.id}`; }
  });
  document.addEventListener('submit', e => {
    const f = e.target; if (!f.dataset.act) return; e.preventDefault(); const fd = new FormData(f);
    if (f.dataset.act === 'signup') { S.user = { name: fd.get('name').trim(), email: fd.get('email') || '' }; save(); const n = S.next || '#/'; S.next = '#/'; location.hash = n; render(); }
    if (f.dataset.act === 'grade') { const c = course(f.dataset.c); if (!cur || cur.cid !== c.id) return; app.innerHTML = views.result(c, cur.qs.map((_, n) => +fd.get('q' + n))); window.scrollTo(0, 0); }
  });
  window.addEventListener('hashchange', render); render();
})();