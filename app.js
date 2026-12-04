(() => {
  'use strict';

  const preloader = document.getElementById('preloader');
  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.querySelector('.nav-links');

  const heroSection = document.getElementById('hero-4d');
  const stage4d = document.getElementById('stage4d');
  const layerZ0 = document.getElementById('layerZ0');
  const sceneOpening = document.getElementById('sceneOpening');
  const sceneTasting = document.getElementById('sceneTasting');
  const btnOpening = document.getElementById('btnOpening');
  const btnTasting = document.getElementById('btnTasting');
  const btnReplay = document.getElementById('btnReplay');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const scrollCue = document.getElementById('scrollCue');

  let activeScene = 'opening';
  let userLockedScene = false;
  let autoTimer = null;

  // 1. Fast Preloader Dismissal
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader?.classList.add('is-done');
      startAutoChoreography();
    }, 450);
  });

  // Fallback if load already fired
  if (document.readyState === 'complete') {
    setTimeout(() => {
      preloader?.classList.add('is-done');
      startAutoChoreography();
    }, 450);
  }

  // 2. Scene Switching (01 Opening <-> 02 Tasting)
  function setScene(sceneName, fromUser = false) {
    if (fromUser) {
      userLockedScene = true;
      clearTimeout(autoTimer);
    }
    if (activeScene === sceneName) return;
    activeScene = sceneName;

    if (sceneName === 'opening') {
      sceneOpening.classList.add('is-active');
      sceneTasting.classList.remove('is-active');
      btnOpening.classList.add('is-active');
      btnTasting.classList.remove('is-active');
      if (heroSubtitle) {
        heroSubtitle.textContent =
          'Slowly harvested from chemical-free Himalayan blossoms, gently filtered to preserve every natural enzyme, and bottled at the source in Srinagar.';
      }
    } else {
      sceneTasting.classList.add('is-active');
      sceneOpening.classList.remove('is-active');
      btnTasting.classList.add('is-active');
      btnOpening.classList.remove('is-active');
      if (heroSubtitle) {
        heroSubtitle.textContent =
          'Unfiltered, unheated, and alive with raw botanical aroma—experience the pure, velvety sweetness of Kashmir in every spoon.';
      }
    }
  }

  function startAutoChoreography() {
    clearTimeout(autoTimer);
    userLockedScene = false;
    setScene('opening', false);
    autoTimer = setTimeout(() => {
      if (!userLockedScene && window.scrollY < 120) {
        setScene('tasting', false);
      }
    }, 3200);
  }

  btnOpening?.addEventListener('click', () => setScene('opening', true));
  btnTasting?.addEventListener('click', () => setScene('tasting', true));
  btnReplay?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startAutoChoreography();
  });

  // 3. 4D Spatial Parallax & Idle Breathing (60fps Lerp)
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let lastPointerMove = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    targetX = nx;
    targetY = ny;
    lastPointerMove = performance.now();
  }, { passive: true });

  // 4. Lightweight Canvas Golden Pollen & Light Motes
  const canvas = document.getElementById('pollen-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let cw = 0;
  let ch = 0;

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = canvas.clientWidth;
    ch = canvas.clientHeight;
    canvas.width = cw * dpr;
    canvas.height = ch * dpr;
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles = Array.from({ length: 52 }, () => ({
      x: Math.random() * (cw || window.innerWidth),
      y: Math.random() * (ch || window.innerHeight),
      z: 0.3 + Math.random() * 0.9,
      r: 1.1 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.32,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  resizeCanvas();
  initParticles();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // 5. Scroll Handler (Header + Scroll-Scrubbed 4D Opening -> Tasting)
  function onScroll() {
    const sy = window.scrollY;
    header?.classList.toggle('is-scrolled', sy > 36);

    if (scrollCue) {
      scrollCue.style.opacity = sy > 80 ? '0' : '1';
    }

    if (heroSection && !userLockedScene) {
      const heroRect = heroSection.getBoundingClientRect();
      const totalScrollable = Math.max(1, heroSection.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -heroRect.top / totalScrollable));

      if (progress > 0.34 && sy > 40) {
        setScene('tasting', false);
      } else if (progress <= 0.2 && sy > 20) {
        setScene('opening', false);
      }
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Main 4D Render Loop (pauses when tab hidden or hero offscreen)
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tick(now) {
    if (!prefersReducedMotion && !document.hidden) {
      const heroInView = heroSection ? heroSection.getBoundingClientRect().bottom > 0 : true;

      if (heroInView) {
        // Gentle idle breathing if pointer hasn't moved recently
        if (now - lastPointerMove > 2200) {
          targetX = Math.sin(now * 0.0007) * 0.35;
          targetY = Math.cos(now * 0.00055) * 0.25;
        }

        currentX += (targetX - currentX) * 0.07;
        currentY += (targetY - currentY) * 0.07;

        if (stage4d) {
          const rotY = currentX * 8.5;
          const rotX = -currentY * 7.0;
          const shiftX = currentX * 12;
          const shiftY = currentY * 10;
          stage4d.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
        }

        if (layerZ0) {
          layerZ0.style.transform = `translate3d(${(-currentX * 18).toFixed(1)}px, ${(-currentY * 14).toFixed(1)}px, 0) scale(1.08)`;
        }

        // Draw golden pollen motes
        if (ctx && cw > 0 && ch > 0) {
          ctx.clearRect(0, 0, cw, ch);
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx + currentX * 0.35 * p.z;
            p.y += p.vy;
            p.phase += 0.02;

            if (p.y < -10) p.y = ch + 10;
            if (p.x < -10) p.x = cw + 10;
            if (p.x > cw + 10) p.x = -10;

            const shimmer = 0.65 + 0.35 * Math.sin(p.phase);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(249, 217, 118, ${(p.alpha * shimmer).toFixed(3)})`;
            ctx.fill();
          }
        }
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // 6. Subtle 3D Tilt on Portfolio & SKU Cards
  if (!prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 7. Mobile Navigation
  mobileMenuBtn?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 8. Portfolio Label Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const fullSrc = item.getAttribute('data-full');
      const title = item.getAttribute('data-title') || '';
      if (lightboxImg && fullSrc) {
        lightboxImg.src = fullSrc;
        lightboxImg.alt = title;
      }
      if (lightboxCaption) lightboxCaption.textContent = title;
      lightbox?.classList.add('is-open');
      lightbox?.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove('is-open');
    lightbox?.setAttribute('aria-hidden', 'true');
  }
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeOrderDrawer();
    }
  });

  // 9. Quick-Buy Order Drawer & Sticky Mobile Bar
  const orderDrawer = document.getElementById('orderDrawer');
  const orderBackdrop = document.getElementById('orderBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const packOptions = document.querySelectorAll('.pack-option');
  const payChips = document.querySelectorAll('.pay-chip');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const qtyValue = document.getElementById('qtyValue');
  const orderTotal = document.getElementById('orderTotal');
  const upiHint = document.getElementById('upiHint');
  const orderSubmitBtn = document.getElementById('orderSubmitBtn');
  const orderForm = document.getElementById('orderForm');
  const orderConfirmation = document.getElementById('orderConfirmation');
  const confirmText = document.getElementById('confirmText');
  const waDirectLink = document.getElementById('waDirectLink');
  const emailDirectLink = document.getElementById('emailDirectLink');
  const msbPrice = document.getElementById('msbPrice');
  const msbLabel = document.getElementById('msbLabel');

  const orderState = {
    sku: '500g',
    unitPrice: 699,
    qty: 1,
    method: 'whatsapp',
  };

  function updateOrderUI() {
    const total = orderState.unitPrice * orderState.qty;
    const formatted = `₹${total.toLocaleString('en-IN')}`;
    if (qtyValue) qtyValue.textContent = String(orderState.qty);
    if (orderTotal) orderTotal.textContent = `${formatted} INR`;
    if (msbPrice) msbPrice.textContent = formatted;
    if (msbLabel) msbLabel.textContent = `${orderState.qty}× ${orderState.sku} • Raw Floral Honey`;

    packOptions.forEach((opt) => {
      opt.classList.toggle('is-selected', opt.dataset.sku === orderState.sku);
    });
    payChips.forEach((chip) => {
      chip.classList.toggle('is-selected', chip.dataset.method === orderState.method);
    });

    if (upiHint) upiHint.hidden = orderState.method !== 'upi';
    if (orderSubmitBtn) {
      if (orderState.method === 'whatsapp') orderSubmitBtn.textContent = 'Send Order via WhatsApp';
      else if (orderState.method === 'upi') orderSubmitBtn.textContent = 'Request UPI QR & Confirm';
      else orderSubmitBtn.textContent = 'Send Order via Email';
    }
  }

  function openOrderDrawer(sku) {
    if (sku === '1kg') {
      orderState.sku = '1kg';
      orderState.unitPrice = 1398;
    } else if (sku === '500g') {
      orderState.sku = '500g';
      orderState.unitPrice = 699;
    }
    if (orderConfirmation) orderConfirmation.hidden = true;
    updateOrderUI();
    orderDrawer?.classList.add('is-open');
    orderBackdrop?.classList.add('is-open');
    orderDrawer?.setAttribute('aria-hidden', 'false');
    navLinks?.classList.remove('is-open');
  }

  function closeOrderDrawer() {
    orderDrawer?.classList.remove('is-open');
    orderBackdrop?.classList.remove('is-open');
    orderDrawer?.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-open-order]').forEach((btn) => {
    btn.addEventListener('click', () => openOrderDrawer(btn.getAttribute('data-open-order')));
  });
  drawerClose?.addEventListener('click', closeOrderDrawer);
  orderBackdrop?.addEventListener('click', closeOrderDrawer);

  packOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      orderState.sku = opt.dataset.sku || '500g';
      orderState.unitPrice = Number(opt.dataset.price || 699);
      updateOrderUI();
    });
  });

  payChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      orderState.method = chip.dataset.method || 'whatsapp';
      updateOrderUI();
    });
  });

  qtyMinus?.addEventListener('click', () => {
    if (orderState.qty > 1) {
      orderState.qty -= 1;
      updateOrderUI();
    }
  });
  qtyPlus?.addEventListener('click', () => {
    if (orderState.qty < 20) {
      orderState.qty += 1;
      updateOrderUI();
    }
  });

  orderForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName')?.value.trim() || '';
    const phone = document.getElementById('custPhone')?.value.trim() || '';
    const city = document.getElementById('custCity')?.value.trim() || '';
    const address = document.getElementById('custAddress')?.value.trim() || '';
    const total = (orderState.unitPrice * orderState.qty).toLocaleString('en-IN');

    const methodLabel =
      orderState.method === 'whatsapp'
        ? 'WhatsApp Order'
        : orderState.method === 'upi'
        ? 'UPI / Pay on Delivery'
        : 'Email Inquiry';

    const message = [
      'Hello Kongwattan Naturals,',
      `I would like to order:`,
      `• Product: Kongwattan Natural Floral Honey (${orderState.sku} Jar)`,
      `• Quantity: ${orderState.qty}`,
      `• Total: ₹${total} INR`,
      `• Batch: 260012 /N`,
      `• Payment Preference: ${methodLabel}`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• City/Pincode: ${city}`,
      address ? `• Address: ${address}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/?text=${encoded}`;
    const mailUrl = `mailto:care@kongwattannaturals.com?subject=${encodeURIComponent(
      `Order: ${orderState.qty}x Kongwattan ${orderState.sku} Honey`
    )}&body=${encoded}`;

    if (waDirectLink) waDirectLink.href = waUrl;
    if (emailDirectLink) emailDirectLink.href = mailUrl;
    if (confirmText) {
      confirmText.textContent = `${orderState.qty}× ${orderState.sku} Jar (₹${total} INR) for ${name} (${city}). Choose WhatsApp or Email below to send immediately:`;
    }
    if (orderConfirmation) orderConfirmation.hidden = false;

    if (orderState.method === 'email') {
      window.location.href = mailUrl;
    } else {
      window.open(waUrl, '_blank', 'noopener');
    }
  });
})();
