/* Abhishek Sharma — Portfolio interactions
   Vanilla JS · accessible · reduced-motion aware */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* DevOps-themed intro loader: visual simulation only, not a real deployment. */
  const loader = document.getElementById('devopsLoader');
  if (loader) {
    const percentageEl = document.getElementById('devopsPercentage');
    const statusEl = document.getElementById('devopsStatus');
    const barFillEl = document.getElementById('devopsBarFill');
    const ringProgressEl = document.getElementById('devopsRingProgress');
    const labelEl = document.getElementById('devopsLabel');
    const toolsContainer = document.getElementById('devopsTools');
    const mainElements = [...document.body.children].filter(el =>
      el.id !== 'devopsLoader' && !['SCRIPT', 'STYLE'].includes(el.tagName)
    );

    const stages = [
      { at: 0, text: '> initializing linux environment...', tool: 'Linux', pos: 'pos-0' },
      { at: 5, text: '> executing bash scripts...', tool: 'Bash', pos: 'pos-1' },
      { at: 10, text: '> configuring git repository...', tool: 'Git', pos: 'pos-2' },
      { at: 15, text: '> pulling from github...', tool: 'GitHub', pos: 'pos-3' },
      { at: 20, text: '> scanning with gitleaks...', tool: 'Gitleaks', pos: 'pos-4' },
      { at: 25, text: '> running tfsec analysis...', tool: 'tfsec', pos: 'pos-5' },
      { at: 30, text: '> linting terraform...', tool: 'TFLint', pos: 'pos-6' },
      { at: 35, text: '> loading terraform infrastructure...', tool: 'Terraform', pos: 'pos-7' },
      { at: 40, text: '> authenticating azure cli...', tool: 'Azure CLI', pos: 'pos-8' },
      { at: 45, text: '> deploying to azure...', tool: 'Azure', pos: 'pos-9' },
      { at: 50, text: '> configuring azure landing zone...', tool: 'Azure Landing Zone', pos: 'pos-0' },
      { at: 55, text: '> connecting aws resources...', tool: 'AWS', pos: 'pos-1' },
      { at: 60, text: '> configuring container runtime...', tool: 'Docker', pos: 'pos-2' },
      { at: 65, text: '> orchestrating kubernetes...', tool: 'Kubernetes', pos: 'pos-3' },
      { at: 70, text: '> deploying jenkins pipelines...', tool: 'Jenkins', pos: 'pos-4' },
      { at: 75, text: '> triggering github actions...', tool: 'GitHub Actions', pos: 'pos-5' },
      { at: 80, text: '> setting up prometheus metrics...', tool: 'Prometheus', pos: 'pos-6' },
      { at: 85, text: '> configuring grafana dashboards...', tool: 'Grafana', pos: 'pos-7' },
      { at: 90, text: '> attaching azure monitor...', tool: 'Azure Monitor', pos: 'pos-8' },
      { at: 95, text: '> compiling portfolio frontend...', tool: 'React / Web UI', pos: 'pos-9' }
    ];

    const required = [percentageEl, statusEl, barFillEl, ringProgressEl, labelEl, toolsContainer];
    const canAnimate = required.every(Boolean);

    const revealPage = () => {
      loader.classList.add('devops-loader--hidden');
      mainElements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      document.body.classList.remove('loading');
      window.setTimeout(() => { loader.style.display = 'none'; }, 850);
    };

    if (!canAnimate || reducedMotion || new URLSearchParams(location.search).get('loader') === 'skip') {
      revealPage();
    } else {
      document.body.classList.add('loading');
      mainElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(15px)';
        el.style.transition = 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)';
      });

      let stageIndex = -1;
      let start = 0;
      const duration = 4000;

      const finish = () => {
        percentageEl.textContent = '100%';
        barFillEl.style.width = '100%';
        ringProgressEl.style.strokeDashoffset = '0';
        labelEl.textContent = 'SYSTEM READY ✓';
        statusEl.textContent = '> DEVOPS ENVIRONMENT INITIALIZED';
        window.setTimeout(revealPage, 350);
      };

      const tick = now => {
        if (!start) start = now;
        const raw = Math.min((now - start) / duration, 1);
        const progress = Math.floor((1 - Math.pow(1 - raw, 2)) * 100);
        percentageEl.textContent = `${progress}%`;
        barFillEl.style.width = `${progress}%`;
        ringProgressEl.style.strokeDashoffset = String(289.026 * (1 - progress / 100));

        const next = stages.reduce((idx, stage, i) => progress >= stage.at ? i : idx, -1);
        if (next > stageIndex) {
          for (let i = stageIndex + 1; i <= next; i++) {
            const stage = stages[i];
            statusEl.textContent = stage.text;
            const item = document.createElement('div');
            item.className = `devops-loader__tool ${stage.pos}`;
            const name = document.createElement('span');
            name.textContent = stage.tool;
            const check = document.createElement('span');
            check.className = 'devops-loader__tool-check';
            check.textContent = '✓';
            item.append(name, check);
            toolsContainer.appendChild(item);
            requestAnimationFrame(() => item.classList.add('visible'));
          }
          stageIndex = next;
        }
        if (raw < 1) requestAnimationFrame(tick);
        else finish();
      };
      requestAnimationFrame(tick);
    }
  }

  /* Mobile navigation */
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  /* Scroll reveal with fallback */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('visible'));
  }

  /* Active navigation */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('#nav a[href^="#"]');
  const updateActiveNav = () => {
    const y = window.scrollY + 140;
    let active = '';
    sections.forEach(section => { if (section.offsetTop <= y) active = section.id; });
    navLinks.forEach(link => {
      const selected = link.getAttribute('href') === `#${active}`;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  let scrollQueued = false;
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      requestAnimationFrame(() => { updateActiveNav(); scrollQueued = false; });
      scrollQueued = true;
    }
  }, { passive: true });
  updateActiveNav();

  /* Cursor glow */
  const glow = document.querySelector('.cursor-glow');
  if (glow && !reducedMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let x = 0, y = 0, queued = false;
    window.addEventListener('pointermove', event => {
      x = event.clientX; y = event.clientY;
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => {
          glow.style.left = `${x}px`;
          glow.style.top = `${y}px`;
          queued = false;
        });
      }
    }, { passive: true });
  } else if (glow) glow.hidden = true;

  /* Tilt cards */
  if (!reducedMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      let queued = false;
      card.addEventListener('pointermove', event => {
        if (innerWidth < 850 || queued) return;
        queued = true;
        requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
          queued = false;
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    document.querySelectorAll('.btn').forEach(button => {
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        button.style.setProperty('--mouse-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
        button.style.setProperty('--mouse-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
      }, { passive: true });
      button.addEventListener('pointerleave', () => {
        button.style.removeProperty('--mouse-x');
        button.style.removeProperty('--mouse-y');
      });
    });
  }
})();


/* Architecture section: Git Flow / Trunk-Based interactive tabs */
(() => {
  const tabs = [...document.querySelectorAll('.strategy-tab')];
  const panels = {
    gitflow: document.getElementById('gitflowPanel'),
    trunk: document.getElementById('trunkPanel')
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.strategy;

      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
      });

      Object.entries(panels).forEach(([key, panel]) => {
        if (!panel) return;
        panel.hidden = key !== selected;
        panel.classList.toggle('active', key === selected);
      });
    });

    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const nextIndex = event.key === 'ArrowRight'
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  });

  document.querySelectorAll('.replay-flow').forEach(button => {
    button.addEventListener('click', () => {
      const panel = button.closest('.architecture-block')
        ?.querySelector('.strategy-panel:not([hidden])');
      const packet = panel?.querySelector('.flow-packet');
      if (!packet) return;
      const currentAnimation = getComputedStyle(packet).animation;
      packet.style.animation = 'none';
      void packet.offsetWidth;
      packet.style.animation = currentAnimation;
    });
  });
})();
