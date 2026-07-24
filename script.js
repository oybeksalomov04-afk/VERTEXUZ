/* ============================================================
   VERTEX FRONTEND — script.js
   Ochiq sayt qismi: til, tema, render, musiqa, animatsiyalar
   ============================================================ */

const I18N = {
  uz: {
    'nav.home':'Bosh sahifa','nav.about':"Men haqimda",'nav.skills':"Ko'nikmalar",'nav.projects':'Loyihalar','nav.journey':'Tajriba','nav.contact':'Aloqa',
    'hero.eyebrow':'Full-Stack Developer','hero.lead':"Men Narzullayev Dilshod — bizneslar va shaxslar uchun zamonaviy, tez va chiroyli saytlar hamda ilovalar yarataman. G'oyangizni raqamli mahsulotga aylantiramiz.",
    'hero.cta1':"Loyihalarni ko'rish",'hero.cta2':"Bog'lanish",'hero.stat1':'Yakunlangan loyiha','hero.stat2':'Yillik tajriba','hero.stat3':'Mamnun mijoz',
    'hero.badge':'Yangi loyihalarga ochiq','hero.badgeSub':'Hozir muloqotga tayyor','hero.scroll':'PASTGA',
    'about.eyebrow':'Men haqimda','about.title':'Kod orqali muammolarni yechaman',
    'about.p1':"Men — Narzullayev Dilshod, veb va mobil ilovalar yaratuvchi dasturchiman. Har bir loyihaga mijozning biznes maqsadidan kelib chiqib yondashaman: tezlik, qulaylik va zamonaviy dizayn — mening ish uslubimning asosi.",
    'about.p2':"Frontend'dan backend'gacha, dizayndan deploygacha — to'liq siklni mustaqil boshqara olaman. Har qanday soha uchun: savdo, ta'lim, restoran, startap — moslashtirilgan yechim topaman.",
    'about.f1t':'Tez ishlab chiqish','about.f1d':'Qisqa muddatda sifatli natija','about.f2t':'Responsiv dizayn','about.f2d':'Barcha qurilmalarda mukammal','about.f3t':'SEO optimallashtirish','about.f3d':"Google'da yuqori o'rin",'about.f4t':"Doimiy qo'llab-quvvatlash",'about.f4d':'Loyihadan keyin ham yordam',
    'skills.eyebrow':'Nima bila olaman','skills.title':"Ko'nikmalar va yo'nalishlar",
    'projects.eyebrow':'Portfolio','projects.title':'Tanlangan loyihalar','projects.sub':'Har bir loyiha — mijoz muammosiga topilgan aniq yechim.','projects.demo':"Ko'rish",'projects.all':'Barchasi','projects.empty':'Hozircha loyihalar qo\'shilmagan.',
    'journey.exp':'Ish tajribasi','journey.edu':"Ta'lim",
    'testi.eyebrow':'Fikrlar','testi.title':'Mijozlar nima deydi',
    'contact.eyebrow':'Aloqa','contact.title':'Loyihangizni muhokama qilaylik','contact.lead':'Savolingiz bormi yoki loyiha boshlamoqchimisiz? Quyidagi forma orqali yozing yoki ijtimoiy tarmoqlar orqali bog\'laning.',
    'contact.name':'Ismingiz','contact.email':'Email','contact.msg':'Xabar','contact.send':'Xabar yuborish','contact.sent':'✓ Xabaringiz yuborildi, tez orada javob beraman!',
    'footer.rights':'Barcha huquqlar himoyalangan.'
  },
  ru: {
    'nav.home':'Главная','nav.about':'Обо мне','nav.skills':'Навыки','nav.projects':'Проекты','nav.journey':'Опыт','nav.contact':'Контакты',
    'hero.eyebrow':'Full-Stack разработчик','hero.lead':'Я Нарзуллаев Дильшод — создаю современные, быстрые и красивые сайты и приложения для бизнеса и людей.',
    'hero.cta1':'Смотреть проекты','hero.cta2':'Связаться','hero.stat1':'Завершённых проектов','hero.stat2':'Года опыта','hero.stat3':'Довольных клиентов',
    'hero.badge':'Открыт для новых проектов','hero.badgeSub':'Готов к диалогу','hero.scroll':'ВНИЗ',
    'about.eyebrow':'Обо мне','about.title':'Решаю проблемы с помощью кода',
    'about.p1':'Я — Нарзуллаев Дильшод, разработчик веб и мобильных приложений. Подхожу к каждому проекту исходя из бизнес-целей клиента.',
    'about.p2':'От frontend до backend, от дизайна до деплоя — веду полный цикл самостоятельно.',
    'about.f1t':'Быстрая разработка','about.f1d':'Качественный результат в срок','about.f2t':'Адаптивный дизайн','about.f2d':'Идеально на всех устройствах','about.f3t':'SEO оптимизация','about.f3d':'Высокие позиции в Google','about.f4t':'Постоянная поддержка','about.f4d':'Помощь после проекта',
    'skills.eyebrow':'Мои навыки','skills.title':'Навыки и направления',
    'projects.eyebrow':'Портфолио','projects.title':'Избранные проекты','projects.sub':'Каждый проект — точное решение проблемы клиента.','projects.demo':'Смотреть','projects.all':'Все','projects.empty':'Проекты пока не добавлены.',
    'journey.exp':'Опыт работы','journey.edu':'Образование',
    'testi.eyebrow':'Отзывы','testi.title':'Что говорят клиенты',
    'contact.eyebrow':'Контакты','contact.title':'Обсудим ваш проект','contact.lead':'Есть вопрос или хотите начать проект? Напишите через форму ниже или в соцсетях.',
    'contact.name':'Имя','contact.email':'Email','contact.msg':'Сообщение','contact.send':'Отправить','contact.sent':'✓ Сообщение отправлено, скоро отвечу!',
    'footer.rights':'Все права защищены.'
  },
  en: {
    'nav.home':'Home','nav.about':'About','nav.skills':'Skills','nav.projects':'Projects','nav.journey':'Journey','nav.contact':'Contact',
    'hero.eyebrow':'Full-Stack Developer','hero.lead':"I'm Narzullayev Dilshod — I build modern, fast, beautiful websites and apps for businesses and individuals.",
    'hero.cta1':'View projects','hero.cta2':'Get in touch','hero.stat1':'Completed projects','hero.stat2':'Years of experience','hero.stat3':'Happy clients',
    'hero.badge':'Open for new projects','hero.badgeSub':'Ready to talk now','hero.scroll':'SCROLL',
    'about.eyebrow':'About me','about.title':'I solve problems with code',
    'about.p1':"I'm Narzullayev Dilshod, a web and mobile app developer. I approach every project from the client's business goals — speed, usability and modern design.",
    'about.p2':'From frontend to backend, from design to deployment — I handle the full cycle independently.',
    'about.f1t':'Fast delivery','about.f1d':'Quality results on time','about.f2t':'Responsive design','about.f2d':'Perfect on every device','about.f3t':'SEO optimized','about.f3d':'Higher Google ranking','about.f4t':'Ongoing support','about.f4d':'Help even after launch',
    'skills.eyebrow':'What I do','skills.title':'Skills & specialties',
    'projects.eyebrow':'Portfolio','projects.title':'Selected work','projects.sub':'Each project is a precise answer to a client problem.','projects.demo':'View','projects.all':'All','projects.empty':'No projects added yet.',
    'journey.exp':'Experience','journey.edu':'Education',
    'testi.eyebrow':'Testimonials','testi.title':'What clients say',
    'contact.eyebrow':'Contact','contact.title':"Let's discuss your project",'contact.lead':'Have a question or want to start a project? Write via the form below or reach out on social media.',
    'contact.name':'Your name','contact.email':'Email','contact.msg':'Message','contact.send':'Send message','contact.sent':"✓ Message sent, I'll reply soon!",
    'footer.rights':'All rights reserved.'
  }
};

