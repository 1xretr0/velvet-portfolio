/**
 * Client-side behaviour. Everything here is progressive enhancement:
 * the site is fully readable and navigable without JavaScript.
 */
import Lenis from 'lenis';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------------------------------------------------------------- Smooth scroll */
let lenis: Lenis | null = null;
function initLenis() {
  if (reduceMotion.matches || lenis) return;
  lenis = new Lenis({ duration: 1.1, anchors: { offset: 0 }, autoRaf: true });
}
initLenis();
reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) { lenis?.destroy(); lenis = null; } else initLenis();
});
const scrollToEl = (target: string | HTMLElement | number) => {
  if (lenis) lenis.scrollTo(target as any, { offset: 0 });
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else (typeof target === 'string' ? $(target) : target)?.scrollIntoView();
};
// "Back to top" with smooth scroll
$$('[data-to-top]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  scrollToEl(0);
  $<HTMLElement>('#main')?.focus({ preventScroll: true });
}));

/* ---------------------------------------------------------------- Header */
const header = $('[data-header]');
if (header) {
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    const menuOpen = header.classList.contains('menu-open');
    header.classList.toggle('is-scrolled', y > 40);
    const hide = !menuOpen && y > lastY && y > window.innerHeight * 0.6 && !header.contains(document.activeElement);
    header.classList.toggle('is-hidden', hide);
    document.documentElement.classList.toggle('header-hidden', hide);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = $<HTMLButtonElement>('[data-menu-toggle]', header)!;
  const menu = $('[data-menu]', header)!;
  const setMenu = (open: boolean) => {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    $('[data-open-label]', toggle)!.hidden = open;
    $('[data-close-label]', toggle)!.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    open ? lenis?.stop() : lenis?.start();
    if (open) $('a', menu)?.focus();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (m) => m.matches && setMenu(false));
}

/* ---------------------------------------------------------------- Reveal on scroll */
const reveals = $$('[data-reveal]');
if (reduceMotion.matches || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach((el) => {
    // Anything already above the fold when we land (e.g. #slug anchors) shows immediately.
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    else io.observe(el);
  });
}

/* ---------------------------------------------------------------- Background videos */
type Conn = { saveData?: boolean; effectiveType?: string };
const conn: Conn | undefined = (navigator as any).connection;
const allowVideo = () => !reduceMotion.matches && !conn?.saveData && !/(^|-)2g$/.test(conn?.effectiveType ?? '');

function initBgVideos() {
  const videos = $$<HTMLVideoElement>('video[data-src]');
  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const userPaused = new WeakSet<HTMLVideoElement>();

  const attach = (v: HTMLVideoElement) => {
    if (v.dataset.loaded) return;
    v.dataset.loaded = '1';
    const base = v.dataset.src! + (isMobile ? '-mobile' : '');
    for (const [ext, type] of [['webm', 'video/webm'], ['mp4', 'video/mp4']] as const) {
      const s = document.createElement('source');
      s.src = `${base}.${ext}`;
      s.type = type;
      v.append(s);
    }
    v.preload = 'auto';
    v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
    v.load();
  };

  const play = (v: HTMLVideoElement) => {
    if (userPaused.has(v) || !allowVideo()) return;
    attach(v);
    v.play().catch(() => { /* autoplay blocked → poster stays visible */ });
  };

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting) play(v); else if (!v.paused) v.pause();
    }
  }, { rootMargin: '10% 0px' });

  for (const v of videos) {
    const btn = $<HTMLButtonElement>(`[data-video-toggle="${v.id}"]`);
    if (btn) {
      btn.hidden = false;
      const sync = () => {
        const paused = v.paused || !v.dataset.loaded;
        btn.setAttribute('aria-pressed', String(paused));
        $('[data-label-pause]', btn)!.hidden = paused;
        $('[data-label-play]', btn)!.hidden = !paused;
      };
      v.addEventListener('play', sync);
      v.addEventListener('pause', sync);
      sync();
      btn.addEventListener('click', () => {
        if (v.paused) {
          userPaused.delete(v);
          attach(v); // explicit user intent overrides reduced-motion / data-saver
          v.play().catch(() => {});
        } else {
          userPaused.add(v);
          v.pause();
        }
      });
    }
    io.observe(v);
  }

  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) videos.forEach((v) => v.pause());
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) videos.forEach((v) => v.pause());
  });
}
// Start videos only after the page (and LCP poster) has loaded, so they never compete.
if (document.readyState === 'complete') initBgVideos();
else window.addEventListener('load', () => initBgVideos(), { once: true });

/* ---------------------------------------------------------------- About disclosure */
$$<HTMLButtonElement>('[data-disclosure]').forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls')!)!;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    if (open) {
      const scroll = () => scrollToEl(panel);
      reduceMotion.matches ? scroll() : setTimeout(scroll, 250);
    }
  });
});

