// ═══════════════════════════════════════════════════════════════════
// Tao Liu — Personal Portfolio v5 · Editorial
// Photo wall · Lightbox · Custom cursor · Magnetic nav · Reveal
// ═══════════════════════════════════════════════════════════════════

// ── DOM refs ──
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const scrollProgress = document.getElementById('scroll-progress');

// ── Animation stack (GSAP + Lenis, mimics nhiyngo.com) ──
let lenis = null;
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ═══════════════════════════════════════════════════════════════════
// PHOTO WALL
// ═══════════════════════════════════════════════════════════════════
const PHOTOS = [
  'bag.jpg', 'baijiahu2.jpg', 'baijiahui1.jpg', 'ball.jpg', 'banana.jpg',
  'bird.png', 'bird_nest.jpg', 'bird_nest2.jpg', 'bird_nest3.jpg', 'blue_sky.png',
  'body.png', 'cat.jpg', 'cha.jpg', 'city.png', 'cycle.jpg', 'face.jpg', 'flower.png',
  'flower2.png', 'fly.jpg', 'gray.jpg', 'haibian.jpg', 'haibian2.jpg', 'header.jpg',
  'index.jpg', 'jimei.jpg', 'kaka.jpg', 'lake.jpg', 'lach.jpg', 'lanch.jpg',
  'map1.jpg', 'maybe.png', 'me3.jpg', 'me5.jpg', 'mi.jpg', 'name.jpg', 'painone.png',
  'paintwo.png', 'pay.png', 'qied.jpg', 'road.jpg', 'school.jpg', 'seahi.jpg',
  'selfziji.jpg', 'selfziji1.jpg', 'shanghai.jpg', 'shanghai2.jpg', 'shanghai3.jpg',
  'shubiao.jpg', 'sub.jpg', 'sub6.jpg', 'sub8.jpg', 'subway.png', 'supermarket.jpg',
  'ted.jpg', 'thisme.jpg', 'tiananmen.png', 'train.jpg', 'tree.png', 'way.jpg',
  'way2.jpg', '杯子.jpg', '红鞋.jpg', '茶杯头.webp'
];

const PHOTO_BASE = './mark/docs/jpg/';
function photoSrc(name) { return PHOTO_BASE + encodeURI(name); }
function photoLabel(name) {
  return name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
}

function buildPhotoWall() {
  const wall = document.getElementById('photowall');
  if (!wall) return;

  const items = PHOTOS.map((name, i) => {
    const item = document.createElement('figure');
    item.className = 'photo-item reveal';
    item.setAttribute('role', 'button');
    item.tabIndex = 0;
    item.dataset.index = i;

    const img = document.createElement('img');
    img.src = photoSrc(name);
    img.alt = photoLabel(name);
    img.loading = 'lazy';
    img.decoding = 'async';

    const cap = document.createElement('figcaption');
    cap.className = 'photo-cap';
    cap.innerHTML = '<span>' + photoLabel(name) + '</span><i>' + String(i + 1).padStart(2, '0') + '</i>';

    item.appendChild(img);
    item.appendChild(cap);
    wall.appendChild(item);
    return item;
  });

  // open lightbox on click / keyboard
  items.forEach(item => {
    item.addEventListener('click', () => openLightbox(Number(item.dataset.index)));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(Number(item.dataset.index)); }
    });
  });
}

// ═══════════════════════════════════════════════════════════════════
// LIGHTBOX
// ═══════════════════════════════════════════════════════════════════
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCount = document.getElementById('lightbox-count');
let currentIndex = 0;

function openLightbox(i) {
  currentIndex = i;
  renderLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (lenis) lenis.stop();
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lenis) lenis.start();
}
function renderLightbox() {
  const name = PHOTOS[currentIndex];
  lightboxImg.src = photoSrc(name);
  lightboxImg.alt = photoLabel(name);
  lightboxCount.textContent = (currentIndex + 1) + ' / ' + PHOTOS.length;
}
function stepLightbox(dir) {
  currentIndex = (currentIndex + dir + PHOTOS.length) % PHOTOS.length;
  renderLightbox();
}