let CURRENT_LANG = 'uz';
let SITE_DATA = {};
let CONTENT_OVERRIDES = {}; // super admin "Sayt matnlari" bo'limida o'zgartirgan matnlar shu yerga tushadi

function t(key){
  const override = CONTENT_OVERRIDES[CURRENT_LANG] && CONTENT_OVERRIDES[CURRENT_LANG][key];
  if(override) return override;
  return (I18N[CURRENT_LANG] && I18N[CURRENT_LANG][key]) || I18N.uz[key] || key;
}
async function loadContentOverrides(){ CONTENT_OVERRIDES = await VertexDB.content.getAll(); }
// admin panel matn saqlagach shu funksiyani chaqirib, saytni darhol yangilaydi
window.reloadSiteContent = async function(){ await loadContentOverrides(); applyI18n(); await renderAll(); };

function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if(val) el.textContent = val;
  });
  document.documentElement.lang = CURRENT_LANG;
}

function toast(msg, type='ok'){
  const stack = document.getElementById('toast-stack');
  const el = document.createElement('div');
  el.className = 'toast' + (type==='error' ? ' error' : '');
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(()=>el.remove(), 300); }, 3200);
}

/* ---------------- INIT ---------------- */
document.addEventListener('DOMContentLoaded', async () => {
  await VertexDB.utility.seedIfEmpty();
  const settings = await VertexDB.settings.get();
  SITE_DATA.settings = settings;
  CURRENT_LANG = settings.lang || 'uz';

  applyTheme(settings.theme || 'dark');
  setActiveLangUI(CURRENT_LANG);
  await loadContentOverrides();
  applyI18n();

  await renderAll();
  initPreloader();
  initScrollFx();
  initNav();
  initTheme();
  initLangSwitch();
  initMusic();
  initAnnouncement();
  initContactForm();
  initModal();
  initHashRouting();

  await VertexDB.stats.incrementVisit();
  document.getElementById('year').textContent = new Date().getFullYear();
});

