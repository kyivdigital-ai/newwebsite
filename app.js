/**
 * Confirmed projects from the organized repository.
 * "another project" assets remain untouched and unpublished until assigned.
 * 2-byte .mp4 placeholders are excluded from galleries.
 */
const PROJECTS = [
  {
    id:'07',
    title:'Medvoice',
    website:'https://platform.medvoice.net/ua',
    category:'Digital Product / UX/UI',
    role:'Art Direction / Digital Product / UX/UI',
    year:'2024–2026',
    description:'I designed interfaces and interaction prototypes for a Ukrainian healthcare education platform, including its AI assistant Oleks and mobile navigation.',
    cover:'medvoice-cover.svg',
    media:[]
  },
  {
    id:'01',
    title:'PDF Magazine',
    website:'https://pdf-mag.com/',
    category:'Editorial / Publishing',
    role:'Art Direction / Editorial Design',
    year:'2025–2026',
    description:'I developed the art direction and editorial design for a publication about music and art, drawing inspiration from the early issues of The Face.',
    cover:'project pdf 1.2.jpg',
    media:['project pdf 1.jpg','project pdf 1.1.jpg','project pdf 1.2.jpg','project pdf 1.3.jpg','project pdf 1.4.jpg','project pdf 1.5.jpg','project pdf 1.6.jpg','project pdf 1.7.jpg','pdf-mag-spreads.jpg','project pdf 1.8.mp4','pdf mag.mp4',"IMG_4999.jpg","IMG_4998.jpg","IMG_4996.jpg","IMG_4995.jpg","✦˚₊‧ PDF Magazine ‧₊˚✦ @pdf_mag_ A Berlin-Athens-based independent living document of pop cultur 2.mp4"]
  },
  {
    id:'02',
    title:'Hatice Schmidt',
    website:'https://haticeschmidt.com/',
    category:'Beauty / Design',
    role:'Design / Studio Collaboration',
    year:'2025',
    description:'I worked on visual design for a beauty brand in collaboration with a studio.',
    cover:'project hatice schmidt 2.3.jpg',
    media:['project hatice.mp4','project hatice 2.2.jpg','project hatice schmidt 2.3.jpg','Screen Recording 2026-11-25 at 13.47.33.mp4','Screen Recording 2026-11-25 at 13.49.48.mp4']
  },
  {
    id:'03',
    title:'Ukraine Design Week',
    category:'Brand identity / Visual communication',
    role:'Art Direction',
    year:'2024–2026',
    description:'I developed the visual identity and festival communications.',
    cover:'project ukraine design 3.2.jpg',
    media:['project ukraine design 3.2.jpg','project ukraine design week 3.4.jpg','ukraine design.WEBP','ukraine design.JPG','ukraine design 1.jpg','btnv6891 copy.jpg','5237-scaled copy.jpg','5046-scaled copy.jpg','project ukraine design 3.3.mp4']
  },
  {
    id:'04',
    title:'Future Systems',
    website:'https://futuresystems.services/',
    category:'Creative / Production',
    role:'Web Design / Retouching / Post-Production',
    year:'2025–2026',
    description:'I designed the website and worked on photo retouching and post-production for still and moving images.',
    cover:'future system 1.jpg',
    media:['future system 1.jpg','future system 2.jpg','future system 3.jpg','future system 5.mp4','future system 6.mp4']
  },
  {
    id:'08',
    title:'Acorn',
    website:'https://acorn.me/',
    category:'Packaging / Graphic Design',
    role:'Packaging Design',
    year:'2026',
    description:'I designed the packaging and graphic presentation of the product.',
    cover:'acorn1.png',
    media:['acorn1.png','acorn2.avif','acorn3.avif']
  },
  {
    id:'05',
    title:'Upcoming Urban',
    category:'Branding / Web design',
    role:'Branding / Web Design',
    year:'2027',
    description:'I’m developing the visual identity and website for Urban, a work in progress for 2027.',
    cover:'urban1.jpg',
    media:['urban1.jpg','urban 2.jpg','urban3.jpg','urban 4.jpg','urban 5.jpg','urban4.jpg','urban10.jpg']
  },
  {
    id:'06',
    title:'L./AB c/o Off-White',
    website:'https://www.off---white.com/de-de/lab-universe/',
    category:'Fashion / Post-production',
    role:'Post Production',
    year:'2026',
    description:'I worked on post-production and retouching for the campaign.',
    cover:'offwhite2.jpg',
    media:['offwhite2.jpg','offwhite3.jpg','offwhite4.jpg','offwhite5.jpg','offwhite6.jpg','offwhite7.jpg'],
    credits:[
      {role:'Photography',name:'@lukeabby'},
      {role:'Styling',name:'@georgia.pendlebury'},
      {role:'Hair',name:'@rubyhowes'},
      {role:'Makeup',name:'@leana.ardeleanu'},
      {role:'Produced by',name:'@peterschwab_'},
      {role:'Production',name:'@commonvision.film'},
      {role:'Head of Client Service',name:'@johannalauragerhardt'},
      {role:'Art Director',name:'@marcj23'},
      {role:'Head of Creative',name:'@thomasjohnlee'},
      {role:'Creative',name:'@antoineenault'},
      {role:'Casting',name:'@alyciacohen'},
      {role:'Post Production',name:'Stanislav Ryabchik'},
      {role:'Set Design',name:'@studiobritz'}
    ]
  }
];
PROJECTS.sort((a,b)=>["05","08","06","01","04","07","03","02"].indexOf(a.id)-["05","08","06","01","04","07","03","02"].indexOf(b.id));