if (lightbox) {
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
  document.getElementById('lightbox-next').addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

// ═══════════════════════════════════════════════════════════════════
// THOUGHTS (blog list)
// ═══════════════════════════════════════════════════════════════════
const ARTICLES = [
  { num: '01', doc: 'vilasr.md',   title: "The initial stage was filled with frustration and confusion", date: '2020–2021', desc: 'The early university years — settling in, military training, library duty, and finding my way into the lab.' },
  { num: '02', doc: 'vacalith.md', title: "I'm stuck in the same daily loop. Where's the happiness?", date: '2022–2024', desc: 'Later university years — lab life, job hunting, and the internship that led to Xiaomi.' },
  { num: '08', doc: 'begin.md',    title: 'Every story has to have a beginning', date: '2023–2024', desc: 'Leaving for Nanjing, finding a place to live, and the first taste of working life.' },
  { num: '03', doc: 'thought.md',  title: 'My thoughts have gradually changed', date: '2024–2025', desc: 'Learning to communicate and read people instead of second-guessing myself.' },
  { num: '06', doc: 'fun.md',      title: 'I dream of happiness like this', date: '2025-09-27', desc: 'Imagining what happiness could look like — and building this very site.' },
  { num: '09', doc: 'head.md',     title: 'Finally starting to use my head', date: '2025-10-13', desc: 'Keeping calm and talking things through when emotions run high.' },
  { num: '10', doc: 'heart.md',    title: 'Thoughts evolve alongside life experiences', date: '2025-12-09', desc: 'The small rituals of long train journeys and learning how to buy the right ticket.' },
  { num: '11', doc: 'movie.md',    title: 'My favorite movie', date: '2025-12-08', desc: 'The animated films that keep me imagining.' },
  { num: '07', doc: 'pm.md',       title: "I've become curious about project management", date: '2025-12-23', desc: 'Getting curious about project management.' },
  { num: '04', doc: 'self.md',     title: 'The time has come for me to finally introduce myself', date: '2025-12-31', desc: 'A short introduction, in my own words.' },
  { num: '05', doc: 'mind.md',     title: 'What is the true story, after all?', date: '2026-01-15', desc: 'On persistence, goals, and finding the things worth holding on to.' },
  { num: '12', doc: 'pain.md',     title: 'a painful story', date: '2026-01-26', desc: 'A scooter spill and the lesson that it pays to slow down.' },
  { num: '13', doc: 'amazing.md',  title: 'a totally crazy story', date: '2026-06-07', desc: 'An unexpected internal transfer to a new AI data-center team.' },
  { num: '14', doc: 'cool.md',     title: 'a draining storyline', date: '2026-06-27', desc: 'A last-minute, sleep-deprived trip to Beijing.' },
  { num: '15', doc: 'badday.md',   title: "I'm always thinking—I've got so many dreams I want to make real", date: '2026-07-08', desc: 'Anxiety, exhaustion, and the search for some balance.' },
  { num: '16', doc: 'move.md',     title: 'The most important thing right now', date: '2026-08-11', desc: 'Feeling lost, and what talking to seniors taught me.' },
  { num: '17', doc: 'life.md',     title: 'While the result is certainly important, the process is equally significant', date: '2026-09-13', desc: 'Emotions, old friends, and learning to take it slow.' },
  { num: '18', doc: 'different.md', title: 'This is a unique story', date: '2026-09-23', desc: 'A long self-reflection and a goodbye to a past version of myself.' },
  { num: '19', doc: 'ahaha.md',    title: "A different kind of feeling", date: '2026-12-03', desc: 'Nailing a big presentation and the feeling of finally being seen.' },
  // { num: '20', doc: 'kind.md',     title: "A different kind of feeling", date: '2026-12-10' },
];

function docUrl(doc) { return 'mark/mar.html?doc=' + doc; }

function renderThoughts() {
  const list = document.getElementById('thoughts-list');
  if (!list) return;

  ARTICLES.forEach(a => {
    const li = document.createElement('li');
    li.className = 'thought-row reveal';

    const num = document.createElement('span');
    num.className = 'thought-num';
    num.textContent = a.num;
    li.appendChild(num);

    const date = document.createElement('time');
    date.className = 'thought-date';
    date.textContent = a.date;
    li.appendChild(date);

    const body = document.createElement('div');
    body.className = 'thought-body';

    const title = document.createElement('h3');
    title.className = 'thought-title';
    const link = document.createElement('a');
    link.href = docUrl(a.doc);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = a.title;
    title.appendChild(link);
    body.appendChild(title);

    if (a.desc) {
      const desc = document.createElement('p');
      desc.className = 'thought-desc';
      desc.textContent = a.desc;
      body.appendChild(desc);
    }

    li.appendChild(body);

    const arrow = document.createElement('span');
    arrow.className = 'thought-arrow';
    arrow.textContent = '↗';
    li.appendChild(arrow);

    list.appendChild(li);
  });
}

// ═══════════════════════════════════════════════════════════════════
// CUSTOM CURSOR
// ═══════════════════════════════════════════════════════════════════
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
  });

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
    requestAnimationFrame(loop);
  }
  loop();

  const interactive = 'a, button, .photo-item, .nav-link';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactive)) ring.classList.add('is-hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactive)) ring.classList.remove('is-hover');
  });
  document.addEventListener('mouseleave', () => { ring.classList.add('is-hide'); });
  document.addEventListener('mouseenter', () => { ring.classList.remove('is-hide'); });
}

// ═══════════════════════════════════════════════════════════════════
// MAGNETIC NAV LINKS
// ═══════════════════════════════════════════════════════════════════
function initMagnetic() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mousemove', e => {
      const r = link.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.4;
      link.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    link.addEventListener('mouseleave', () => { link.style.transform = ''; });
  });
}

