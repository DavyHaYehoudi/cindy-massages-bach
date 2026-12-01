/* ==========================================================================
   Cindy Pantoustier — Script principal
   Menu mobile · vidéo d'accueil · apparition douce des sections
   ========================================================================== */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu mobile (hamburger) ---------- */
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.nav-toggle');

  if (nav && toggle) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('.nav-list a').forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) closeMenu();
    });

    window.matchMedia('(min-width: 761px)').addEventListener('change', (e) => {
      if (e.matches) closeMenu();
    });
  }

  /* ---------- Vidéo d'accueil ---------- */
  const video = document.querySelector('.hero__video');

  if (video) {
    // Version verticale pour mobile (facultative) : renseigner data-src-mobile dans index.html
    const mobileSrc = video.dataset.srcMobile;
    if (mobileSrc && window.matchMedia('(max-width: 760px)').matches) {
      video.src = mobileSrc;
      video.load();
    }

    // Si le fichier vidéo est introuvable, on masque la vidéo : l'image de remplacement reste visible
    const lastSource = video.querySelector('source:last-of-type');
    if (lastSource) lastSource.addEventListener('error', () => video.classList.add('is-hidden'));
    video.addEventListener('error', () => video.classList.add('is-hidden'));

    // Vidéo principale + copie floutée en fond du bandeau
    const videos = [video, document.querySelector('.hero__backdrop')].filter(Boolean);
    videos.forEach((v) => {
      if (reduceMotion) {
        // Le visiteur a demandé moins d'animations : on affiche l'image fixe
        v.removeAttribute('autoplay');
        v.pause();
      } else {
        const playPromise = v.play();
        if (playPromise) playPromise.catch(() => { /* lecture bloquée : l'image de remplacement reste affichée */ });
      }
    });
  }

  /* ---------- Apparition douce des sections ---------- */
  const revealItems = document.querySelectorAll('.reveal');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