/* ---------------------------------------------------------------- Lightbox (video facade + gallery) */
const dialog = $<HTMLDialogElement>('[data-lightbox]');
if (dialog) {
  const stage = $('[data-lb-stage]', dialog)!;
  const titleEl = $('[data-lb-title]', dialog)!;
  const countEl = $('[data-lb-count]', dialog)!;
  const prev = $<HTMLButtonElement>('[data-lb-prev]', dialog)!;
  const next = $<HTMLButtonElement>('[data-lb-next]', dialog)!;
  let gallery: { avif: string; webp: string; jpg: string; w: number; h: number }[] = [];
  let gIndex = 0;
  let gTitle = '';
  let opener: HTMLElement | null = null;

  const open = (title: string, from: HTMLElement) => {
    opener = from;
    titleEl.textContent = title;
    dialog.setAttribute('aria-label', title);
    lenis?.stop();
    dialog.showModal();
  };
  const close = () => dialog.close();
  dialog.addEventListener('close', () => {
    stage.replaceChildren(); // removes the iframe → stops playback
    gallery = [];
    lenis?.start();
    opener?.focus();
  });
  $('[data-lb-close]', dialog)!.addEventListener('click', close);
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target === stage) close(); });

  // --- Video facade
  const embedUrl = (provider: string, id: string) =>
    provider === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
      : `https://player.vimeo.com/video/${encodeURIComponent(id)}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
  const preconnected = new Set<string>();
  const warm = (provider: string) => {
    const hosts = provider === 'youtube'
      ? ['https://www.youtube-nocookie.com', 'https://i.ytimg.com', 'https://www.google.com']
      : ['https://player.vimeo.com', 'https://i.vimeocdn.com', 'https://f.vimeocdn.com'];
    for (const h of hosts) {
      if (preconnected.has(h)) continue;
      preconnected.add(h);
      const l = document.createElement('link');
      l.rel = 'preconnect';
      l.href = h;
      document.head.append(l);
    }
  };

  $$<HTMLButtonElement>('[data-video-id]').forEach((btn) => {
    const { videoProvider: provider = 'vimeo', videoId: id = '', videoTitle: title = '' } = btn.dataset;
    const w = () => warm(provider);
    btn.addEventListener('pointerenter', w, { once: true });
    btn.addEventListener('focus', w, { once: true });
    btn.addEventListener('click', () => {
      const box = document.createElement('div');
      box.className = 'lb-video';
      const iframe = document.createElement('iframe');
      iframe.src = embedUrl(provider, id);
      iframe.title = title;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      box.append(iframe);
      stage.replaceChildren(box);
      prev.hidden = next.hidden = true;
      countEl.textContent = '';
      open(title, btn);
    });
  });

  // --- Gallery
  const renderImage = () => {
    const g = gallery[gIndex];
    const pic = document.createElement('picture');
    pic.innerHTML =
      `<source type="image/avif" srcset="${g.avif}" sizes="100vw">` +
      `<source type="image/webp" srcset="${g.webp}" sizes="100vw">` +
      `<img srcset="${g.jpg}" sizes="100vw" width="${g.w}" height="${g.h}" alt="">`;
    pic.querySelector('img')!.alt = `${gTitle} — ${gIndex + 1}/${gallery.length}`;
    stage.replaceChildren(pic);
    countEl.textContent = `${String(gIndex + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`;
  };
  const step = (d: number) => { gIndex = (gIndex + d + gallery.length) % gallery.length; renderImage(); };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', (e) => {
    if (gallery.length < 2) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  $$('[data-gallery]').forEach((list) => {
    const data = JSON.parse(list.dataset.gallery!);
    const title = list.dataset.galleryTitle ?? '';
    $$<HTMLButtonElement>('[data-gallery-index]', list).forEach((btn) => {
      btn.addEventListener('click', () => {
        gallery = data;
        gTitle = title;
        gIndex = Number(btn.dataset.galleryIndex);
        prev.hidden = next.hidden = gallery.length < 2;
        renderImage();
        open(title, btn);
      });
    });
  });
}

/* ---------------------------------------------------------------- Portfolio tabs: active state */
const tabs = $$<HTMLAnchorElement>('[data-tab]');
if (tabs.length) {
  const cats = $$('[data-cat]');
  const set = (key: string) => tabs.forEach((t) => t.setAttribute('aria-current', String(t.dataset.tab === key)));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) set((e.target as HTMLElement).dataset.cat!);
  }, { rootMargin: '-35% 0px -60% 0px' });
  cats.forEach((c) => io.observe(c));
  set(cats[0]?.dataset.cat ?? '');
}
