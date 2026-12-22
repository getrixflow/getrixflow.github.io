// All project motion. Verb: write, commit, carry.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, setTransition, isTouch, isMobile, prefersReducedMotion, ease } from '../engine';

gsap.registerPlugin(ScrollTrigger);

export function setupMotion() {
  // Page transition: the note panel is carried across, left to right.
  setTransition({
    leave: (c) => gsap.timeline()
      .set(c, { autoAlpha: 1 })
      .fromTo(c.querySelector('.curtain__panel'), { xPercent: -100 }, { xPercent: 0, duration: 0.75, ease: ease.inOut }),
    enter: (c) => gsap.timeline()
      .to(c.querySelector('.curtain__panel'), { xPercent: 100, duration: 0.8, ease: ease.inOut })
      .set(c, { autoAlpha: 0 }),
  });

  // Header steps aside on the way down and comes back on the way up.
  let last = 0;
  onScroll(({ y }) => {
    const root = document.documentElement;
    if (y > 120 && y > last + 4) root.classList.add('frame-away');
    else if (y < last - 4 || y <= 120) root.classList.remove('frame-away');
    last = y;
  });

  buttonFill();
  film();
  filmStory();
  handover();
}

function buttonFill() {
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const off: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.btn__fill');
      if (!fill) return;
      const from = (e: PointerEvent) => { const r = btn.getBoundingClientRect(); return `${e.clientX - r.left}px ${e.clientY - r.top}px`; };
      let closed = true;
      const open = (at: string) => {
        if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
        closed = false;
        btn.classList.add('is-filled');
        gsap.to(fill, { clipPath: `circle(150% at ${at})`, duration: 0.6, ease: ease.soft, overwrite: true });
      };
      const close = (at: string) => {
        btn.classList.remove('is-filled');
        gsap.to(fill, { clipPath: `circle(0% at ${at})`, duration: 0.5, ease: ease.soft, overwrite: true, onComplete: () => { closed = true; } });
      };
      const enter = (e: PointerEvent) => open(from(e));
      const leave = (e: PointerEvent) => close(from(e));
      const focus = () => btn.matches(':focus-visible') && open('50% 50%');
      const blur = () => close('50% 50%');
      btn.addEventListener('pointerenter', enter); btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus); btn.addEventListener('blur', blur);
      off.push(() => {
        btn.removeEventListener('pointerenter', enter); btn.removeEventListener('pointerleave', leave);
        btn.removeEventListener('focus', focus); btn.removeEventListener('blur', blur);
      });
    });
    return () => off.forEach((f) => f());
  });
}

// The film: native controls without JS. With JS a poster button covers them until it plays,
// and nothing is downloaded before that.
function film() {
  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-film]');
    const video = root?.querySelector('video');
    const button = root?.querySelector<HTMLButtonElement>('[data-film-play]');
    const link = document.querySelector<HTMLAnchorElement>('[data-film-link]');
    if (!video || !button) return;
    const cover = (on: boolean) => { button.hidden = !on; video.controls = !on; };
    const play = () => {
      cover(false);
      video.focus({ preventScroll: true });
      video.play().catch(() => {}); // blocked or failed: the native controls are there
    };
    // Back to the poster at the end, without pulling focus from someone who moved on.
    const ended = () => {
      const had = document.activeElement === video;
      if (document.fullscreenElement === video) void document.exitFullscreen();
      video.load();
      cover(true);
      if (had) button.focus({ preventScroll: true });
    };
    cover(true);
    button.addEventListener('click', play);
    link?.addEventListener('click', play); // the anchor still scrolls to the film
    video.addEventListener('ended', ended);
    return () => {
      video.pause();
      button.removeEventListener('click', play);
      link?.removeEventListener('click', play);
      video.removeEventListener('ended', ended);
    };
  });
}

