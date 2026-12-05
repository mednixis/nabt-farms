(function(){
  const AR = {
    "nav.menu":"القائمة","nav.micro":"ميكروجرينز","nav.lettuce":"خس","nav.how":"إزاي بنزرع","nav.chefs":"للمطاعم","nav.home":"للبيت","nav.cta":"اطلب عينة",
    "hero.eyebrow":"مزرعة مائية · القاهرة الكبرى · قريبًا",
    "hero.h":"تُقطف الصبح. وتوصل مطبخك في نفس اليوم.",
    "hero.p":"نبت بتزرع الميكروجرينز والخس في الماية، من غير مبيدات، وعلى بُعد مشوار قصير من مطبخك. أول حصاد قريب.",
    "hero.b1":"للمطاعم والمحلات","hero.b2":"سجّل للبيت",
    "motto":"من زراعة أفضل… حياة أفضل.",
    "hero.tagT":"أول حصاد","hero.tag":"البذور هتتزرع قريب. تابعونا على إنستجرام.",
    "p1t":"مزروعة قريب","p1":"في القاهرة الكبرى. بتوصل يوم ما تتقطف، ومتبردة طول الطريق.",
    "p2t":"مزروعة نضيفة","p2":"زراعة مائية من غير مبيدات. الماية بتلف في دورة مقفولة، والمزرعة شغالة بالطاقة الشمسية.",
    "p3t":"نفس الجودة كل مرة","p3":"نفس الحجم والطعم والمواصفات كل أسبوع.",
    "mg.eyebrow":"ميكروجرينز · ٦ أصناف","mg.h":"أوراق صغيرة. طعم كبير.",
    "mg.p":"بتتقطف صغيرة، بين ٧ و١٨ يوم من البذرة، وقت ما الطعم في أحسن حالاته. اطلب صنف واحد أو خلطة على مزاجك.",
    "lt.eyebrow":"خس · ٣ أصناف","lt.h":"خس مقرمش طول السنة.",
    "lt.p":"مزروع في الماية، فكل راس بتوصل نضيفة وبجذورها علشان تفضل فريش أطول.",
    "lg.n":"باتافيا خضراء","lg.a":"Green Batavia","lg.p":"حلوة ومقرمشة وورقها متموّج. خس السلطة اليومي.",
    "lr.n":"باتافيا حمراء","lr.a":"Red Batavia","lr.p":"أطراف حمرا وطعم خفيف وحلو. بتدّي لون لأي طبق.",
    "lc.n":"خس روماني","lc.a":"Romaine","lc.p":"ورق طويل ومقرمش وطعمه فريش. الأساسي في سلطة السيزر والبرجر والشاورما.",
    "lt.f1":"رؤوس كاملة","lt.f2":"بالجذور","lt.f3":"طول السنة","lt.f4":"من غير مبيدات",
    "how.eyebrow":"إزاي بنزرع","how.h":"أربع خطوات من البذرة لمطبخك.",
    "s1t":"البذرة","s1":"بذور غير معالجة، بتتزرع بإيدينا في صواني نضيفة.",
    "s2t":"الماية","s2":"الجذور بتكبر في ماية مفلترة بتلف في دورة مقفولة، بمغذيات محسوبة.",
    "s3t":"المتابعة","s3":"حساسات بتتابع الإضاءة والحرارة والرطوبة طول اليوم.",
    "s4t":"الحصاد","s4":"بتتقطف الصبح، بتتبرد على طول، وبتوصل في نفس اليوم.",
    "ch.eyebrow":"للمطاعم والفنادق والمحلات","ch.h":"جرّبها في مطبخك قبل ما تقرر.",
    "ch.p":"قولنا بتطبخوا إيه، وهنجهزلكم صندوق عينة مجاني من أول حصاد.",
    "ch.l1":"نفس المواصفات ونفس السعر كل أسبوع","ch.l2":"توصيل مبرّد في نفس اليوم في القاهرة الكبرى","ch.l3":"خلطات ميكروجرينز مخصوصة للمنيو بتاعك","ch.l4":"جهة تواصل واحدة لكل الطلبات، بالإيميل أو التليفون",
    "f.name":"اسمك","f.biz":"اسم المكان","f.type":"نوع النشاط","f.phone":"رقم التليفون","f.email":"الإيميل","f.msg":"بتطبخوا إيه؟",
    "f.msgP":"منيو فطار، حوالي ١٢٠ زبون في اليوم. مهتمين بدوار الشمس والفجل.",
    "o1":"مطعم","o2":"فندق","o3":"سوبرماركت أو محل","o4":"كاترينج","o5":"أخرى",
    "f.submit":"اطلب صندوق عينة","f.note":"بنرد خلال يوم عمل. وممكن كمان تبعتلنا على contact@nabtfarms.com.",
    "hm.eyebrow":"للبيت","hm.h":"خضرة فريش لحد باب البيت كل أسبوع.",
    "hm.p":"المتجر الأونلاين هيفتح بعد أول حصاد. سيب إيميلك وهنقولك يوم ما يفتح.",
    "hm.label":"الإيميل","hm.btn":"سجّلني","hm.shelf":"وقريبًا على رفوف السوبرماركت في القاهرة.","hm.tape":"قُطفت اليوم · Cut today","hm.boxlbl":"صندوق البيت",
    "bar":"قريبًا في القاهرة الكبرى · <a href=\"#chefs\">صناديق عينات مجانية للمطاعم</a>",
    "hero.k1":"مزروعة باهتمام","hero.k2":"في القاهرة الكبرى","hero.i1":"اتقطفت الصبح","hero.word":"طازة","hero.i2":"ووصلت مطبخك في نفس اليوم",
    "hero.h":"ميكروجرينز وخس طازة، توصل مطبخك في نفس اليوم.","hero.cue":"ابدأ الرحلة",
    "st.1":"خس روماني","st.2":"فجل","st.3":"باتافيا حمراء","st.4":"دوار الشمس",
    "pn.eyebrow":"قريبًا","pn.h":"مزرعة على بُعد مشوار قصير من مطبخك","pn.p":"أول حصاد قرّب. ده اللي تقدر تعتمد عليه من أول صندوق.","pn.link":"تابع أول حصاد",
    "n1":"واحد","n2":"اتنين","n3":"تلاتة","n4":"أربعة",
    "cl.h":"الطعم هو اللي بيقنع. خلينا نبعتلك صندوق من أول حصاد لمطبخك.","cl.b":"اطلب صندوق عينة","cl.n":"صناديق العينات للمطاعم والفنادق والمحلات.",
    "ft.loc":"القاهرة الكبرى، مصر","ft.c":"© ٢٠٢٦ مزارع نبت","ft.ph":"صور المنتجات من Pexels لحد أول حصاد.","ft.h":"ميكروجرينز وخس مزروعين في الماية في القاهرة."
  };
  const MSG = {
    en:{sampleErr:"Add your name and a valid email so we can reply.", sending:"Sending…", sampleOk:n=>`Thanks, ${n}. We'll reply within one working day.`, sendFail:"That didn't send. Email contact@nabtfarms.com and we'll pick it up.", waitErr:"Enter a valid email address, like name@example.com.", waitOk:"You're on the list. We'll email you when the shop opens.", all:"All", peppery:"Peppery", mild:"Mild and sweet", aromatic:"Aromatic", earthy:"Earthy", days:"days from seed", typical:"typical"},
    ar:{sampleErr:"اكتب اسمك وإيميل صحيح علشان نقدر نرد عليك.", sending:"جاري الإرسال…", sampleOk:n=>`شكرًا يا ${n}. هنرد عليك خلال يوم عمل.`, sendFail:"الرسالة متبعتتش. ابعتلنا على contact@nabtfarms.com وهنرد عليك.", waitErr:"اكتب إيميل صحيح، زي name@example.com.", waitOk:"اتسجلت. هنبعتلك إيميل أول ما المتجر يفتح.", all:"الكل", peppery:"حرّاق", mild:"خفيف وحلو", aromatic:"عطري", earthy:"ترابي", days:"يوم من البذرة", typical:"تقريبًا"}
  };

  const V = [
    {en:"Radish",img:"photos/radish.jpg",ar:"فجل",f:"peppery",d:[7,9],leaf:"#8DB04A",stem:"#C0587A",shape:"heart"},
    {en:"Wild radish",img:"photos/wild-radish.jpg",ar:"فجل بري",f:"peppery",d:[8,10],leaf:"#7A9E42",stem:"#D9D3B4",shape:"heart"},
    {en:"Arugula",img:"photos/arugula.jpg",ar:"جرجير",f:"peppery",d:[8,10],leaf:"#7C9C40",stem:"#DAD7B5",shape:"heart"},
    {en:"Sunflower",img:"photos/sunflower.jpg",ar:"دوار الشمس",f:"mild",d:[8,10],leaf:"#7FA040",stem:"#E3DDB0",shape:"round"},
    {en:"Broccoli",img:"photos/broccoli.jpg",ar:"بروكلي",f:"mild",d:[8,10],leaf:"#6F9645",stem:"#E4E0C8",shape:"heart"},
    {en:"Basil",img:"photos/basil.jpg",ar:"ريحان",f:"aromatic",d:[14,18],leaf:"#4F7F35",stem:"#9BB070",shape:"round"}
  ];
  const FILTERS = ["all","peppery","mild","aromatic"];

  let lang = 'en', filter = 'all';
  try{ const s = localStorage.getItem('nabt-lang'); if (s === 'ar' || s === 'en') lang = s; }catch(e){}

  function fmtDays(d){
    const s = `${d[0]}–${d[1]}`;
    return lang === 'ar' ? s.replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : s;
  }

  function renderVarieties(){
    const m = MSG[lang];
    const counts = {all: V.length}; V.forEach(v => counts[v.f] = (counts[v.f] || 0) + 1);
    const num = n => lang === 'ar' ? String(n).replace(/\d/g, c => '٠١٢٣٤٥٦٧٨٩'[c]) : n;
    document.getElementById('filters').innerHTML = FILTERS.map(f =>
      `<button type="button" class="chip" data-f="${f}" aria-pressed="${f===filter}">${m[f]}<span class="n">${num(counts[f])}</span></button>`).join('');
    document.querySelectorAll('#filters .chip').forEach(b => b.addEventListener('click', () => { filter = b.dataset.f; renderVarieties(); }));
    const grid = document.getElementById('varieties');
    if (!grid.dataset.built){
      grid.innerHTML = V.map((v,i) => `<article class="vcard" data-f="${v.f}"><img class="ph" src="${v.img}" alt="${v.en} microgreens" width="640" height="640" loading="lazy"><div class="meta"><div class="nm"></div><div class="nm-ar"></div><div class="row"><span class="fl"></span><span class="d"></span></div></div></article>`).join('');
      grid.dataset.built = '1';
    }
    grid.querySelectorAll('.vcard').forEach((c,i) => {
      const v = V[i];
      c.hidden = !(filter === 'all' || v.f === filter);
      c.querySelector('.nm').textContent = lang === 'ar' ? v.ar : v.en;
      c.querySelector('.nm-ar').textContent = lang === 'ar' ? v.en : v.ar;
      c.querySelector('.fl').textContent = m[v.f];
      c.querySelector('.d').textContent = `${fmtDays(v.d)} ${m.days}`;
      c.querySelector('.d').title = m.typical;
    });
  }

  /* ---------- language ---------- */
  function applyLang(){
    const root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const k = el.dataset.t;
      el.innerHTML = lang === 'ar' && AR[k] ? AR[k] : el.dataset.en;
    });
    document.querySelectorAll('[data-tp]').forEach(el => {
      if (el.dataset.enp === undefined) el.dataset.enp = el.placeholder;
      el.placeholder = lang === 'ar' && AR[el.dataset.tp] ? AR[el.dataset.tp] : el.dataset.enp;
    });
    const b = document.getElementById('langBtn');
    b.textContent = lang === 'ar' ? 'English' : 'عربي';
    b.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التحويل للعربي');
    document.title = lang === 'ar' ? 'مزارع نبت | ميكروجرينز وخس مزروع في الماية في القاهرة' : 'Nabt Farms | Hydroponic Microgreens and Lettuce in Cairo';
    ['sampleMsg','waitMsg'].forEach(id => { const m = document.getElementById(id); if (!m.classList.contains('ok')){ m.textContent = ''; m.className = 'msg'; } });
    renderVarieties();
    if (typeof show === 'function') show(cur);
    try{ localStorage.setItem('nabt-lang', lang); }catch(e){}
  }
  document.getElementById('langBtn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); });

  /* ---------- forms (Formspree → contact@nabtfarms.com) ---------- */
  function send(form, btn, out, okText){
    btn.disabled = true; out.className = 'msg'; out.textContent = MSG[lang].sending;
    return fetch(form.action, {method:'POST', headers:{'Accept':'application/json'}, body:new FormData(form)})
      .then(r => { if (!r.ok) throw new Error(r.status); form.reset(); out.className = 'msg ok'; out.textContent = okText; })
      .catch(() => { out.className = 'msg err'; out.textContent = MSG[lang].sendFail; })
      .then(() => { btn.disabled = false; });
  }
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const sf = document.getElementById('sampleForm'), sm = document.getElementById('sampleMsg');
  sf.addEventListener('submit', e => {
    e.preventDefault();
    const name = sf.elements.name.value.trim();
    if (!name || !emailOk(sf.elements.email.value.trim())){ sm.textContent = MSG[lang].sampleErr; sm.className = 'msg err'; return; }
    send(sf, document.getElementById('sampleBtn'), sm, MSG[lang].sampleOk(name));
  });
  sf.addEventListener('input', () => { if (sm.classList.contains('err')){ sm.textContent=''; sm.className='msg'; } });
  const wf = document.getElementById('waitForm'), wm = document.getElementById('waitMsg');
  wf.addEventListener('submit', e => {
    e.preventDefault();
    if (!emailOk(wf.elements.email.value.trim())){ wm.textContent = MSG[lang].waitErr; wm.className = 'msg err'; return; }
    send(wf, document.getElementById('waitBtn'), wm, MSG[lang].waitOk);
  });
  wf.addEventListener('input', () => { if (wm.classList.contains('err')){ wm.textContent=''; wm.className='msg'; } });

  /* ---------- mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn'), nav = document.getElementById('mainNav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')){ nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });

  /* ---------- how-we-grow chapters ---------- */
  const tabs = [...document.querySelectorAll('.chap-nav button')], steps = [...document.querySelectorAll('.chap-body p')], fill = document.getElementById('chapFill');
  let cur = 0, timer = null;
  function show(i){
    cur = i;
    tabs.forEach((t,j) => t.setAttribute('aria-selected', j === i));
    steps.forEach((p,j) => p.hidden = j !== i);
    fill.style.transform = `translateX(${(document.documentElement.dir === 'rtl' ? -1 : 1) * i * 100}%)`;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function auto(){ clearInterval(timer); if (!reduce) timer = setInterval(() => show((cur + 1) % tabs.length), 4200); }
  tabs.forEach((t,i) => t.addEventListener('click', () => { show(i); clearInterval(timer); }));
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? auto() : clearInterval(timer)), {threshold:.4}).observe(document.getElementById('how'));

  applyLang();
})();