// A deliberately mixed photographic / moving-image archive.
// Edit this list to change the order or include new uploaded files.
// Duplicated source videos and invalid 2-byte uploads are excluded.
const ARCHIVE_REEL_MEDIA = [
  "video1.mp4",
  "arhice1.1.jpg",
  "arhice1.2.jpg",
  "video6.mp4",
  "arhice1.3.jpg",
  "arhice1.4.jpg",
  "video2.mp4",
  "arhice1.5.jpg",
  "arhice1.6.jpg",
  "video7.mp4",
  "arhice1.7.jpg",
  "arhice1.8.jpg",
  "video4.mp4",
  "arhice1.9.jpg",
  "arhice1.10.jpg",
  "arhice1.13.jpg"
];

const ARCHIVE_MEDIA = [
  "arhice1.1.jpg",
  "arhice1.2.jpg",
  "arhice1.3.jpg",
  "arhice1.4.jpg",
  "arhice1.5.jpg",
  "arhice1.6.jpg",
  "arhice1.7.jpg",
  "arhice1.8.jpg",
  "arhice1.9.jpg",
  "arhice1.10.jpg",
  "arhice1.13.jpg",
  "another project11.jpg",
  "another project 27.jpg",
  "video1.mp4",
  "another project18.jpg",
  "another project2.jpg",
  "another project13.jpg",
  "video6.mp4",
  "another project 23.jpg",
  "another project 33.jpg",
  "video2.mp4",
  "another project8.jpg",
  "another project25.jpg",
  "another project20.jpg",
  "video7.mp4",
  "another project3.jpg",
  "another project14.jpg",
  "another project29.jpg",
  "another project4.jpg",
  "another project 32.jpg",
  "another project 30.jpg",
  "another project5.jpg",
  "another project 34.jpg",
  "video4.mp4",
  "another project10.jpg",
  "another project16.jpg",
  "another project19.jpg",
  "another project28.jpg",
  "another project31.jpg",
  "another project23.jpg"
];
let archiveObserver = null;
let stopArchiveTeaser = null;
let stopArchivePhotos = null;

const root = document.getElementById('main-content');
document.getElementById('year').textContent = String(new Date().getFullYear());
const e = v => String(v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const route = id => '#/project/' + id;
const mediaFile = f => encodeURI(f);
function navigation(active) {
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
}

function initSiteTools() {
  const clock = document.getElementById('header-clock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin', hour:'2-digit', minute:'2-digit', hour12:false
    });
    const paint = () => { clock.textContent = fmt.format(new Date()); };
    paint();
    window.setInterval(paint, 30000);
  }
  const button = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  let stored = 'light';
  try { stored = localStorage.getItem('stanislav-theme') === 'dark' ? 'dark' : 'light'; } catch (_) {}
  const apply = theme => {
    const dark = theme === 'dark';
    document.documentElement.setAttribute('data-theme',theme);
    if (button) {
      button.setAttribute('aria-pressed',String(dark));
      button.setAttribute('aria-label',dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('title',dark ? 'Light mode' : 'Dark mode');
    }
    if (themeMeta) themeMeta.setAttribute('content',dark ? '#171717' : '#f5f5f5');
  };
  apply(stored);
  if (button) button.addEventListener('click',() => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(theme);
    try { localStorage.setItem('stanislav-theme',theme); } catch (_) {}
  });
  // Use a custom editorial pointer on desktop only. Native cursor stays on touch
  // devices and for users who prefer reduced motion.
  const fine = window.matchMedia && window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches;
  if (!fine) return;
  const cursor = document.createElement('div');
  cursor.className = 'editorial-cursor';
  cursor.setAttribute('aria-hidden','true');
  cursor.innerHTML = '<span class="editorial-cursor-label"></span>';
  document.body.appendChild(cursor);
  document.documentElement.classList.add('has-editorial-cursor');
  const label = cursor.querySelector('.editorial-cursor-label');
  document.addEventListener('pointermove',event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    cursor.style.transform = 'translate3d('+event.clientX+'px,'+event.clientY+'px,0) translate(-50%,-50%)';
    cursor.classList.add('is-visible');
    const interactive = event.target.closest('a,button,video');
    if (interactive) {
      label.textContent = interactive.matches('video') ? 'PLAY' :
        interactive.classList.contains('theme-toggle') ? 'SWITCH' :
        interactive.classList.contains('work-link') || interactive.classList.contains('archive-reel-item') ? 'VIEW' : 'OPEN';
      cursor.classList.add('is-active');
    } else {
      cursor.classList.remove('is-active');
      label.textContent = '';
    }
  },{passive:true});
  document.addEventListener('pointerleave',() => cursor.classList.remove('is-visible'));
  window.addEventListener('blur',() => cursor.classList.remove('is-visible'));
}

