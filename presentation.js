/* ==========================================================================
   LostLink — 25-Slide Interactive Presentation Viewer
   ========================================================================== */

const SLIDES = [
  {
    num: 1,
    short: 'Title & Overview',
    theme: 'dark',
    layout: 'split',
    eyebrow: 'DTSC-870 FINAL PROJECT',
    title: 'Lost things. Linked people.',
    bullets: [
      'A multimodal system that fuses text, image, place, time, and hardware clues to reunite owners with finders.',
      '<strong>Team Members:</strong> Sri Varshini Priya Bitla, Keerthi Kapavarapu',
      '<strong>Advisor:</strong> Dr. Wenjia Li · Fall 2026 · 12/17/2026'
    ],
    image: 'assets/screens/01_welcome.png',
    imageAlt: 'LostLink Welcome Screen'
  },
  {
    num: 2,
    short: 'The Problem',
    theme: 'light',
    layout: 'text',
    eyebrow: 'THE PROBLEM',
    title: 'Lost-and-found breaks down when two people describe one item differently',
    bullets: [
      '<strong>Vocabulary mismatch:</strong> An owner reports a “navy blue backpack with a red keychain on the front zipper” while a finder logs a “dark blue school bag with a small red attachment.” Keyword search misses it.',
      '<strong>Single-modality fragility:</strong> Photos are often missing or ambiguous; text alone cannot separate common everyday items.',
      '<strong>Ignored transit context:</strong> An item lost on a moving train can surface stops away hours later, while boards treat location and time as rigid filters.'
    ]
  },
  {
    num: 3,
    short: 'Our Approach',
    theme: 'image',
    layout: 'image',
    image: 'assets/slides/slide03_approach.png',
    imageAlt: 'LostLink ranks matches by weighing five kinds of evidence'
  },
  {
    num: 4,
    short: 'Similar Apps (Community)',
    theme: 'light',
    layout: 'text',
    eyebrow: 'SIMILAR APPS',
    title: 'Community apps rely on manual search',
    bullets: [
      '<strong>I Lost It:</strong> Map-based reports with photos &amp; GPS — no AI matching, image analysis, semantic text, or time-based scoring.',
      '<strong>Foundrop:</strong> Pre-registers valuables by serial number — weak for everyday anonymous objects without serial numbers.',
      '<strong>FindIt AI:</strong> Generates item descriptions from admin photos — only admins post found items and search remains keyword-heavy.',
      '<strong>AI Lost &amp; Found:</strong> Managed lost-property workflow — no public documentation or research benchmark on how similarity is scored.'
    ]
  },
  {
    num: 5,
    short: 'Similar Apps (Business)',
    theme: 'light',
    layout: 'text',
    eyebrow: 'SIMILAR APPS',
    title: 'Business platforms match items, not commuters',
    bullets: [
      '<strong>ReclaimHub:</strong> Cloud lost-property desk software with auto-suggested matches — organization-focused with no published modality benchmark.',
      '<strong>Lost &amp; Found App:</strong> Image recognition for hospitality, aviation, and transit — commercial focus with no open multimodal comparison.',
      '<strong>Traista:</strong> Enterprise AI matching for hotels, airlines, and venues — focused on organizational operations rather than open commuter networks.'
    ]
  },
  {
    num: 6,
    short: 'Context Diagram',
    theme: 'image',
    layout: 'image',
    image: 'assets/slides/slide06_context.png',
    imageAlt: 'LostLink System Context Diagram'
  },
  {
    num: 7,
    short: 'Data Flow Diagram',
    theme: 'image',
    layout: 'image',
    image: 'assets/slides/slide07_dfd.png',
    imageAlt: 'LostLink Data Flow Diagram'
  },
  {
    num: 8,
    short: 'Use Case Diagram',
    theme: 'light',
    layout: 'text',
    eyebrow: 'USE CASE DIAGRAM',
    title: 'Three roles, five groups of actions',
    bullets: [
      '<strong>01 / Authentication:</strong> Register, Login, and Logout via OAuth2 + JWT.',
      '<strong>02 / Lost Report Management:</strong> Submit lost item (upload photo, description, location, date/time), edit, delete, and view reports.',
      '<strong>03 / Found Report Management:</strong> Submit found item with location and attributes, edit, delete, and manage custody listings.',
      '<strong>04 / Matching:</strong> Find matching items, receive notifications, inspect match details &amp; explanations, confirm or reject matches.',
      '<strong>05 / Administration:</strong> Manage users/reports, review flagged listings, view dashboard, and resolve disputes.'
    ]
  },
  {
    num: 9,
    short: 'UML Sequence Diagram',
    theme: 'light',
    layout: 'text',
    eyebrow: 'UML SEQUENCE DIAGRAM · AI MATCHING PIPELINE',
    title: 'How one lost report becomes a ranked list of matches',
    bullets: [
      '<strong>1. Submit Report:</strong> Lost User submits photo, description, and location from React Native to FastAPI.',
      '<strong>2. Persist &amp; Encode:</strong> FastAPI stores the report in SQL and generates image (CLIP / 136-D) and text (Sentence-BERT / TF-IDF) embeddings.',
      '<strong>3. Retrieve &amp; Score:</strong> Candidate items of the opposite status are retrieved and scored across all 5 context-aware signals.',
      '<strong>4. Return Ranked List:</strong> Scored matches are persisted and returned to the mobile app with human-readable explanations.'
    ]
  },
  {
    num: 10,
    short: 'Market Gap',
    theme: 'light',
    layout: 'text',
    eyebrow: 'GAP WITHIN THE MARKET',
    title: 'Where existing platforms fall short',
    bullets: [
      '<strong>Hardware trackers:</strong> Require a pre-attached Bluetooth tag and battery → <em>LostLink works for any untagged item.</em>',
      '<strong>Venue portals:</strong> Closed B2B silos with manual staff review → <em>LostLink offers open commuter and community AI ranking.</em>',
      '<strong>Civic &amp; transit boards:</strong> Keyword-only search with no visual AI → <em>LostLink combines multimodal ML, transit corridors, and live radar map.</em>'
    ]
  },
  {
    num: 11,
    short: 'System Workflow',
    theme: 'dark',
    layout: 'text',
    eyebrow: 'SYSTEM WORKFLOW',
    title: 'Five steps from loss to safe return',
    bullets: [
      '<strong>1. Report:</strong> Submit lost or found report via the guided wizard with photo, specs, and GPS or transit route.',
      '<strong>2. Extract:</strong> Compute text, image, spatial/route, time, and hardware signals.',
      '<strong>3. Fuse:</strong> Deployed Random Forest scores every candidate pair against up to 500 opposite-status listings.',
      '<strong>4. Explain:</strong> Ranked match cards break down exactly why two reports matched.',
      '<strong>5. Claim:</strong> Contact info and verification notes stay masked to third parties until verified.'
    ]
  },
  {
    num: 12,
    short: 'Tech Stack',
    theme: 'dark',
    layout: 'text',
    eyebrow: 'TECH STACK',
    title: 'Built on open-source tools from phone to model',
    bullets: [
      '<strong>Mobile app:</strong> React Native, Expo, expo-image-picker, expo-location',
      '<strong>Backend:</strong> Python, FastAPI, SQLAlchemy, OAuth2 with JWT, Argon2 hashing, NYC Open Data Socrata API',
      '<strong>Database:</strong> SQLite for the MVP, ready for PostgreSQL',
      '<strong>Machine learning:</strong> Sentence-Transformers, CLIP, scikit-learn (TF-IDF, RandomForest, GradientBoosting, LogisticRegression), NumPy, SciPy, joblib',
      '<strong>Tools &amp; testing:</strong> GitHub, PyCharm, FastAPI TestClient'
    ]
  },
  {
    num: 13,
    short: 'Core App Screens',
    theme: 'light',
    layout: 'trio',
    eyebrow: 'HIGH-LEVEL DESIGN FEATURES',
    title: 'One app to report, browse, and get matched',
    trio: [
      { img: 'assets/screens/06_home_map.png', label: 'Radar Map — NYC pins & transit routes' },
      { img: 'assets/screens/08_explore_list.png', label: 'Explore Feed — Search & nearby filter' },
      { img: 'assets/screens/17_matches.png', label: 'Custody Matches — ML-ranked leads' }
    ]
  },
  {
    num: 14,
    short: 'Guided Reporting Wizard',
    theme: 'light',
    layout: 'trio',
    eyebrow: 'GUIDED REPORTING',
    title: 'Quick steps capture every clue',
    trio: [
      { img: 'assets/screens/11_report_category.png', label: 'Pick item category' },
      { img: 'assets/screens/12_report_specs.png', label: 'Color, brand, serial & marks' },
      { img: 'assets/screens/15_report_transit_route.png', label: 'Place or MTA transit route' }
    ]
  },
  {
    num: 15,
    short: 'Urban Design Features',
    theme: 'dark',
    layout: 'split',
    eyebrow: 'DESIGN FEATURES',
    title: 'Built for how things really get lost in a city',
    bullets: [
      '<strong>Transit corridor matching:</strong> Shared subway or bus lines boost location scores even when GPS pins are stations apart.',
      '<strong>Serial suffix check:</strong> A matching partial serial lifts confidence up to 0.99; a conflicting one halves the score.',
      '<strong>Explainable match cards:</strong> Displays text, image, location, time, and hardware sub-scores plus distance and time gap.',
      '<strong>Privacy-first claims:</strong> Claim notes and contact info stay hidden from everyone except owner and claimant.'
    ],
    image: 'assets/screens/18_match_compare.png',
    imageAlt: 'LostLink Compare Items Screen'
  },
  {
    num: 16,
    short: 'Datasets & Setup',
    theme: 'image',
    layout: 'image',
    image: 'assets/slides/slide16_datasets.png',
    imageAlt: 'Two datasets power LostLink: NYC Open Data 311 and Paired Evaluation Dataset'
  },
  {
    num: 17,
    short: 'F1 Results Chart',
    theme: 'light',
    layout: 'split',
    eyebrow: 'RESULTS · BEST MODEL: GRADIENT BOOSTING',
    title: 'Fusing every signal lifts F1 from 0.26 to 0.98',
    bullets: [
      '<strong>0.980 F1-Score</strong> on 576 held-out test pairs (vs. 0.255 image-only and 0.632 subword text-only).',
      '<strong>1.000 Top-1 Accuracy:</strong> The true match ranked #1 on 24 out of 24 held-out test queries.',
      '<strong>1.000 Mean Reciprocal Rank (MRR):</strong> Perfect ranking across all four multimodal fusion models (C1–C4).'
    ],
    image: 'assets/slides/slide17_f1_chart.png',
    imageAlt: 'F1 score comparison across 10 models on held-out test pairs'
  },
  {
    num: 18,
    short: 'Quantitative Analysis',
    theme: 'image',
    layout: 'image',
    image: 'assets/slides/slide18_stats_table.png',
    imageAlt: 'Quantitative Data Analysis and Hypothesis Testing Table'
  },
  {
    num: 19,
    short: 'Matching Engine Scoring',
    theme: 'light',
    layout: 'text',
    eyebrow: 'MATCHING ENGINE',
    title: 'Every signal becomes a score between 0 and 1',
    bullets: [
      '<strong>Text:</strong> Sentence-BERT (MiniLM-L6-v2) cosine similarity · fallback: unigram/bigram TF-IDF.',
      '<strong>Image:</strong> CLIP ViT-B/32 (224×224) · fallback: 136-D RGB/HSV histogram, 4×4 color grid, and gradient grid.',
      '<strong>Location:</strong> Haversine decay exp(-d / 5 km) · shared transit corridor boost: max(score, 0.80) + 0.12.',
      '<strong>Time:</strong> Exponential decay exp(-Δt / 7 days) over UTC-normalized timestamps.',
      '<strong>Hardware &amp; Fusion:</strong> Random Forest scores a 7-feature vector; exact serial lifts up to 0.99 while conflicts apply ×0.5.'
    ]
  },
  {
    num: 20,
    short: 'Live App Demo',
    theme: 'dark',
    layout: 'split',
    eyebrow: 'LIVE DEMONSTRATION',
    title: 'End-to-end live app walkthrough',
    bullets: [
      'Browse all 40+ geocoded NYC 311 lost &amp; found items on the live Radar Map and Explore Feed.',
      'Submit a new report with photo upload, hardware serial suffix, or MTA transit corridor.',
      'Inspect instant multimodal AI matches, score breakdowns, and privacy-preserving claim submission.',
      '<em>Download the .pptx file above to view the embedded demo recording on Slide 20.</em>'
    ],
    image: 'assets/screens/06_home_map.png',
    imageAlt: 'LostLink Live Demo Map Screen'
  },
  {
    num: 21,
    short: 'Project Timeline (Gantt)',
    theme: 'light',
    layout: 'text',
    eyebrow: 'PROJECT TIMELINE · SEP – DEC',
    title: '8-phase capstone development schedule',
    bullets: [
      '<strong>Phases 1–2 (Sep–Oct):</strong> Competitive research, requirement finalization, Context/DFD/Use-Case/UML diagrams.',
      '<strong>Phases 3–4 (Oct–Nov):</strong> React Native &amp; Expo screens, form validation, FastAPI routes, SQLAlchemy database.',
      '<strong>Phases 5–6 (Oct–Dec):</strong> Multimodal AI matching engine, ablation testing, NYC map &amp; location integration.',
      '<strong>Phases 7–8 (Nov–Dec):</strong> Unified full-stack integration, automated testing, final report, and capstone demo.'
    ]
  },
  {
    num: 22,
    short: 'Team Contributions',
    theme: 'light',
    layout: 'text',
    eyebrow: 'TEAM CONTRIBUTIONS',
    title: 'Two people, one end-to-end system',
    bullets: [
      '<strong>Keerthi Kapavarapu:</strong> Mobile app in React Native and Expo · Map, Explore, Matches, and Report Wizard screens · UI design and app testing.',
      '<strong>Sri Varshini Priya Bitla:</strong> Multimodal matching engine and fusion models · Benchmark dataset and evaluation pipeline · Ablation and statistical tests.',
      '<strong>Together:</strong> FastAPI backend, system design and diagrams, final proposal/report, and presentation.'
    ]
  },
  {
    num: 23,
    short: 'Conclusion & Future Work',
    theme: 'dark',
    layout: 'text',
    eyebrow: 'CONCLUSION',
    title: 'Multimodal fusion works. Real-world scale is next.',
    bullets: [
      '<strong>Fusion beats any single signal:</strong> F1 rose from 0.255 (image-only) to 0.980 with all signals combined, running live in the LostLink API.',
      '<strong>Place and time matter most:</strong> Spatiotemporal evidence drove the largest accuracy gains.',
      '<strong>Future enhancements:</strong> Fine-tune SBERT/CLIP on real crowdsourced photos, scale with PostgreSQL + pgvector/FAISS, Expo push corridor alerts, live GTFS tiles, encrypted in-app chat, and human-in-the-loop retraining.'
    ]
  },
  {
    num: 24,
    short: 'References',
    theme: 'dark',
    layout: 'text',
    eyebrow: 'REFERENCES',
    title: 'Academic & software citations',
    bullets: [
      '<strong>FastAPI (2024)</strong> · High-performance Python API framework.',
      '<strong>NYC Open Data (2026)</strong> · 311 Service Requests 2020–Present (Dataset ID: erm2-nwe9).',
      '<strong>Radford et al. (2021, ICML)</strong> · CLIP: Learning transferable visual models from natural language supervision.',
      '<strong>Reimers &amp; Gurevych (2019, EMNLP)</strong> · Sentence-BERT Siamese embeddings · <strong>Jia et al. (2021, ICML)</strong> · ALIGN.',
      '<strong>Pedregosa et al. (2011, JMLR)</strong> · Scikit-learn · <strong>Salton &amp; Buckley (1988)</strong> · TF-IDF · <strong>Sinnott (1984)</strong> · Haversine.'
    ]
  },
  {
    num: 25,
    short: 'Thank You',
    theme: 'dark',
    layout: 'text',
    eyebrow: 'LOSTLINK · DTSC-870',
    title: 'Thank you — Questions about LostLink?',
    bullets: [
      '<strong>Presenters:</strong> Sri Varshini Priya Bitla &amp; Keerthi Kapavarapu',
      '<strong>Advisor:</strong> Dr. Wenjia Li · Fall 2026',
      '<strong>Repository:</strong> github.com/varshinibitla/LostLink'
    ]
  }
];

