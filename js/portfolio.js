/* ============================================
   Portafolio — Datos y renderizado
   EDITA EL ARRAY "PROJECTS" CON TUS DATOS REALES
   ============================================ */

const PROJECTS = [
  {
    id: 1,
    title: "[Título del proyecto 1]",
    title_en: "[Project 1 title]",
    type: "audio",                 // audio | video | live | photo
    typeLabel: "Mezcla musical",
    typeLabel_en: "Music mixing",
    client: "[Cliente / Artista]",
    year: "2024",
    description: "[Descripción breve del proyecto — 1 o 2 líneas.]",
    description_en: "[Brief project description — 1-2 lines.]",
    image: "assets/images/project-01.jpg",
    soundcloud: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/TU_TRACK_ID&color=%233d6a94&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false",
    link: "#",
    featured: true
  },
  {
    id: 2,
    title: "[Título del proyecto 2]",
    title_en: "[Project 2 title]",
    type: "video",
    typeLabel: "Post-producción de audio",
    typeLabel_en: "Audio post-production",
    client: "[Cliente]",
    year: "2024",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-02.jpg",
    soundcloud: "",
    link: "#",
    featured: true
  },
  {
    id: 3,
    title: "[Título del proyecto 3]",
    title_en: "[Project 3 title]",
    type: "live",
    typeLabel: "Sonido en vivo · FOH",
    typeLabel_en: "Live sound · FOH",
    client: "[Cliente]",
    year: "2023",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-03.jpg",
    soundcloud: "",
    link: "#",
    featured: true
  },
  {
    id: 4,
    title: "[Título del proyecto 4]",
    title_en: "[Project 4 title]",
    type: "audio",
    typeLabel: "Mastering",
    typeLabel_en: "Mastering",
    client: "[Cliente]",
    year: "2023",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-04.jpg",
    soundcloud: "",
    link: "#",
    featured: false
  },
  {
    id: 5,
    title: "[Título del proyecto 5]",
    title_en: "[Project 5 title]",
    type: "video",
    typeLabel: "Diseño sonoro",
    typeLabel_en: "Sound design",
    client: "[Cliente]",
    year: "2023",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-05.jpg",
    soundcloud: "",
    link: "#",
    featured: false
  },
  {
    id: 6,
    title: "[Título del proyecto 6]",
    title_en: "[Project 6 title]",
    type: "photo",
    typeLabel: "Fotografía",
    typeLabel_en: "Photography",
    client: "[Cliente]",
    year: "2022",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-06.jpg",
    soundcloud: "",
    link: "#",
    featured: false
  },
  {
    id: 7,
    title: "[Título del proyecto 7]",
    title_en: "[Project 7 title]",
    type: "audio",
    typeLabel: "Grabación",
    typeLabel_en: "Recording",
    client: "[Cliente]",
    year: "2022",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-07.jpg",
    soundcloud: "",
    link: "#",
    featured: false
  },
  {
    id: 8,
    title: "[Título del proyecto 8]",
    title_en: "[Project 8 title]",
    type: "video",
    typeLabel: "Edición de video",
    typeLabel_en: "Video editing",
    client: "[Cliente]",
    year: "2022",
    description: "[Descripción breve del proyecto.]",
    description_en: "[Brief project description.]",
    image: "assets/images/project-08.jpg",
    soundcloud: "",
    link: "#",
    featured: false
  }
];

/* ---------- Render grid completo ---------- */
function renderProjects(filter = 'all') {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  const lang = localStorage.getItem('lang') || 'es';
  const list = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.type === filter);

  grid.innerHTML = list.map(p => {
    const title = lang === 'en' ? p.title_en : p.title;
    const typeLabel = lang === 'en' ? p.typeLabel_en : p.typeLabel;
    const desc = lang === 'en' ? p.description_en : p.description;

    const embed = p.soundcloud
      ? `<div class="project-card__embed">
           <iframe height="140" scrolling="no" frameborder="no" allow="autoplay"
             src="${p.soundcloud}"></iframe>
         </div>`
      : '';

    return `
      <article class="project-card" data-type="${p.type}">
        <div class="project-card__media">
          <img src="${p.image}" alt="${title}" loading="lazy">
        </div>
        <div class="project-card__body">
          <span class="project-card__type">${typeLabel}</span>
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__client">${p.client}</p>
          <p class="project-card__desc">${desc}</p>
          <span class="project-card__year">${p.year}</span>
        </div>
        ${embed}
      </article>
    `;
  }).join('');

  // Re-attach reveal
  grid.querySelectorAll('.project-card').forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ---------- Render destacados (index) ---------- */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  const lang = localStorage.getItem('lang') || 'es';
  const featured = PROJECTS.filter(p => p.featured).slice(0, 3);

  grid.innerHTML = featured.map(p => {
    const title = lang === 'en' ? p.title_en : p.title;
    const typeLabel = lang === 'en' ? p.typeLabel_en : p.typeLabel;
    const desc = lang === 'en' ? p.description_en : p.description;
    return `
      <article class="project-card">
        <div class="project-card__media">
          <img src="${p.image}" alt="${title}" loading="lazy">
        </div>
        <div class="project-card__body">
          <span class="project-card__type">${typeLabel}</span>
          <h3 class="project-card__title">${title}</h3>
          <p class="project-card__client">${p.client}</p>
          <p class="project-card__desc">${desc}</p>
          <span class="project-card__year">${p.year}</span>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.project-card').forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ---------- Exponer al global (para i18n toggle) ---------- */
window.renderProjects = renderProjects;
window.renderFeatured = renderFeatured;

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderFeatured();

  // Filtros
  const filters = document.getElementById('filters');
  if (filters) {
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  }
});