let berlinClockInterval = null;
function initBerlinClock() {
  const display = root.querySelector('#berlin-clock');
  if (!display) return;
  const formatTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hour12: false
  });
  const formatZone = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', timeZoneName: 'short'
  });
  const update = () => {
    const now = new Date();
    const zone = formatZone.formatToParts(now).find(part => part.type === 'timeZoneName');
    display.textContent = formatTime.format(now) + ' (' + (zone ? zone.value : 'Berlin') + ')';
    display.dateTime = now.toISOString();
  };
  update();
  berlinClockInterval = window.setInterval(update, 30000);
  // Weather is a cached forecast from our same-origin Vercel Function.
  // If it is unavailable, we keep the clock without an invented temperature.
  fetch('/api/berlin-weather')
    .then(response => {
      if (!response.ok) throw new Error('Forecast not available');
      return response.json();
    })
    .then(data => {
      const weather = root.querySelector('#berlin-weather');
      const credit = root.querySelector('#berlin-weather-credit');
      if (!weather || !credit || !Number.isFinite(data.temperature)) return;
      const condition = String(data.condition || '').replace(/[^\p{L}\p{M}\s-]/gu, '').replace(/\s+/g, ' ').trim();
      weather.textContent = (condition || 'Weather') + ' ' + data.temperature + '°';
      weather.hidden = false;
      credit.hidden = false;
    })
    .catch(() => {});
}

function home() {
  document.title = 'Stanislav — Selected Work';
  root.innerHTML = [
    '<section class="work-list" id="work" aria-label="Selected work">',
      PROJECTS.map((p,i) => [
        '<article class="work-row"><a class="work-link" href="', route(p.id), '" aria-label="Open ', e(p.title), '">',
        '<span class="work-title',p.title.length > 21 ? ' work-title-long' : '','">',e(p.title),'</span>',
        '<span class="work-label micro">',e(p.category),'</span>',
        
        '<img class="hover-preview" src="',mediaFile(p.cover),'" alt="" loading="',i<2?'eager':'lazy','">',
        '</a></article>'
      ].join('')).join(''),
      '<article class="work-row archive-index-row">',
        '<a class="work-link archive-index-link" href="#/archive" aria-label="Open visual archive">',
          '<span class="work-title archive-index-title">Archive</span>',
          
        '</a>',
        '<div class="archive-reel-wrap">',
          '<div class="archive-reel" id="archive-reel" role="region" aria-label="Scroll through archive photos and videos" tabindex="0">',
            ARCHIVE_REEL_MEDIA.map((file,i) => {
              const src = mediaFile(file);
              const label = 'Open archive item ' + (i+1);
              if (/\.mp4$/i.test(file)) return '<a class="archive-reel-item" href="#/archive" aria-label="'+label+'"><video class="archive-index-video" src="'+src+'" autoplay muted loop playsinline preload="none" aria-hidden="true"></video></a>';
              return '<a class="archive-reel-item" href="#/archive" aria-label="'+label+'"><img src="'+src+'" loading="lazy" decoding="async" alt=""></a>';
            }).join(''),
          '</div>',
          '<div class="archive-reel-controls">',
            '<span class="archive-reel-position" aria-hidden="true"><span class="archive-reel-number">01</span> / '+String(ARCHIVE_REEL_MEDIA.length).padStart(2,'0')+'</span>',
            '<span class="archive-reel-progress" aria-hidden="true"><span></span></span>',
            '<button class="archive-reel-toggle" type="button" aria-label="Pause automatic archive slideshow"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5v14M15 5v14"/></svg></button>',
            '<button class="archive-reel-prev" type="button" aria-label="Scroll archive images left"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H4M11 5l-7 7 7 7"/></svg></button>',
            '<button class="archive-reel-next" type="button" aria-label="Scroll archive images right"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h16M13 5l7 7-7 7"/></svg></button>',
          '</div>',
        '</div>',
      '</article>',
    '</section>',
    '<section class="contact-board" id="contact" aria-label="About, clients and contact">',
      '<div class="contact-board-grid">',
        '<a class="contact-poster" href="mailto:hi.stanislavryabchik@gmail.com" aria-label="Email Stanislav about a project or collaboration">',
          '<span class="contact-poster-text">Got an idea?<br>Let’s make something happen.</span>',
          '<span class="contact-poster-mark" aria-hidden="true">SR</span>',
          '<span class="contact-poster-action">Email me</span>',
        '</a>',
        '<div class="contact-column">',
          '<h2 class="contact-pill">Selected clients</h2>',
          '<ul class="contact-client-list">',
            '<li>Acorn</li>',
            '<li>Future Systems</li>',
            '<li>Hatice Schmidt</li>',
            '<li>L./AB c/o Off-White</li>',
            '<li>Medvoice</li>',
            '<li>PDF Magazine</li>',
            '<li>Ukraine Design Week</li>',
          '</ul>',
        '</div>',
        '<div class="contact-column contact-column-email">',
          '<div class="contact-channel">',
            '<h2 class="contact-pill">Email</h2>',
            '<a class="contact-email" href="mailto:hi.stanislavryabchik@gmail.com"><span class="email-local">hi.stanislavryabchik@</span><wbr><span class="email-domain">gmail.com</span></a>',
          '</div>',
          '<div class="contact-channel">',
            '<h2 class="contact-pill">Instagram</h2>',
            '<a class="contact-social" href="https://www.instagram.com/stanislav.ryabchik/" target="_blank" rel="noopener noreferrer" aria-label="Open @stanislav.ryabchik on Instagram in a new tab" title="Open Instagram">@stanislav.ryabchik <svg class="external-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M8 5h11v11"/></svg></a>',
          '</div>',
          '<div class="contact-channel">',
            '<h2 class="contact-pill">CV</h2>',
            '<a class="contact-social" href="cv_stanislavryabchik.pdf" download="cv_stanislavryabchik.pdf">Download CV (PDF) <svg class="external-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v13m-5-5 5 5 5-5M4 20h16"/></svg></a>',
          '</div>',
        '</div>',
        '<div class="contact-column contact-location">',
          '<h2 class="contact-pill">Location</h2>',
          '<p>Based in Berlin.</p>',
          '<div class="berlin-local">',
            '<time class="berlin-clock" id="berlin-clock" aria-label="Current local time in Berlin">--:-- (CET)</time>',
            '<span class="berlin-weather" id="berlin-weather" hidden></span>',
          '</div>',
          '<a class="berlin-weather-credit" id="berlin-weather-credit" href="https://www.met.no/en" target="_blank" rel="noopener noreferrer" hidden>Weather: MET Norway <svg class="external-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M8 5h11v11"/></svg></a>',
        '</div>',
      '</div>',
      '<div class="contact-story">',
        '<p>Hi, I’m Stanislav, a graphic designer and art director from Ukraine, living in Berlin. I make identities, publications, websites and digital experiences.</p>',
        '<p>I spent three years writing The Little Book That Will Never See the World, my diary book, then designed, published and produced the whole thing myself, from the editorial design to the website.</p>',
        '<p>I also run Sad Gay, a small cultural platform about emotions and queer experience, and art-direct PDF Magazine.</p>',
      '</div>',
    '</section>'
  ].join('');
  navigation('index');
  initBerlinClock();
  initArchiveTeaser();
}
let viewportVideoObserver = null;

