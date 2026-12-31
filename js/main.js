/* ==========================================================================
   Rotulación Digital EL TIGRE — Vanilla JS Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initPortfolioFiltersAndLightbox();
  initQuickQuoteBuilder();
});

/* --------------------------------------------------------------------------
   1. Mobile Hamburger Menu
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('nav-mobile');
  if (!toggle || !drawer) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    drawer.classList.toggle('is-open', isOpen);
  };

  toggle.addEventListener('click', () => {
    const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 900 && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   2. Portfolio Interactive Filters & Accessible Lightbox
   -------------------------------------------------------------------------- */
function initPortfolioFiltersAndLightbox() {
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.work-card[data-category]'));
  const counterEl = document.getElementById('portfolio-count');

  if (!cards.length) return;

  const updateCount = () => {
    if (!counterEl) return;
    const visible = cards.filter((c) => !c.classList.contains('is-hidden')).length;
    counterEl.textContent = `Mostrando ${visible} de ${cards.length} trabajos`;
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = target === 'todos' || cat === target;
        card.classList.toggle('is-hidden', !show);
      });

      updateCount();
    });
  });

  updateCount();

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCategory = document.getElementById('lightbox-category');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbWa = document.getElementById('lightbox-wa');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let activeList = [];
  let activeIndex = 0;
  let lastTrigger = null;

  const getVisibleCards = () => cards.filter((c) => !c.classList.contains('is-hidden'));

  const renderSlide = (index) => {
    if (!activeList.length) return;
    activeIndex = (index + activeList.length) % activeList.length;
    const card = activeList[activeIndex];
    const img = card.querySelector('img');
    const title = card.getAttribute('data-title') || '';
    const categoryLabel = card.getAttribute('data-label') || '';
    const desc = card.getAttribute('data-desc') || '';

    lbImg.src = img ? img.currentSrc || img.src : '';
    lbImg.alt = img ? img.alt : title;
    lbTitle.textContent = title;
    lbCategory.textContent = `${categoryLabel} · ${activeIndex + 1} / ${activeList.length}`;
    lbDesc.textContent = desc;

    const waMsg = `Hola Rotulación Digital EL TIGRE, vi el trabajo "${title}" en su portafolio y quiero cotizar algo similar.`;
    lbWa.href = `https://wa.me/529512229760?text=${encodeURIComponent(waMsg)}`;
  };

  const openLightbox = (card, trigger) => {
    activeList = getVisibleCards();
    const idx = activeList.indexOf(card);
    lastTrigger = trigger || null;
    renderSlide(idx >= 0 ? idx : 0);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  cards.forEach((card) => {
    const trigger = card.querySelector('.work-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openLightbox(card, trigger));
    }
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderSlide(activeIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderSlide(activeIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderSlide(activeIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(activeIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   3. Quick Quote WhatsApp Message Builder (contacto.html)
   -------------------------------------------------------------------------- */
function initQuickQuoteBuilder() {
  const serviceEl = document.getElementById('q-servicio');
  const sizeEl = document.getElementById('q-medidas');
  const designEl = document.getElementById('q-diseno');
  const waBtn = document.getElementById('whatsapp-quote-btn');

  if (!waBtn) return;

  const base = 'https://wa.me/529512229760?text=';

  const updateHref = () => {
    const servicio = serviceEl && serviceEl.value ? serviceEl.value : 'impresión / rotulación';
    const medidas = sizeEl && sizeEl.value.trim() ? sizeEl.value.trim() : 'por confirmar';
    const diseno = designEl && designEl.value ? designEl.value : 'por confirmar';

    const message = [
      'Hola Rotulación Digital EL TIGRE, quiero solicitar una cotización:',
      `- Servicio: ${servicio}`,
      `- Medidas aproximadas: ${medidas}`,
      `- Diseño: ${diseno}`,
      '¿Me pueden compartir precio y tiempo de entrega?'
    ].join('\n');

    waBtn.href = base + encodeURIComponent(message);
  };

  [serviceEl, sizeEl, designEl].forEach((el) => {
    if (el) {
      el.addEventListener('input', updateHref);
      el.addEventListener('change', updateHref);
    }
  });

  updateHref();
}
