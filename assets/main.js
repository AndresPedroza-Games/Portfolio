const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');
const navLinks = [...document.querySelectorAll('[data-nav-link]')];
const heroSection = document.querySelector('[data-hero-scroll]');
const sections = ['home', 'gameplay', 'projects', 'skills', 'about', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function updateHeroScrollytelling() {
  if (!heroSection || prefersReducedMotion.matches) return;

  const totalScrollable = Math.max(1, heroSection.offsetHeight - window.innerHeight);
  const progress = clamp(window.scrollY / totalScrollable, 0, 1);

  /* Text: elevates and fades out during the first 60% of the scroll */
  const textProgress = clamp(progress / 0.6, 0, 1);
  const textOpacity = 1 - Math.pow(textProgress, 1.35);
  const textScale = 1 + textProgress * 0.08;
  const textY = -textProgress * 44;

  /* Background image/video: scales smoothly and fades completely to black at 100% scroll */
  const mediaFadeProgress = clamp((progress - 0.18) / 0.8, 0, 1);
  const mediaOpacity = 1 - Math.pow(mediaFadeProgress, 1.5);
  const mediaScale = 1 + progress * 0.16;

  /* Scroll indicator disappears right as user starts scrolling */
  const cueOpacity = clamp(1 - progress * 6, 0, 1);

  heroSection.style.setProperty('--hero-media-scale', mediaScale.toFixed(4));
  heroSection.style.setProperty('--hero-media-opacity', mediaOpacity.toFixed(4));
  heroSection.style.setProperty('--hero-text-opacity', textOpacity.toFixed(4));
  heroSection.style.setProperty('--hero-text-scale', textScale.toFixed(4));
  heroSection.style.setProperty('--hero-text-y', `${textY.toFixed(1)}px`);
  heroSection.style.setProperty('--hero-cue-opacity', cueOpacity.toFixed(3));
}

function setHeaderState() {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 32);
}

function closeNavigation() {
  if (!nav || !navToggle) return;
  nav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
  header?.classList.remove('nav-active');
  document.body.classList.remove('nav-open');
}

function openNavigation() {
  if (!nav || !navToggle) return;
  nav.classList.add('is-open');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close navigation');
  header?.classList.add('nav-active');
  document.body.classList.add('nav-open');
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeNavigation();
  } else {
    openNavigation();
  }
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

document.addEventListener('click', (event) => {
  if (!nav?.classList.contains('is-open')) return;
  const target = event.target;
  if (!(target instanceof Node)) return;
  if (!nav.contains(target) && !navToggle?.contains(target)) {
    closeNavigation();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) closeNavigation();
});

/* Scroll state and active navigation */

function updateActiveNavigation() {
  if (!sections.length) return;

  let activeId = sections[0].id;
  const offset = 116;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) {
      activeId = section.id;
    }
  }

  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16;
  if (nearBottom) activeId = 'contact';

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

let scrollTicking = false;
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    updateHeroScrollytelling();
    setHeaderState();
    updateActiveNavigation();
    scrollTicking = false;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', updateHeroScrollytelling, { passive: true });
window.addEventListener('load', onScroll);
onScroll();

/* Reveal elements as they enter the viewport */

const revealItems = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* =========================================================
   Spotlight Projects Carousel Controller
   ========================================================= */

const carouselRoot = document.querySelector('[data-carousel-root]');