// Muted videos play when visible and pause when scrolled away.
// Native player controls stay available on project case studies.
function initViewportAutoplay(selector) {
  const videos = Array.from(root.querySelectorAll(selector));
  if (!videos.length) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  if (reduced || saveData) return;
  videos.forEach(video => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
  });
  if ('IntersectionObserver' in window) {
    viewportVideoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting && document.visibilityState === 'visible') {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, {threshold: 0.12, rootMargin: '80px 0px 80px 0px'});
    videos.forEach(video => viewportVideoObserver.observe(video));
  } else {
    videos.forEach(video => video.play().catch(() => {}));
  }
}

function initArchiveTeaser() {
  const track = root.querySelector('#archive-reel');
  if (!track) return;
  const wrap = track.closest('.archive-reel-wrap');
  const items = Array.from(track.querySelectorAll('.archive-reel-item'));
  const previous = wrap.querySelector('.archive-reel-prev');
  const next = wrap.querySelector('.archive-reel-next');
  const toggle = wrap.querySelector('.archive-reel-toggle');
  const number = wrap.querySelector('.archive-reel-number');
  const progress = wrap.querySelector('.archive-reel-progress > span');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  let paused = motion.matches || saveData;
  let visible = false;
  let hovered = false;
  let touching = false;
  let lastAction = performance.now();
  let observer = null;
  let timer = null;
  const maxScroll = () => Math.max(0,track.scrollWidth - track.clientWidth);
  const positions = () => {
    const start = track.getBoundingClientRect().left;
    return items.map(item => item.getBoundingClientRect().left - start + track.scrollLeft);
  };
  const update = () => {
    const max = maxScroll();
    const left = Math.max(0,track.scrollLeft);
    let active = 0;
    positions().forEach((pos,i) => { if (pos <= left + 8) active = i; });
    if (max > 0 && left >= max - 3) active = items.length - 1;
    number.textContent = String(active + 1).padStart(2,'0');
    progress.style.transform = 'scaleX('+(max ? Math.max(0,Math.min(1,left/max)) : 1)+')';
    previous.disabled = next.disabled = max < 4;
  };
  const updateToggle = () => {
    toggle.setAttribute('aria-label',paused ? 'Start automatic archive slideshow' : 'Pause automatic archive slideshow');
    toggle.title = paused ? 'Play' : 'Pause';
    toggle.querySelector('path').setAttribute('d',paused ? 'M9 5l11 7-11 7z' : 'M9 5v14M15 5v14');
  };
  const move = direction => {
    const left = track.scrollLeft;
    const max = maxScroll();
    if (max < 4) return;
    const offsets = positions();
    const target = direction > 0
      ? (left >= max - 4 ? 0 : Math.min(max,offsets.find(pos => pos > left + 8) ?? max))
      : (left <= 4 ? max : Math.max(0,offsets.filter(pos => pos < left - 8).pop() ?? 0));
    track.scrollTo({left:target,behavior:motion.matches ? 'instant' : 'smooth'});
    lastAction = performance.now();
  };
  previous.addEventListener('click',() => move(-1));
  next.addEventListener('click',() => move(1));
  toggle.addEventListener('click',() => {
    paused = !paused;
    lastAction = performance.now();
    updateToggle();
  });
  track.addEventListener('keydown',event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  track.addEventListener('scroll',update,{passive:true});
  track.addEventListener('wheel',() => {lastAction = performance.now();},{passive:true});
  wrap.addEventListener('pointerenter',event => {if(event.pointerType === 'mouse') hovered = true;});
  wrap.addEventListener('pointerleave',() => {hovered = false; lastAction = performance.now();});
  track.addEventListener('touchstart',() => {touching = true;},{passive:true});
  const endTouch = () => {touching = false;lastAction = performance.now();};
  track.addEventListener('touchend',endTouch,{passive:true});
  track.addEventListener('touchcancel',endTouch,{passive:true});
  const changeMotion = () => {if(motion.matches) paused = true; updateToggle();};
  motion.addEventListener('change',changeMotion);
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      lastAction = performance.now();
    },{threshold:.35});
    observer.observe(track);
  } else visible = true;
  timer = setInterval(() => {
    if (!paused && visible && !hovered && !touching &&
        !track.contains(document.activeElement) &&
        document.visibilityState === 'visible' &&
        performance.now() - lastAction > 3000) move(1);
  },250);
  const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
  if (resize) {resize.observe(track);items.forEach(item => resize.observe(item));}
  window.addEventListener('resize',update);
  stopArchiveTeaser = () => {
    clearInterval(timer);
    if(observer) observer.disconnect();
    if(resize) resize.disconnect();
    motion.removeEventListener('change',changeMotion);
    window.removeEventListener('resize',update);
  };
  if (motion.matches || saveData) track.querySelectorAll('video').forEach(video => {video.removeAttribute('autoplay');video.pause();});
  else initViewportAutoplay('.archive-index-video');
  updateToggle();
  update();
}
function gallery(p) {
  return p.media.map((file,i) => {
    const number = String(i+1).padStart(2,'0');
    let media;
    if (/\.(mp4|mov)$/i.test(file)) {
      const mediaType = /\.mov$/i.test(file) ? 'video/quicktime' : 'video/mp4';
      media = '<video class="case-video" controls autoplay muted loop playsinline preload="metadata" aria-label="Video '+number+' from '+e(p.title)+'"><source src="'+mediaFile(file)+'" type="'+mediaType+'">Video playback is not supported.</video>';
    } else {
      media = '<img src="'+mediaFile(file)+'" alt="'+e(p.title)+', archive image '+number+'" loading="'+(i===0?'eager':'lazy')+'" decoding="async">';
    }
    return '<figure class="gallery-item'+(/\.(mp4|mov)$/i.test(file) ? ' gallery-item--video' : '')+'">'+media+'</figure>';
  }).join('');
}
/**
 * Pair media by their actual image dimensions on the Ukraine Design Week case.
 * Rows never mix landscape and portrait images. Images maintain natural ratio.
 * Other case studies and the one-column mobile layout are left unchanged.
 */
