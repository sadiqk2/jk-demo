/**
 * Cobient® — Interactive UI & Navigation Controller
 */
(() => {
  'use strict';

  /* 1. Mobile Navigation Toggle */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Interactive 7-Phase Delivery Process */
  const phases = [
    {
      num: 'PHASE 01 OF 07',
      title: 'Discovery & Consultation',
      desc: 'We begin with a free consultation to understand your business model, target audience, functional goals, and design preferences—ensuring total alignment before a single line of code is written.',
      deliverables: [
        'Business requirements & audience brief',
        'Technical feasibility & stack recommendation',
        'Initial timeline & budget alignment'
      ]
    },
    {
      num: 'PHASE 02 OF 07',
      title: 'Planning & Proposal',
      desc: 'We translate your requirements into a structured project roadmap, defining clear scope, milestones, architecture, and transparent pricing with zero hidden fees.',
      deliverables: [
        'Detailed scope & milestone schedule',
        'Information architecture & sitemap',
        'Transparent contract & cost breakdown'
      ]
    },
    {
      num: 'PHASE 03 OF 07',
      title: 'Design & Mockups',
      desc: 'Our designers craft clean UI/UX wireframes and visual mockups tailored to your brand identity, iterating with you until every screen feels intuitive and sharp.',
      deliverables: [
        'Interactive wireframes & layout concepts',
        'Responsive desktop & mobile UI mockups',
        'Design system (typography, colors, components)'
      ]
    },
    {
      num: 'PHASE 04 OF 07',
      title: 'Development',
      desc: 'Our engineers turn approved designs into clean, scalable, and secure front-end and back-end code using modern frameworks such as Laravel, Symfony, Node.js, .NET, and MySQL.',
      deliverables: [
        'Weekly Agile progress demos',
        'Clean, documented front-end & API code',
        'Database schema & role-based security'
      ]
    },
    {
      num: 'PHASE 05 OF 07',
      title: 'Testing & Quality Assurance',
      desc: 'Before launch, our QA team rigorously tests responsiveness, page speed, SEO readiness, form validation, and cross-browser compatibility across real devices.',
      deliverables: [
        'Cross-browser & mobile viewport verification',
        'Performance, speed & SEO readiness audit',
        'Security & data-handling validation'
      ]
    },
    {
      num: 'PHASE 06 OF 07',
      title: 'Launch',
      desc: 'Once you sign off, we deploy your website or application cleanly to your chosen domain with SSL encryption, optimized hosting, and zero-downtime cutover.',
      deliverables: [
        'Production server & SSL configuration',
        'DNS & domain cutover verification',
        'Admin training & handover documentation'
      ]
    },
    {
      num: 'PHASE 07 OF 07',
      title: 'Post-Launch Support',
      desc: 'Our relationship continues after go-live with automated backups, security updates, performance monitoring, and free phone and email support whenever you need us.',
      deliverables: [
        'Scheduled backups & security patching',
        'Free phone & email technical support',
        'Continuous enhancements as you scale'
      ]
    }
  ];

  const processStepsEl = document.getElementById('processSteps');
  const phaseNumEl = document.getElementById('phaseNum');
  const phaseTitleEl = document.getElementById('phaseTitle');
  const phaseDescEl = document.getElementById('phaseDesc');
  const phaseDeliverablesEl = document.getElementById('phaseDeliverables');

  if (processStepsEl && phaseNumEl && phaseTitleEl && phaseDescEl && phaseDeliverablesEl) {
    const stepButtons = Array.from(processStepsEl.querySelectorAll('.process-step-btn'));

    const selectPhase = (index) => {
      const data = phases[index];
      if (!data) return;

      stepButtons.forEach((btn, idx) => {
        const active = idx === index;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      phaseNumEl.textContent = data.num;
      phaseTitleEl.textContent = data.title;
      phaseDescEl.textContent = data.desc;
      phaseDeliverablesEl.innerHTML = data.deliverables
        .map((item) => `<li>• ${item}</li>`)
        .join('');
    };

    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.phase);
        selectPhase(idx);
      });
    });
  }

  /* 3. Portfolio Category Filter */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        projectCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* 4. FAQ Accordion */
  const faqItems = document.querySelectorAll('.faq-item');

  if (faqItems.length) {
    faqItems.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        faqItems.forEach((other) => {
          other.classList.remove('is-open');
          const otherTrigger = other.querySelector('.faq-trigger');
          const otherPanel = other.querySelector('.faq-panel');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
  }

  /* 5. Contact Form Validation & Submission */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('#name')?.value.trim();
      const phone = contactForm.querySelector('#phone')?.value.trim();
      const email = contactForm.querySelector('#email')?.value.trim();
      const service = contactForm.querySelector('#service')?.value;
      const details = contactForm.querySelector('#details')?.value.trim();

      if (!name || !email || !details) {
        formStatus.textContent = 'Please complete your name, email address, and project requirements.';
        formStatus.style.background = '#fef2f2';
        formStatus.style.borderColor = '#fecaca';
        formStatus.style.color = '#991b1b';
        formStatus.classList.add('is-visible');
        return;
      }

      formStatus.innerHTML = `<strong>Thank you, ${name}!</strong> Your inquiry for <strong>${service || 'your project'}</strong> has been prepared. Our Srinagar team will reach out to <strong>${email}</strong>${phone ? ` or <strong>${phone}</strong>` : ''} within 1 business day.`;
      formStatus.style.background = '#ecfdf5';
      formStatus.style.borderColor = '#a7f3d0';
      formStatus.style.color = '#065f46';
      formStatus.classList.add('is-visible');
      contactForm.reset();
    });
  }

  /* 6. Subtle Architectural Mesh Canvas (Hero Background) */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const meshCanvas = document.getElementById('heroMeshCanvas');

  if (meshCanvas && !prefersReducedMotion) {
    const ctx = meshCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];

    const resize = () => {
      const rect = meshCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      meshCanvas.width = width * dpr;
      meshCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 26000), 42);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1.3
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.22;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
  }

  /* 7. Subtle Scroll-Triggered Reveal */
  const revealTargets = document.querySelectorAll(
    '.service-card, .split, .why-card, .project-card, .testimonial-card, .faq-item, .cta-banner'
  );

  if (revealTargets.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
})();