/* ---------------- RENDER ---------------- */
async function renderAll(){
  const settings = await VertexDB.settings.get();
  await renderSkills();
  await renderProjects();
  await renderTimeline();
  await renderTestimonials();
  await renderContactLinks(settings);
  await renderFooterSocial(settings);
  renderMarquee();
  document.getElementById('stat-projects').textContent = (await VertexDB.projects.getAll(true)).length + '+';
}

async function renderSkills(){
  const skills = await VertexDB.skills.getAll();
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = skills.map(s => `
    <div class="card reveal">
      <i>${s.icon || '★'}</i>
      <h4>${(s.title && (s.title[CURRENT_LANG]||s.title.uz)) || ''}</h4>
      <p>${(s.desc && (s.desc[CURRENT_LANG]||s.desc.uz)) || ''}</p>
    </div>`).join('');
  observeReveal();
}

let CURRENT_FILTER = 'all';
let ALL_PROJECTS = [];

async function renderProjects(){
  ALL_PROJECTS = await VertexDB.projects.getAll(true);
  const cats = ['all', ...new Set(ALL_PROJECTS.map(p=>p.category))];
  const filters = document.getElementById('project-filters');
  const labels = { all: t('projects.all'), web: 'Web', mobile: 'Mobile', design: 'Design' };
  filters.innerHTML = cats.map(c => `<button class="filter-btn ${c===CURRENT_FILTER?'active':''}" data-filter="${c}">${labels[c]||c}</button>`).join('');
  filters.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    CURRENT_FILTER = btn.dataset.filter;
    filters.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    paintProjectGrid();
  }));
  paintProjectGrid();
}

function paintProjectGrid(){
  const grid = document.getElementById('project-grid');
  const list = CURRENT_FILTER==='all' ? ALL_PROJECTS : ALL_PROJECTS.filter(p=>p.category===CURRENT_FILTER);
  if(!list.length){ grid.innerHTML = `<div class="project-empty">${t('projects.empty')}</div>`; return; }
  grid.innerHTML = list.map(p => `
    <div class="project-card reveal" data-id="${p.id}">
      <div class="project-thumb"><span class="project-tag">${p.category}</span><img src="${p.cover||'assets/hero.jpg'}" alt=""></div>
      <div class="project-body">
        <h4>${(p.title[CURRENT_LANG]||p.title.uz)}</h4>
        <p>${(p.desc[CURRENT_LANG]||p.desc.uz).slice(0,90)}${(p.desc[CURRENT_LANG]||p.desc.uz).length>90?'…':''}</p>
        <div class="project-meta"><span>${(p.tags||[]).slice(0,2).join(' · ')}</span><span>→</span></div>
      </div>
    </div>`).join('');
  grid.querySelectorAll('.project-card').forEach(card => card.addEventListener('click', () => openProjectModal(card.dataset.id)));
  observeReveal();
}

