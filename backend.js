/* ============================================================
   VERTEX BACKEND — backend.js
   ------------------------------------------------------------
   Bu fayl saytning "server" qismini simulyatsiya qiladi.
   Barcha ma'lumotlar brauzerning localStorage'ida saqlanadi va
   VertexDB obyekti orqali xuddi real API kabi chaqiriladi
   (masalan: await VertexDB.projects.getAll()).

   MUHIM ESLATMA (halol tushuntirish):
   Bu — to'liq ishlaydigan, real CRUD tizimi, lekin ma'lumotlar
   faqat SHU BRAUZERDA saqlanadi. Agar chindan ham "men nimadir
   qo'shsam, DUNYODAGI HAMMA foydalanuvchiga bir xil ko'rinsin"
   desangiz — bunga faqat haqiqiy server + baza (masalan Firebase,
   Supabase yoki o'z backendingiz) orqali erishish mumkin, chunki
   brauzer xotirasi boshqa qurilmalarga sinxron bo'la olmaydi.
   Tizim shunday qurilganki, keyinchalik shu joyni (VertexDB
   ichidagi funksiyalarni) haqiqiy API chaqiruvlariga almashtirish
   juda oson bo'ladi — struktura tayyor.
   ============================================================ */

const VertexDB = (() => {

  const KEY = 'vertex_portfolio_db_v1';

  const defaultData = () => ({
    auth: {
      username: 'NARZULLAYEV8284',
      // parol ochiq matnda saqlanmaydi — faqat SHA-256 xesh saqlanadi
      passwordHash: 'cba33a9c499dec87b7418c3ba564270154093c5c1d735ef6d83c04bcf451abb6',
      lastLogin: null,
      failedAttempts: 0,
      lockUntil: null
    },
    content: {}, // { uz:{key:text}, ru:{...}, en:{...} } — sayt matnlarini to'liq qayta yozish uchun
    settings: {
      siteName: 'VERTEX',
      ownerName: 'Narzullayev Dilshod',
      role: { uz: 'Full-Stack dasturchi & raqamli ijodkor', ru: 'Full-Stack разработчик и цифровой создатель', en: 'Full-Stack Developer & Digital Creator' },
      theme: 'dark',
      lang: 'uz',
      email: 'narzullayev.dev@gmail.com',
      phone: '+998 90 123 45 67',
      telegram: 'https://t.me/narzullayev_dev',
      instagram: 'https://instagram.com/narzullayev.dev',
      linkedin: 'https://linkedin.com/in/narzullayev-dev',
      github: 'https://github.com/narzullayev-dev',
      cvUrl: '',
      seoTitle: 'VERTEX — Narzullayev Dilshod | Full-Stack Developer',
      seoDesc: 'Zamonaviy va professional saytlar, ilovalar yaratuvchi shaxsiy portfolio.',
      announcement: { text: '🚀 Yangi loyihalar qo\'shildi — pastga tushib ko\'ring!', active: false },
      music: { title: '', artist: '', src: '', autoplay: false, volume: 0.5, loop: true },
      notificationsEnabled: true
    },
    projects: [
      {
        id: 'p1', order: 1, published: true, featured: true, category: 'web',
        title: { uz: 'Korporativ boshqaruv platformasi', ru: 'Корпоративная платформа управления', en: 'Corporate Management Platform' },
        desc: { uz: 'Kompaniyalar uchun xodimlar, buyurtmalar va hisobotlarni boshqarish tizimi. To\'liq responsive va real vaqtli statistikaga ega.', ru: 'Система управления сотрудниками, заказами и отчётами для компаний.', en: 'A system to manage employees, orders and reports for companies, fully responsive with live analytics.' },
        tags: ['React', 'Node.js', 'PostgreSQL'],
        cover: 'assets/hero.jpg', media: [], demoUrl: '#', githubUrl: '#'
      },
      {
        id: 'p2', order: 2, published: true, featured: true, category: 'mobile',
        title: { uz: 'Onlayn do\'kon mobil ilovasi', ru: 'Мобильное приложение интернет-магазина', en: 'E-commerce Mobile App' },
        desc: { uz: 'iOS va Android uchun tezkor, minimalistik onlayn savdo ilovasi, to\'lov tizimlari bilan integratsiya.', ru: 'Быстрое минималистичное приложение для онлайн-торговли.', en: 'A fast, minimal shopping app for iOS and Android with payment integration.' },
        tags: ['React Native', 'Firebase'],
        cover: 'assets/about.jpg', media: [], demoUrl: '#', githubUrl: '#'
      },
      {
        id: 'p3', order: 3, published: true, featured: false, category: 'design',
        title: { uz: 'Restoran brendi va sayti', ru: 'Бренд и сайт ресторана', en: 'Restaurant Brand & Website' },
        desc: { uz: 'To\'liq vizual identifika + bron qilish tizimiga ega premium sayt.', ru: 'Полная визуальная идентика и сайт бронирования.', en: 'Full visual identity plus a premium booking website.' },
        tags: ['Figma', 'Webflow'],
        cover: 'assets/dark.jpg', media: [], demoUrl: '#', githubUrl: '#'
      }
    ],
    testimonials: [
      { id: 't1', name: 'Sardor Aliyev', role: 'CEO, TechnoBuild', avatarInitial: 'S', text: { uz: 'Dilshod loyihamizni belgilangan muddatdan oldin va yuqori sifatda topshirdi. Professional yondashuvi uchun rahmat.', ru: 'Дилшод сдал проект раньше срока и очень качественно.', en: 'Dilshod delivered our project ahead of schedule with excellent quality.' } },
      { id: 't2', name: 'Madina Yusupova', role: 'Marketing direktor', avatarInitial: 'M', text: { uz: 'Sayt dizayni mijozlarimizga juda yoqdi, konversiya sezilarli oshdi.', ru: 'Дизайн сайта очень понравился клиентам, конверсия выросла.', en: 'Our clients loved the site design and conversions clearly improved.' } }
    ],
    experience: [
      { id: 'e1', period: '2024 — hozirgi kun', company: 'Freelance', role: { uz: 'Full-Stack dasturchi', ru: 'Full-Stack разработчик', en: 'Full-Stack Developer' }, desc: { uz: 'Turli sohalar uchun veb-sayt va ilovalar yaratish.', ru: 'Разработка веб-сайтов и приложений для разных сфер.', en: 'Building websites and apps across industries.' } },
      { id: 'e2', period: '2023 — 2024', company: 'IT Park Toshkent', role: { uz: 'Junior dasturchi', ru: 'Junior разработчик', en: 'Junior Developer' }, desc: { uz: 'Startaplar uchun front-end va back-end yechimlar.', ru: 'Front-end и back-end решения для стартапов.', en: 'Front-end and back-end solutions for startups.' } }
    ],
    education: [
      { id: 'ed1', period: '2021 — 2025', place: 'TATU, Toshkent', title: { uz: 'Dasturiy injiniring', ru: 'Программная инженерия', en: 'Software Engineering' } }
    ],
    skills: [
      { id: 's1', icon: 'JS', title: { uz: 'Frontend dasturlash', ru: 'Frontend разработка', en: 'Frontend Development' }, desc: { uz: 'React, Vue, zamonaviy animatsiyalar va responsiv dizayn.', ru: 'React, Vue, современные анимации.', en: 'React, Vue, modern animation and responsive design.' } },
      { id: 's2', icon: 'DB', title: { uz: 'Backend & bazalar', ru: 'Backend и базы данных', en: 'Backend & Databases' }, desc: { uz: 'Node.js, Django, PostgreSQL, MongoDB.', ru: 'Node.js, Django, PostgreSQL, MongoDB.', en: 'Node.js, Django, PostgreSQL, MongoDB.' } },
      { id: 's3', icon: 'UX', title: { uz: 'UI/UX dizayn', ru: 'UI/UX дизайн', en: 'UI/UX Design' }, desc: { uz: 'Figma orqali premium interfeys yaratish.', ru: 'Создание премиум интерфейсов в Figma.', en: 'Crafting premium interfaces in Figma.' } },
      { id: 's4', icon: 'APP', title: { uz: 'Mobil ilovalar', ru: 'Мобильные приложения', en: 'Mobile Apps' }, desc: { uz: 'React Native asosida cross-platform ilovalar.', ru: 'Кроссплатформенные приложения на React Native.', en: 'Cross-platform apps with React Native.' } }
    ],
    messages: [],
    stats: { visits: 0, projectViews: {} },
    activityLog: []
  });

  function load(){
    try{
      const raw = localStorage.getItem(KEY);
      if(!raw) { const d = defaultData(); save(d); return d; }
      const parsed = JSON.parse(raw);
      return migrate(parsed);
    }catch(e){ const d = defaultData(); save(d); return d; }
  }
  // Eski versiyadagi (masalan parolni ochiq matnda saqlagan) ma'lumotlarni
  // yangi tuzilishga moslashtiradi, shunda login hech qachon "buzilib qolmaydi".
  function migrate(d){
    const def = defaultData();
    let changed = false;
    if(!d.auth) { d.auth = def.auth; changed = true; }
    if(!d.auth.passwordHash){
      // eski versiyada `password` ochiq matnda saqlangan bo'lishi mumkin — uni xeshlab ko'chiramiz
      d.auth.passwordHash = d.auth.password ? sha256(d.auth.password) : def.auth.passwordHash;
      delete d.auth.password;
      changed = true;
    }
    if(typeof d.auth.failedAttempts !== 'number'){ d.auth.failedAttempts = 0; changed = true; }
    if(d.auth.lockUntil === undefined){ d.auth.lockUntil = null; changed = true; }
    if(!d.content){ d.content = {}; changed = true; }
    ['projects','testimonials','experience','education','skills','messages','activityLog'].forEach(k=>{
      if(!Array.isArray(d[k])){ d[k] = def[k]; changed = true; }
    });
    if(!d.settings){ d.settings = def.settings; changed = true; }
    else { for(const key in def.settings){ if(d.settings[key] === undefined){ d.settings[key] = def.settings[key]; changed = true; } } }
    if(!d.stats){ d.stats = def.stats; changed = true; }
    if(changed) save(d);
    return d;
  }
  function save(data){
    localStorage.setItem(KEY, JSON.stringify(data));
  }
  function uid(prefix='id'){
    return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  }
  function log(action){
    const d = load();
    d.activityLog.unshift({ action, at: new Date().toISOString() });
    d.activityLog = d.activityLog.slice(0, 50);
    save(d);
  }
  // wraps a sync op as a resolved promise so call-sites read like real API calls
  const io = (fn) => new Promise((resolve) => setTimeout(() => resolve(fn()), 60));

  // ---- kiber-xavfsizlik yordamchilari ----
  // MUHIM: crypto.subtle faqat "xavfsiz kontekst"da (https yoki localhost) ishlaydi.
  // Fayl to'g'ridan-to'g'ri ochilganda (file://) yoki ba'zi eski brauzerlarda u mavjud
  // bo'lmaydi va login butunlay ishlamay qoladi. Shu sabab bu yerda hech qanday
  // tashqi API'ga bog'liq bo'lmagan, o'zi ishlaydigan SHA-256 algoritmi yozilgan —
  // u file://, http:// va https:// da, barcha qurilma va brauzerlarda bir xil ishlaydi.
  function sha256(ascii){
    function rightRotate(value, amount){ return (value>>>amount) | (value<<(32 - amount)); }
    const mathPow = Math.pow, maxWord = mathPow(2, 32);
    let i, j, result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;
    let hash = sha256.h = sha256.h || [];
    let k = sha256.k = sha256.k || [];
    let primeCounter = k.length;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, .5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1/3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = ((asciiBitLength / maxWord) | 0);
    words[words.length] = (asciiBitLength);
    for (j = 0; j < words.length;) {
      const w = words.slice(j, j += 16);
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7]
          + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
          + ((e & hash[5]) ^ ((~e) & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
              w[i - 16]
              + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
              + w[i - 7]
              + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
            ) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += ((b < 16) ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }
  const SESSION_TTL_MS = 20 * 60 * 1000; // 20 daqiqa faoliyatsizlikdan keyin avtomatik chiqish
  const LOCKOUT_AFTER = 5;               // 5 marta xato urinishdan keyin
  const LOCKOUT_MS = 60 * 1000;          // 60 soniyaga bloklash
  function touchSession(){ sessionStorage.setItem('vertex_admin_last_active', Date.now().toString()); }
  function escapeHTML(str){
    return String(str ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  return {
    // ---------------- AUTH ----------------
    auth: {
      login: (u, p) => io(async () => {
        const d = load();
        if (d.auth.lockUntil && Date.now() < d.auth.lockUntil){
          const secs = Math.ceil((d.auth.lockUntil - Date.now())/1000);
          throw new Error('LOCKED:' + secs);
        }
        const hash = await sha256(p);
        const ok = d.auth.username === u.trim() && d.auth.passwordHash === hash;
        if (ok){
          d.auth.lastLogin = new Date().toISOString();
          d.auth.failedAttempts = 0; d.auth.lockUntil = null;
          save(d); log('Admin tizimga kirdi');
          sessionStorage.setItem('vertex_admin_session','1'); touchSession();
        } else {
          d.auth.failedAttempts = (d.auth.failedAttempts||0) + 1;
          if(d.auth.failedAttempts >= LOCKOUT_AFTER){ d.auth.lockUntil = Date.now() + LOCKOUT_MS; d.auth.failedAttempts = 0; }
          save(d); log('Xato login urinishi');
        }
        return ok;
      }),
      logout: () => { sessionStorage.removeItem('vertex_admin_session'); sessionStorage.removeItem('vertex_admin_last_active'); log('Admin chiqdi'); },
      isAuthenticated: () => {
        if(sessionStorage.getItem('vertex_admin_session') !== '1') return false;
        const last = parseInt(sessionStorage.getItem('vertex_admin_last_active')||'0', 10);
        if(Date.now() - last > SESSION_TTL_MS){
          sessionStorage.removeItem('vertex_admin_session'); sessionStorage.removeItem('vertex_admin_last_active');
          return false;
        }
        touchSession();
        return true;
      },
      changeCredentials: (newU, newP) => io(async () => {
        const d = load(); d.auth.username = newU; d.auth.passwordHash = await sha256(newP); save(d);
        log('Login/parol o\'zgartirildi'); return true;
      }),
      getActivityLog: () => io(() => load().activityLog),
      getLockStatus: () => io(() => { const d = load(); return { lockUntil: d.auth.lockUntil, failedAttempts: d.auth.failedAttempts||0 }; })
    },

    security: { escapeHTML, sha256 },

    // ---------------- PROJECTS ----------------
    projects: {
      getAll: (onlyPublished=false) => io(() => {
        const list = load().projects.slice().sort((a,b)=>a.order-b.order);
        return onlyPublished ? list.filter(p=>p.published) : list;
      }),
      get: (id) => io(() => load().projects.find(p=>p.id===id)),
      add: (data) => io(() => {
        const d = load();
        const p = { id: uid('p'), order: d.projects.length+1, published: true, featured: false, ...data };
        d.projects.push(p); save(d); log('Yangi loyiha qo\'shildi: '+ (data.title?.uz||'')); return p;
      }),
      update: (id, data) => io(() => {
        const d = load(); const i = d.projects.findIndex(p=>p.id===id);
        if(i<0) return false;
        d.projects[i] = { ...d.projects[i], ...data }; save(d); log('Loyiha tahrirlandi: '+id); return d.projects[i];
      }),
      delete: (id) => io(() => {
        const d = load(); d.projects = d.projects.filter(p=>p.id!==id); save(d); log('Loyiha o\'chirildi: '+id); return true;
      }),
      togglePublish: (id) => io(() => {
        const d = load(); const p = d.projects.find(p=>p.id===id); if(!p) return false;
        p.published = !p.published; save(d); return p.published;
      }),
      toggleFeatured: (id) => io(() => {
        const d = load(); const p = d.projects.find(p=>p.id===id); if(!p) return false;
        p.featured = !p.featured; save(d); return p.featured;
      }),
      reorder: (orderedIds) => io(() => {
        const d = load();
        orderedIds.forEach((id, idx) => { const p = d.projects.find(p=>p.id===id); if(p) p.order = idx+1; });
        save(d); return true;
      })
    },

    // ---------------- TESTIMONIALS ----------------
    testimonials: {
      getAll: () => io(() => load().testimonials),
      add: (data) => io(() => { const d=load(); const t={id:uid('t'),...data}; d.testimonials.push(t); save(d); return t; }),
      update: (id,data) => io(() => { const d=load(); const i=d.testimonials.findIndex(x=>x.id===id); if(i<0)return false; d.testimonials[i]={...d.testimonials[i],...data}; save(d); return true; }),
      delete: (id) => io(() => { const d=load(); d.testimonials=d.testimonials.filter(x=>x.id!==id); save(d); return true; })
    },

    // ---------------- EXPERIENCE ----------------
    experience: {
      getAll: () => io(() => load().experience),
      add: (data) => io(() => { const d=load(); const e={id:uid('e'),...data}; d.experience.push(e); save(d); return e; }),
      update: (id,data) => io(() => { const d=load(); const i=d.experience.findIndex(x=>x.id===id); if(i<0)return false; d.experience[i]={...d.experience[i],...data}; save(d); return true; }),
      delete: (id) => io(() => { const d=load(); d.experience=d.experience.filter(x=>x.id!==id); save(d); return true; })
    },

    // ---------------- EDUCATION ----------------
    education: {
      getAll: () => io(() => load().education),
      add: (data) => io(() => { const d=load(); const e={id:uid('ed'),...data}; d.education.push(e); save(d); return e; }),
      update: (id,data) => io(() => { const d=load(); const i=d.education.findIndex(x=>x.id===id); if(i<0)return false; d.education[i]={...d.education[i],...data}; save(d); return true; }),
      delete: (id) => io(() => { const d=load(); d.education=d.education.filter(x=>x.id!==id); save(d); return true; })
    },

    // ---------------- SKILLS ----------------
    skills: {
      getAll: () => io(() => load().skills),
      add: (data) => io(() => { const d=load(); const s={id:uid('s'),...data}; d.skills.push(s); save(d); return s; }),
      update: (id,data) => io(() => { const d=load(); const i=d.skills.findIndex(x=>x.id===id); if(i<0)return false; d.skills[i]={...d.skills[i],...data}; save(d); return true; }),
      delete: (id) => io(() => { const d=load(); d.skills=d.skills.filter(x=>x.id!==id); save(d); return true; })
    },

    // ---------------- MESSAGES (contact form) ----------------
    messages: {
      getAll: () => io(() => load().messages.slice().reverse()),
      add: (data) => io(() => { const d=load(); const m={id:uid('m'),date:new Date().toISOString(),read:false,...data}; d.messages.push(m); save(d); return m; }),
      markRead: (id) => io(() => { const d=load(); const m=d.messages.find(x=>x.id===id); if(!m)return false; m.read=true; save(d); return true; }),
      delete: (id) => io(() => { const d=load(); d.messages=d.messages.filter(x=>x.id!==id); save(d); return true; }),
      getUnreadCount: () => io(() => load().messages.filter(m=>!m.read).length)
    },

    // ---------------- SETTINGS ----------------
    settings: {
      get: () => io(() => load().settings),
      update: (patch) => io(() => { const d=load(); d.settings={...d.settings,...patch}; save(d); log('Sozlamalar yangilandi'); return d.settings; }),
      setTheme: (theme) => io(() => { const d=load(); d.settings.theme=theme; save(d); return theme; }),
      setLanguage: (lang) => io(() => { const d=load(); d.settings.lang=lang; save(d); return lang; }),
      setAnnouncement: (text) => io(() => { const d=load(); d.settings.announcement.text=text; save(d); return true; }),
      toggleAnnouncement: () => io(() => { const d=load(); d.settings.announcement.active=!d.settings.announcement.active; save(d); return d.settings.announcement.active; }),
      setMusic: (music) => io(() => { const d=load(); d.settings.music={...d.settings.music,...music}; save(d); log('Musiqa yangilandi'); return d.settings.music; }),
      setSocialLinks: (links) => io(() => { const d=load(); d.settings={...d.settings,...links}; save(d); return true; }),
      setSEO: (seo) => io(() => { const d=load(); d.settings.seoTitle=seo.seoTitle; d.settings.seoDesc=seo.seoDesc; save(d); return true; }),
      setNotifications: (val) => io(() => { const d=load(); d.settings.notificationsEnabled=val; save(d); return val; })
    },

    // ---------------- STATS ----------------
    stats: {
      incrementVisit: () => io(() => { const d=load(); d.stats.visits++; save(d); return d.stats.visits; }),
      get: () => io(() => load().stats),
      trackProjectView: (id) => io(() => { const d=load(); d.stats.projectViews[id]=(d.stats.projectViews[id]||0)+1; save(d); return d.stats.projectViews[id]; })
    },

    // ---------------- SITE CONTENT (har qanday matnni tahrirlash) ----------------
    content: {
      getAll: () => io(() => load().content || {}),
      getText: (lang, key) => io(() => (load().content || {})[lang]?.[key]),
      setText: (lang, key, value) => io(() => {
        const d = load(); if(!d.content) d.content = {}; if(!d.content[lang]) d.content[lang] = {};
        if(value === '' || value === null || value === undefined) delete d.content[lang][key];
        else d.content[lang][key] = value;
        save(d); return true;
      }),
      setMany: (entries) => io(() => { // [{lang,key,value}]
        const d = load(); if(!d.content) d.content = {};
        entries.forEach(({lang,key,value}) => {
          if(!d.content[lang]) d.content[lang] = {};
          if(value === '' || value === null || value === undefined) delete d.content[lang][key];
          else d.content[lang][key] = value;
        });
        save(d); log('Sayt matnlari yangilandi'); return true;
      }),
      resetKey: (lang, key) => io(() => { const d = load(); if(d.content?.[lang]) delete d.content[lang][key]; save(d); return true; }),
      resetAll: () => io(() => { const d = load(); d.content = {}; save(d); return true; })
    },

    // ---------------- BACKUP / UTILITY ----------------
    backup: {
      exportData: () => io(() => JSON.stringify(load(), null, 2)),
      importData: (json) => io(() => { try{ save(JSON.parse(json)); return true; }catch(e){ return false; } })
    },
    utility: {
      resetToDefaults: () => io(() => { save(defaultData()); return true; }),
      seedIfEmpty: () => io(() => { if(!localStorage.getItem(KEY)) save(defaultData()); return true; }),
      generateId: uid
    }
  };
})();