function arrangeUkraineGallery() {
  const galleryEl = root.querySelector('.case--03 .case-gallery');
  if (!galleryEl) return;
  const figures = Array.from(galleryEl.children);
  const getGroup = figure => {
    const img = figure.querySelector('img');
    const video = figure.querySelector('video');
    const width = img ? img.naturalWidth : (video ? video.videoWidth : 0);
    const height = img ? img.naturalHeight : (video ? video.videoHeight : 0);
    if (!width || !height) return 'landscape';
    const aspect = width / height;
    return aspect >= 1.05 ? 'landscape' : aspect <= .95 ? 'portrait' : 'square';
  };
  const loadImages = figures.map(figure => new Promise(resolve => {
    const img = figure.querySelector('img');
    if (!img || (img.complete && img.naturalWidth)) { resolve(); return; }
    img.loading = 'eager';
    img.addEventListener('load',resolve,{once:true});
    img.addEventListener('error',resolve,{once:true});
    if (img.complete) resolve();
  }));
  Promise.all(loadImages).then(() => {
    if (!galleryEl.isConnected) return;
    const grouped = {landscape:[],portrait:[],square:[]};
    figures.forEach(fig => grouped[getGroup(fig)].push(fig));
    const fragment = document.createDocumentFragment();
    for (const kind of ['landscape','portrait','square']) {
      const entries = grouped[kind];
      for (let i=0; i<entries.length; i+=2) {
        const pair = document.createElement('div');
        pair.className = 'gallery-orientation-pair gallery-orientation-pair--'+kind;
        pair.append(...entries.slice(i,i+2));
        fragment.appendChild(pair);
      }
    }
    galleryEl.replaceChildren(fragment);
  });
}