async function openProjectModal(id){
  const p = ALL_PROJECTS.find(x=>x.id===id) || await VertexDB.projects.get(id);
  if(!p) return;
  VertexDB.stats.trackProjectView(id);
  document.getElementById('modal-title').textContent = p.title[CURRENT_LANG]||p.title.uz;
  document.getElementById('modal-desc').textContent = p.desc[CURRENT_LANG]||p.desc.uz;
  document.getElementById('modal-tags').innerHTML = (p.tags||[]).map(tag=>`<span>${tag}</span>`).join('');
  document.getElementById('modal-demo').href = p.demoUrl || '#';
  document.getElementById('modal-github').href = p.githubUrl || '#';
  document.getElementById('modal-media').innerHTML = `<img src="${p.cover||'assets/hero.jpg'}" alt="">`;
  document.getElementById('project-modal').classList.add('open');
}

function initModal(){
  document.getElementById('modal-close').addEventListener('click', () => document.getElementById('project-modal').classList.remove('open'));
  document.getElementById('project-modal').addEventListener('click', (e) => { if(e.target.id==='project-modal') e.currentTarget.classList.remove('open'); });
}

async function renderTimeline(){
  const exp = await VertexDB.experience.getAll();
  const edu = await VertexDB.education.getAll();
  document.getElementById('experience-timeline').innerHTML = exp.map(e => `
    <div class="tl-item reveal"><span class="tl-date">${e.period} · ${e.company}</span><h4>${e.role[CURRENT_LANG]||e.role.uz}</h4><p>${(e.desc&&(e.desc[CURRENT_LANG]||e.desc.uz))||''}</p></div>`).join('') || `<p style="color:var(--text-dim)">—</p>`;
  document.getElementById('education-timeline').innerHTML = edu.map(e => `
    <div class="tl-item reveal"><span class="tl-date">${e.period} · ${e.place}</span><h4>${e.title[CURRENT_LANG]||e.title.uz}</h4></div>`).join('') || `<p style="color:var(--text-dim)">—</p>`;
  observeReveal();
}

async function renderTestimonials(){
  const list = await VertexDB.testimonials.getAll();
  document.getElementById('testi-track').innerHTML = list.map(x => `
    <div class="testi-card reveal">
      <p>"${x.text[CURRENT_LANG]||x.text.uz}"</p>
      <div class="testi-who"><div class="testi-avatar">${x.avatarInitial||x.name[0]}</div><div><b>${x.name}</b><span>${x.role}</span></div></div>
    </div>`).join('');
  observeReveal();
}

function renderContactLinks(settings){
  const items = [
    { icon:'✉️', label: settings.email, href:'mailto:'+settings.email },
    { icon:'📞', label: settings.phone, href:'tel:'+settings.phone.replace(/\s/g,'') },
    { icon:'💬', label:'Telegram', href: settings.telegram }
  ];
  document.getElementById('contact-links').innerHTML = items.map(i=>`<a href="${i.href}" target="_blank"><span>${i.icon}</span><span>${i.label}</span></a>`).join('');
}

function renderFooterSocial(settings){
  const links = [
    {label:'TG', href:settings.telegram}, {label:'IG', href:settings.instagram},
    {label:'IN', href:settings.linkedin}, {label:'GH', href:settings.github}
  ];
  document.getElementById('footer-social').innerHTML = links.map(l=>`<a href="${l.href}" target="_blank" class="icon-btn" style="width:34px;height:34px;font-size:.68rem;">${l.label}</a>`).join('');
}

function renderMarquee(){
  const items = ['React','Node.js','TypeScript','Figma','React Native','PostgreSQL','Next.js','MongoDB'];
  document.getElementById('marquee-track').innerHTML = [...items, ...items, ...items].map(i=>`<span>${i}</span>`).join('');
}

/* ---------------- THEME ---------------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-icon');
  if(icon) icon.innerHTML = theme==='light'
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>';
}
function initTheme(){
  document.getElementById('theme-toggle').addEventListener('click', async () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    await VertexDB.settings.setTheme(next);
  });
}

/* ---------------- LANGUAGE ---------------- */
function setActiveLangUI(lang){
  document.getElementById('lang-btn').textContent = lang.toUpperCase();
  document.querySelectorAll('.lang-menu button').forEach(b => b.classList.toggle('active', b.dataset.lang===lang));
}
function initLangSwitch(){
  const btn = document.getElementById('lang-btn'), menu = document.getElementById('lang-menu');
  btn.addEventListener('click', (e) => { e.stopPropagation(); menu.classList.toggle('open'); });
  document.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('button').forEach(b => b.addEventListener('click', async (e) => {
    e.stopPropagation();
    CURRENT_LANG = b.dataset.lang;
    setActiveLangUI(CURRENT_LANG);
    applyI18n();
    await renderAll();
    await VertexDB.settings.setLanguage(CURRENT_LANG);
    menu.classList.remove('open');
  }));
}