if (carouselRoot) {
  const track = carouselRoot.querySelector('[data-carousel-track]');
  const slides = [...carouselRoot.querySelectorAll('[data-carousel-slide]')];
  const tabs = [...carouselRoot.querySelectorAll('[data-carousel-tab]')];
  const selectButtons = [...carouselRoot.querySelectorAll('[data-carousel-select]')];
  const prevBtn = carouselRoot.querySelector('[data-carousel-prev]');
  const nextBtn = carouselRoot.querySelector('[data-carousel-next]');
  const currentCounter = carouselRoot.querySelector('[data-carousel-current]');
  const progressBar = carouselRoot.querySelector('[data-carousel-progress]');
  const liveStatus = carouselRoot.querySelector('[data-carousel-status]');

  let activeIndex = 0;
  const totalSlides = slides.length;

  function syncCarouselUI(index) {
    activeIndex = Math.max(0, Math.min(totalSlides - 1, index));

    slides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === activeIndex);
    });

    tabs.forEach((tab, idx) => {
      const isSelected = idx === activeIndex;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    if (currentCounter) {
      currentCounter.textContent = String(activeIndex + 1).padStart(2, '0');
    }

    if (progressBar) {
      const ratio = (activeIndex + 1) / totalSlides;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (prevBtn) {
      prevBtn.disabled = activeIndex === 0;
    }

    if (nextBtn) {
      nextBtn.disabled = activeIndex === totalSlides - 1;
    }

    if (liveStatus && slides[activeIndex]) {
      const title = slides[activeIndex].getAttribute('data-project-title') || '';
      liveStatus.textContent = `Showing project ${activeIndex + 1} of ${totalSlides}: ${title}`;
    }
  }

  function scrollToSlide(index, focusTab = false) {
    const targetIndex = Math.max(0, Math.min(totalSlides - 1, index));
    const targetSlide = slides[targetIndex];
    if (!track || !targetSlide) return;

    const trackStyle = window.getComputedStyle(track);
    const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
    const left = targetSlide.offsetLeft - padLeft;

    track.scrollTo({
      left,
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    });

    syncCarouselUI(targetIndex);

    if (focusTab && tabs[targetIndex]) {
      tabs[targetIndex].focus({ preventScroll: true });
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => scrollToSlide(idx));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollToSlide((idx + 1) % totalSlides, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollToSlide((idx - 1 + totalSlides) % totalSlides, true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        scrollToSlide(0, true);
      } else if (event.key === 'End') {
        event.preventDefault();
        scrollToSlide(totalSlides - 1, true);
      }
    });
  });

  selectButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-carousel-select') || 0);
      scrollToSlide(idx);
    });
  });

  prevBtn?.addEventListener('click', () => {
    scrollToSlide(activeIndex - 1);
  });

  nextBtn?.addEventListener('click', () => {
    scrollToSlide(activeIndex + 1);
  });

  track?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToSlide(activeIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      scrollToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      scrollToSlide(totalSlides - 1);
    }
  });

  /* Detect active slide on manual scroll */
  let trackScrollTicking = false;
  track?.addEventListener(
    'scroll',
    () => {
      if (trackScrollTicking) return;
      trackScrollTicking = true;
      window.requestAnimationFrame(() => {
        if (!track) return;
        const trackStyle = window.getComputedStyle(track);
        const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
        const currentScroll = track.scrollLeft + padLeft;

        let closestIndex = 0;
        let minDistance = Infinity;

        slides.forEach((slide, idx) => {
          const dist = Math.abs(slide.offsetLeft - currentScroll);
          if (dist < minDistance) {
            minDistance = dist;
            closestIndex = idx;
          }
        });

        if (closestIndex !== activeIndex) {
          syncCarouselUI(closestIndex);
        }
        trackScrollTicking = false;
      });
    },
    { passive: true }
  );

  /* Pointer drag support for desktop stage */
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;

  track?.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    const target = event.target;
    if (target instanceof Element && target.closest('button, a')) return;

    isDragging = true;
    startX = event.clientX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(event.pointerId);
  });

  track?.addEventListener('pointermove', (event) => {
    if (!isDragging || !track) return;
    const deltaX = event.clientX - startX;
    track.scrollLeft = startScrollLeft - deltaX;
  });

  function endDrag(event) {
    if (!isDragging || !track) return;
    isDragging = false;
    track.classList.remove('is-dragging');
    if (event && track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
    scrollToSlide(activeIndex);
  }

  track?.addEventListener('pointerup', endDrag);
  track?.addEventListener('pointercancel', endDrag);

  syncCarouselUI(0);
}

/* Keep the copyright year current */

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

/* =========================================================
   Gameplay Showcase Stage Controller
   ========================================================= */

const gameplayStage = document.querySelector('[data-gameplay-stage]');

if (gameplayStage) {
  const toggleBtn = gameplayStage.querySelector('[data-gameplay-toggle]');
  const toggleLabel = gameplayStage.querySelector('[data-gameplay-toggle-label]');
  const videoEl = gameplayStage.querySelector('[data-gameplay-video]');
  let isPaused = prefersReducedMotion.matches;

  function applyGameplayState() {
    gameplayStage.classList.toggle('is-paused', isPaused);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
      toggleBtn.setAttribute(
        'aria-label',
        isPaused ? 'Play gameplay preview' : 'Pause gameplay preview'
      );
    }
    if (toggleLabel) {
      toggleLabel.textContent = isPaused ? 'Play' : 'Pause';
    }
    if (videoEl instanceof HTMLVideoElement) {
      if (isPaused) {
        videoEl.pause();
      } else {
        videoEl.play().catch(() => {});
      }
    }
  }

  toggleBtn?.addEventListener('click', () => {
    isPaused = !isPaused;
    applyGameplayState();
  });

  applyGameplayState();
}
