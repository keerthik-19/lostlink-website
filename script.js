/* ==========================================================================
   LostLink Showcase — Curated Interactive Gallery
   ========================================================================== */

const APP_SCREENS = [
  {
    flow: 'Onboarding',
    title: 'Welcome Screen',
    file: 'assets/screens/01_welcome.png',
    description: 'Clean forest-green onboarding introducing LostLink’s radar identity and account sign-up flow.'
  },
  {
    flow: 'Authentication',
    title: 'Create Account',
    file: 'assets/screens/02_signup.png',
    description: 'Secure account creation with mandatory fields, 10+ character password rules, and NYC borough context.'
  },
  {
    flow: 'Discovery Map',
    title: 'Live NYC Radar Map',
    file: 'assets/screens/06_home_map.png',
    description: 'Interactive map displaying 42 live NYC 311 lost & found pins with zoom controls and quick claim cards.'
  },
  {
    flow: 'Browse & Search',
    title: 'Explore Feed',
    file: 'assets/screens/08_explore_list.png',
    description: 'Searchable feed of active reports with Lost/Found/Nearby filters, category icons, and walking distances.'
  },
  {
    flow: 'Reporting',
    title: 'Item Specifications',
    file: 'assets/screens/12_report_specs.png',
    description: 'Structured report wizard capturing color, material, brand, serial suffix, and distinguishing marks.'
  },
  {
    flow: 'Transit Context',
    title: 'Transit Route Reporting',
    file: 'assets/screens/15_report_transit_route.png',
    description: 'Logs items lost along a subway or bus line between start and destination stops when exact location is unknown.'
  },
  {
    flow: 'AI Matching',
    title: 'Explainable Match Breakdown',
    file: 'assets/screens/18_match_compare.png',
    description: 'Side-by-side comparison showing visual, location, description, and time scores before initiating recovery.'
  },
  {
    flow: 'Account & Custody',
    title: 'Profile & Custody Desks',
    file: 'assets/screens/19_profile.png',
    description: 'Synced commuter profile with verified status, report history, privacy controls, and NYC custody hub contacts.'
  }
];

let activeIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initGallery();
  initLightbox();
  initScrollSpy();
});

function initMobileNav() {
  const btn = document.getElementById('mobileMenuBtn');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));
}

function initGallery() {
  const prevBtn = document.getElementById('prevScreenBtn');
  const nextBtn = document.getElementById('nextScreenBtn');

  prevBtn?.addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + APP_SCREENS.length) % APP_SCREENS.length;
    renderGallery();
  });

  nextBtn?.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % APP_SCREENS.length;
    renderGallery();
  });

  renderGallery();
}

function renderGallery() {
  const current = APP_SCREENS[activeIndex];
  document.getElementById('stagePhoneImg').src = current.file;
  document.getElementById('stagePhoneImg').alt = current.title;
  document.getElementById('stageFlowPill').textContent = current.flow;
  document.getElementById('stageTitle').textContent = current.title;
  document.getElementById('stageDesc').textContent = current.description;
  document.getElementById('screenCounter').textContent = `${activeIndex + 1} / ${APP_SCREENS.length}`;

  const grid = document.getElementById('thumbGrid');
  grid.innerHTML = '';

  APP_SCREENS.forEach((scr, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `thumb-item${idx === activeIndex ? ' active' : ''}`;
    btn.innerHTML = `
      <img src="${scr.file}" alt="${scr.title}" loading="lazy" />
      <span>${scr.title}</span>
    `;
    btn.addEventListener('click', () => {
      activeIndex = idx;
      renderGallery();
    });
    grid.appendChild(btn);
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const stageBezel = document.getElementById('stagePhoneBezel');

  const openLightbox = (src, caption) => {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
  };

  const closeLightbox = () => lightbox.classList.remove('open');

  stageBezel?.addEventListener('click', () => {
    const cur = APP_SCREENS[activeIndex];
    openLightbox(cur.file, `${cur.flow} — ${cur.title}`);
  });

  document.querySelectorAll('.hero-devices .device-card').forEach((card) => {
    card.style.cursor = 'zoom-in';
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (img) openLightbox(img.src, img.alt);
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener(
    'scroll',
    () => {
      const pos = window.scrollY + 120;
      sections.forEach((sec) => {
        if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
          const id = sec.getAttribute('id');
          navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
        }
      });
    },
    { passive: true }
  );
}
