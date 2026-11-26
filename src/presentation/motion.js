import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export default function mountMotion(page) {
  if (!page) return;

  const header = document.querySelector('.site-header');
  const categoryLinks = header.querySelectorAll('.site-header__link');
  const syncCategory = () => {
    for (const link of categoryLinks) {
      if (link.hash === window.location.hash) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  syncCategory();
  window.addEventListener('hashchange', syncCategory);

  const anchor = document.getElementById(window.location.hash.slice(1));
  const jump = anchor ? requestAnimationFrame(() => anchor.scrollIntoView()) : null;
  const motion = gsap.matchMedia();
  const hero = page.querySelector('[data-hero]');

  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis();
    const tick = (seconds) => lenis.raf(seconds * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);

    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo('[data-bean-entrance]', { y: 55, rotation: -11, scale: 0.87, opacity: 0.64 }, {
        y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1.24,
      })
      .fromTo('[data-hero-word]', { yPercent: 33, opacity: 0.7 }, {
        yPercent: 0, opacity: 1, duration: 0.82, stagger: 0.13,
      }, 0.2);

    gsap.fromTo('[data-catalog-title]', { y: 21, opacity: 0.67 }, {
      y: 0,
      opacity: 1,
      duration: 0.82,
      ease: 'expo.out',
      scrollTrigger: { trigger: '[data-catalog-title]', start: 'top 93%', once: true },
    });

    for (const rule of page.querySelectorAll('[data-catalog-rule]')) {
      gsap.fromTo(rule, { scaleX: 0.05 }, {
        scaleX: 1,
        duration: 0.98,
        ease: 'expo.out',
        scrollTrigger: { trigger: rule.parentElement, start: 'top 86%', once: true },
      });
    }

    let mounted = true;
    const refresh = () => {
      if (mounted) ScrollTrigger.refresh();
    };

    document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    const subjects = [...hero.querySelectorAll('img')];
    Promise.allSettled(subjects.map((image) => image.decode())).then(refresh);

    return () => {
      mounted = false;
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, page);

  motion.add({
    desktop: '(min-width: 940px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)',
    enabled: '(prefers-reduced-motion: no-preference)',
  }, ({ conditions }) => {
    const isDesktop = conditions.desktop;
    const reel = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: hero,
        start: () => 'top top+=' + header.offsetHeight,
        end: isDesktop ? () => '+=' + Math.round(window.innerHeight * 0.66) : 'bottom 32%',
        pin: isDesktop,
        scrub: 0.55,
        invalidateOnRefresh: true,
      },
    });

    reel
      .to('[data-hero-progress]', { scaleX: 1, duration: 1 }, 0)
      .to('[data-bean-travel]', { scale: 0.76, y: -18, rotation: 7, duration: 0.37 }, 0.03)
      .to('[data-pour]', { opacity: 1, scale: 1, clipPath: 'ellipse(98% 108% at 56% 50%)', duration: 0.65 }, 0.23)
      .to('[data-bean-travel]', { scale: 0.32, y: 15, opacity: 0, duration: 0.49 }, 0.37);
  }, page);

  motion.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const bean = hero.querySelector('[data-bean-pointer]');
    const moveX = gsap.quickTo(bean, 'x', { duration: 0.45, ease: 'power3.out' });
    const moveY = gsap.quickTo(bean, 'y', { duration: 0.45, ease: 'power3.out' });
    const reset = () => {
      moveX(0);
      moveY(0);
    };
    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = hero.getBoundingClientRect();
      moveX(gsap.utils.clamp(-1, 1, (event.clientX - rect.left) / rect.width * 2 - 1) * 23);
      moveY(gsap.utils.clamp(-1, 1, (event.clientY - rect.top) / rect.height * 2 - 1) * 17);
    };

    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', reset);

    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', reset);
    };
  }, page);

  return () => {
    window.removeEventListener('hashchange', syncCategory);
    if (jump !== null) cancelAnimationFrame(jump);
    motion.revert();
  };
}