// ═══════════════════════════════════════════════════════════════════
// SPLIT TEXT + REVEAL ON SCROLL (mimics nhiyngo.com)
// ═══════════════════════════════════════════════════════════════════
function splitToChars(el) {
  const text = el.textContent.replace(/\s+/g, ' ').trim();
  el.setAttribute('aria-label', text);
  el.textContent = '';
  const mask = document.createElement('span');
  mask.className = 'char-mask';
  text.split('').forEach(ch => {
    const s = document.createElement('span');
    s.className = 'char';
    s.textContent = ch === ' ' ? ' ' : ch;
    mask.appendChild(s);
  });
  el.appendChild(mask);
  return mask.querySelectorAll('.char');
}

function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    return;
  }

  // Big section titles: character-by-character rise
  gsap.utils.toArray('.section-title').forEach(title => {
    const chars = splitToChars(title);
    gsap.fromTo(chars,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0, opacity: 1, duration: 0.7, ease: 'power4.out', stagger: 0.025,
        scrollTrigger: { trigger: title, start: 'top 88%', toggleActions: 'play none none reverse' }
      });
  });

  // Everything else: fade + slide up, reversible
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none reverse' }
      });
  });
}

// ═══════════════════════════════════════════════════════════════════
// NAV / SCROLL BEHAVIOUR
// ═══════════════════════════════════════════════════════════════════
function initNav() {
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    navMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
  backToTop.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(backToTop);
  backToTop.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('visible', y > 500);
    if (scrollProgress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ═══════════════════════════════════════════════════════════════════
// SPLASH / LOADING SCREEN (curved-end rising, mimics nhiyngo.com)
// ═══════════════════════════════════════════════════════════════════
function initSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  const path = splash.querySelector('.splash-fill-path');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DURATION = reduce ? 700 : 1400;
  let dismissed = false;

  const easeInOut = p => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    document.dispatchEvent(new CustomEvent('splash:done'));

    if (reduce) {
      splash.remove();
      document.body.classList.remove('splash-lock');
      if (lenis) lenis.start();
      return;
    }

    const W = window.innerWidth, H = window.innerHeight;
    const dip = Math.min(H * 0.22, 260);
    const t0 = performance.now();
    const D = 1000;

    function frame(now) {
      const p = Math.min(1, (now - t0) / D);
      const e = easeInOut(p);
      splash.style.transform = 'translateY(' + (-e * 100) + '%)';
      if (path) {
        const d = dip * (1 - e);
        path.setAttribute('d', 'M0 0 L' + W + ' 0 L' + W + ' ' + H + ' Q' + (W / 2) + ' ' + (H + d) + ' 0 ' + H + ' Z');
      }
      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        splash.remove();
        document.body.classList.remove('splash-lock');
        if (lenis) lenis.start();
      }
    }
    requestAnimationFrame(frame);
  }

  document.body.classList.add('splash-lock');
  if (lenis) lenis.stop();
  splash.addEventListener('click', dismiss);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
  });
  window.setTimeout(dismiss, DURATION);
}

// ═══════════════════════════════════════════════════════════════════
// SMOOTH SCROLL (Lenis) — the "not stiff" feel
// ═══════════════════════════════════════════════════════════════════
function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof Lenis === 'undefined') return;

  lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });

  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth in-page anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80, duration: 1.4 });
        }
      }
    });
  });
}

// ═══════════════════════════════════════════════════════════════════
// SCROLL-DRIVEN EFFECTS (凹凸滑动 + hero, mimics nhiyngo.com)
// ═══════════════════════════════════════════════════════════════════
function initScrollEffects() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Hero: fade + scale as it scrolls away
  gsap.to('.hero', {
    opacity: 0.45, scale: 0.92, transformOrigin: 'center top', ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', scrub: 1 }
  });

  // Sections: curved panels slide up + scale into place as they enter
  gsap.utils.toArray('.section').forEach(section => {
    gsap.fromTo(section,
      { y: 70, scale: 0.97, transformOrigin: 'center top' },
      {
        y: 0, scale: 1, ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 30%', scrub: 1 }
      });
  });
}

// ═══════════════════════════════════════════════════════════════════
// HERO ENTRANCE (choreographed after splash, mimics nhiyngo.com)
// ═══════════════════════════════════════════════════════════════════
function initHeroEntrance() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof gsap === 'undefined') return;

  const tl = gsap.timeline({ paused: true });
  tl.fromTo('.hero-eyebrow', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' })
    .fromTo('.hero-name', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, '-=0.35')
    .fromTo('.hero-subtitle', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.45')
    .fromTo('.hero-meta .meta-chip', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 }, '-=0.4')
    .fromTo('.hero-avatar', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5');

  const play = () => tl.play();
  if (document.getElementById('splash')) {
    document.addEventListener('splash:done', play, { once: true });
  } else {
    play();
  }
}

// ═══════════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initSplash();
  buildPhotoWall();
  renderThoughts();
  initCursor();
  initMagnetic();
  initReveal();
  initNav();
  initScrollEffects();
  initHeroEntrance();
});