function haticeMobileGallery(p) {
  if (p.id !== '02') return '';
  const files = ['haticeschmidtiphone1.PNG', 'haticeschmidtiphone2.PNG', 'haticeschmidtiphone3.mov'];
  return '<section class="hatice-mobile-row" aria-label="Hatice Schmidt mobile website">'+files.map((file,i)=>{
    const label='Hatice Schmidt — mobile website '+(i+1);
    const media=i===2
      ? '<video class="case-video" src="'+mediaFile(file)+'" controls autoplay muted loop playsinline preload="metadata" aria-label="'+e(label)+'">Video playback is not supported.</video>'
      : '<img src="'+mediaFile(file)+'" alt="'+e(label)+'" loading="lazy" decoding="async">';
    return '<figure class="gallery-item'+(i===2?' gallery-item--video':'')+'">'+media+'</figure>';
  }).join('')+'</section>';
}

function medvoiceCase(p) {
  if (p.id !== '07') return '';
  const items = [
    {n:'00',title:'Authentication',copy:'An interactive study of the sign-in and registration flow, from phone verification to password recovery.',file:'medvoice-login.html',type:'login',label:'Medvoice authentication prototype'},
    {n:'01',title:'A new entry point for clinical thinking',copy:'The Oleks start screen brings the prompt composer, example questions and navigation into one interface. A typewriter interaction introduces example prompts without interrupting the main task.',file:'medvoice-start.html',type:'desktop',label:'Oleks AI — start screen'},
    {n:'02',title:'Five destinations. One distinctive character.',copy:'Home, events, Oleks AI, podcasts and more share a single bottom navigation. Select Oleks to activate the rotating gradient ring and soft glow; selecting another tab returns the character to its idle state.',file:'medvoice-nav.html',type:'navigation',label:'Interactive five-tab navigation'},
    {n:'03',title:'Exploring motion on mobile',copy:'Three approaches to example questions — automatic rotation, swipe and expansion — explore how prompts can be discovered on a small screen. Switch between the variants to compare the interactions.',file:'medvoice-motion.html',type:'mobile',label:'Mobile prompt animation concepts'}
  ];
  return '<section class="medvoice-case" aria-label="Medvoice selected design prototypes"><iframe class="medvoice-frame medvoice-frame--brand-motion" src="medvoice-brand-motion.html" title="Medvoice motion studies" sandbox="allow-scripts"></iframe><iframe class="medvoice-frame medvoice-frame--type-motion" src="medvoice-typography-motion.html" title="Medvoice typography motion" loading="lazy" sandbox="allow-scripts"></iframe>'+items.map(x=>'<section class="medvoice-study"><div class="medvoice-study-head"><div><h2>'+e(x.title)+'</h2><p>'+e(x.copy)+'</p></div></div><iframe class="medvoice-frame medvoice-frame--'+x.type+'" src="'+x.file+'" title="'+e(x.label)+'" loading="lazy" sandbox="allow-scripts"></iframe></section>').join('')+'<section class="medvoice-product-pair" aria-label="Medvoice mobile product interfaces"><section class="medvoice-product"><h2>Podcast player</h2><iframe class="medvoice-frame medvoice-frame--product" src="medvoice-podcast-en.html" title="Interactive podcast player" loading="lazy" sandbox="allow-scripts"></iframe></section><section class="medvoice-product"><h2>Live masterclass</h2><iframe class="medvoice-frame medvoice-frame--product" src="medvoice-masterclass-en.html" title="Interactive live masterclass" loading="lazy" sandbox="allow-scripts"></iframe></section></section></section>';
}

let stopMedvoiceMatrix = null;
function initMedvoiceMatrix() {
  const article = root.querySelector('.case--07');
  if (!article) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'medvoice-project-matrix';
  canvas.setAttribute('aria-hidden','true');
  article.prepend(canvas);
  const ctx=canvas.getContext('2d');
  if(!ctx){canvas.remove();return;}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glyphs='01<>/{}[]αβγλμσ∆∑∫';
  let w=0,h=0,columns=[],raf=0,last=0;
  function fit(){
    const nw=article.clientWidth,nh=Math.min(article.offsetHeight,window.innerHeight+32);
    if(!nw||!nh)return;
    if(nw!==w||nh!==h){
      w=nw;h=nh;
      const dpr=Math.min(devicePixelRatio||1,1.5);
      canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(h*dpr);
      canvas.style.width=w+'px';canvas.style.height=h+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
      columns=Array.from({length:Math.ceil(w/22)},(_,i)=>({x:i*22+5,y:Math.random()*h,s:18+Math.random()*42,phase:Math.floor(Math.random()*glyphs.length),length:5+Math.floor(Math.random()*7)}));
    }
    const rect=article.getBoundingClientRect();
    canvas.style.transform='translateY('+Math.max(0,Math.min(article.offsetHeight-h,-rect.top))+'px)';
    return rect.bottom>0&&rect.top<innerHeight;
  }
  function draw(t){
    if(!fit())return;
    const dt=last?Math.min(.1,(t-last)/1000):0;
    last=t;
    ctx.clearRect(0,0,w,h);
    ctx.font='12px ui-monospace,SFMono-Regular,Consolas,monospace';
    for(const col of columns){
      if(!reduced)col.y+=col.s*dt;
      if(col.y-col.length*17>h)col.y=-Math.random()*100;
      for(let j=0;j<col.length;j++){
        const y=col.y-j*17;
        if(y<0||y>h)continue;
        const alpha=.24*(1-j/col.length);
        ctx.fillStyle='rgba(123,92,245,'+alpha+')';
        ctx.fillText(glyphs[(col.phase+j*3+Math.floor(t/700))%glyphs.length],col.x,y);
      }
    }
  }
  function frame(t){if(!canvas.isConnected)return;if(t-last>34)draw(t);raf=requestAnimationFrame(frame);}
  function staticDraw(){draw(0);}
  if(reduced){staticDraw();addEventListener('scroll',staticDraw,{passive:true});addEventListener('resize',staticDraw);}
  else raf=requestAnimationFrame(frame);
  stopMedvoiceMatrix=()=>{cancelAnimationFrame(raf);removeEventListener('scroll',staticDraw);removeEventListener('resize',staticDraw);canvas.remove();};
}

