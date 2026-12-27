const body = document.body;
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.main-nav a');
const langButtons = document.querySelectorAll('.lang-btn');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointerLight = document.querySelector('.pointer-light');
const scrollProgress = document.querySelector('.scroll-progress');
const STORAGE_KEY = 'portfolio-lang';

const translations = {
  'pt-BR': {
    'meta.title': 'Portfólio | João Henrique',
    'meta.description': 'Portfólio de João Henrique — Cibersegurança, Blue Team, SIEM e Desenvolvimento Web em Garanhuns, PE.',
    skip: 'Pular para o conteúdo',
    'nav.brandAria': 'Voltar ao início do portfólio',
    'nav.aria': 'Navegação principal',
    'nav.langAria': 'Selecionar idioma',
    'nav.home': 'Home',
    'nav.projects': 'Projetos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.menu': 'Menu',
    'hero.eyebrow': 'Cibersegurança • Blue Team • Desenvolvimento Web',
    'hero.greeting': 'Olá, eu sou',
    'hero.flowAria': 'Linux, Pentest, SIEM e Defesa',
    'hero.flowDefense': 'DEFESA',
    'hero.bio': 'Em formação em cibersegurança, aprendendo como os sistemas funcionam para entender onde eles falham.',
    'hero.metricProjects': 'projetos',
    'hero.metricFocus': 'foco blue team',
    'hero.cta': 'Ver Projetos',
    'hero.status': 'Disponível para trabalho',
    'projects.index': '01 / PROJETOS',
    'projects.title': 'Projetos<br>selecionados.',
    'projects.subtitle': 'Monitoramento de logs, simulações ofensivas em ambiente controlado e segurança aplicada ao desenvolvimento web.',
    'projects.featuredBadge': 'Projeto em destaque',
    'siem.header': 'BLUEEYE SIEM // MONITOR DE EVENTOS',
    'siem.active': 'DETECÇÃO ATIVA',
    'siem.step1Title': 'COLETA',
    'siem.step1Sub': 'Logs SSH',
    'siem.step2Sub': 'Normalização',
    'siem.step3Title': 'REGRAS',
    'siem.step4Title': 'ALERTA',
    'siem.logsHeader': 'EVENTOS NORMALIZADOS • SQLITE',
    'siem.log1': 'ssh.failed_login — threshold atingido por IP',
    'siem.log2': 'app/parser.py → evento normalizado salvo',
    'siem.log3': 'Alerta enviado via Telegram Bot API',
    'projects.blueeyeDesc': 'SIEM leve desenvolvido com Python e FastAPI para coleta e normalização de logs em SQLite, detecção baseada em regras — como tentativas de força bruta em SSH — e envio automático de alertas via Telegram, com ambiente pronto para execução em Docker.',
    'projects.viewProject': 'Ver Projeto',
    'projects.otherTitle': 'Outros projetos',
    'projects.otherBadge': 'PENTEST & SEGURANÇA WEB',
    'projects.medusaAlt': 'Terminal do Kali Linux executando ataque de força bruta em FTP com Medusa',
    'projects.medusaMeta': 'Kali Linux • Segurança Ofensiva',
    'projects.medusaTitle': 'Laboratório de Força Bruta com Medusa',
    'projects.medusaDesc': 'Simulação de ataques de força bruta em FTP, DVWA e SMB utilizando Kali Linux e Medusa em ambiente controlado.',
    'projects.passwordAlt': 'Interface do Verificador de Força de Senhas',
    'projects.passwordMeta': 'Frontend • Segurança',
    'projects.passwordTitle': 'Verificador de Força de Senhas',
    'projects.passwordDesc': 'Verificador de Força de Senhas construído com HTML, CSS e JavaScript para validação de critérios de complexidade.',
    'projects.securityTag': 'Segurança',
    'about.index': '02 / SOBRE MIM',
    'about.manifesto': 'Entender como os sistemas funcionam na base para <strong>proteger, detectar falhas e construir software seguro.</strong>',
    'about.photoAlt': 'Foto de João Henrique',
    'about.roleTitle': 'Desenvolvedor entusiasta em React e Next.js & Estudante de Cibersegurança',
    'about.campus': 'IFPE — Campus Garanhuns',
    'about.degree': 'Análise e Desenvolvimento de Sistemas',
    'about.bio': 'Profissional em formação, cursando Análise e Desenvolvimento de Sistemas no IFPE - Campus Garanhuns, com forte foco em Desenvolvimento Web e Cibersegurança, aplicando rigorosamente as boas práticas de engenharia de software.',
    'stacks.index': 'HABILIDADES & STACK',
    'stacks.subtitle': 'Base técnica em segurança defensiva, ofensiva e desenvolvimento web',
    'stacks.aria': 'Habilidades e tecnologias',
    'stacks.pentest': 'Pentest e Análise de Vulnerabilidades',
    'contact.index': '03 / CONTATO',
    'contact.subtitle': 'Disponível para trabalho em Garanhuns - PE ou remoto. Vamos conversar sobre segurança ou desenvolvimento?',
    'contact.title': 'Vamos construir<br><span>algo seguro.</span>',
    'contact.whatsappHref': 'https://wa.me/5587988244224?text=Ol%C3%A1%2C%20fiquei%20interessado%20no%20seu%20trabalho.%20Podemos%20conversar%3F',
    'footer.tagline': 'Garanhuns, PE • Cibersegurança & Desenvolvimento'
  },
  en: {
    'meta.title': 'Portfolio | João Henrique',
    'meta.description': "João Henrique's Portfolio — Cybersecurity, Blue Team, SIEM, and Web Development in Garanhuns, PE.",
    skip: 'Skip to content',
    'nav.brandAria': 'Back to top of portfolio',
    'nav.aria': 'Main navigation',
    'nav.langAria': 'Select language',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'hero.eyebrow': 'Cybersecurity • Blue Team • Web Development',
    'hero.greeting': "Hello, I'm",
    'hero.flowAria': 'Linux, Pentest, SIEM, and Defense',
    'hero.flowDefense': 'DEFENSE',
    'hero.bio': 'Training in cybersecurity, learning how systems work to understand where they fail.',
    'hero.metricProjects': 'projects',
    'hero.metricFocus': 'blue team focus',
    'hero.cta': 'View Projects',
    'hero.status': 'Available for work',
    'projects.index': '01 / PROJECTS',
    'projects.title': 'Selected<br>projects.',
    'projects.subtitle': 'Log monitoring, offensive simulations in controlled environments, and security applied to web development.',
    'projects.featuredBadge': 'Featured project',
    'siem.header': 'BLUEEYE SIEM // EVENT MONITOR',
    'siem.active': 'ACTIVE DETECTION',
    'siem.step1Title': 'COLLECTION',
    'siem.step1Sub': 'SSH Logs',
    'siem.step2Sub': 'Normalization',
    'siem.step3Title': 'RULES',
    'siem.step4Title': 'ALERT',
    'siem.logsHeader': 'NORMALIZED EVENTS • SQLITE',
    'siem.log1': 'ssh.failed_login — threshold reached per IP',
    'siem.log2': 'app/parser.py → normalized event stored',
    'siem.log3': 'Alert sent via Telegram Bot API',
    'projects.blueeyeDesc': 'Lightweight SIEM built with Python and FastAPI for log collection and normalization in SQLite, rule-based detection — such as SSH brute force attempts — and automated Telegram alerts, with a Docker-ready environment.',
    'projects.viewProject': 'View Project',
    'projects.otherTitle': 'Other projects',
    'projects.otherBadge': 'PENTEST & WEB SECURITY',
    'projects.medusaAlt': 'Kali Linux terminal running an FTP brute force attack with Medusa',
    'projects.medusaMeta': 'Kali Linux • Offensive Security',
    'projects.medusaTitle': 'Medusa Brute Force Lab',
    'projects.medusaDesc': 'Simulation of brute force attacks on FTP, DVWA, and SMB using Kali Linux and Medusa in a controlled environment.',
    'projects.passwordAlt': 'Password Strength Checker interface',
    'projects.passwordMeta': 'Frontend • Security',
    'projects.passwordTitle': 'Password Strength Checker',
    'projects.passwordDesc': 'Password Strength Checker built with HTML, CSS, and JavaScript to validate password complexity criteria.',
    'projects.securityTag': 'Security',
    'about.index': '02 / ABOUT ME',
    'about.manifesto': 'Understanding how systems work at their core to <strong>protect, detect flaws, and build secure software.</strong>',
    'about.photoAlt': 'Photo of João Henrique',
    'about.roleTitle': 'React & Next.js Enthusiast Developer & Cybersecurity Student',
    'about.campus': 'IFPE — Garanhuns Campus',
    'about.degree': 'Systems Analysis and Development',
    'about.bio': 'Developer in training, pursuing a degree in Systems Analysis and Development at IFPE - Garanhuns Campus, with a strong focus on Web Development and Cybersecurity, rigorously applying software engineering best practices.',
    'stacks.index': 'SKILLS & STACK',
    'stacks.subtitle': 'Technical foundation in defensive security, offensive security, and web development',
    'stacks.aria': 'Skills and technologies',
    'stacks.pentest': 'Pentest & Vulnerability Analysis',
    'contact.index': '03 / CONTACT',
    'contact.subtitle': 'Available for work in Garanhuns - PE or remotely. Let’s talk about security or development?',
    'contact.title': "Let's build<br><span>something secure.</span>",
    'contact.whatsappHref': 'https://wa.me/5587988244224?text=Hi%2C%20I%27m%20interested%20in%20your%20work.%20Can%20we%20talk%3F',
    'footer.tagline': 'Garanhuns, PE • Cybersecurity & Development'
  }
};

function applyLanguage(lang) {
  const activeLang = translations[lang] ? lang : 'pt-BR';
  const dict = translations[activeLang];

  document.documentElement.lang = activeLang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.dataset.i18nAttr.split(',').forEach(pair => {
      const [attr, key] = pair.split(':').map(part => part.trim());
      if (attr && key && dict[key] !== undefined) {
        el.setAttribute(attr, dict[key]);
      }
    });
  });

  langButtons.forEach(btn => {
    const isActive = btn.dataset.lang === activeLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  try {
    localStorage.setItem(STORAGE_KEY, activeLang);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

langButtons.forEach(button => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang);
  });
});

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

let savedLang = 'pt-BR';
try {
  savedLang = localStorage.getItem(STORAGE_KEY) || 'pt-BR';
} catch {
  savedLang = 'pt-BR';
}

applyLanguage(savedLang);
initMotion();
observeReveals();
