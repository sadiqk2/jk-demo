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
      const budget = contactForm.querySelector('#budget')?.value;
      const timeline = contactForm.querySelector('#timeline')?.value;
      const details = contactForm.querySelector('#details')?.value.trim();

      if (!name || !email || !details) {
        formStatus.textContent = 'Please complete your name, email address, and project requirements.';
        formStatus.style.background = '#fef2f2';
        formStatus.style.borderColor = '#fecaca';
        formStatus.style.color = '#991b1b';
        formStatus.classList.add('is-visible');
        return;
      }

      const scopeSummary = [service, budget, timeline].filter(Boolean).join(' · ');
      formStatus.innerHTML = `<strong>Thank you, ${name}!</strong> Your inquiry (<strong>${scopeSummary || 'Custom Project'}</strong>) has been prepared. Our Srinagar team will reach out to <strong>${email}</strong>${phone ? ` or <strong>${phone}</strong>` : ''} within 1 business day.`;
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
    '.service-card, .split, .why-card, .engagement-card, .project-card, .testimonial-card, .faq-item, .cta-banner'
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

  /* 8. Clickable Case Study Modal */
  const caseStudies = [
    {
      cat: 'E-Commerce',
      title: 'Multi-Vendor Artisan Marketplace',
      metric: '3.2× Faster Checkout',
      challenge: 'Regional craft sellers struggled with a slow, fragmented checkout flow and manual order reconciliation across spreadsheets.',
      solution: 'Engineered a multi-vendor Laravel marketplace with isolated seller portals, automated shipping rate calculation, and a streamlined one-page mobile checkout.',
      deliverables: [
        'Vendor onboarding, inventory & payout dashboard',
        'Multi-currency payment gateway integration',
        'Mobile-first checkout with sub-second page transitions'
      ],
      tags: ['Laravel', 'MySQL', 'Payment API']
    },
    {
      cat: 'Custom ERP & CRM',
      title: 'Healthcare Clinic & Billing Suite',
      metric: '40% Ops Time Saved',
      challenge: 'Multi-department clinics were relying on disconnected desktop billing tools and paper appointment logs, causing patient bottlenecks.',
      solution: 'Built a unified, role-based cloud suite in Symfony and MySQL covering patient intake, doctor scheduling, automated invoicing, and audit logs.',
      deliverables: [
        'Role-based access for reception, doctors & billing',
        'Automated PDF invoicing & daily financial reconciliation',
        'Encrypted cloud database with scheduled backups'
      ],
      tags: ['PHP / Symfony', 'MySQL', 'Cloud']
    },
    {
      cat: 'Web Platform',
      title: 'University Admissions & LMS Portal',
      metric: '99.9% Uptime',
      challenge: 'Peak admissions traffic repeatedly overwhelmed the legacy static portal, stalling student registrations and fee payments.',
      solution: 'Re-architected the admissions and student record portal on .NET with queued application processing, SSO authentication, and responsive mobile forms.',
      deliverables: [
        'High-concurrency online application & document upload',
        'Integrated fee collection & receipt generation',
        'Single Sign-On (SSO) & student record management'
      ],
      tags: ['.NET', 'Responsive UI', 'SSO']
    },
    {
      cat: 'Mobile App',
      title: 'Hospitality & Tour Booking App',
      metric: 'iOS & Android',
      challenge: 'Travelers booking multi-day itineraries lacked real-time schedule updates, offline access, and direct concierge communication.',
      solution: 'Delivered cross-platform iOS and Android apps backed by a Node.js API for live booking confirmations, itinerary tracking, and push alerts.',
      deliverables: [
        'Native-feel iOS & Android booking companion',
        'Real-time itinerary sync & push notifications',
        'Direct in-app concierge messaging'
      ],
      tags: ['Node.js', 'Mobile API', 'Push Alerts']
    },
    {
      cat: 'Custom ERP & CRM',
      title: 'Real Estate & Lead Management CRM',
      metric: 'Real-Time Inventory',
      challenge: 'Property agents lost qualified inquiries across WhatsApp, email, and spreadsheets with no centralized pipeline visibility.',
      solution: 'Developed a custom Laravel CRM that captures web leads automatically, matches prospects to live inventory, and tracks agent follow-ups.',
      deliverables: [
        'Automated lead capture & agent assignment rules',
        'Live property inventory & client document vault',
        'Executive conversion & pipeline analytics'
      ],
      tags: ['Laravel', 'REST API', 'Analytics']
    },
    {
      cat: 'Web Platform',
      title: 'Biotech & NGO Transparency Hub',
      metric: 'WCAG AA Accessible',
      challenge: 'An international research initiative needed a compliant, multilingual public portal paired with a private donor reporting intranet.',
      solution: 'Built an accessible, SEO-structured PHP web platform with searchable research archives and a secure role-gated intranet for stakeholders.',
      deliverables: [
        'WCAG AA accessible multilingual public portal',
        'Searchable research & publication repository',
        'Private donor reporting intranet'
      ],
      tags: ['PHP', 'SEO', 'Intranet']
    }
  ];

  const caseModal = document.getElementById('caseModal');
  if (caseModal) {
    const closeBtn = document.getElementById('caseModalClose');
    const catEl = document.getElementById('caseModalCat');
    const titleEl = document.getElementById('caseModalTitle');
    const metricEl = document.getElementById('caseModalMetric');
    const challengeEl = document.getElementById('caseModalChallenge');
    const solutionEl = document.getElementById('caseModalSolution');
    const deliverablesEl = document.getElementById('caseModalDeliverables');
    const tagsEl = document.getElementById('caseModalTags');

    const openCaseModal = (index) => {
      const data = caseStudies[index];
      if (!data) return;

      catEl.textContent = data.cat;
      titleEl.textContent = data.title;
      metricEl.textContent = data.metric;
      challengeEl.textContent = data.challenge;
      solutionEl.textContent = data.solution;
      deliverablesEl.innerHTML = data.deliverables.map((d) => `<li>• ${d}</li>`).join('');
      tagsEl.innerHTML = data.tags.map((t) => `<span class="tag-light">${t}</span>`).join('');

      caseModal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const closeCaseModal = () => {
      caseModal.hidden = true;
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.project-card[data-case-id]').forEach((card) => {
      card.addEventListener('click', () => openCaseModal(Number(card.dataset.caseId)));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCaseModal(Number(card.dataset.caseId));
        }
      });
    });

    closeBtn?.addEventListener('click', closeCaseModal);
    caseModal.addEventListener('click', (e) => {
      if (e.target === caseModal) closeCaseModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !caseModal.hidden) closeCaseModal();
    });
  }
})();