function project(p) {
  const next = PROJECTS[(PROJECTS.indexOf(p)+1)%PROJECTS.length];
  document.title = p.title + ' — Stanislav';
  root.innerHTML = [
    '<article class="case case--',p.id,'">',
      '<div class="case-topline"><a class="back-button" href="#/"><svg class="back-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 12H4M11 5l-7 7 7 7"/></svg> Back to index</a></div>',
      '<header class="case-head"><h1 class="case-title',p.title.length > 21 ? ' case-title-long' : '','">',e(p.title),'</h1><div class="case-deck">',e(p.description),'</div></header>',
      '<div class="case-meta project-meta">',
        '<div><span class="meta-key">Discipline</span><span class="meta-value">',e(p.category),'</span></div>',
        '<div><span class="meta-key">Role / Credits</span><span class="meta-value">',e(p.role),'</span></div>',
        '<div><span class="meta-key">Year</span><span class="meta-value">',e(p.year),'</span></div>',
        p.website ? [
          '<div class="case-meta-website">',
            '<span class="meta-key">Website</span>',
            '<a class="case-website-link meta-value" href="',e(p.website),'" target="_blank" rel="noopener noreferrer" aria-label="Visit ',e(p.title),' website (opens in new tab)">',
              '<span>Visit website</span>',
              '<svg class="external-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M8 5h11v11"/></svg>',
            '</a>',
          '</div>'
        ].join('') : '',
      '</div>',
      '<div class="case-gallery">',gallery(p),haticeMobileGallery(p),'</div>',
      medvoiceCase(p),
      p.credits && p.credits.length ? [
        '<section class="case-credits" aria-label="Project credits">',
          '<h2 class="case-credits-heading micro">Credits</h2>',
          '<dl class="case-credits-list">',p.credits.map(credit => '<div class="case-credit"><dt>'+e(credit.role)+'</dt><dd>'+e(credit.name)+'</dd></div>').join(''),'</dl>',
        '</section>'
      ].join('') : '',
      '<a href="',route(next.id),'" class="next-project" aria-label="Next project: ',e(next.title),'">',
        '<span class="next-label micro"><span>Next project</span></span>',
        '<h2 class="next-project-title',next.title.length > 16 ? ' next-project-title-long' : '','"><span class="next-project-name">',e(next.title),'</span><span class="next-project-arrow" aria-hidden="true"><svg class="external-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19 19 5M8 5h11v11"/></svg></span></h2>',
      '</a>',
    '</article>'
  ].join('');
  navigation(null);
  initViewportAutoplay('.case-video');
  if (p.id === '03') arrangeUkraineGallery();
  if (p.id === '07') initMedvoiceMatrix();
}

