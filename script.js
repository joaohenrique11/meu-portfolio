const body = document.body;
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.main-nav a');
const langButtons = document.querySelectorAll('.lang-btn');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointerLight = document.querySelector('.pointer-light');
const scrollProgress = document.querySelector('.scroll-progress');
const STORAGE_KEY = 'portfolio-lang';
const THEME_STORAGE_KEY = 'portfolio-theme';

const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-label');
const metaThemeColor = document.getElementById('meta-theme-color');

const heroWin = document.getElementById('hero-win');
const winMinBtn = document.getElementById('win-min');
const winNextBtn = document.getElementById('win-next');
const winTabs = document.querySelectorAll('.win-tab');
const winBadge = document.getElementById('win-badge');
const winHeading = document.getElementById('win-heading');
const winDesc = document.getElementById('win-desc');
const winChips = document.getElementById('win-chips');
const winFootLabel = document.getElementById('win-foot-label');

const tickerBand = document.querySelector('.ticker-band');
const tickerToggle = document.getElementById('ticker-toggle');
const copyEmailBtn = document.getElementById('copy-email');

let currentLang = 'pt-BR';
let activePillar = 0;

const pillarData = {
  'pt-BR': [
    {
      tab: '01 Blue Team',
      badge: 'FOCO PRINCIPAL',
      heading: 'Defesa, análise de logs e detecção de ameaças',
      desc: 'Monitoramento contínuo de eventos, identificação de padrões anômalos e resposta orientada a evidências.',
      chips: ['SOC', 'Log Analysis', 'Threat Detection', 'Linux'],
      foot: 'IFPE Garanhuns • ADS'
    },
    {
      tab: '02 SIEM',
      badge: 'PROJETO DESTAQUE',
      heading: 'BlueEye SIEM: coleta, parser e alertas em tempo real',
      desc: 'Normalização de logs SSH em SQLite, regras de força bruta e notificações automáticas via Telegram Bot API.',
      chips: ['Python', 'FastAPI', 'SQLite', 'Docker'],
      foot: 'MITRE ATT&CK • Regras'
    },
    {
      tab: '03 Pentest',
      badge: 'AMBIENTE CONTROLADO',
      heading: 'Simulação ofensiva para fortalecer a defesa',
      desc: 'Testes controlados de força bruta e validação de superfícies de ataque em FTP, DVWA e SMB com Kali Linux.',
      chips: ['Kali Linux', 'Medusa', 'FTP / SMB', 'Vulnerabilidades'],
      foot: 'Estudo ético • Labs'
    },
    {
      tab: '04 Web Dev',
      badge: 'ENGENHARIA WEB',
      heading: 'Interfaces modernas com foco em código seguro',
      desc: 'Construção de aplicações web responsivas com React, Next.js e boas práticas desde a validação no frontend.',
      chips: ['React', 'Next.js', 'JavaScript', 'Git / GitHub'],
      foot: 'Boas práticas • UI'
    }
  ],
  en: [
    {
      tab: '01 Blue Team',
      badge: 'PRIMARY FOCUS',
      heading: 'Defense, log analysis, and threat detection',
      desc: 'Continuous event monitoring, anomalous pattern identification, and evidence-driven incident response.',
      chips: ['SOC', 'Log Analysis', 'Threat Detection', 'Linux'],
      foot: 'IFPE Garanhuns • ADS'
    },
    {
      tab: '02 SIEM',
      badge: 'FEATURED PROJECT',
      heading: 'BlueEye SIEM: collection, parser, and live alerts',
      desc: 'SSH log normalization in SQLite, brute-force rule detection, and automated alerts via Telegram Bot API.',
      chips: ['Python', 'FastAPI', 'SQLite', 'Docker'],
      foot: 'MITRE ATT&CK • Rules'
    },
    {
      tab: '03 Pentest',
      badge: 'CONTROLLED LABS',
      heading: 'Offensive simulation to strengthen defense',
      desc: 'Controlled brute-force simulations and attack-surface validation across FTP, DVWA, and SMB with Kali Linux.',
      chips: ['Kali Linux', 'Medusa', 'FTP / SMB', 'Vulnerabilities'],
      foot: 'Ethical study • Labs'
    },
    {
      tab: '04 Web Dev',
      badge: 'WEB ENGINEERING',
      heading: 'Modern interfaces built with secure coding practices',
      desc: 'Building responsive web applications with React, Next.js, and software engineering best practices.',
      chips: ['React', 'Next.js', 'JavaScript', 'Git / GitHub'],
      foot: 'Best practices • UI'
    }
  ]
};