/* ---------------- MUSIC WIDGET ---------------- */
async function initMusic(){
  const settings = await VertexDB.settings.get();
  const audio = document.getElementById('bg-audio');
  const widget = document.getElementById('music-widget');
  if(settings.music && settings.music.src){
    audio.src = settings.music.src;
    audio.volume = settings.music.volume ?? 0.5;
    audio.loop = settings.music.loop !== false;
    document.getElementById('music-title').textContent = settings.music.title || 'Untitled';
    document.getElementById('music-artist').textContent = settings.music.artist || '—';
    if(settings.music.autoplay){
      audio.play().then(()=>widget.classList.add('playing')).catch(()=>{ /* browsers block autoplay until interaction */ });
    }
  } else {
    document.getElementById('music-title').textContent = 'Musiqa yo\'q';
  }
  document.getElementById('music-toggle').addEventListener('click', () => {
    if(!audio.src) { toast("Admin hali musiqa yuklamagan", "error"); return; }
    if(audio.paused){ audio.play(); widget.classList.add('playing'); document.getElementById('music-icon').innerHTML='<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'; }
    else { audio.pause(); widget.classList.remove('playing'); document.getElementById('music-icon').innerHTML='<path d="M8 5v14l11-7z"/>'; }
  });
  let muted = false;
  document.getElementById('music-mute').addEventListener('click', () => {
    muted = !muted; audio.muted = muted;
    document.getElementById('mute-icon').style.opacity = muted ? .4 : 1;
  });
}

/* ---------------- ANNOUNCEMENT BAR ---------------- */
async function initAnnouncement(){
  const settings = await VertexDB.settings.get();
  const bar = document.getElementById('announce-bar');
  if(settings.announcement && settings.announcement.active && !sessionStorage.getItem('announce_dismissed')){
    document.getElementById('announce-text').textContent = settings.announcement.text;
    bar.classList.add('show');
  }
  document.getElementById('announce-close').addEventListener('click', () => {
    bar.classList.remove('show');
    sessionStorage.setItem('announce_dismissed','1');
  });
}

/* ---------------- CONTACT FORM ---------------- */
function initContactForm(){
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    await VertexDB.messages.add({ name: fd.get('name'), email: fd.get('email'), text: fd.get('text') });
    document.getElementById('form-note').classList.add('show');
    form.reset();
    setTimeout(()=>document.getElementById('form-note').classList.remove('show'), 4000);
  });
}

/* ---------------- NAV / SCROLL FX ---------------- */
function initNav(){
  const nav = document.getElementById('site-nav');
  const drawer = document.getElementById('mobile-drawer');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
    document.getElementById('back-top').classList.toggle('show', window.scrollY > 500);
    const h = document.documentElement;
    const progress = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    document.getElementById('page-progress').style.width = progress + '%';
  });
  document.getElementById('burger-btn').addEventListener('click', () => drawer.classList.add('open'));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));
  document.getElementById('back-top').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
}

function initPreloader(){
  window.addEventListener('load', () => {
    setTimeout(()=>document.getElementById('preloader').classList.add('done'), 400);
  });
  setTimeout(()=>document.getElementById('preloader').classList.add('done'), 1800);
}

function observeReveal(){
  const els = document.querySelectorAll('.reveal:not(.in)');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .15 });
  els.forEach(el => io.observe(el));
}
function initScrollFx(){ observeReveal(); }

/* ---------------- HASH ROUTING TO ADMIN ---------------- */
function initHashRouting(){
  const check = () => {
    if(window.location.hash === '#admin-kirish'){
      document.getElementById('public-root').style.display = 'none';
      document.getElementById('admin-root').classList.add('active');
      if(window.AdminPanel) window.AdminPanel.boot();
    } else {
      document.getElementById('admin-root').classList.remove('active');
      document.getElementById('public-root').style.display = '';
    }
  };
  window.addEventListener('hashchange', check);
  check();
}
