/* Impact-X — shared engine for the 3 propositions.
   Content store (localStorage), hash router, blog helpers and the admin dashboard.
   Each proposition supplies IX.theme = { header, footer, home, blog, post } and its own CSS. */
(function () {
  const U = 'https://actimpactx.org/wp-content/uploads/';
  const IMG = {
    logo: U + '2025/06/impactXlogoNoBG.png',
    hero: U + '2025/12/IMG-20251126-WA0191.webp',
    research: U + '2025/12/IMG-20251126-WA0187-1024x683.webp',
    community: U + '2025/12/IMG-20251126-WA0185.webp',
    innovation: U + 'elementor/thumbs/Profil9-rs2435195mmjaeo9gwy6r4kf70mtewotikig1kverk.jpeg',
    training: U + '2026/08/profil-1-1024x682.png',
    collect: U + '2026/09/Profil-20-1024x683.png',
    christmas: U + '2026/08/Profil1-1024x683.jpeg',
    g1: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.14.57-768x346.jpeg',
    g2: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.14.58-1-768x432.jpeg',
    g3: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.15.04-768x1025.jpeg',
    g4: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.15.03-768x346.jpeg',
    g5: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.15.05-768x346.jpeg',
    g6: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.14.54-1.jpeg',
    g7: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.14.55-1-768x346.jpeg',
    g8: U + '2025/07/WhatsApp-Image-2025-07-01-at-11.14.59-1-768x576.jpeg',
    t1: U + 'elementor/thumbs/WhatsApp-Image-2025-07-01-at-11.14.57-1-r84jvmp2kg5y46qwuau4io42imop3swdmcsfsn3ukg.jpeg',
    t2: U + '2026/09/profile-30.png',
    t3: U + '2026/09/profile-18.png',
    t4: U + '2026/09/Profile-28.png'
  };

  const CATS = ['Humanitaire', 'Recherche', 'Formation', 'Événement', 'Innovation'];

  const DEFAULT_SITE = {
    heroTitle: 'Transformer les défis en impact durable',
    heroKicker: 'Action for Innovation & Impact · Bénin',
    heroText: "Nous transformons les données en connaissances, les connaissances en solutions et les solutions en impact durable — avec et pour les communautés.",
    heroImage: IMG.hero,
    stats: [
      { n: 250, s: '+', l: 'Dons reçus' },
      { n: 300, s: '+', l: 'Volontaires mobilisés' },
      { n: 15, s: '+', l: 'Projets menés' },
      { n: 111, s: '', l: 'Enfants — Noël de l’ÉLAN' }
    ],
    email: 'contact@actimpactx.org',
    phone: '01 44 25 58 25',
    city: 'Abomey-Calavi, Bénin',
    facebook: 'https://www.facebook.com/p/Impact-x-61585232221682/'
  };

  const P = (title, cat, cover, date, excerpt, body, extra) => Object.assign({
    id: slug(title), title, cat, cover, date, excerpt, body, status: 'published', author: 'Équipe Impact-X'
  }, extra || {});

  const DEFAULT_POSTS = [
    P('Noël de l’ÉLAN 2026 : plus que quelques jours pour 111 enfants', 'Humanitaire', IMG.christmas, '2026-12-06',
      'Les dates sont confirmées et la mobilisation continue : ensemble, faisons de cette édition un moment inoubliable pour nos 111 enfants.',
      '<p>Les dates sont confirmées, la mobilisation continue ! Cette année encore, Impact-X et ses volontaires préparent le <strong>Noël de l’ÉLAN</strong> pour <strong>111 enfants</strong> d’Abomey-Calavi et des environs.</p><h2>Comment participer ?</h2><ul><li>Faire un don (jouets, fournitures scolaires, contribution financière)</li><li>Rejoindre l’équipe de volontaires le jour J</li><li>Partager l’événement autour de vous</li></ul><p>Chaque geste compte. Un geste pour aujourd’hui, un impact pour demain.</p>',
      { featured: true }),
    P('« Sourire de Noël » 2025 – Bénin : retour en images', 'Événement', IMG.g8, '2025-12-28',
      'Retour sur une journée de partage, de jeux et de dons qui a rassemblé enfants, familles et volontaires.',
      '<p>Le « Sourire de Noël » 2025 a réuni enfants, familles et volontaires autour d’une journée de partage. Distribution de cadeaux, animations et repas collectif : une belle démonstration de ce que la solidarité locale peut accomplir.</p><p>Merci à toutes celles et ceux qui ont rendu cette journée possible.</p>'),
    P('Formation des enquêteurs : la rigueur commence sur le terrain', 'Formation', IMG.training, '2026-09-14',
      'Nos enquêteurs se forment aux méthodes de collecte, à l’éthique et aux outils numériques avant chaque mission.',
      '<p>Des données fiables commencent par des enquêteurs bien formés. Avant chaque mission, Impact-X organise des sessions sur les <strong>méthodes de collecte</strong>, l’<strong>éthique</strong> et la prise en main des <strong>outils numériques</strong>.</p><h2>Au programme</h2><ul><li>Échantillonnage et conduite d’entretien</li><li>Consentement éclairé et protection des données</li><li>Collecte mobile et contrôle qualité</li></ul>'),
    P('De la collecte à l’impact : comment nous utilisons les données', 'Recherche', IMG.collect, '2026-09-02',
      'Collecte, analyse, évaluation d’impact : le parcours d’une donnée jusqu’à une décision éclairée.',
      '<p>Chez Impact-X, une donnée n’a de valeur que si elle aide à décider. Nous accompagnons nos partenaires de la conception de l’enquête jusqu’à l’<strong>évaluation d’impact</strong>, en passant par l’analyse et la restitution aux communautés.</p>'),
    P('Unir les forces au cœur des communautés', 'Humanitaire', IMG.community, '2025-11-26',
      'Valoriser les savoirs locaux et placer les populations au centre de l’action pour un développement inclusif.',
      '<p>Au cœur des communautés, nous valorisons les savoirs, les initiatives locales et les dynamiques collectives pour construire un développement plus inclusif, résilient et durable.</p>'),
    P('Innovation & technologie au service du développement', 'Innovation', IMG.innovation, '2026-08-20',
      'Des outils numériques simples et adaptés aux réalités du terrain pour accélérer l’impact.',
      '<p>Innovation sociale et outils numériques : nous concevons des solutions concrètes, adaptées aux réalités des communautés.</p>', { status: 'draft' })
  ];

  const PRIORITIES = [
    { t: 'Recherche, données & impact', d: 'Collecte, analyse et évaluation d’impact pour des décisions fondées sur des preuves.', img: IMG.research, icon: '◎' },
    { t: 'Innovation & technologie', d: 'Des solutions concrètes, durables et adaptées aux réalités des communautés.', img: IMG.innovation, icon: '✦' },
    { t: 'Action humanitaire', d: 'Être présents auprès des enfants et des familles, là où chaque geste compte.', img: IMG.christmas, icon: '♥' }
  ];

  const TEAM = [
    { n: 'Karim AGASSOU', r: 'Volontaire terrain', img: IMG.t1 },
    { n: 'Eunice LAWAL', r: 'Volontaire', img: IMG.t2 },
    { n: 'Justin DAGA', r: 'Volontaire', img: IMG.t3 },
    { n: 'Khadidja TAFFA', r: 'Volontaire', img: IMG.t4 }
  ];

  const FAQ = [
    ['Qui peut devenir volontaire chez Impact-X ?', 'Étudiant·e, professionnel·le, retraité·e ou simplement animé·e par l’envie d’agir : il y a une place pour vous, sur le terrain ou à distance.'],
    ['Puis-je soutenir Impact-X sans être volontaire ?', 'Oui : par un don, un partenariat, du mécénat de compétences ou simplement en partageant nos actions.'],
    ['Sur quels territoires intervenez-vous ?', 'Principalement au Bénin, avec des partenaires locaux, régionaux et internationaux.'],
    ['Que deviennent les données que vous collectez ?', 'Elles sont anonymisées, analysées puis restituées aux partenaires et aux communautés pour éclairer les décisions.'],
    ['Comment proposer un projet ou un partenariat ?', 'Écrivez-nous via le formulaire de contact : nous revenons vers vous sous 72 h.']
  ];

  // ---------- store ----------
  const KEY = 'impactx_demo_v1';
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.posts) return s; } catch (e) {}
    return { posts: JSON.parse(JSON.stringify(DEFAULT_POSTS)), site: JSON.parse(JSON.stringify(DEFAULT_SITE)), media: [] };
  }
  let state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { toast('Stockage local plein : utilisez des images plus légères.', true); return false; }
  }
  function reset() { localStorage.removeItem(KEY); state = load(); }

  // ---------- helpers ----------
  function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function fdate(d, opt) { try { return new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', opt || { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } }
  function readTime(html) { const w = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; return Math.max(1, Math.round(w / 200)) + ' min'; }
  function published() { return state.posts.filter(p => p.status === 'published').sort((a, b) => b.date.localeCompare(a.date)); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return [...(root || document).querySelectorAll(sel)]; }

  function toast(msg, err) {
    let t = $('#ix-toast'); if (!t) { t = document.createElement('div'); t.id = 'ix-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.className = 'show' + (err ? ' err' : ''); clearTimeout(t._h); t._h = setTimeout(() => t.className = '', 2600);
  }

  // Resize uploaded images so they fit comfortably in localStorage
  function fileToDataURL(file, max) {
    max = max || 1600;
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const k = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = rej; img.src = r.result;
      };
      r.onerror = rej; r.readAsDataURL(file);
    });
  }

  function countUp(root) {
    const els = $$('[data-count]', root);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || ''; let t0;
      const step = ts => { t0 = t0 || ts; const p = Math.min(1, (ts - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .4 });
    els.forEach(el => io.observe(el));
  }
  function reveal(root) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    $$('.rv', root).forEach(el => io.observe(el));
  }

  // ---------- router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [page, arg] = h.split('/');
    const app = $('#app');
    document.body.dataset.page = page || 'home';
    window.scrollTo(0, 0);
    if (page === 'admin') { app.innerHTML = Admin.render(arg); Admin.bind(arg); return; }
    const T = IX.theme;
    let main;
    if (page === 'blog' && arg) {
      const p = state.posts.find(x => x.id === arg);
      main = p ? T.post(p, ctx()) : T.blog(ctx(), decodeURIComponent(arg));
    } else if (page === 'blog') main = T.blog(ctx(), '');
    else main = T.home(ctx());
    app.innerHTML = T.header(ctx()) + '<main>' + main + '</main>' + T.footer(ctx());
    bindPublic(app);
    if (T.after) T.after(app, ctx());
    if (location.hash.includes('#s-')) { const el = document.getElementById(location.hash.split('#').pop()); el && el.scrollIntoView(); }
  }
  function ctx() { return { site: state.site, posts: published(), all: state.posts, IMG, CATS, PRIORITIES, TEAM, FAQ, esc, fdate, readTime }; }

  function bindPublic(app) {
    countUp(app); reveal(app);
    $$('[data-faq]', app).forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('open')));
    $$('[data-scroll]', app).forEach(a => a.addEventListener('click', e => {
      const el = document.getElementById(a.dataset.scroll);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); $('.nav-open') && $('.nav-open').classList.remove('nav-open'); }
      else { location.hash = '#/'; setTimeout(() => { const t = document.getElementById(a.dataset.scroll); t && t.scrollIntoView({ behavior: 'smooth' }); }, 60); e.preventDefault(); }
    }));
    $$('[data-menu]', app).forEach(b => b.addEventListener('click', () => b.closest('header').classList.toggle('nav-open')));
    const s = $('[data-search]', app);
    if (s) s.addEventListener('input', () => {
      const q = s.value.toLowerCase();
      $$('[data-post]', app).forEach(c => c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none');
    });
    $$('form[data-demo]', app).forEach(f => f.addEventListener('submit', e => { e.preventDefault(); toast('Merci ! (démo — aucun envoi réel)'); f.reset(); }));
    $$('[data-amount]', app).forEach(b => b.addEventListener('click', () => { $$('[data-amount]', app).forEach(x => x.classList.remove('on')); b.classList.add('on'); }));
  }

  // ---------- admin ----------
  const Admin = {
    tab: 'posts',
    render(arg) {
      if (!sessionStorage.getItem('ix_admin')) return this.login();
      const s = state.site, pub = state.posts.filter(p => p.status === 'published').length;
      const tab = arg || 'posts';
      const nav = [['posts', 'Articles', '▤'], ['new', 'Nouvel article', '+'], ['site', 'Page d’accueil', '⌂'], ['media', 'Médiathèque', '▣']];
      let body;
      if (tab === 'new' || tab.startsWith('edit-')) body = this.editor(tab === 'new' ? null : state.posts.find(p => p.id === tab.slice(5)));
      else if (tab === 'site') body = this.siteForm();
      else if (tab === 'media') body = this.mediaLib();
      else body = this.list();
      return `<div class="ad">
        <aside class="ad-side">
          <a href="#/" class="ad-brand"><img src="${IMG.logo}" alt="Impact-X"><span>Admin</span></a>
          <nav>${nav.map(n => `<a href="#/admin/${n[0]}" class="${tab === n[0] || (n[0] === 'new' && tab.startsWith('edit')) ? 'on' : ''}"><i>${n[2]}</i>${n[1]}</a>`).join('')}</nav>
          <div class="ad-side-foot">
            <a href="#/" target="_blank">↗ Voir le site</a>
            <button data-a="reset">Réinitialiser la démo</button>
            <button data-a="logout">Se déconnecter</button>
          </div>
        </aside>
        <section class="ad-main">
          <div class="ad-kpis">
            <div><b>${state.posts.length}</b><span>Articles</span></div>
            <div><b>${pub}</b><span>Publiés</span></div>
            <div><b>${state.posts.length - pub}</b><span>Brouillons</span></div>
            <div><b>${state.media.length + Object.keys(IMG).length - 1}</b><span>Images</span></div>
          </div>
          ${body}
        </section></div>`;
    },
    login() {
      return `<div class="ad-login"><form data-a="login">
        <img src="${IMG.logo}" alt="Impact-X">
        <h1>Espace administration</h1>
        <p>Démo : cliquez simplement sur « Se connecter ».<br>En production : connexion sécurisée (e-mail + mot de passe / 2FA).</p>
        <label>E-mail<input type="email" value="admin@actimpactx.org"></label>
        <label>Mot de passe<input type="password" value="demo-demo"></label>
        <button class="ad-btn">Se connecter</button>
        <a href="#/">← Retour au site</a></form></div>`;
    },
    list() {
      const rows = [...state.posts].sort((a, b) => b.date.localeCompare(a.date)).map(p => `
        <tr><td><img src="${esc(p.cover)}" alt=""></td>
        <td><a href="#/admin/edit-${p.id}" class="ad-t">${esc(p.title)}</a><small>${esc(p.cat)} · ${fdate(p.date)}</small></td>
        <td><button class="ad-pill ${p.status}" data-a="toggle" data-id="${p.id}">${p.status === 'published' ? 'Publié' : 'Brouillon'}</button></td>
        <td class="ad-act"><a href="#/blog/${p.id}" target="_blank" title="Voir">↗</a><a href="#/admin/edit-${p.id}" title="Modifier">✎</a><button data-a="del" data-id="${p.id}" title="Supprimer">🗑</button></td></tr>`).join('');
      return `<div class="ad-head"><h1>Articles & actualités</h1><a class="ad-btn" href="#/admin/new">+ Nouvel article</a></div>
        <div class="ad-card"><table class="ad-table"><thead><tr><th></th><th>Titre</th><th>Statut</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan=4>Aucun article.</td></tr>'}</tbody></table></div>`;
    },
    editor(p) {
      const isNew = !p;
      p = p || { id: '', title: '', cat: CATS[0], cover: IMG.g6, date: new Date().toISOString().slice(0, 10), excerpt: '', body: '<p>Commencez à écrire…</p>', status: 'draft', author: 'Équipe Impact-X' };
      return `<div class="ad-head"><h1>${isNew ? 'Nouvel article' : 'Modifier l’article'}</h1>
        <div><button class="ad-btn ghost" data-a="save" data-status="draft">Enregistrer le brouillon</button> <button class="ad-btn" data-a="save" data-status="published">Publier</button></div></div>
        <div class="ad-edit" data-id="${p.id}">
          <div class="ad-card ad-col">
            <input class="ad-title" name="title" placeholder="Titre de l’article" value="${esc(p.title)}">
            <textarea name="excerpt" rows="2" placeholder="Résumé (affiché sur les cartes du blog)">${esc(p.excerpt)}</textarea>
            <div class="ad-tools">
              <button data-cmd="bold"><b>B</b></button><button data-cmd="italic"><i>I</i></button>
              <button data-cmd="formatBlock" data-v="h2">H2</button><button data-cmd="formatBlock" data-v="p">¶</button>
              <button data-cmd="insertUnorderedList">• Liste</button><button data-cmd="formatBlock" data-v="blockquote">❝</button>
              <button data-cmd="createLink">Lien</button><label class="ad-tool-file">🖼 Image<input type="file" accept="image/*" data-a="inline-img" hidden></label>
            </div>
            <div class="ad-rte" contenteditable="true">${p.body}</div>
          </div>
          <div class="ad-col">
            <div class="ad-card">
              <h3>Image de couverture</h3>
              <div class="ad-cover" style="background-image:url('${esc(p.cover)}')"></div>
              <input type="hidden" name="cover" value="${esc(p.cover)}">
              <div class="ad-row"><label class="ad-btn ghost sm">Téléverser<input type="file" accept="image/*" data-a="cover-up" hidden></label><button class="ad-btn ghost sm" data-a="pick">Médiathèque</button></div>
              <div class="ad-picker" hidden>${this.thumbs()}</div>
            </div>
            <div class="ad-card">
              <h3>Paramètres</h3>
              <label>Catégorie<select name="cat">${CATS.map(c => `<option ${c === p.cat ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
              <label>Date<input type="date" name="date" value="${p.date}"></label>
              <label>Auteur<input name="author" value="${esc(p.author)}"></label>
              <label class="ad-check"><input type="checkbox" name="featured" ${p.featured ? 'checked' : ''}> Mettre à la une</label>
            </div>
          </div>
        </div>`;
    },
    thumbs() { return [...state.media, ...Object.entries(IMG).filter(([k]) => k !== 'logo').map(e => e[1])].map(u => `<img src="${esc(u)}" data-pick="${esc(u)}" alt="">`).join(''); },
    siteForm() {
      const s = state.site;
      return `<div class="ad-head"><h1>Page d’accueil</h1><button class="ad-btn" data-a="save-site">Enregistrer</button></div>
        <div class="ad-edit">
          <div class="ad-card ad-col">
            <h3>Bannière principale</h3>
            <label>Sur-titre<input name="heroKicker" value="${esc(s.heroKicker)}"></label>
            <label>Titre<input name="heroTitle" value="${esc(s.heroTitle)}"></label>
            <label>Texte<textarea name="heroText" rows="3">${esc(s.heroText)}</textarea></label>
            <h3>Chiffres clés</h3>
            <div class="ad-stats">${s.stats.map((st, i) => `<div><input type="number" name="sn${i}" value="${st.n}"><input name="ss${i}" value="${esc(st.s)}" placeholder="suffixe"><input name="sl${i}" value="${esc(st.l)}"></div>`).join('')}</div>
            <h3>Contact</h3>
            <label>E-mail<input name="email" value="${esc(s.email)}"></label>
            <label>Téléphone<input name="phone" value="${esc(s.phone)}"></label>
          </div>
          <div class="ad-col"><div class="ad-card">
            <h3>Image de la bannière</h3>
            <div class="ad-cover tall" style="background-image:url('${esc(s.heroImage)}')"></div>
            <input type="hidden" name="cover" value="${esc(s.heroImage)}">
            <div class="ad-row"><label class="ad-btn ghost sm">Téléverser<input type="file" accept="image/*" data-a="cover-up" hidden></label><button class="ad-btn ghost sm" data-a="pick">Médiathèque</button></div>
            <div class="ad-picker" hidden>${this.thumbs()}</div>
          </div></div>
        </div>`;
    },
    mediaLib() {
      return `<div class="ad-head"><h1>Médiathèque</h1><label class="ad-btn">+ Ajouter des images<input type="file" accept="image/*" multiple data-a="media-up" hidden></label></div>
        <div class="ad-card"><p class="ad-muted">Images téléversées (redimensionnées automatiquement) puis photos existantes du site.</p>
        <div class="ad-grid">${state.media.map((u, i) => `<figure><img src="${u}" alt=""><button data-a="media-del" data-i="${i}">×</button></figure>`).join('')}
        ${Object.entries(IMG).filter(([k]) => k !== 'logo').map(e => `<figure><img src="${e[1]}" alt=""><figcaption>${e[0]}</figcaption></figure>`).join('')}</div></div>`;
    },
    bind(arg) {
      const app = $('#app');
      const on = (a, ev, fn) => $$(`[data-a="${a}"]`, app).forEach(el => el.addEventListener(ev, fn));
      on('login', 'submit', e => { e.preventDefault(); sessionStorage.setItem('ix_admin', '1'); route(); });
      on('logout', 'click', () => { sessionStorage.removeItem('ix_admin'); location.hash = '#/'; });
      on('reset', 'click', () => { if (confirm('Remettre la démo à zéro ? Vos articles de test seront effacés.')) { reset(); route(); toast('Démo réinitialisée'); } });
      on('toggle', 'click', e => { const p = state.posts.find(x => x.id === e.currentTarget.dataset.id); p.status = p.status === 'published' ? 'draft' : 'published'; save(); route(); toast(p.status === 'published' ? 'Article publié' : 'Repassé en brouillon'); });
      on('del', 'click', e => { const id = e.currentTarget.dataset.id; if (confirm('Supprimer cet article ?')) { state.posts = state.posts.filter(x => x.id !== id); save(); route(); toast('Article supprimé'); } });
      // editor
      $$('[data-cmd]', app).forEach(b => b.addEventListener('mousedown', e => {
        e.preventDefault(); const c = b.dataset.cmd;
        if (c === 'createLink') { const u = prompt('Adresse du lien :', 'https://'); if (u) document.execCommand(c, false, u); }
        else document.execCommand(c, false, b.dataset.v ? '<' + b.dataset.v + '>' : null);
      }));
      const setCover = u => { const i = $('input[name=cover]', app); if (!i) return; i.value = u; $('.ad-cover', app).style.backgroundImage = `url('${u}')`; };
      on('cover-up', 'change', async e => { const f = e.target.files[0]; if (!f) return; const u = await fileToDataURL(f); state.media.unshift(u); save(); setCover(u); toast('Image ajoutée'); });
      on('pick', 'click', () => { const p = $('.ad-picker', app); p.hidden = !p.hidden; });
      $$('[data-pick]', app).forEach(im => im.addEventListener('click', () => { setCover(im.dataset.pick); $('.ad-picker', app).hidden = true; }));
      on('inline-img', 'change', async e => { const f = e.target.files[0]; if (!f) return; const u = await fileToDataURL(f, 1200); $('.ad-rte', app).focus(); document.execCommand('insertHTML', false, `<img src="${u}" alt="">`); });
      on('save', 'click', e => {
        const ed = $('.ad-edit', app), v = n => $(`[name=${n}]`, ed);
        const title = v('title').value.trim(); if (!title) { toast('Ajoutez un titre', true); v('title').focus(); return; }
        const old = ed.dataset.id; let id = old || slug(title);
        if (!old) { let base = id, k = 2; while (state.posts.some(p => p.id === id)) id = base + '-' + k++; }
        const post = { id, title, excerpt: v('excerpt').value.trim(), body: $('.ad-rte', ed).innerHTML, cover: v('cover').value, cat: v('cat').value, date: v('date').value, author: v('author').value, featured: v('featured').checked, status: e.currentTarget.dataset.status };
        if (post.featured) state.posts.forEach(p => p.featured = false);
        const i = state.posts.findIndex(p => p.id === old);
        if (i >= 0) state.posts[i] = post; else state.posts.push(post);
        if (save()) { toast(post.status === 'published' ? 'Publié ! Visible sur le blog.' : 'Brouillon enregistré'); location.hash = '#/admin/posts'; }
      });
      on('save-site', 'click', () => {
        const v = n => $(`[name=${n}]`, app).value, s = state.site;
        ['heroKicker', 'heroTitle', 'heroText', 'email', 'phone'].forEach(k => s[k] = v(k));
        s.heroImage = v('cover');
        s.stats = s.stats.map((st, i) => ({ n: +v('sn' + i) || 0, s: v('ss' + i), l: v('sl' + i) }));
        if (save()) toast('Page d’accueil mise à jour');
      });
      on('media-up', 'change', async e => { for (const f of e.target.files) state.media.unshift(await fileToDataURL(f)); save(); route(); toast('Images ajoutées'); });
      on('media-del', 'click', e => { state.media.splice(+e.currentTarget.dataset.i, 1); save(); route(); });
    }
  };

  const ADMIN_CSS = `
  #ix-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,40px);opacity:0;background:#111;color:#fff;padding:12px 20px;border-radius:999px;font:500 14px/1.2 var(--font-body);z-index:999;transition:.3s;pointer-events:none}
  #ix-toast.show{opacity:1;transform:translate(-50%,0)}#ix-toast.err{background:#c62828}
  .ad{display:grid;grid-template-columns:250px 1fr;min-height:100vh;background:var(--ad-bg,#f4f6f5);font-family:var(--font-body);color:#1d2421}
  .ad *{box-sizing:border-box}
  .ad-side{background:var(--ad-side,#0d2b20);color:#dfe9e4;padding:22px 16px;display:flex;flex-direction:column;gap:22px;position:sticky;top:0;height:100vh}
  .ad-brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700}
  .ad-brand img{height:34px;background:#fff;border-radius:8px;padding:3px 6px}
  .ad-side nav{display:flex;flex-direction:column;gap:4px}
  .ad-side nav a{color:inherit;text-decoration:none;padding:10px 12px;border-radius:10px;display:flex;gap:10px;align-items:center;font-size:14px;opacity:.8}
  .ad-side nav a i{font-style:normal;width:20px;text-align:center}
  .ad-side nav a:hover{background:rgba(255,255,255,.07);opacity:1}.ad-side nav a.on{background:var(--brand);color:#fff;opacity:1}
  .ad-side-foot{margin-top:auto;display:flex;flex-direction:column;gap:6px}
  .ad-side-foot a,.ad-side-foot button{background:none;border:0;color:#9fb8ad;text-align:left;font:13px var(--font-body);cursor:pointer;padding:6px 12px;text-decoration:none}
  .ad-side-foot a:hover,.ad-side-foot button:hover{color:#fff}
  .ad-main{padding:28px 34px 60px;min-width:0}
  .ad-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:26px}
  .ad-kpis div{background:#fff;border-radius:14px;padding:16px 18px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
  .ad-kpis b{display:block;font:700 26px/1 var(--font-display);color:var(--brand-dark,#0d2b20)}.ad-kpis span{font-size:13px;color:#6b7772}
  .ad-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
  .ad-head h1{font:700 26px/1.1 var(--font-display);margin:0}
  .ad-btn{display:inline-flex;align-items:center;gap:6px;background:var(--brand);color:#fff;border:0;border-radius:10px;padding:10px 16px;font:600 14px var(--font-body);cursor:pointer;text-decoration:none}
  .ad-btn:hover{filter:brightness(1.07)}.ad-btn.ghost{background:#fff;color:#1d2421;box-shadow:inset 0 0 0 1px #d9e0dc}.ad-btn.sm{padding:7px 12px;font-size:13px}
  .ad-card{background:#fff;border-radius:16px;padding:18px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
  .ad-card h3{font:600 13px var(--font-body);text-transform:uppercase;letter-spacing:.06em;color:#6b7772;margin:4px 0 12px}
  .ad-table{width:100%;border-collapse:collapse}.ad-table th{text-align:left;font-size:12px;color:#6b7772;font-weight:600;padding:8px;border-bottom:1px solid #eef1ef}
  .ad-table td{padding:10px 8px;border-bottom:1px solid #eef1ef;vertical-align:middle}
  .ad-table img{width:72px;height:48px;object-fit:cover;border-radius:8px;display:block}
  .ad-t{font-weight:600;color:inherit;text-decoration:none;display:block}.ad-t:hover{color:var(--brand)}.ad-table small{color:#6b7772;font-size:12px}
  .ad-pill{border:0;border-radius:999px;padding:5px 11px;font:600 12px var(--font-body);cursor:pointer}
  .ad-pill.published{background:#e3f6e3;color:#1b7a1a}.ad-pill.draft{background:#fff3d6;color:#8a6100}
  .ad-act{white-space:nowrap;text-align:right}.ad-act a,.ad-act button{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:8px;border:0;background:#f2f5f3;color:#333;text-decoration:none;cursor:pointer;margin-left:4px;font-size:14px}
  .ad-act a:hover,.ad-act button:hover{background:#e2e9e5}
  .ad-edit{display:grid;grid-template-columns:1fr 320px;gap:18px;align-items:start}
  .ad-col{display:flex;flex-direction:column;gap:14px}
  .ad input,.ad textarea,.ad select{width:100%;border:1px solid #d9e0dc;border-radius:10px;padding:10px 12px;font:14px var(--font-body);background:#fff;color:inherit}
  .ad input:focus,.ad textarea:focus,.ad select:focus,.ad-rte:focus{outline:2px solid var(--brand);outline-offset:-1px;border-color:transparent}
  .ad label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#4a5550;margin-bottom:10px}
  .ad label.ad-check{flex-direction:row;align-items:center;font-weight:500}.ad label.ad-check input{width:auto}
  .ad-title{font:700 24px var(--font-display)!important;border:0!important;padding:4px 0!important}
  .ad-tools{display:flex;flex-wrap:wrap;gap:4px;border:1px solid #d9e0dc;border-radius:10px 10px 0 0;padding:6px;background:#fafbfa;margin-bottom:-14px}
  .ad-tools button,.ad-tool-file{border:0;background:none;padding:6px 10px;border-radius:7px;cursor:pointer;font:600 13px var(--font-body);color:#333;margin:0!important;flex-direction:row!important}
  .ad-tools button:hover,.ad-tool-file:hover{background:#e9eeeb}
  .ad-rte{min-height:340px;border:1px solid #d9e0dc;border-radius:0 0 10px 10px;padding:16px 18px;line-height:1.7;font-size:16px}
  .ad-rte h2{font:700 22px var(--font-display);margin:18px 0 6px}.ad-rte img{max-width:100%;border-radius:10px}
  .ad-rte blockquote{border-left:3px solid var(--brand);margin:12px 0;padding-left:14px;color:#555}
  .ad-cover{aspect-ratio:16/10;border-radius:12px;background:#eee center/cover;margin-bottom:10px}.ad-cover.tall{aspect-ratio:4/3}
  .ad-row{display:flex;gap:8px}.ad-row label{margin:0}
  .ad-picker{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px;max-height:260px;overflow:auto}
  .ad-picker img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;cursor:pointer}.ad-picker img:hover{outline:3px solid var(--brand)}
  .ad-stats{display:grid;gap:8px;margin-bottom:10px}.ad-stats div{display:grid;grid-template-columns:90px 80px 1fr;gap:8px}
  .ad-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
  .ad-grid figure{margin:0;position:relative}.ad-grid img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;display:block}
  .ad-grid figcaption{font-size:11px;color:#6b7772;margin-top:4px}
  .ad-grid button{position:absolute;top:6px;right:6px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;cursor:pointer}
  .ad-muted{color:#6b7772;font-size:14px;margin-top:0}
  .ad-login{min-height:100vh;display:grid;place-items:center;background:var(--ad-side,#0d2b20);font-family:var(--font-body);padding:20px}
  .ad-login form{background:#fff;border-radius:20px;padding:34px;width:min(400px,100%);display:flex;flex-direction:column;gap:12px}
  .ad-login img{height:52px;align-self:flex-start}.ad-login h1{font:700 24px var(--font-display);margin:6px 0 0}
  .ad-login p{font-size:13px;color:#6b7772;margin:0 0 6px;line-height:1.5}
  .ad-login label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}
  .ad-login input{border:1px solid #d9e0dc;border-radius:10px;padding:11px 12px;font:14px var(--font-body)}
  .ad-login .ad-btn{justify-content:center;padding:12px}.ad-login a{font-size:13px;color:#6b7772;text-align:center}
  .ix-switch{position:fixed;right:16px;bottom:16px;z-index:90;display:flex;gap:6px;background:rgba(17,17,17,.85);backdrop-filter:blur(8px);padding:6px;border-radius:999px;font:600 12px/1 system-ui,sans-serif}
  .ix-switch a{color:#fff;text-decoration:none;padding:8px 12px;border-radius:999px;opacity:.75}.ix-switch a:hover{opacity:1}.ix-switch a.on{background:#fff;color:#111;opacity:1}
  @media(max-width:860px){.ad{grid-template-columns:1fr}.ad-side{position:static;height:auto}.ad-side nav{flex-direction:row;flex-wrap:wrap}.ad-edit{grid-template-columns:1fr}.ad-kpis{grid-template-columns:repeat(2,1fr)}.ad-main{padding:20px}}
  `;

  function boot() {
    const st = document.createElement('style'); st.textContent = ADMIN_CSS; document.head.appendChild(st);
    const sw = document.createElement('div'); sw.className = 'ix-switch';
    const cur = (location.pathname.split('/').pop() || '');
    sw.innerHTML = [['index.html', '⌂ Toutes'], ['p1-editorial.html', '1 · Éditorial'], ['p2-data.html', '2 · Data'], ['p3-communaute.html', '3 · Communauté'], ['#/admin', '⚙ Admin']]
      .map(([h, l]) => `<a href="${h}" class="${cur === h ? 'on' : ''}">${l}</a>`).join('');
    document.body.appendChild(sw);
    window.addEventListener('hashchange', route);
    window.addEventListener('storage', e => { if (e.key === KEY) { state = load(); route(); } });
    route();
  }

  window.IX = { IMG, CATS, esc, fdate, readTime, boot, get state() { return state; } };
})();
