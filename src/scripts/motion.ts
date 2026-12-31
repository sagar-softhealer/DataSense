import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeCleanup: (() => void) | null = null;

export function cleanupDataSenseMotion(): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

export function initDataSenseMotion(): void {
  cleanupDataSenseMotion();

  const mm = gsap.matchMedia();
  const cleanups: Array<() => void> = [];

  // Sticky header elevation on scroll
  const headerWrap = document.querySelector<HTMLElement>('.site-header-wrap');
  const onScrollHeader = () => {
    if (!headerWrap) return;
    headerWrap.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  cleanups.push(() => window.removeEventListener('scroll', onScrollHeader));

  // Mobile nav drawer
  const menuBtn = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const primaryNav = document.querySelector<HTMLElement>('#primary-nav');
  if (menuBtn && primaryNav) {
    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open navigation');
      primaryNav.classList.remove('is-open');
    };
    const toggleMenu = () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      primaryNav.classList.toggle('is-open', !open);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    menuBtn.addEventListener('click', toggleMenu);
    document.addEventListener('keydown', onKeyDown);
    const navLinks = Array.from(primaryNav.querySelectorAll('a'));
    navLinks.forEach((link) => link.addEventListener('click', closeMenu));
    cleanups.push(() => {
      menuBtn.removeEventListener('click', toggleMenu);
      document.removeEventListener('keydown', onKeyDown);
      navLinks.forEach((link) => link.removeEventListener('click', closeMenu));
    });
  }

  // Sign In preview modal
  const signInTriggers = Array.from(document.querySelectorAll<HTMLElement>('[data-open-signin]'));
  const signInModal = document.querySelector<HTMLElement>('#signin-modal');
  if (signInModal) {
    const closeBtns = Array.from(signInModal.querySelectorAll<HTMLElement>('[data-close-modal]'));
    const openModal = () => {
      signInModal.hidden = false;
      const input = signInModal.querySelector<HTMLInputElement>('input');
      input?.focus();
    };
    const closeModal = () => {
      signInModal.hidden = true;
    };
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === signInModal) closeModal();
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !signInModal.hidden) closeModal();
    };
    signInTriggers.forEach((el) => el.addEventListener('click', openModal));
    closeBtns.forEach((el) => el.addEventListener('click', closeModal));
    signInModal.addEventListener('click', onBackdrop);
    document.addEventListener('keydown', onEsc);
    cleanups.push(() => {
      signInTriggers.forEach((el) => el.removeEventListener('click', openModal));
      closeBtns.forEach((el) => el.removeEventListener('click', closeModal));
      signInModal.removeEventListener('click', onBackdrop);
      document.removeEventListener('keydown', onEsc);
    });
  }

  // Interactive filter pills in Hero Preview Card
  const filterPills = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-row-filter]'));
  const previewRows = Array.from(document.querySelectorAll<HTMLElement>('.results-table .table-row:not(.table-heading)'));
  if (filterPills.length && previewRows.length) {
    filterPills.forEach((pill) => {
      const handler = () => {
        const filter = pill.dataset.rowFilter || 'all';
        filterPills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
        previewRows.forEach((row) => {
          const outcome = row.dataset.outcome || '';
          const match = filter === 'all' || outcome.includes(filter);
          row.classList.toggle('is-dimmed', !match);
        });
      };
      pill.addEventListener('click', handler);
      cleanups.push(() => pill.removeEventListener('click', handler));
    });
  }

  // GSAP Motion (respecting prefers-reduced-motion)
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const computedAccentSoft =
      getComputedStyle(document.documentElement).getPropertyValue('--accent-soft').trim() || '#E1ECEB';

    // 1. Hero / Page-Hero entrance choreography
    if (document.querySelector('.hero-copy')) {
      const intro = gsap.timeline({ defaults: { duration: 0.72, ease: 'power3.out' } });
      intro.from('.hero-copy > *', { y: 24, autoAlpha: 0, stagger: 0.08, clearProps: 'transform,opacity,visibility' });
      if (document.querySelector('.hero-visual')) {
        intro
          .from('.hero-check-card', { y: 20, autoAlpha: 0, stagger: 0.1, clearProps: 'transform,opacity,visibility' }, 0.16)
          .from('.routing-hub', { scale: 0.75, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.6)', clearProps: 'opacity,visibility' }, 0.28)
          .from('.preview-card', { y: 28, autoAlpha: 0, clearProps: 'transform,opacity,visibility' }, 0.34);
      }
    } else if (document.querySelector('.page-hero')) {
      gsap.from('.page-hero-grid > *', {
        y: 22,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      });
    }

    // 2. Hero live dual-channel verification pipeline
    const heroVisual = document.querySelector<HTMLElement>('.hero-visual');
    if (heroVisual) {
      const rows = Array.from(heroVisual.querySelectorAll<HTMLElement>('.results-table .table-row:not(.table-heading)'));
      const cards = Array.from(heroVisual.querySelectorAll<HTMLElement>('.hero-check-card'));
      const codes = heroVisual.querySelectorAll<HTMLElement>('.hero-check-card code');
      const statuses = heroVisual.querySelectorAll<HTMLElement>('.hero-check-result');
      const meters = heroVisual.querySelectorAll<HTMLElement>('.hero-check-meter');
      const summary = heroVisual.querySelector<HTMLElement>('.preview-summary-text b');
      const badge = heroVisual.querySelector<HTMLElement>('.complete-tag span');
      const tokenEstimate = heroVisual.querySelector<HTMLElement>('[data-hero-token-count]');
      const packets = Array.from(heroVisual.querySelectorAll<SVGPathElement>('.data-packet'));
      const hubRing = heroVisual.querySelector<HTMLElement>('.routing-hub-ring');
      const hub = heroVisual.querySelector<HTMLElement>('.routing-hub');

      packets.forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `26 ${len}`;
        gsap.set(path, { strokeDashoffset: len + 26, autoAlpha: 0 });
      });

      const originals = rows.map((row) => Array.from(row.children).slice(1).map((cell) => cell.innerHTML));
      const contacts = ['alex@studio.co', 'maya@north.io', 'jordan@co.work'];
      const numbers = ['+1 202 555 0147', '+44 20 7946 0921', '+91 98201 44120'];
      const emailOutcomes = ['✓ Valid · MX verified', '✓ Valid · MX verified', '! Review · Catch-all'];
      const waOutcomes = ['✓ Registered', '? Unknown', '✓ Registered'];
      const cumulativeTokens = ['2 tokens', '3 tokens', '5 tokens'];

      const resetRows = () => {
        rows.forEach((row) => {
          row.dataset.state = 'pending';
          Array.from(row.children)
            .slice(1)
            .forEach((cell) => {
              cell.textContent = 'Queued…';
            });
        });
        gsap.set(meters, { scaleX: 0 });
        if (summary) summary.textContent = 'Verifying contact batch';
        if (badge) badge.textContent = '0 / 3 checked';
        if (tokenEstimate) tokenEstimate.textContent = '0 tokens';
      };

      const heroFlow = gsap.timeline({ repeat: -1, repeatDelay: 2.0 });
      heroFlow.call(resetRows, [], 0);

      rows.forEach((row, i) => {
        const start = 0.25 + i * 3.8;
        heroFlow
          .call(
            () => {
              if (codes[0]) codes[0].textContent = contacts[i];
              if (codes[1]) codes[1].textContent = numbers[i];
              statuses.forEach((s) => {
                s.textContent = 'Checking signals…';
              });
              cards.forEach((c) => c.setAttribute('data-active', 'true'));
              row.dataset.state = 'checking';
              Array.from(row.children)
                .slice(1)
                .forEach((cell) => {
                  cell.textContent = 'Checking…';
                });
            },
            [],
            start
          )
          .set(meters, { scaleX: 0 }, start)
          .fromTo(codes, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'steps(16)' }, start)
          .fromTo(meters, { scaleX: 0 }, { scaleX: 1, duration: 1.0, stagger: 0.12, ease: 'power2.inOut' }, start + 0.35)
          .call(
            () => {
              if (statuses[0]) statuses[0].textContent = emailOutcomes[i];
              if (statuses[1]) statuses[1].textContent = waOutcomes[i];
            },
            [],
            start + 1.45
          );

        packets.forEach((path, pIdx) => {
          const len = path.getTotalLength();
          heroFlow.fromTo(
            path,
            { strokeDashoffset: len + 26, autoAlpha: 1 },
            { strokeDashoffset: -26, autoAlpha: 0, duration: 0.8, ease: 'power1.inOut' },
            start + 1.5 + pIdx * 0.1
          );
        });

        if (hubRing) {
          heroFlow.fromTo(
            hubRing,
            { scale: 0.85, autoAlpha: 0.9 },
            { scale: 1.65, autoAlpha: 0, duration: 0.7, ease: 'power2.out' },
            start + 1.95
          );
        }

        if (hub) {
          heroFlow.fromTo(
            hub,
            { scale: 1 },
            { scale: 1.1, duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.out' },
            start + 1.95
          );
        }

        heroFlow
          .call(
            () => {
              cards.forEach((c) => c.setAttribute('data-active', 'false'));
              Array.from(row.children)
                .slice(1)
                .forEach((cell, col) => {
                  cell.innerHTML = originals[i][col];
                });
              row.dataset.state = 'complete';
              if (badge) badge.textContent = `${i + 1} / 3 checked`;
              if (tokenEstimate) tokenEstimate.textContent = cumulativeTokens[i];
              if (i === 2 && summary) summary.textContent = 'Combined results ready';
            },
            [],
            start + 2.45
          )
          .fromTo(row, { backgroundColor: computedAccentSoft }, { backgroundColor: 'rgba(255, 255, 255, 0)', duration: 0.75 }, start + 2.45);
      });

      let heroInView = true;
      const syncPlayback = () => {
        heroFlow.paused(document.hidden || !heroInView);
      };
      const heroTrigger = ScrollTrigger.create({
        trigger: heroVisual,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          heroInView = self.isActive;
          syncPlayback();
        },
      });
      document.addEventListener('visibilitychange', syncPlayback);
      cleanups.push(() => {
        heroFlow.kill();
        document.removeEventListener('visibilitychange', syncPlayback);
        heroTrigger.kill();
      });
    }

    // 3. Channel Feature Check Demos
    document.querySelectorAll<HTMLElement>('[data-validation-demo]').forEach((demo) => {
      const replay = demo.querySelector<HTMLButtonElement>('.demo-replay');
      const codeEl = demo.querySelector<HTMLElement>('.demo-input code');
      const progressBar = demo.querySelector<HTMLElement>('.demo-progress i');
      const rows = demo.querySelectorAll('.demo-steps li');
      const ticks = demo.querySelectorAll('.demo-tick');
      const resultEl = demo.querySelector<HTMLElement>('.demo-result');

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          if (replay) replay.disabled = false;
        },
      });
      tl.fromTo(codeEl, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.65, ease: 'steps(18)' })
        .fromTo(progressBar, { scaleX: 0 }, { scaleX: 1, duration: 1.35, ease: 'power2.inOut' }, 0.2)
        .fromTo(rows, { autoAlpha: 0.25, x: 8 }, { autoAlpha: 1, x: 0, stagger: 0.35, duration: 0.3 }, 0.45)
        .fromTo(ticks, { scale: 0 }, { scale: 1, stagger: 0.35, duration: 0.28, ease: 'back.out(1.7)' }, 0.45)
        .fromTo(resultEl, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 1.75);

      const play = () => {
        if (replay) replay.disabled = true;
        tl.restart();
      };
      const trigger = ScrollTrigger.create({ trigger: demo, start: 'top 90%', once: true, onEnter: play });
      replay?.addEventListener('click', play);
      cleanups.push(() => {
        tl.kill();
        replay?.removeEventListener('click', play);
        trigger.kill();
        if (replay) replay.disabled = false;
      });
    });

    // 4. Staggered reveal groups & single reveals
    gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('.reveal');
      if (!items.length) return;
      gsap.from(items, {
        y: 26,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: group,
          start: 'top 92%',
          once: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
      if (el.closest('[data-stagger-group]')) return;
      gsap.from(el, {
        y: 24,
        autoAlpha: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      });
    });

    // 5. Workflow vertical scroll-progress rail & active step highlighting
    document.querySelectorAll<HTMLElement>('.steps-list').forEach((list) => {
      const fill = list.querySelector<HTMLElement>('.workflow-track-fill');
      if (fill) {
        gsap.from(fill, {
          scaleY: 0,
          transformOrigin: 'top',
          ease: 'none',
          scrollTrigger: {
            trigger: list,
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.45,
          },
        });
      }

      list.querySelectorAll<HTMLElement>('.workflow-step').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 65%',
          end: 'bottom 35%',
          toggleClass: 'is-active-step',
        });
      });
    });

    // Product-specific accents complement the section entrances.
    document.querySelectorAll<HTMLElement>('.pillar-card').forEach((card) => {
      gsap.from(card.querySelectorAll('.pillar-index, .pillar-badge'), { scale: .82, autoAlpha: 0, stagger: .12, duration: .5, ease: 'back.out(1.4)', scrollTrigger: { trigger: card, start: 'top 80%', once: true } });
    });
    document.querySelectorAll<HTMLElement>('.plan-card').forEach((card) => {
      gsap.from(card.querySelectorAll('.plan-includes > span'), { x: 14, autoAlpha: 0, stagger: .1, duration: .45, scrollTrigger: { trigger: card, start: 'top 75%', once: true } });
    });
    document.querySelectorAll<HTMLElement>('.trial-section').forEach((section) => {
      gsap.from(section.querySelectorAll('.allowance-head, .allowance-row'), { y: 14, autoAlpha: 0, stagger: .16, duration: .6, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 75%', once: true } });
    });

    // Refresh ScrollTrigger once web fonts settle
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  // Token Estimator interactive controller
  document.querySelectorAll<HTMLElement>('[data-token-estimator]').forEach((root) => {
    const slider = root.querySelector<HTMLInputElement>('[data-contact-slider]');
    const countLabel = root.querySelector<HTMLElement>('[data-contact-count]');
    const totalEl = root.querySelector<HTMLElement>('[data-total-tokens]');
    const rateEl = root.querySelector<HTMLElement>('[data-rate-label]');
    const presetBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-preset]'));
    const modeBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-checks-per-contact]'));

    let contacts = Number(slider?.value || 1000);
    let checksPerContact = 2;
    const counterState = { total: contacts * checksPerContact };

    const update = (animate = true) => {
      const targetTotal = contacts * checksPerContact;

      if (countLabel) countLabel.textContent = `${contacts.toLocaleString()} contacts`;
      if (rateEl) {
        rateEl.textContent =
          checksPerContact === 2 ? '2 tokens / contact' : '1 token / contact';
      }

      presetBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === contacts));
      });
      modeBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(Number(btn.dataset.checksPerContact) === checksPerContact));
      });

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (animate && !reduced && totalEl) {
        gsap.to(counterState, {
          total: targetTotal,
          duration: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            totalEl.textContent = `${Math.round(counterState.total).toLocaleString()} tokens`;
          },
        });
      } else if (totalEl) {
        counterState.total = targetTotal;
        totalEl.textContent = `${targetTotal.toLocaleString()} tokens`;
      }
    };

    const onSlider = () => {
      contacts = Number(slider?.value || 1000);
      update(false);
    };
    slider?.addEventListener('input', onSlider);

    presetBtns.forEach((btn) => {
      const handler = () => {
        contacts = Number(btn.dataset.preset || 1000);
        if (slider) slider.value = String(contacts);
        update(true);
      };
      btn.addEventListener('click', handler);
      cleanups.push(() => btn.removeEventListener('click', handler));
    });

    modeBtns.forEach((btn) => {
      const handler = () => {
        const nextCount = Number(btn.dataset.checksPerContact || 2);
        if (nextCount === 1 || nextCount === 2) {
          checksPerContact = nextCount;
          update(true);
        }
      };
      btn.addEventListener('click', handler);
      cleanups.push(() => btn.removeEventListener('click', handler));
    });

    update(false);
    cleanups.push(() => slider?.removeEventListener('input', onSlider));
  });

  activeCleanup = () => {
    mm.revert();
    cleanups.forEach((fn) => fn());
  };
}