// "Read what happens" opens and closes smoothly. Without JS or with reduced motion it is a plain <details>.
function filmStory() {
  onPage(() => {
    const story = document.querySelector<HTMLDetailsElement>('.film__story');
    const summary = story?.querySelector('summary');
    const body = story?.querySelector<HTMLElement>('#film-story');
    if (!story || !summary || !body) return;
    // The page below moves, so the scroll scenes need their positions again.
    const settle = () => ScrollTrigger.refresh();
    if (prefersReducedMotion()) {
      story.addEventListener('toggle', settle);
      return () => story.removeEventListener('toggle', settle);
    }
    const lines = [...body.children];
    let tl: gsap.core.Timeline | null = null;
    let open = story.open;
    const toggle = (e: Event) => {
      e.preventDefault();
      open = !open;
      tl?.kill();
      const from = story.open ? body.offsetHeight : 0;
      story.open = true;
      story.classList.toggle('is-closing', !open);
      gsap.set(body, { height: 'auto', overflow: 'clip' });
      if (open) {
        if (!from) gsap.set(lines, { y: 28, autoAlpha: 0 });
        tl = gsap.timeline({ onComplete: () => { gsap.set(body, { clearProps: 'height,overflow' }); settle(); } })
          .from(body, { height: from, duration: 0.8, ease: ease.out }, 0)
          .to(lines, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.07, ease: ease.out }, 0.08);
      } else {
        gsap.set(body, { height: from });
        tl = gsap.timeline({ onComplete: () => {
          story.open = false;
          story.classList.remove('is-closing');
          gsap.set(body, { clearProps: 'height,overflow' });
          settle();
        } })
          .to(lines, { y: 12, autoAlpha: 0, duration: 0.3, stagger: { each: 0.03, from: 'end' }, ease: 'power2.in' }, 0)
          .to(body, { height: 0, duration: 0.55, ease: ease.inOut }, 0.1);
      }
    };
    summary.addEventListener('click', toggle);
    return () => { tl?.kill(); summary.removeEventListener('click', toggle); };
  });
}

// The signature: one scroll progress drives the whole handover.
//   0.00-0.45  alex's checkpoint writes itself, line by line     (chapter Pause)
//   0.45-0.55  the commit line locks in with its hash             (chapter Push)
//   0.55-0.75  the hash tag is carried from alex's window to sam's
//   0.75-1.00  sam's session reads it back                        (chapter Resume)
function handover() {
  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-handover]');
    if (!root || prefersReducedMotion()) return;
    const lines = [...root.querySelectorAll<HTMLElement>('[data-line]')];
    const commit = root.querySelector<HTMLElement>('[data-commit]')!;
    const rlines = [...root.querySelectorAll<HTMLElement>('[data-rline]')];
    const carry = root.querySelector<HTMLElement>('[data-carry]')!;
    const box = root.querySelector<HTMLElement>('.handover__terms')!;
    const samCmd = root.querySelector<HTMLElement>('[data-term="sam"] .cmd')!;
    const chapters = [...root.querySelectorAll<HTMLElement>('[data-chapter]')];

    let a = { x: 0, y: 0 }, b = { x: 0, y: 0 };
    const measure = () => {
      const o = box.getBoundingClientRect();
      const c = commit.querySelector('.hash')!.getBoundingClientRect();
      const s = samCmd.getBoundingClientRect();
      a = { x: c.left - o.left, y: c.top - o.top - 4 };
      b = { x: s.left - o.left, y: s.bottom - o.top + 6 };
    };

    const seg = (p: number, from: number, to: number) => gsap.utils.clamp(0, 1, (p - from) / (to - from));
    const lineIn = (el: HTMLElement, t: number) => {
      el.style.opacity = String(0.08 + 0.92 * t);
      el.style.translate = `${(1 - t) * -10}px 0`;
    };

    const apply = (p: number) => {
      lines.forEach((el, i) => lineIn(el, seg(p, 0.03 + i * 0.065, 0.03 + i * 0.065 + 0.06)));
      const ct = seg(p, 0.46, 0.52);
      lineIn(commit, ct);
      commit.classList.toggle('is-locked', ct >= 1);
      const k = seg(p, 0.55, 0.76);
      const e = gsap.parseEase('expo.inOut')(k);
      const visible = k > 0 && k < 1;
      carry.style.visibility = visible ? 'visible' : 'hidden';
      carry.style.translate = `${a.x + (b.x - a.x) * e}px ${a.y + (b.y - a.y) * e - Math.sin(Math.PI * e) * 40}px`;
      rlines.forEach((el, i) => lineIn(el, seg(p, 0.76 + i * 0.07, 0.82 + i * 0.07)));
      const ch = p < 0.45 ? 0 : p < 0.76 ? 1 : 2;
      chapters.forEach((c, i) => c.classList.toggle('is-on', i === ch));
    };

    measure();
    apply(0);
    const st = ScrollTrigger.create({
      trigger: root, start: isMobile() ? 'top 35%' : 'top top', end: isMobile() ? 'bottom 85%' : 'bottom bottom', invalidateOnRefresh: true,
      onRefresh: (s) => { measure(); apply(s.progress); },
      onUpdate: (s) => apply(s.progress),
    });
    return () => st.kill();
  });
}
