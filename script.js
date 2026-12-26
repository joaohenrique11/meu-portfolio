const body = document.body;
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.main-nav a');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointerLight = document.querySelector('.pointer-light');
const scrollProgress = document.querySelector('.scroll-progress');

function closeMenu() {
  body.classList.remove('menu-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}

menuButton?.addEventListener('click', () => {
  const open = body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

function observeReveals() {
  const revealTargets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealTargets.forEach(el => el.classList.add('in-view'));
    return;
  }

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => revealObserver.observe(el));

  requestAnimationFrame(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('in-view'));
  });
}

function initMotion() {
  if (reduceMotion) return;
  body.classList.add('motion-ready');

  let pointerFrame = 0;
  window.addEventListener('pointermove', event => {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = requestAnimationFrame(() => {
      if (pointerLight) {
        pointerLight.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
      const x = (event.clientX / window.innerWidth - 0.5) * 34;
      const y = (event.clientY / window.innerHeight - 0.5) * 34;
      document.documentElement.style.setProperty('--orbit-x', `${x}px`);
      document.documentElement.style.setProperty('--orbit-y', `${y}px`);
    });
  }, { passive: true });

  let scrollFrame = 0;
  const updateScrollProgress = () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      if (!scrollProgress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      scrollProgress.style.transform = `scaleX(${progress})`;
    });
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--ry', `${x * 7}deg`);
      card.style.setProperty('--rx', `${y * -7}deg`);
      card.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`);
      card.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });

  document.querySelectorAll('.round-link, .contact-links a').forEach(item => {
    item.classList.add('magnetic');
    item.addEventListener('pointermove', event => {
      const rect = item.getBoundingClientRect();
      item.style.setProperty('--mx', `${(event.clientX - rect.left - rect.width / 2) * 0.12}px`);
      item.style.setProperty('--my', `${(event.clientY - rect.top - rect.height / 2) * 0.12}px`);
    });
    item.addEventListener('pointerleave', () => {
      item.style.setProperty('--mx', '0px');
      item.style.setProperty('--my', '0px');
    });
  });

  document.querySelectorAll('.stack-cloud span').forEach((chip, index) => {
    chip.style.setProperty('--float-delay', `${index * -0.28}s`);
    chip.style.setProperty('--float-distance', `${5 + (index % 4) * 2}px`);
  });
}

initMotion();
observeReveals();
