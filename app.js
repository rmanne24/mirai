/* ==========================================================================
   MIRAI LIFE SCIENCES PRIVATE LIMITED — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Compact Scroll State
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Gentle Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Products Page: Category Search Filter
  const productSearch = document.getElementById('product-search');
  const categoryCards = document.querySelectorAll('[data-category-card]');
  const noResultsMsg = document.getElementById('no-category-results');

  if (productSearch && categoryCards.length > 0) {
    productSearch.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      let visibleCount = 0;

      categoryCards.forEach((card) => {
        const match = card.textContent.toLowerCase().includes(query);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      if (noResultsMsg) {
        noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  // 5. Contact Page: Pre-populate Enquiry Form from URL Query (?product=...)
  const enquiryForm = document.getElementById('enquiry-form');
  const productSelect = document.getElementById('enquiry-product');
  const detailsField = document.getElementById('enquiry-details');

  if (productSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedProduct = params.get('product');
    const requestedNote = params.get('note');

    if (requestedProduct) {
      const matched = Array.from(productSelect.options).find(
        (opt) => opt.value.toLowerCase() === requestedProduct.toLowerCase()
      );
      if (matched) productSelect.value = matched.value;
    }

    if (requestedNote && detailsField && !detailsField.value) {
      detailsField.value = `Enquiry regarding: ${requestedNote}\n`;
    }
  }

  // 6. Contact Page: Form Validation & Submission State
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const requiredFields = [
        { id: 'enquiry-name', errId: 'err-name', type: 'text' },
        { id: 'enquiry-email', errId: 'err-email', type: 'email' },
        { id: 'enquiry-product', errId: 'err-product', type: 'select' },
        { id: 'enquiry-details', errId: 'err-details', type: 'text' },
      ];

      let isValid = true;

      requiredFields.forEach(({ id, errId, type }) => {
        const input = document.getElementById(id);
        const errEl = document.getElementById(errId);
        if (!input) return;

        const val = input.value.trim();
        let fieldValid = val.length > 0;
        if (fieldValid && type === 'email') {
          fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        }

        input.classList.toggle('is-invalid', !fieldValid);
        if (errEl) errEl.classList.toggle('is-visible', !fieldValid);
        if (!fieldValid) isValid = false;
      });

      if (!isValid) return;

      const successBanner = document.getElementById('form-success');
      if (successBanner) {
        successBanner.classList.add('is-visible');
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      enquiryForm.reset();
    });
  }
});