const translations = {
  'pt-BR': {
    'meta.title': 'Portfólio | João Henrique',
    'meta.description': 'Portfólio de João Henrique — Cibersegurança, Blue Team, SIEM e Desenvolvimento Web em Garanhuns, PE.',
    skip: 'Pular para o conteúdo',
    'nav.brandAria': 'Voltar ao início do portfólio',
    'nav.aria': 'Navegação principal',
    'nav.langAria': 'Selecionar idioma',
    'theme.light': 'Claro',
    'theme.dark': 'Escuro',
    'theme.toLight': 'Ativar modo claro',
    'theme.toDark': 'Ativar modo escuro',
    'nav.home': 'Home',
    'nav.projects': 'Projetos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.menu': 'Menu',
    'hero.eyebrow': 'Cibersegurança • Blue Team • Desenvolvimento Web',
    'hero.greeting': 'Olá, eu sou',
    'hero.flowAria': 'Linux, Pentest, SIEM e Defesa',
    'hero.flowDefense': 'DEFESA',
    'hero.bio': 'Aprendendo como os sistemas funcionam para entender onde eles falham.',
    'hero.metricProjects': 'projetos',
    'hero.metricFocus': 'foco blue team',
    'hero.cta': 'Ver Projetos',
    'hero.contactCta': 'Falar comigo',
    'hero.status': 'Disponível para trabalho',
    'win.aria': 'Painel interativo de foco técnico',
    'win.minAria': 'Minimizar janela',
    'win.expandAria': 'Expandir janela',
    'win.nextAria': 'Alternar pilar técnico',
    'win.tabsAria': 'Pilares de atuação',
    'win.explore': 'Explorar projetos ↗',
    'ticker.aria': 'Áreas e tecnologias',
    'ticker.pause': 'Pausar',
    'ticker.play': 'Retomar',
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
    'projects.medusaStamp': 'Lab Ofensivo',
    'projects.medusaAlt': 'Terminal do Kali Linux executando ataque de força bruta em FTP com Medusa',
    'projects.medusaMeta': 'Kali Linux • Segurança Ofensiva',
    'projects.medusaTitle': 'Laboratório de Força Bruta com Medusa',
    'projects.medusaDesc': 'Simulação de ataques de força bruta em FTP, DVWA e SMB utilizando Kali Linux e Medusa em ambiente controlado.',
    'projects.passwordStamp': 'App Web',
    'projects.passwordAlt': 'Interface do Verificador de Força de Senhas',
    'projects.passwordMeta': 'Frontend • Segurança',
    'projects.passwordTitle': 'Verificador de Força de Senhas',
    'projects.passwordDesc': 'Verificador de Força de Senhas construído com HTML, CSS e JavaScript para validação de critérios de complexidade.',
    'projects.securityTag': 'Segurança',
    'about.index': '02 / SOBRE MIM',
    'about.manifesto': 'Entender como os sistemas funcionam na base para <strong>proteger, detectar falhas e construir software seguro.</strong>',
    'about.photoAlt': 'Foto de João Henrique',
    'about.roleTitle': 'Desenvolvedor full stack & Estudante de Cibersegurança',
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
    'contact.copyEmail': 'Copiar e-mail',
    'contact.copied': 'E-mail copiado!',
    'footer.tagline': 'Garanhuns, PE • Cibersegurança & Desenvolvimento'
  },
  en: {
    'meta.title': 'Portfolio | João Henrique',
    'meta.description': "João Henrique's Portfolio — Cybersecurity, Blue Team, SIEM, and Web Development in Garanhuns, PE.",
    skip: 'Skip to content',
    'nav.brandAria': 'Back to top of portfolio',
    'nav.aria': 'Main navigation',
    'nav.langAria': 'Select language',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.toLight': 'Switch to light mode',
    'theme.toDark': 'Switch to dark mode',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'hero.eyebrow': 'Cybersecurity • Blue Team • Web Development',
    'hero.greeting': "Hello, I'm",
    'hero.flowAria': 'Linux, Pentest, SIEM, and Defense',
    'hero.flowDefense': 'DEFENSE',
    'hero.bio': 'Learning how systems work to understand where they fail.',
    'hero.metricProjects': 'projects',
    'hero.metricFocus': 'blue team focus',
    'hero.cta': 'View Projects',
    'hero.contactCta': 'Get in touch',
    'hero.status': 'Available for work',
    'win.aria': 'Interactive technical focus panel',
    'win.minAria': 'Minimize window',
    'win.expandAria': 'Expand window',
    'win.nextAria': 'Switch technical pillar',
    'win.tabsAria': 'Core focus pillars',
    'win.explore': 'Explore projects ↗',
    'ticker.aria': 'Areas and technologies',
    'ticker.pause': 'Pause',
    'ticker.play': 'Resume',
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
    'projects.medusaStamp': 'Offensive Lab',
    'projects.medusaAlt': 'Kali Linux terminal running an FTP brute force attack with Medusa',
    'projects.medusaMeta': 'Kali Linux • Offensive Security',
    'projects.medusaTitle': 'Medusa Brute Force Lab',
    'projects.medusaDesc': 'Simulation of brute force attacks on FTP, DVWA, and SMB using Kali Linux and Medusa in a controlled environment.',
    'projects.passwordStamp': 'Web App',
    'projects.passwordAlt': 'Password Strength Checker interface',
    'projects.passwordMeta': 'Frontend • Security',
    'projects.passwordTitle': 'Password Strength Checker',
    'projects.passwordDesc': 'Password Strength Checker built with HTML, CSS, and JavaScript to validate password complexity criteria.',
    'projects.securityTag': 'Security',
    'about.index': '02 / ABOUT ME',
    'about.manifesto': 'Understanding how systems work at their core to <strong>protect, detect flaws, and build secure software.</strong>',
    'about.photoAlt': 'Photo of João Henrique',
    'about.roleTitle': 'Full Stack Developer & Cybersecurity Student',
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
    'contact.copyEmail': 'Copy email',
    'contact.copied': 'Email copied!',
    'footer.tagline': 'Garanhuns, PE • Cybersecurity & Development'
  }
};