let currentSlide = 0;

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initViewerModes();
  renderSlide();
  bindSlideControls();
});

function initMobileNav() {
  const btn = document.getElementById('mobileMenuBtn');
  const links = document.getElementById('navLinks');
  if (btn && links) {
    btn.addEventListener('click', () => links.classList.toggle('open'));
  }
}

function initViewerModes() {
  const isPublicHttps =
    window.location.protocol === 'https:' &&
    !['localhost', '127.0.0.1'].includes(window.location.hostname);

  const officeToggle = document.getElementById('officeModeBtn');
  const deckToggle = document.getElementById('deckModeBtn');
  const officeWrap = document.getElementById('officeViewerWrap');
  const deckWrap = document.getElementById('deckViewerWrap');
  const officeFrame = document.getElementById('officeFrame');

  if (isPublicHttps && officeToggle && officeFrame) {
    const pptxUrl = new URL('assets/docs/LostLink_Presentation.pptx', window.location.href).href;
    officeFrame.src = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(pptxUrl)}`;
    officeToggle.style.display = 'inline-flex';

    // Default to Live Office PowerPoint Embed when deployed publicly on HTTPS (e.g., GitHub Pages)
    officeWrap.style.display = 'block';
    deckWrap.style.display = 'none';
    officeToggle.classList.add('active');
    deckToggle.classList.remove('active');
  }

  officeToggle?.addEventListener('click', () => {
    officeWrap.style.display = 'block';
    deckWrap.style.display = 'none';
    officeToggle.classList.add('active');
    deckToggle.classList.remove('active');
  });

  deckToggle?.addEventListener('click', () => {
    officeWrap.style.display = 'none';
    deckWrap.style.display = 'block';
    deckToggle.classList.add('active');
    officeToggle.classList.remove('active');
  });
}

function bindSlideControls() {
  document.getElementById('prevSlideBtn')?.addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('nextSlideBtn')?.addEventListener('click', () => goToSlide(currentSlide + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });
}

function goToSlide(idx) {
  currentSlide = (idx + SLIDES.length) % SLIDES.length;
  renderSlide();
}

function renderSlide() {
  const slide = SLIDES[currentSlide];
  const canvas = document.getElementById('slideCanvas');
  const counter = document.getElementById('slideCounter');
  const label = document.getElementById('slideCurrentLabel');

  counter.textContent = `${slide.num} / ${SLIDES.length}`;
  label.textContent = `Slide ${slide.num}: ${slide.short}`;

  canvas.className = `slide-canvas theme-${slide.theme}`;

  if (slide.layout === 'image') {
    canvas.innerHTML = `<img class="slide-full-img" src="${slide.image}" alt="${slide.imageAlt}" />`;
  } else if (slide.layout === 'split') {
    const items = slide.bullets.map((b) => `<li>${b}</li>`).join('');
    canvas.innerHTML = `
      <div class="slide-inner">
        <div class="slide-split">
          <div>
            <div class="slide-eyebrow">${slide.eyebrow}</div>
            <h2 class="slide-title">${slide.title}</h2>
            <div class="slide-body"><ul class="slide-bullets">${items}</ul></div>
          </div>
          <div class="slide-media-frame">
            <img src="${slide.image}" alt="${slide.imageAlt}" />
          </div>
        </div>
      </div>
    `;
  } else if (slide.layout === 'trio') {
    const cards = slide.trio
      .map(
        (t) => `
      <div class="slide-trio-item">
        <img src="${t.img}" alt="${t.label}" />
        <span>${t.label}</span>
      </div>
    `
      )
      .join('');
    canvas.innerHTML = `
      <div class="slide-inner">
        <div class="slide-eyebrow">${slide.eyebrow}</div>
        <h2 class="slide-title">${slide.title}</h2>
        <div class="slide-trio">${cards}</div>
      </div>
    `;
  } else {
    const items = slide.bullets.map((b) => `<li>${b}</li>`).join('');
    canvas.innerHTML = `
      <div class="slide-inner">
        <div class="slide-eyebrow">${slide.eyebrow}</div>
        <h2 class="slide-title">${slide.title}</h2>
        <div class="slide-body"><ul class="slide-bullets">${items}</ul></div>
      </div>
    `;
  }
}
