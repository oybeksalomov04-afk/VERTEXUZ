/* ============================================================
   VERTEX ADMIN — admin.js
   Super-admin panel mantiqi (login → #admin-kirish orqali)
   ============================================================ */

const AdminPanel = (() => {

  const LOCKOUT_AFTER = 5;
  let booted = false;
  let pendingProjectMedia = { cover: null };

  function boot(){
    if(VertexDB.auth.isAuthenticated()){
      showDashboard();
    } else {
      showLogin();
    }
    if(!booted){ wireStaticEvents(); booted = true; }
  }

  function showLogin(){
    document.getElementById('admin-login-screen').style.display = 'flex';
    document.getElementById('admin-dashboard').style.display = 'none';
  }
  function showDashboard(){
    document.getElementById('admin-login-screen').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'flex';
    refreshOverview();
    switchPanel('overview');
  }

  function wireStaticEvents(){
    // login
    document.getElementById('login-submit').addEventListener('click', async () => {
      const u = document.getElementById('login-user').value;
      const p = document.getElementById('login-pass').value;
      const errBox = document.getElementById('login-error');
      try{
        const ok = await VertexDB.auth.login(u, p);
        if(ok){ errBox.classList.remove('show'); showDashboard(); }
        else {
          const status = await VertexDB.auth.getLockStatus();
          const left = LOCKOUT_AFTER - (status.failedAttempts||0);
          errBox.textContent = left > 0 ? `Login yoki parol noto'g'ri. Yana ${left} ta urinish qoldi.` : 'Login yoki parol noto\'g\'ri.';
          errBox.classList.add('show');
        }
      }catch(err){
        const secs = (err.message||'').split(':')[1] || '60';
        errBox.textContent = `Juda ko'p xato urinish. ${secs} soniyadan keyin qayta urining.`;
        errBox.classList.add('show');
      }
    });
    document.getElementById('login-pass').addEventListener('keydown', (e) => { if(e.key==='Enter') document.getElementById('login-submit').click(); });

    // sidebar nav
    document.querySelectorAll('.admin-nav-item[data-panel]').forEach(btn => {
      btn.addEventListener('click', () => switchPanel(btn.dataset.panel));
    });
    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      VertexDB.auth.logout();
      window.location.hash = '#home';
      showLogin();
    });
    document.getElementById('admin-view-site').addEventListener('click', () => { window.location.hash = '#home'; });
    document.getElementById('admin-burger').addEventListener('click', () => document.getElementById('admin-sidebar').classList.toggle('open'));

    // ---- PROJECTS ----
    document.getElementById('project-form').addEventListener('submit', onSaveProject);
    document.getElementById('pf-cancel').addEventListener('click', resetProjectForm);
    wireUpload('pf-upload-drop', 'pf-upload-input', (files) => handleProjectFiles(files));

    // ---- SITE TEXTS ----
    document.getElementById('texts-search').addEventListener('input', filterTexts);
    document.getElementById('texts-save-all').addEventListener('click', onSaveTexts);

    // ---- SKILLS ----
    document.getElementById('skill-form').addEventListener('submit', onSaveSkill);

    // ---- EXPERIENCE ----
    document.getElementById('exp-form').addEventListener('submit', onSaveExperience);

    // ---- EDUCATION ----
    document.getElementById('edu-form').addEventListener('submit', onSaveEducation);

    // ---- TESTIMONIALS ----
    document.getElementById('testi-form').addEventListener('submit', onSaveTestimonial);

    // ---- MUSIC ----
    wireUpload('mus-upload-drop', 'mus-upload-input', handleMusicFile);
    document.getElementById('mus-autoplay').addEventListener('click', (e)=>e.currentTarget.classList.toggle('on'));
    document.getElementById('mus-loop').addEventListener('click', (e)=>e.currentTarget.classList.toggle('on'));
    document.getElementById('mus-save').addEventListener('click', onSaveMusic);

    // ---- GENERAL SETTINGS ----
    document.getElementById('gs-notif').addEventListener('click', (e)=>e.currentTarget.classList.toggle('on'));
    document.getElementById('gs-save').addEventListener('click', onSaveGeneral);

    // ---- SOCIAL ----
    document.getElementById('sc-save').addEventListener('click', onSaveSocial);

    // ---- ANNOUNCEMENT ----
    document.getElementById('an-active').addEventListener('click', (e)=>e.currentTarget.classList.toggle('on'));
    document.getElementById('an-save').addEventListener('click', onSaveAnnounce);

    // ---- SECURITY ----
    document.getElementById('sec-save').addEventListener('click', onSaveSecurity);

    // ---- BACKUP ----
    document.getElementById('backup-export').addEventListener('click', onExport);
    document.getElementById('backup-import-btn').addEventListener('click', () => document.getElementById('backup-import-input').click());
    document.getElementById('backup-import-input').addEventListener('change', onImport);
    document.getElementById('backup-reset').addEventListener('click', onResetAll);
  }

  function switchPanel(name){
    document.querySelectorAll('.admin-nav-item[data-panel]').forEach(b => b.classList.toggle('active', b.dataset.panel===name));
    document.querySelectorAll('.admin-panel').forEach(p => p.classList.toggle('active', p.dataset.panel===name));
    document.getElementById('admin-sidebar').classList.remove('open');
    const loaders = {
      overview: refreshOverview, messages: loadMessages, projects: loadProjects, texts: loadTexts, skills: loadSkills,
      experience: loadExperience, education: loadEducation, testimonials: loadTestimonials,
      music: loadMusic, general: loadGeneral, social: loadSocial, announce: loadAnnounce
    };
    if(loaders[name]) loaders[name]();
  }

  function wireUpload(dropId, inputId, onFiles){
    const drop = document.getElementById(dropId), input = document.getElementById(inputId);
    drop.addEventListener('click', () => input.click());
    drop.addEventListener('dragover', (e)=>{ e.preventDefault(); drop.classList.add('dragover'); });
    drop.addEventListener('dragleave', ()=>drop.classList.remove('dragover'));
    drop.addEventListener('drop', (e)=>{ e.preventDefault(); drop.classList.remove('dragover'); onFiles(e.dataTransfer.files); });
    input.addEventListener('change', () => onFiles(input.files));
  }
  function fileToBase64(file){
    return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  }

  // ================= OVERVIEW =================
  async function refreshOverview(){
    const stats = await VertexDB.stats.get();
    const projects = await VertexDB.projects.getAll();
    const unread = await VertexDB.messages.getUnreadCount();
    const settings = await VertexDB.settings.get();
    document.getElementById('ov-visits').textContent = stats.visits;
    document.getElementById('ov-projects').textContent = projects.length;
    document.getElementById('ov-messages').textContent = unread;
    document.getElementById('msg-count-badge').textContent = unread > 0 ? unread : '';
    document.getElementById('ov-lang').textContent = (settings.lang||'uz').toUpperCase() + ' / ' + (settings.theme==='light'?'Light':'Dark');
    const log = await VertexDB.auth.getActivityLog();
    document.getElementById('activity-log').innerHTML = log.length ? log.map(l => `
      <div class="admin-list-item"><div class="info"><b>${l.action}</b><span>${new Date(l.at).toLocaleString()}</span></div></div>`).join('')
      : `<p class="empty-hint">Hali faoliyat yo'q</p>`;
  }

  // ================= MESSAGES =================
  async function loadMessages(){
    const list = await VertexDB.messages.getAll();
    const el = document.getElementById('messages-list');
    el.innerHTML = list.length ? list.map(m => {
      const esc = VertexDB.security.escapeHTML;
      return `
      <div class="admin-list-item">
        <div class="info"><b>${esc(m.name)} ${m.read?'':'🔵'}</b><span>${esc(m.email)} — ${new Date(m.date).toLocaleString()}</span><p style="margin-top:6px;color:var(--text-dim);font-size:.85rem;">${esc(m.text)}</p></div>
        <div class="actions">
          ${!m.read?`<button class="mini-btn" data-read="${m.id}">✓</button>`:''}
          <button class="mini-btn danger" data-del="${m.id}">🗑</button>
        </div>
      </div>`;
    }).join('') : `<p class="empty-hint">Hozircha xabar yo'q</p>`;
    el.querySelectorAll('[data-read]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.messages.markRead(b.dataset.read); loadMessages(); refreshOverview(); }));
    el.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.messages.delete(b.dataset.del); loadMessages(); refreshOverview(); }));
  }

  // ================= PROJECTS =================
  async function handleProjectFiles(files){
    const preview = document.getElementById('pf-upload-preview');
    for(const file of files){
      const b64 = await fileToBase64(file);
      pendingProjectMedia.cover = b64;
      const isVideo = file.type.startsWith('video');
      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.innerHTML = (isVideo ? `<video src="${b64}"></video>` : `<img src="${b64}">`) + `<button type="button">×</button>`;
      thumb.querySelector('button').addEventListener('click', ()=>{ thumb.remove(); pendingProjectMedia.cover = null; });
      preview.appendChild(thumb);
    }
  }
  function resetProjectForm(){
    document.getElementById('project-form').reset();
    document.getElementById('pf-id').value = '';
    document.getElementById('pf-upload-preview').innerHTML = '';
    pendingProjectMedia = { cover: null };
    document.getElementById('project-form-title').textContent = "Yangi loyiha qo'shish";
  }
  async function onSaveProject(e){
    e.preventDefault();
    const id = document.getElementById('pf-id').value;
    const data = {
      title: { uz: val('pf-title-uz'), ru: val('pf-title-ru')||val('pf-title-uz'), en: val('pf-title-en')||val('pf-title-uz') },
      desc: { uz: val('pf-desc-uz'), ru: val('pf-desc-ru')||val('pf-desc-uz'), en: val('pf-desc-en')||val('pf-desc-uz') },
      category: val('pf-category'),
      tags: val('pf-tags').split(',').map(s=>s.trim()).filter(Boolean),
      demoUrl: val('pf-demo'), githubUrl: val('pf-github')
    };
    if(pendingProjectMedia.cover) data.cover = pendingProjectMedia.cover;
    if(id){ await VertexDB.projects.update(id, data); toast('Loyiha yangilandi'); }
    else { if(!data.cover) data.cover = 'assets/hero.jpg'; await VertexDB.projects.add(data); toast('Loyiha qo\'shildi'); }
    resetProjectForm();
    loadProjects(); refreshOverview();
    if(window.renderProjects) window.renderProjects();
  }
  async function loadProjects(){
    const list = await VertexDB.projects.getAll();
    const el = document.getElementById('projects-list');
    el.innerHTML = list.length ? list.map(p => `
      <div class="admin-list-item">
        <img src="${p.cover}">
        <div class="info"><b>${p.title.uz}</b><span>${p.category} · ${p.published?'Chop etilgan':'Yashirin'} ${p.featured?'· ⭐':''}</span></div>
        <div class="actions">
          <button class="mini-btn" data-edit="${p.id}">✎</button>
          <button class="mini-btn" data-pub="${p.id}">${p.published?'🙈':'👁'}</button>
          <button class="mini-btn" data-feat="${p.id}">⭐</button>
          <button class="mini-btn danger" data-del="${p.id}">🗑</button>
        </div>
      </div>`).join('') : `<p class="empty-hint">Loyihalar yo'q</p>`;
    el.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click', async()=>{
      const p = await VertexDB.projects.get(b.dataset.edit);
      document.getElementById('pf-id').value = p.id;
      document.getElementById('pf-title-uz').value = p.title.uz; document.getElementById('pf-title-ru').value = p.title.ru||''; document.getElementById('pf-title-en').value = p.title.en||'';
      document.getElementById('pf-desc-uz').value = p.desc.uz; document.getElementById('pf-desc-ru').value = p.desc.ru||''; document.getElementById('pf-desc-en').value = p.desc.en||'';
      document.getElementById('pf-category').value = p.category;
      document.getElementById('pf-tags').value = (p.tags||[]).join(', ');
      document.getElementById('pf-demo').value = p.demoUrl||''; document.getElementById('pf-github').value = p.githubUrl||'';
      document.getElementById('project-form-title').textContent = "Loyihani tahrirlash";
      window.scrollTo({top:0, behavior:'smooth'});
    }));
    el.querySelectorAll('[data-pub]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.projects.togglePublish(b.dataset.pub); loadProjects(); if(window.renderProjects) window.renderProjects(); }));
    el.querySelectorAll('[data-feat]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.projects.toggleFeatured(b.dataset.feat); loadProjects(); }));
    el.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click', async()=>{ if(confirm("Loyihani o'chirishni tasdiqlaysizmi?")){ await VertexDB.projects.delete(b.dataset.del); loadProjects(); refreshOverview(); if(window.renderProjects) window.renderProjects(); } }));
  }

  // ================= SITE TEXTS (har qanday matnni tahrirlash) =================
  async function loadTexts(){
    const overrides = await VertexDB.content.getAll();
    const keys = Object.keys(I18N.uz);
    const groups = {};
    keys.forEach(k => { const g = k.split('.')[0]; (groups[g] = groups[g]||[]).push(k); });
    const el = document.getElementById('texts-list');
    el.innerHTML = Object.keys(groups).map(g => `
      <div class="texts-group" data-group="${g}" style="margin-bottom:22px;">
        <div class="eyebrow" style="margin-bottom:12px;">${g}</div>
        ${groups[g].map(k => `
          <div class="texts-row" data-key="${k}" style="border:1px solid var(--border); border-radius:12px; padding:14px 16px; margin-bottom:10px;">
            <div style="font-family:'JetBrains Mono'; font-size:.72rem; color:var(--text-dim); margin-bottom:10px;">${k}</div>
            <div class="form-grid">
              <div class="form-field"><label>UZ</label><input data-lang="uz" value="${escAttr(overrides.uz?.[k]||'')}" placeholder="${escAttr(I18N.uz[k])}"></div>
              <div class="form-field"><label>RU</label><input data-lang="ru" value="${escAttr(overrides.ru?.[k]||'')}" placeholder="${escAttr(I18N.ru[k]||I18N.uz[k])}"></div>
              <div class="form-field"><label>EN</label><input data-lang="en" value="${escAttr(overrides.en?.[k]||'')}" placeholder="${escAttr(I18N.en[k]||I18N.uz[k])}"></div>
            </div>
          </div>`).join('')}
      </div>`).join('');
  }
  function escAttr(s){ return String(s??'').replace(/"/g,'&quot;'); }
  function filterTexts(){
    const q = document.getElementById('texts-search').value.trim().toLowerCase();
    document.querySelectorAll('.texts-row').forEach(row => {
      row.style.display = row.dataset.key.toLowerCase().includes(q) ? '' : 'none';
    });
  }
  async function onSaveTexts(){
    const entries = [];
    document.querySelectorAll('.texts-row').forEach(row => {
      const key = row.dataset.key;
      row.querySelectorAll('input[data-lang]').forEach(inp => entries.push({ lang: inp.dataset.lang, key, value: inp.value.trim() }));
    });
    await VertexDB.content.setMany(entries);
    if(window.reloadSiteContent) await window.reloadSiteContent();
    toast("Sayt matnlari saqlandi va saytda darhol yangilandi");
  }

  // ================= SKILLS =================
  async function onSaveSkill(e){
    e.preventDefault();
    const id = document.getElementById('sf-id').value;
    const data = { icon: val('sf-icon'), title:{uz:val('sf-title-uz'), ru:val('sf-title-ru')||val('sf-title-uz'), en:val('sf-title-en')||val('sf-title-uz')}, desc:{uz:val('sf-desc-uz')} };
    if(id) await VertexDB.skills.update(id, data); else await VertexDB.skills.add(data);
    document.getElementById('skill-form').reset(); document.getElementById('sf-id').value='';
    toast('Saqlandi'); loadSkills(); if(window.renderProjects) location.hash==='#admin-kirish' && null;
  }
  async function loadSkills(){
    const list = await VertexDB.skills.getAll();
    document.getElementById('skills-list').innerHTML = list.map(s => `
      <div class="admin-list-item"><div class="info"><b>${s.icon} — ${s.title.uz}</b><span>${s.desc.uz}</span></div>
      <div class="actions"><button class="mini-btn" data-edit="${s.id}">✎</button><button class="mini-btn danger" data-del="${s.id}">🗑</button></div></div>`).join('') || `<p class="empty-hint">Yo'q</p>`;
    document.querySelectorAll('#skills-list [data-edit]').forEach(b=>b.addEventListener('click', async()=>{
      const s = list.find(x=>x.id===b.dataset.edit);
      document.getElementById('sf-id').value=s.id; document.getElementById('sf-icon').value=s.icon; document.getElementById('sf-title-uz').value=s.title.uz; document.getElementById('sf-desc-uz').value=s.desc.uz;
    }));
    document.querySelectorAll('#skills-list [data-del]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.skills.delete(b.dataset.del); loadSkills(); }));
  }

  // ================= EXPERIENCE =================
  async function onSaveExperience(e){
    e.preventDefault();
    const id = document.getElementById('xf-id').value;
    const data = { period: val('xf-period'), company: val('xf-company'), role:{uz:val('xf-role-uz')}, desc:{uz:val('xf-desc-uz')} };
    if(id) await VertexDB.experience.update(id, data); else await VertexDB.experience.add(data);
    document.getElementById('exp-form').reset(); document.getElementById('xf-id').value='';
    toast('Saqlandi'); loadExperience();
  }
  async function loadExperience(){
    const list = await VertexDB.experience.getAll();
    document.getElementById('experience-list').innerHTML = list.map(x => `
      <div class="admin-list-item"><div class="info"><b>${x.role.uz} — ${x.company}</b><span>${x.period}</span></div>
      <div class="actions"><button class="mini-btn" data-edit="${x.id}">✎</button><button class="mini-btn danger" data-del="${x.id}">🗑</button></div></div>`).join('') || `<p class="empty-hint">Yo'q</p>`;
    document.querySelectorAll('#experience-list [data-edit]').forEach(b=>b.addEventListener('click', ()=>{
      const x = list.find(i=>i.id===b.dataset.edit);
      document.getElementById('xf-id').value=x.id; document.getElementById('xf-period').value=x.period; document.getElementById('xf-company').value=x.company; document.getElementById('xf-role-uz').value=x.role.uz; document.getElementById('xf-desc-uz').value=x.desc.uz;
    }));
    document.querySelectorAll('#experience-list [data-del]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.experience.delete(b.dataset.del); loadExperience(); }));
  }

  // ================= EDUCATION =================
  async function onSaveEducation(e){
    e.preventDefault();
    const id = document.getElementById('ef-id').value;
    const data = { period: val('ef-period'), place: val('ef-place'), title:{uz:val('ef-title-uz')} };
    if(id) await VertexDB.education.update(id, data); else await VertexDB.education.add(data);
    document.getElementById('edu-form').reset(); document.getElementById('ef-id').value='';
    toast('Saqlandi'); loadEducation();
  }
  async function loadEducation(){
    const list = await VertexDB.education.getAll();
    document.getElementById('education-list').innerHTML = list.map(x => `
      <div class="admin-list-item"><div class="info"><b>${x.title.uz} — ${x.place}</b><span>${x.period}</span></div>
      <div class="actions"><button class="mini-btn" data-edit="${x.id}">✎</button><button class="mini-btn danger" data-del="${x.id}">🗑</button></div></div>`).join('') || `<p class="empty-hint">Yo'q</p>`;
    document.querySelectorAll('#education-list [data-edit]').forEach(b=>b.addEventListener('click', ()=>{
      const x = list.find(i=>i.id===b.dataset.edit);
      document.getElementById('ef-id').value=x.id; document.getElementById('ef-period').value=x.period; document.getElementById('ef-place').value=x.place; document.getElementById('ef-title-uz').value=x.title.uz;
    }));
    document.querySelectorAll('#education-list [data-del]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.education.delete(b.dataset.del); loadEducation(); }));
  }

  // ================= TESTIMONIALS =================
  async function onSaveTestimonial(e){
    e.preventDefault();
    const id = document.getElementById('tf-id').value;
    const data = { name: val('tf-name'), role: val('tf-role'), avatarInitial: val('tf-name')[0]||'?', text:{uz:val('tf-text-uz')} };
    if(id) await VertexDB.testimonials.update(id, data); else await VertexDB.testimonials.add(data);
    document.getElementById('testi-form').reset(); document.getElementById('tf-id').value='';
    toast('Saqlandi'); loadTestimonials();
  }
  async function loadTestimonials(){
    const list = await VertexDB.testimonials.getAll();
    document.getElementById('testimonials-list').innerHTML = list.map(x => `
      <div class="admin-list-item"><div class="info"><b>${x.name} — ${x.role}</b><span>${x.text.uz}</span></div>
      <div class="actions"><button class="mini-btn" data-edit="${x.id}">✎</button><button class="mini-btn danger" data-del="${x.id}">🗑</button></div></div>`).join('') || `<p class="empty-hint">Yo'q</p>`;
    document.querySelectorAll('#testimonials-list [data-edit]').forEach(b=>b.addEventListener('click', ()=>{
      const x = list.find(i=>i.id===b.dataset.edit);
      document.getElementById('tf-id').value=x.id; document.getElementById('tf-name').value=x.name; document.getElementById('tf-role').value=x.role; document.getElementById('tf-text-uz').value=x.text.uz;
    }));
    document.querySelectorAll('#testimonials-list [data-del]').forEach(b=>b.addEventListener('click', async()=>{ await VertexDB.testimonials.delete(b.dataset.del); loadTestimonials(); }));
  }

  // ================= MUSIC =================
  let pendingMusicSrc = null;
  async function handleMusicFile(files){
    const file = files[0]; if(!file) return;
    pendingMusicSrc = await fileToBase64(file);
    document.getElementById('mus-current').textContent = '✓ Yuklandi: ' + file.name;
  }
  async function loadMusic(){
    const s = (await VertexDB.settings.get()).music || {};
    document.getElementById('mus-title').value = s.title||'';
    document.getElementById('mus-artist').value = s.artist||'';
    document.getElementById('mus-autoplay').classList.toggle('on', !!s.autoplay);
    document.getElementById('mus-loop').classList.toggle('on', s.loop!==false);
    document.getElementById('mus-current').textContent = s.src ? '✓ Musiqa yuklangan: ' + (s.title||'nomsiz') : 'Hozircha musiqa yuklanmagan';
    pendingMusicSrc = null;
  }
  async function onSaveMusic(){
    const patch = { title: val('mus-title'), artist: val('mus-artist'), autoplay: document.getElementById('mus-autoplay').classList.contains('on'), loop: document.getElementById('mus-loop').classList.contains('on') };
    if(pendingMusicSrc) patch.src = pendingMusicSrc;
    await VertexDB.settings.setMusic(patch);
    toast('Musiqa sozlamalari saqlandi. Sahifani yangilang.');
  }

  // ================= GENERAL SETTINGS =================
  async function loadGeneral(){
    const s = await VertexDB.settings.get();
    document.getElementById('gs-sitename').value = s.siteName||'';
    document.getElementById('gs-ownername').value = s.ownerName||'';
    document.getElementById('gs-email').value = s.email||'';
    document.getElementById('gs-phone').value = s.phone||'';
    document.getElementById('gs-seotitle').value = s.seoTitle||'';
    document.getElementById('gs-seodesc').value = s.seoDesc||'';
    document.getElementById('gs-notif').classList.toggle('on', !!s.notificationsEnabled);
  }
  async function onSaveGeneral(){
    await VertexDB.settings.update({
      siteName: val('gs-sitename'), ownerName: val('gs-ownername'), email: val('gs-email'), phone: val('gs-phone'),
      seoTitle: val('gs-seotitle'), seoDesc: val('gs-seodesc'), notificationsEnabled: document.getElementById('gs-notif').classList.contains('on')
    });
    toast('Sozlamalar saqlandi');
  }

  // ================= SOCIAL =================
  async function loadSocial(){
    const s = await VertexDB.settings.get();
    document.getElementById('sc-telegram').value = s.telegram||'';
    document.getElementById('sc-instagram').value = s.instagram||'';
    document.getElementById('sc-linkedin').value = s.linkedin||'';
    document.getElementById('sc-github').value = s.github||'';
  }
  async function onSaveSocial(){
    await VertexDB.settings.setSocialLinks({ telegram: val('sc-telegram'), instagram: val('sc-instagram'), linkedin: val('sc-linkedin'), github: val('sc-github') });
    toast('Havolalar saqlandi');
  }

  // ================= ANNOUNCEMENT =================
  async function loadAnnounce(){
    const s = await VertexDB.settings.get();
    document.getElementById('an-text').value = s.announcement?.text || '';
    document.getElementById('an-active').classList.toggle('on', !!s.announcement?.active);
  }
  async function onSaveAnnounce(){
    await VertexDB.settings.setAnnouncement(val('an-text'));
    const isOn = document.getElementById('an-active').classList.contains('on');
    const s = await VertexDB.settings.get();
    if(s.announcement.active !== isOn) await VertexDB.settings.toggleAnnouncement();
    toast('Banner saqlandi');
  }

  // ================= SECURITY =================
  async function onSaveSecurity(){
    const u = val('sec-user'), p = val('sec-pass');
    if(!u || !p){ toast('Login va parolni kiriting', 'error'); return; }
    await VertexDB.auth.changeCredentials(u, p);
    toast("Login/parol yangilandi. Keyingi safar shu bilan kiring.");
    document.getElementById('sec-user').value=''; document.getElementById('sec-pass').value='';
  }

  // ================= BACKUP =================
  async function onExport(){
    const json = await VertexDB.backup.exportData();
    const blob = new Blob([json], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'vertex-backup.json'; a.click();
    toast('Zaxira yuklab olindi');
  }
  function onImport(e){
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const ok = await VertexDB.backup.importData(reader.result);
      toast(ok ? "Ma'lumotlar tiklandi. Sahifa yangilanmoqda…" : 'Xato: fayl noto\'g\'ri', ok?'ok':'error');
      if(ok) setTimeout(()=>window.location.reload(), 1000);
    };
    reader.readAsText(file);
  }
  async function onResetAll(){
    if(!confirm("Barcha ma'lumotlar boshlang'ich holatga qaytariladi. Davom etasizmi?")) return;
    await VertexDB.utility.resetToDefaults();
    toast('Tiklandi. Sahifa yangilanmoqda…');
    setTimeout(()=>window.location.reload(), 1000);
  }

  function val(id){ return document.getElementById(id).value.trim(); }

  return { boot };
})();