function renderPillar(index) {
  const list = pillarData[currentLang] || pillarData['pt-BR'];
  activePillar = ((index % list.length) + list.length) % list.length;
  const item = list[activePillar];

  winTabs.forEach((tab, idx) => {
    const tabItem = list[idx];
    if (tabItem) tab.textContent = tabItem.tab;
    const isActive = idx === activePillar;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  if (winBadge) winBadge.textContent = item.badge;
  if (winHeading) winHeading.textContent = item.heading;
  if (winDesc) winDesc.textContent = item.desc;
  if (winFootLabel) winFootLabel.textContent = item.foot;

  if (winChips) {
    winChips.innerHTML = '';
    item.chips.forEach(chipText => {
      const span = document.createElement('span');
      span.textContent = chipText;
      winChips.appendChild(span);
    });
  }
}

function updateTickerLabel() {
  if (!tickerToggle || !tickerBand) return;
  const dict = translations[currentLang] || translations['pt-BR'];
  const paused = tickerBand.classList.contains('is-paused');
  tickerToggle.textContent = paused ? dict['ticker.play'] : dict['ticker.pause'];
  tickerToggle.setAttribute('aria-pressed', String(paused));
}

function updateThemeButton() {
  if (!themeToggle) return;
  const dict = translations[currentLang] || translations['pt-BR'];
  const isLight = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', isLight ? dict['theme.toDark'] : dict['theme.toLight']);
  if (themeLabel) {
    themeLabel.textContent = isLight ? dict['theme.dark'] : dict['theme.light'];
  }
}

function applyTheme(theme) {
  const activeTheme = theme === 'light' ? 'light' : 'dark';
  if (activeTheme === 'light') {
    document.documentElement.dataset.theme = 'light';
  } else {
    delete document.documentElement.dataset.theme;
  }

  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', activeTheme === 'light' ? '#f4f7fc' : '#0c121e');
  }

  updateThemeButton();

  try {
    localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function applyLanguage(lang) {
  const activeLang = translations[lang] ? lang : 'pt-BR';
  currentLang = activeLang;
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

  renderPillar(activePillar);
  updateTickerLabel();
  updateThemeButton();

  if (winMinBtn && heroWin) {
    const minimized = heroWin.classList.contains('is-minimized');
    winMinBtn.setAttribute('aria-label', minimized ? dict['win.expandAria'] : dict['win.minAria']);
  }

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

themeToggle?.addEventListener('click', () => {
  const isLight = document.documentElement.dataset.theme === 'light';
  applyTheme(isLight ? 'dark' : 'light');
});

winTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    if (heroWin?.classList.contains('is-minimized')) {
      heroWin.classList.remove('is-minimized');
      winMinBtn?.setAttribute('aria-expanded', 'true');
    }
    renderPillar(Number(tab.dataset.pillar || 0));
  });
});

