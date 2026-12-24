(() => {
  const C = window.COURSES || [], SITE = window.SITE || {}, LC = SITE.license || {};
  const app = document.getElementById('app'), who = document.getElementById('who');
  let S = { user: null, done: {}, spent: {}, lock: {}, licenses: [], next: '#/' }, tick = null, cur = null, saveWarningShown = false;
  try {
    const saved = JSON.parse(localStorage.getItem('wingpeople') || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      Object.assign(S, saved);
      S.done = saved.done && typeof saved.done === 'object' && !Array.isArray(saved.done) ? saved.done : {};
      S.spent = saved.spent && typeof saved.spent === 'object' && !Array.isArray(saved.spent) ? saved.spent : {};
      S.lock = saved.lock && typeof saved.lock === 'object' && !Array.isArray(saved.lock) ? saved.lock : {};
      S.licenses = Array.isArray(saved.licenses) ? saved.licenses : [];
      S.user = saved.user && typeof saved.user === 'object' ? saved.user : null;
      S.next = typeof saved.next === 'string' ? saved.next : '#/';
    }
  }
  catch (e) { console.error('Could not load saved progress.', e); window.alert('Saved progress could not be loaded. The app will start with fresh progress.'); }
  const save = () => {
    try { localStorage.setItem('wingpeople', JSON.stringify(S)); saveWarningShown = false; }
    catch (e) {
      if (!saveWarningShown) {
        console.error('Could not save progress.', e);
        window.alert('Your progress could not be saved in this browser. Check your storage settings or available space.');
        saveWarningShown = true;
      }
    }
  };
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const key = l => l.id || l.title, course = id => C.find(c => c.id === id), doneList = c => S.done[c.id] || [];
  const quizList = c => Array.isArray(c.quiz) ? c.quiz : [];
  const isDone = (c, l) => doneList(c).includes(key(l)), allDone = c => c.lessons.every(l => isDone(c, l));
  const open = (c, i) => c.lessons.slice(0, i).every(l => isDone(c, l));
  const licOf = c => S.licenses.find(x => x.course === c.id && x.name === S.user?.name);
  const prerequisites = c => {
    const index = C.findIndex(x => x.id === c.id);
    const previous = index > 0 ? C.slice(0, index) : [];
    const explicit = c.requires ? course(c.requires) : null;
    return [...previous, ...(explicit ? [explicit] : [])].filter((x, i, list) => x && list.findIndex(y => y.id === x.id) === i);
  };
  const missingPrerequisites = c => prerequisites(c).filter(x => !licOf(x));
  const needs = c => missingPrerequisites(c).length > 0;
  const need = l => l.minSeconds ?? SITE.defaultMinSeconds ?? 60;
  const left = (c, l) => isDone(c, l) ? 0 : Math.max(0, need(l) - (S.spent[c.id + '/' + key(l)] || 0));
  const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = s => { let x = 5381; for (const ch of s) x = ((x << 5) + x + ch.charCodeAt(0)) >>> 0; return x.toString(36).toUpperCase().padStart(7, '0'); };
  const mkId = () => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(8)); const t = [...b].map(x => A[x % A.length]).join(''); return 'WP-' + t.slice(0, 4) + '-' + t.slice(4); };
  const newId = () => { let id; do id = mkId(); while (S.licenses.some(l => l.code === id)); return id; };
  const loadImg = src => new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const embed = v => { if (!v) return ''; let m = v.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
    if (m) return `<iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe>`;
    m = v.match(/vimeo\.com\/(\d+)/); if (m) return `<iframe src="https://player.vimeo.com/video/${m[1]}" allowfullscreen></iframe>`;
    return `<video controls preload="metadata" src="${h(v)}"></video>`; };

  const views = {
    home: () => `<h2 class="title">Our Courses</h2><p class="lede">${h(SITE.tagline)}</p>` + (C.map(c => {
      const lk = needs(c), d = doneList(c).length, missing = missingPrerequisites(c)[0];
      return `<a class="card" href="#/course/${c.id}"><b>${h(c.title)}</b>${h(c.blurb)}<br><small>${lk ? 'Locked · earn the “' + h(missing.title) + '” license first' : d + ' of ' + c.lessons.length + ' lessons read' + (licOf(c) ? ' · License earned ❦' : '')}</small></a>`; }).join('') || '<p class="lede">No courses yet.</p>'),

    signup: () => `<h2 class="title">Sign the Register</h2><p class="lede">Your name will be written on your license.</p>
      <form data-act="signup"><label>Your full name</label><input type="text" name="name" required maxlength="60" autofocus>
      <label>Email (optional)</label><input type="email" name="email"><button class="btn">Enter the Academy</button></form>
      <p class="small">Your progress is kept in this web browser on this device.</p>`,

    course: c => { const lic = licOf(c), quiz = quizList(c);
      if (needs(c)) {
        const missing = missingPrerequisites(c)[0];
        return `<p class="crumbs"><a href="#/">Courses</a> › ${h(c.title)}</p><h2 class="title">${h(c.title)}</h2><p class="note">This course is locked. Complete “${h(missing.title)}” and earn its license first.</p><a class="btn" href="#/course/${missing.id}">Go to that course</a>`;
      }
      return `<p class="crumbs"><a href="#/">Courses</a> › ${h(c.title)}</p><h2 class="title">${h(c.title)}</h2><p class="lede">${h(c.blurb)}</p>
      <h3>Lessons</h3><ul class="toc">${c.lessons.map((l, i) => `<li>${open(c, i) ? `<a href="#/course/${c.id}/lesson/${i}">${h(l.title)}</a>` : `<span class="locked">${h(l.title)} — finish the previous lesson first</span>`}${isDone(c, l) ? '<span class="tick">✓</span>' : ''}</li>`).join('')}</ul>
      <h3>Licensing Examination</h3>${lic ? `<p>You hold this license.</p><a class="btn" href="#/license/${lic.code}">View License</a>`
        : quiz.length ? `<p class="small">${c.quizSize || quiz.length} questions · ${c.passMark || 70}% to pass${allDone(c) ? '' : ' · read every lesson first'}</p><a class="btn ${allDone(c) ? '' : 'off'}" href="#/course/${c.id}/test">Sit the Examination</a>`
        : '<p class="note">The licensing examination is not available yet.</p>'}`; },

    lesson: (c, i) => { const l = c.lessons[i]; if (!l) return views.nf();
      return `<p class="crumbs"><a href="#/">Courses</a> › <a href="#/course/${c.id}">${h(c.title)}</a> › Lesson ${i + 1}</p><h2 class="title">${h(l.title)}</h2>${embed(l.video)}<div>${l.text || ''}</div>
      <p style="margin-top:1.6rem">${i > 0 ? `<a class="btn" href="#/course/${c.id}/lesson/${i - 1}">‹ Previous</a>` : ''}<a class="btn off" href="#" id="doneBtn" data-act="done" data-c="${c.id}" data-i="${i}" data-label="${i < c.lessons.length - 1 ? 'Finished · Next ›' : 'Finished · Complete Lessons'}">…</a></p>`; },

    test: c => { const quiz = quizList(c); if (!quiz.length) return views.nf(); const lock = S.lock[c.id] || 0;
      if (lock > Date.now()) return `<p class="crumbs"><a href="#/course/${c.id}">${h(c.title)}</a></p><h2 class="title">Please Wait</h2><p class="note">You may sit the examination again in about ${Math.ceil((lock - Date.now()) / 60000)} minute(s). Use the time to review the lessons.</p><a class="btn" href="#/course/${c.id}">Review Lessons</a>`;
      cur = { cid: c.id, qs: shuffle(quiz).slice(0, c.quizSize || quiz.length).map(q => ({ q, opts: shuffle(q.options.map((t, i) => ({ t, i }))) })) };
      return `<p class="crumbs"><a href="#/course/${c.id}">${h(c.title)}</a> › Examination</p><h2 class="title">Licensing Examination</h2>
      <form data-act="grade" data-c="${c.id}">${cur.qs.map((x, n) => `<div class="q"><b>${n + 1}. ${h(x.q.q)}</b>${x.opts.map(o => `<label><input type="radio" name="q${n}" value="${o.i}" required>${h(o.t)}</label>`).join('')}</div>`).join('')}<button class="btn">Hand in my paper</button></form>`; },

    result: (c, ans) => { let r = 0; const items = cur.qs.map((x, n) => { const ok = ans[n] === x.q.answer; if (ok) r++; return { x, ok, n }; });
      const pct = Math.round(100 * r / items.length), pass = pct >= (c.passMark || 70); let lic = licOf(c);
      if (pass && !lic) { const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        lic = { code: newId(), course: c.id, name: S.user.name, score: pct, date }; S.licenses.push(lic); delete S.lock[c.id]; save(); }
      if (!pass) { S.lock[c.id] = Date.now() + (c.retryMinutes ?? SITE.retryMinutes ?? 10) * 60000; save(); }
      const body = items.map(({ x, ok, n }) => `<div class="q"><b>${n + 1}. ${h(x.q.q)}</b><br><span class="${ok ? 'right' : 'wrong'}">${ok ? '✓ Correct' : '✗ Not quite' + (pass ? ' — the answer was: ' + h(x.q.options[x.q.answer]) : '')}</span>${pass && x.q.why ? `<br><span class="why">${h(x.q.why)}</span>` : ''}</div>`).join('');
      return `<h2 class="title">${pass ? 'Well Done!' : 'Not Quite Yet'}</h2><p class="lede">You scored ${pct}% (${r} of ${items.length}). The pass mark is ${c.passMark || 70}%.</p>${body}
      ${pass ? `<a class="btn" href="#/license/${lic.code}">Receive License</a>` : `<p class="note">Review the lessons and try again in ${c.retryMinutes ?? SITE.retryMinutes ?? 10} minutes. The questions will be shuffled.</p><a class="btn" href="#/course/${c.id}">Review Lessons</a>`}`; },

    licenses: () => `<h2 class="title">My Licenses</h2>` + (S.licenses.filter(x => x.name === S.user?.name).map(x => `<a class="card" href="#/license/${x.code}"><b>${h(course(x.course)?.title || x.course)}</b><small>Issued ${h(x.date)} · ${x.score}%</small></a>`).join('') || '<p class="lede">None yet. Pass a course examination to earn one.</p>'),

    license: (code, preview) => { const x = preview ? 1 : S.licenses.find(z => z.code === code); if (!x) return views.nf();
      return `${preview ? '<p class="note">Preview with sample text. Tweak the numbers in <b>courses.js</b> (SITE.license) and refresh.</p>' : ''}<canvas id="lic" class="lic"></canvas><canvas id="licBack" class="lic"></canvas><p id="licNote" class="small"></p>
      <p class="noprint" style="text-align:center">${S.user ? `<a class="btn" href="#" data-act="photo">${S.user.photo ? 'Change photo' : 'Upload photo'}</a>${S.user.photo ? '<a class="btn" href="#" data-act="rmphoto">Remove photo</a>' : ''}<input type="file" id="photoIn" accept="image/*" hidden>` : ''}
      <a class="btn" href="#" data-act="download" data-w="lic">Download front</a><a class="btn" href="#" data-act="download" data-w="licBack">Download back</a><a class="btn" href="#" data-act="print">Print</a></p>`; },

    conduct: () => { const K = SITE.conduct || {};
      return `<h2 class="title">${h(K.title || 'The WingPeople Code of Conduct')}</h2>${K.intro ? `<p class="lede">${h(K.intro)}</p>` : ''}${(K.rules || []).map((r, i) => `<h3>${i + 1}. ${h(r.title)}</h3><div>${r.text || ''}</div>`).join('')}${K.closing ? `<p class="lede" style="margin-top:2rem">${h(K.closing)}</p>` : ''}`; },

    nf: () => `<h2 class="title">Page Not Found</h2><p class="lede"><a href="#/">Return to the courses</a></p>`
  };

  function stick(g, cx, cy, r) {
    g.strokeStyle = '#0b1f4d'; g.lineWidth = r * .05; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.arc(cx, cy - r * .36, r * .17, 0, 7);
    g.moveTo(cx, cy - r * .19); g.lineTo(cx, cy + r * .28);
    g.moveTo(cx - r * .3, cy + r * .12); g.lineTo(cx, cy - r * .06); g.lineTo(cx + r * .3, cy + r * .12);
    g.moveTo(cx - r * .22, cy + r * .66); g.lineTo(cx, cy + r * .28); g.lineTo(cx + r * .22, cy + r * .66); g.stroke();
    g.beginPath(); g.arc(cx, cy - r * .38, r * .08, .15 * Math.PI, .85 * Math.PI); g.stroke();
  }
  function drawLicense(data) {
    const cv = document.getElementById('lic'), bk = document.getElementById('licBack'); if (!cv) return;
    const fonts = document.fonts && typeof document.fonts.load === 'function'
      ? ['400 30px Montserrat', '600 30px Montserrat'].map(f => document.fonts.load(f).catch(() => {}))
      : [];
    Promise.all([Promise.all(fonts), loadImg(LC.file || 'certificate.png'), loadImg(data.photo), loadImg(LC.back || 'certificate-back.png')]).then(([, img, ph, back]) => {
      const W = img ? img.naturalWidth : 1011, H = img ? img.naturalHeight : 639; cv.width = W; cv.height = H; const g = cv.getContext('2d');
      if (img) g.drawImage(img, 0, 0, W, H);
      else { g.fillStyle = '#041955'; g.fillRect(0, 0, W, H); document.getElementById('licNote').textContent = 'Note: ' + (LC.file || 'certificate.png') + ' was not found next to index.html.'; }
      const P = LC.photo;
      if (P) { const cx = P.x * W, cy = P.y * H, r = P.r * W; g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip();
        if (ph) g.drawImage(ph, cx - r, cy - r, 2 * r, 2 * r); else { g.fillStyle = '#fff'; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); stick(g, cx, cy, r); } g.restore(); }
      const put = (k, t) => { const f = LC[k]; if (!f || !t) return; let s = f.size * W; const set = () => { g.font = `${f.weight || 400} ${Math.round(s)}px Montserrat, "Helvetica Neue", Arial, sans-serif`; };
        g.fillStyle = f.color || '#fff'; g.textAlign = f.align || 'left'; g.textBaseline = f.base || 'alphabetic'; if ('letterSpacing' in g) g.letterSpacing = (f.spacing || 0) * W + 'px';
        set(); while (f.maxWidth && g.measureText(t).width > f.maxWidth * W && s > 10) { s -= 2; set(); } g.fillText(t, f.x * W, f.y * H); };
      put('name', data.name); put('id', data.code); put('cls', data.cls); put('date', data.date);
      if (back) { bk.width = back.naturalWidth; bk.height = back.naturalHeight; bk.getContext('2d').drawImage(back, 0, 0); bk.style.display = ''; } else bk.style.display = 'none';
    });
  }

  function render() {
    clearInterval(tick); who.innerHTML = S.user ? `Signed in as ${h(S.user.name)} · <a href="#" data-act="signout">sign out</a>` : '<a href="#/signup">Sign in</a>';
    const [, a, b, c2, d] = location.hash.split('/'); const c = course(b);
    if ((a === 'course' && (c2 === 'lesson' || c2 === 'test') || a === 'licenses' || a === 'license') && !S.user) { S.next = location.hash; save(); location.hash = '#/signup'; return; }
    if (a === 'course' && c && (c2 === 'lesson' || c2 === 'test') && (needs(c) || (c2 === 'lesson' && !open(c, +d)) || (c2 === 'test' && (!allDone(c) || !quizList(c).length)))) { location.hash = '#/course/' + c.id; return; }
    let out;
    if (!a) out = views.home(); else if (a === 'signup') out = views.signup(); else if (a === 'licenses') out = views.licenses(); else if (a === 'conduct') out = views.conduct();
    else if (a === 'license') out = views.license(b); else if (a === 'preview') out = views.license('', true);
    else if (a === 'course' && c) out = c2 === 'lesson' ? views.lesson(c, +d) : c2 === 'test' ? views.test(c) : views.course(c); else out = views.nf();
    app.innerHTML = out; window.scrollTo(0, 0);
    if (a === 'preview') drawLicense({ name: S.user?.name || 'Sample Name', cls: C[0]?.licenseClass || C[0]?.title || 'Class', date: 'Dec 16, 2026', code: 'WP-ABCD-EFGH', photo: S.user?.photo });
    if (a === 'license') { const x = S.licenses.find(z => z.code === b), cc = x && course(x.course); if (x) drawLicense({ name: x.name, cls: cc?.licenseClass || cc?.title || x.course, date: x.date, code: x.code, photo: x.name === S.user?.name ? S.user.photo : null }); }
    if (a === 'course' && c2 === 'lesson' && c?.lessons[+d]) { const l = c.lessons[+d], btn = document.getElementById('doneBtn'), k = c.id + '/' + key(l);
      const upd = () => { const t = left(c, l); btn.classList.toggle('off', t > 0); btn.textContent = t > 0 ? `Please read on… (${mmss(t)})` : btn.dataset.label; };
      upd(); if (left(c, l) > 0) tick = setInterval(() => { if (!document.hidden) { S.spent[k] = (S.spent[k] || 0) + 1; save(); } upd(); }, 1000); }
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); if (!t || t.tagName === 'FORM') return; e.preventDefault(); const act = t.dataset.act;
    if (act === 'print') window.print();
    if (act === 'download') {
      try {
        const canvas = document.getElementById(t.dataset.w || 'lic');
        if (!canvas || typeof canvas.toBlob !== 'function') throw new Error('Canvas download is unavailable.');
        canvas.toBlob(b => {
          if (!b) { alert('The license image is not ready yet. Please try again in a moment.'); return; }
          const a = document.createElement('a');
          const url = URL.createObjectURL(b);
          a.href = url;
          a.download = 'WingPeople-License-' + (t.dataset.w === 'licBack' ? 'back' : 'front') + '.png';
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }, 'image/png');
      } catch (err) {
        alert('Download needs the site to be served over http(s) (GitHub Pages or Live Server), not opened as a file.');
      }
    }
    if (act === 'photo') document.getElementById('photoIn').click();
    if (act === 'rmphoto') { delete S.user.photo; save(); render(); }
    if (act === 'signout') { S.user = null; save(); location.hash = '#/'; render(); }
    if (act === 'done') { const c = course(t.dataset.c), i = +t.dataset.i; if (left(c, c.lessons[i]) > 0) return;
      S.done[c.id] = [...new Set([...(S.done[c.id] || []), key(c.lessons[i])])]; save();
      location.hash = i < c.lessons.length - 1 ? `#/course/${c.id}/lesson/${i + 1}` : `#/course/${c.id}`; }
  });
  document.addEventListener('submit', e => {
    const f = e.target; if (!f.dataset.act) return; e.preventDefault(); const fd = new FormData(f);
    if (f.dataset.act === 'signup') {
      const name = String(fd.get('name') || '').trim();
      if (!name) {
        const nameInput = f.elements.namedItem('name');
        nameInput.setCustomValidity('Please enter your name.');
        nameInput.reportValidity();
        nameInput.setCustomValidity('');
        return;
      }
      S.user = { name, email: fd.get('email') || '' }; save(); const n = S.next || '#/'; S.next = '#/'; location.hash = n; render();
    }
    if (f.dataset.act === 'grade') {
      const c = course(f.dataset.c);
      if (!c || !cur || cur.cid !== c.id || needs(c) || !allDone(c) || !quizList(c).length) { render(); return; }
      app.innerHTML = views.result(c, cur.qs.map((_, n) => +fd.get('q' + n))); window.scrollTo(0, 0);
    }
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'photoIn' || !e.target.files[0] || !S.user) return;
    const file = e.target.files[0];
    e.target.value = '';
    const rd = new FileReader();
    rd.onload = () => { const im = new Image(); im.onerror = () => alert('That image could not be opened. Please choose a valid JPG, PNG, or other image file.');
      im.onload = () => { const m = Math.min(im.width, im.height), c = document.createElement('canvas'); c.width = c.height = 400;
      c.getContext('2d').drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 400, 400); S.user.photo = c.toDataURL('image/jpeg', .85); save(); render(); }; im.src = rd.result; };
    rd.readAsDataURL(file);
  });
  window.addEventListener('hashchange', render); render();
})();