function archive() {
  document.title = 'Archive — Stanislav';
  root.innerHTML = [
    '<section class="archive-page" aria-label="Visual archive">',
      '<div class="archive-mast">',
        '<h1 class="archive-heading">Archive</h1>',
      '</div>',
      '<div class="archive-grid">',
      ARCHIVE_MEDIA.map((file,i) => {
        const source = mediaFile(file);
        const n = String(i+1).padStart(2,'0');
        if (/\.mp4$/i.test(file)) return [
          '<figure class="archive-item">',
            '<div class="archive-player">',
              '<video class="archive-video" src="',source,'" muted loop playsinline preload="metadata" aria-label="Archive film ',n,'"></video>',
              '<div class="archive-controls">',
                '<button type="button" class="archive-play" aria-label="Play archive film ',n,'">Play</button>',
                '<button type="button" class="archive-sound" aria-label="Unmute archive film ',n,'">Unmute</button>',
              '</div>',
            '</div>',
          '</figure>'
        ].join('');
        return '<figure class="archive-item"><img src="'+source+'" alt="Archive photograph '+n+'" loading="lazy" decoding="async"></figure>';
      }).join(''),
      '</div>',
    '</section>'
  ].join('');
  navigation('archive');
  initArchiveVideos();
  initArchivePhotos();
}
function initArchivePhotos() {
  const grid = root.querySelector('.archive-grid');
  if (!grid) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'archive-lightbox';
  dialog.innerHTML = '<button type="button" class="archive-lightbox-close" aria-label="Close image">×</button><img alt="">';
  root.appendChild(dialog);
  const expanded = dialog.querySelector('img');
  const close = dialog.querySelector('button');
  grid.querySelectorAll('.archive-item > img').forEach(img => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'archive-photo-button';
    button.setAttribute('aria-label','View '+img.alt+' full size');
    img.replaceWith(button);
    button.appendChild(img);
    button.addEventListener('click',() => {
      expanded.src = img.currentSrc || img.src;
      expanded.alt = img.alt;
      dialog.showModal();
    });
  });
  close.addEventListener('click',() => dialog.close());
  dialog.addEventListener('click',event => { if (event.target === dialog) dialog.close(); });
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.animate([{opacity:.55,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});
        reveal.unobserve(entry.target);
      });
    },{threshold:.08});
    grid.querySelectorAll('.archive-item').forEach(item => reveal.observe(item));
    stopArchivePhotos = () => { reveal.disconnect(); if(dialog.open) dialog.close(); };
  } else stopArchivePhotos = () => { if(dialog.open) dialog.close(); };
}
function initArchiveVideos() {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const autoplayAllowed = !reducedMotion && !saveData;
  const videos = Array.from(root.querySelectorAll('.archive-video'));
  videos.forEach(video => {
    video.muted = true;
    const player = video.closest('.archive-player');
    const playButton = player.querySelector('.archive-play');
    const soundButton = player.querySelector('.archive-sound');
    video.addEventListener('play', () => {
      playButton.textContent = 'Pause';
      playButton.setAttribute('aria-label','Pause archive video');
    });
    video.addEventListener('pause', () => {
      playButton.textContent = 'Play';
      playButton.setAttribute('aria-label','Play archive video');
    });
    playButton.addEventListener('click', () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        video.play().catch(() => {});
      } else {
        video.dataset.userPaused = '1';
        video.pause();
      }
    });
    soundButton.addEventListener('click', () => {
      const wasMuted = video.muted;
      videos.forEach(other => { other.muted = true; });
      root.querySelectorAll('.archive-sound').forEach(button => {
        button.textContent = 'Unmute';
        button.setAttribute('aria-label','Unmute archive video');
      });
      video.muted = !wasMuted;
      if (!video.muted) {
        soundButton.textContent = 'Mute';
        soundButton.setAttribute('aria-label','Mute archive video');
        delete video.dataset.userPaused;
        video.play().catch(() => {});
      }
    });
  });
  if ('IntersectionObserver' in window) {
    archiveObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting && autoplayAllowed && video.dataset.userPaused !== '1') {
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
          video.muted = true;
          const sound = video.closest('.archive-player').querySelector('.archive-sound');
          sound.textContent = 'Unmute';
          sound.setAttribute('aria-label','Unmute archive video');
        }
      });
    }, {threshold:0.25, rootMargin:'40px 0px 40px 0px'});
    videos.forEach(video => archiveObserver.observe(video));
  }
}

function initMediaFeedback() {
  root.querySelectorAll('.case-video, .archive-video').forEach(video => {
    const host = video.closest('.archive-player') || video.closest('.gallery-item');
    if (!host || host.querySelector('.media-feedback')) return;
    const status = document.createElement('span');
    status.className = 'media-feedback';
    status.setAttribute('role','status');
    status.setAttribute('aria-live','polite');
    status.hidden = true;
    host.appendChild(status);
    let timer;
    const clear = () => { clearTimeout(timer); status.hidden = true; };
    const fail = () => {
      clearTimeout(timer);
      status.textContent = 'Video unavailable';
      status.hidden = false;
    };
    const loading = () => {
      clearTimeout(timer);
      if (video.error) { fail(); return; }
      if (video.paused && !video.autoplay) return;
      timer = setTimeout(() => {
        if (!host.isConnected || video.readyState >= 3 || video.error) return;
        status.textContent = 'Loading video…';
        status.hidden = false;
      }, 450);
    };
    ['waiting','stalled','seeking','play'].forEach(event => video.addEventListener(event,loading));
    ['playing','canplay','seeked','pause','ended'].forEach(event => video.addEventListener(event,clear));
    video.addEventListener('error',fail);
    video.querySelectorAll('source').forEach(source => source.addEventListener('error',fail));
    if (video.error || video.networkState === 3) fail();
  });
}

function render() {
  if (stopArchivePhotos) { stopArchivePhotos(); stopArchivePhotos = null; }
  if (stopArchiveTeaser) { stopArchiveTeaser(); stopArchiveTeaser = null; }
  if (stopMedvoiceMatrix) { stopMedvoiceMatrix(); stopMedvoiceMatrix = null; }
  if (berlinClockInterval) { clearInterval(berlinClockInterval); berlinClockInterval = null; }
  if (archiveObserver) { archiveObserver.disconnect(); archiveObserver = null; }
  if (viewportVideoObserver) { viewportVideoObserver.disconnect(); viewportVideoObserver = null; }
  root.querySelectorAll('.archive-video, .archive-index-video, .case-video').forEach(video => video.pause());
  const path = decodeURIComponent(location.hash.replace(/^#\/?/, '')).replace(/\/+$/, '');
  const match = path.match(/^project\/(\d{2})$/);
  if (match) {
    const p = PROJECTS.find(p => p.id === match[1]);
    if (p) project(p); else home();
  } else if (path === 'archive') archive();
  else home();
  initMediaFeedback();
  window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',render);
initSiteTools();
render();