winNextBtn?.addEventListener('click', () => {
  if (heroWin?.classList.contains('is-minimized')) {
    heroWin.classList.remove('is-minimized');
    winMinBtn?.setAttribute('aria-expanded', 'true');
  }
  renderPillar(activePillar + 1);
});

winMinBtn?.addEventListener('click', () => {
  if (!heroWin) return;
  const minimized = heroWin.classList.toggle('is-minimized');
  const dict = translations[currentLang] || translations['pt-BR'];
  winMinBtn.setAttribute('aria-expanded', String(!minimized));
  winMinBtn.setAttribute('aria-label', minimized ? dict['win.expandAria'] : dict['win.minAria']);
});

tickerToggle?.addEventListener('click', () => {
  if (!tickerBand) return;
  tickerBand.classList.toggle('is-paused');
  updateTickerLabel();
});

copyEmailBtn?.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email || 'joaoprogramadordev@gmail.com';
  const dict = translations[currentLang] || translations['pt-BR'];

  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }

  copyEmailBtn.textContent = dict['contact.copied'];
  copyEmailBtn.classList.add('is-copied');

  setTimeout(() => {
    const freshDict = translations[currentLang] || translations['pt-BR'];
    copyEmailBtn.textContent = freshDict['contact.copyEmail'];
    copyEmailBtn.classList.remove('is-copied');
  }, 2400);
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

  document.querySelectorAll('.btn-primary, .contact-links a, .copy-btn').forEach(item => {
    item.classList.add('magnetic');
    item.addEventListener('pointermove', event => {
      const rect = item.getBoundingClientRect();
      item.style.setProperty('--mx', `${(event.clientX - rect.left - rect.width / 2) * 0.1}px`);
      item.style.setProperty('--my', `${(event.clientY - rect.top - rect.height / 2) * 0.1}px`);
    });
    item.addEventListener('pointerleave', () => {
      item.style.setProperty('--mx', '0px');
      item.style.setProperty('--my', '0px');
    });
  });
}

let savedLang = 'pt-BR';
let savedTheme = 'dark';
try {
  savedLang = localStorage.getItem(STORAGE_KEY) || 'pt-BR';
  savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
} catch {
  savedLang = 'pt-BR';
  savedTheme = 'dark';
}

applyTheme(savedTheme);
applyLanguage(savedLang);
initMotion();
observeReveals();
