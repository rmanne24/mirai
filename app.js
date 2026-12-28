/* ==========================================================================
   MIRAI LIFE SCIENCES PRIVATE LIMITED — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Subtle Scroll Reveal Animations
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
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Products Page: Category Search Filter
  const productSearch = document.getElementById('product-search');
  const categoryCards = document.querySelectorAll('[data-category-card]');
  const noResultsMsg = document.getElementById('no-category-results');

  if (productSearch && categoryCards.length > 0) {
    productSearch.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      let visibleCount = 0;

      categoryCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const match = text.includes(query);
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });

      if (noResultsMsg) {
        noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  // 4. Contact Page: Pre-populate Enquiry Form from URL Query (?product=...)
  const enquiryForm = document.getElementById('enquiry-form');
  const productSelect = document.getElementById('enquiry-product');
  const detailsField = document.getElementById('enquiry-details');

  if (productSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedProduct = params.get('product');
    const requestedNote = params.get('note');

    if (requestedProduct) {
      const options = Array.from(productSelect.options);
      const matched = options.find(
        (opt) => opt.value.toLowerCase() === requestedProduct.toLowerCase()
      );
      if (matched) {
        productSelect.value = matched.value;
      }
    }

    if (requestedNote && detailsField && !detailsField.value) {
      detailsField.value = `Enquiry regarding: ${requestedNote}\n`;
    }
  }

  // 5. Contact Page: Form Validation & Submission State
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

        if (!fieldValid) {
          isValid = false;
          input.classList.add('is-invalid');
          if (errEl) errEl.classList.add('is-visible');
        } else {
          input.classList.remove('is-invalid');
          if (errEl) errEl.classList.remove('is-visible');
        }
      });

      if (!isValid) return;

      // Show success state (ready to wire to backend / Formspree / EmailJS)
      const successBanner = document.getElementById('form-success');
      if (successBanner) {
        successBanner.classList.add('is-visible');
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      enquiryForm.reset();
    });
  }
});
