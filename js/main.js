/* =================================================================
   js/main.js — Varxo Solutions
   Multi-page interactive functionality:
   - Dual-video background crossfade (Homepage)
   - Hero entrance animation (Homepage)
   - Global Navigation & Active Page Highlighting
   - Mobile Hamburger Menu
   - Smooth In-Page Anchor Scrolling
   - Scroll Reveal Animations (IntersectionObserver)
   - Back-to-Top Button
   - FAQ Accordion (Homepage & /faqs)
   - FAQ Category Filtering & Live Search (/faqs)
   - Netlify Forms Client Validation & AJAX Submission (/contact)
   ================================================================= */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =================================================================
     DUAL-VIDEO CROSSFADE (Homepage)
     ================================================================= */
  var videoA = document.getElementById('heroVideoA');
  var videoB = document.getElementById('heroVideoB');

  if (videoA && videoB && !prefersReducedMotion) {
    var activeVideo  = videoA;
    var standbyVideo = videoB;
    var CROSSFADE_BEFORE = 2.5;
    var FADE_DURATION    = 1600;
    var crossfading      = false;

    function startCrossfade() {
      if (crossfading) return;
      crossfading = true;

      standbyVideo.currentTime = 0;
      standbyVideo.play().catch(function () {});

      standbyVideo.style.transition = 'opacity ' + (FADE_DURATION / 1000) + 's ease';
      standbyVideo.style.opacity = '1';
      activeVideo.style.transition  = 'opacity ' + (FADE_DURATION / 1000) + 's ease';
      activeVideo.style.opacity     = '0';

      setTimeout(function () {
        activeVideo.pause();
        activeVideo.currentTime = 0;
        var tmp = activeVideo;
        activeVideo  = standbyVideo;
        standbyVideo = tmp;
        crossfading  = false;
      }, FADE_DURATION + 100);
    }

    function checkTime() {
      if (!activeVideo.duration) return;
      var remaining = activeVideo.duration - activeVideo.currentTime;
      if (remaining <= CROSSFADE_BEFORE && remaining > 0) {
        startCrossfade();
      }
    }

    videoA.addEventListener('timeupdate', function () {
      if (activeVideo === videoA) checkTime();
    });
    videoB.addEventListener('timeupdate', function () {
      if (activeVideo === videoB) checkTime();
    });

    videoA.play().catch(function () {
      videoA.style.display = 'none';
      videoB.style.display = 'none';
    });
  }

  /* =================================================================
     HERO ENTRANCE ANIMATION (Homepage)
     ================================================================= */
  var isHomepage = !!document.getElementById('heroLine1');

  if (isHomepage && !prefersReducedMotion) {
    function runHeroAnimation() {
      var line1    = document.getElementById('heroLine1');
      var line2    = document.getElementById('heroLine2');
      var badge    = document.getElementById('heroBadge');
      var desc     = document.getElementById('heroDesc');
      var cta      = document.getElementById('heroCta');
      var navLogo  = document.getElementById('navLogo');
      var navLinks = document.querySelectorAll('.nav-link');
      var navCta   = document.getElementById('navCta');
      var hamburger= document.getElementById('hamburger');

      var timings = [
        [badge,     100, { opacity: '1', transform: 'translateY(0)' }],
        [line1,     300, { transform: 'translateY(0)' }],
        [line2,     480, { transform: 'translateY(0)' }],
        [navLogo,   600, { opacity: '1', transform: 'translateY(0)' }],
        [desc,      720, { opacity: '1', transform: 'translateY(0)' }],
        [navCta,    700, { opacity: '1', transform: 'translateY(0)' }],
        [hamburger, 700, { opacity: '1', transform: 'translateY(0)' }],
      ];

      timings.forEach(function (item) {
        var el = item[0]; var delay = item[1]; var styles = item[2];
        if (!el) return;
        setTimeout(function () {
          if (el.classList) el.classList.add('visible');
          Object.keys(styles).forEach(function (prop) {
            el.style[prop] = styles[prop];
          });
        }, delay);
      });

      navLinks.forEach(function (link, i) {
        setTimeout(function () {
          link.style.opacity   = '1';
          link.style.transform = 'translateY(0)';
        }, 640 + i * 70);
      });

      setTimeout(function () {
        if (cta) {
          cta.style.opacity   = '1';
          cta.style.transform = 'translateY(0)';
        }
      }, 900);
    }

    var fontTimeout = setTimeout(runHeroAnimation, 1800);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        clearTimeout(fontTimeout);
        runHeroAnimation();
      });
    }
  } else {
    // Non-homepage or reduced motion: make nav visible immediately
    document.querySelectorAll('.hero-line').forEach(function (el) { el.style.transform = 'none'; });
    document.querySelectorAll('#heroBadge, #heroDesc, #heroCta, .nav-link, #navLogo, #navCta, .nav-hamburger').forEach(function (el) {
      el.style.opacity = '1'; el.style.transform = 'none';
    });
  }

  /* =================================================================
     NAVBAR SCROLL BEHAVIOUR & ACTIVE PAGE HIGHLIGHT
     ================================================================= */
  var navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // Highlight active page based on current URL path
  function highlightActiveNav() {
    var rawPath = (window.location.pathname || '').toLowerCase();
    var currentFile = rawPath.split('/').pop().split('#')[0].replace(/\.html$/, '');
    if (!currentFile || currentFile === 'index') {
      currentFile = 'home';
    }

    var navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');
    navLinks.forEach(function (link) {
      var href = (link.getAttribute('href') || '').toLowerCase();
      var linkFile = href.split('/').pop().split('#')[0].replace(/\.html$/, '');
      if (!linkFile || linkFile === 'index' || linkFile === '.') {
        linkFile = 'home';
      }

      if (currentFile === linkFile) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }
  highlightActiveNav();

  /* =================================================================
     MOBILE MENU
     ================================================================= */
  var hamburger   = document.getElementById('hamburger');
  var mobileMenu  = document.getElementById('mobileMenu');
  var mobileLinks = document.querySelectorAll('.mobile-menu-link, .mobile-menu-footer .btn');
  var isMenuOpen  = false;

  function openMenu() {
    isMenuOpen = true;
    if (hamburger) {
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Close menu');
    }
    if (mobileMenu) {
      mobileMenu.classList.add('open');
    }
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      var firstLink = mobileMenu ? mobileMenu.querySelector('.mobile-menu-link') : null;
      if (firstLink) firstLink.focus();
    }, 100);
  }

  function closeMenu() {
    isMenuOpen = false;
    if (hamburger) {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open menu');
      hamburger.focus();
    }
    if (mobileMenu) {
      mobileMenu.classList.remove('open');
    }
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      isMenuOpen ? closeMenu() : openMenu();
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (e) {
    if (isMenuOpen && mobileMenu && !mobileMenu.contains(e.target) && hamburger && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isMenuOpen) closeMenu();
  });

  /* =================================================================
     SMOOTH SCROLLING (For In-Page Anchors Only)
     ================================================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  /* =================================================================
     SCROLL REVEAL (IntersectionObserver)
     ================================================================= */
  if (!prefersReducedMotion) {
    var revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .timeline-step');

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .timeline-step').forEach(function (el) {
      el.classList.add('in-view');
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  /* =================================================================
     BACK TO TOP
     ================================================================= */
  var backToTop = document.getElementById('back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* =================================================================
     FAQ ACCORDION (Homepage & /faqs)
     ================================================================= */
  document.querySelectorAll('.faq-question').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.faq-item');
      if (!item) return;

      var isOpen = item.classList.contains('active');
      var container = item.closest('.faq-accordion');

      // Optional: close other open items in the same container
      if (container) {
        container.querySelectorAll('.faq-item.active').forEach(function (activeItem) {
          if (activeItem !== item) {
            activeItem.classList.remove('active');
            var btn = activeItem.querySelector('.faq-question');
            if (btn) btn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      item.classList.toggle('active', !isOpen);
      button.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  });

  /* =================================================================
     FAQ SEARCH & CATEGORY FILTERING (/faqs page)
     ================================================================= */
  var faqSearch = document.getElementById('faqSearch');
  var filterButtons = document.querySelectorAll('.faq-filter-btn');
  var dedicatedFaqItems = document.querySelectorAll('.faq-accordion-dedicated .faq-item');
  var activeCategory = 'all';

  if (dedicatedFaqItems.length > 0) {
    function filterFaqs() {
      var query = faqSearch ? faqSearch.value.trim().toLowerCase() : '';
      var visibleCount = 0;

      dedicatedFaqItems.forEach(function (item) {
        var cat = (item.getAttribute('data-category') || '').toLowerCase();
        var question = (item.querySelector('.faq-question') ? item.querySelector('.faq-question').textContent : '').toLowerCase();
        var answer = (item.querySelector('.faq-answer') ? item.querySelector('.faq-answer').textContent : '').toLowerCase();

        var matchesCategory = (activeCategory === 'all' || cat === activeCategory);
        var matchesQuery    = !query || (question.indexOf(query) !== -1 || answer.indexOf(query) !== -1);

        if (matchesCategory && matchesQuery) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
        }
      });

      // Toggle category section headers if their items are filtered out
      document.querySelectorAll('.faq-category-block').forEach(function (block) {
        var itemsInBlock = block.querySelectorAll('.faq-item');
        var visibleInBlock = block.querySelectorAll('.faq-item:not([style*="display: none"])');
        block.style.display = visibleInBlock.length > 0 ? '' : 'none';
      });

      // Show/hide no results notice
      var noResults = document.getElementById('faqNoResults');
      if (noResults) {
        noResults.style.display = (visibleCount === 0) ? 'block' : 'none';
      }
    }

    if (faqSearch) {
      faqSearch.addEventListener('input', filterFaqs);
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeCategory = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        filterFaqs();
      });
    });
  }

  /* =================================================================
     NETLIFY FORMS INTEGRATION (/contact)
     ================================================================= */
  var contactForm = document.getElementById('contactForm');

  if (contactForm) {
    var btnSubmit     = document.getElementById('submitBtn') || document.getElementById('btnSubmit');
    var btnSubmitText = btnSubmit ? (btnSubmit.querySelector('.btn-text') || document.getElementById('btnSubmitText')) : null;
    var btnSubmitIcon = btnSubmit ? (btnSubmit.querySelector('.btn-icon, svg') || document.getElementById('btnSubmitIcon')) : null;
    var successEl     = document.getElementById('formSuccess');
    var errorEl       = document.getElementById('formError');

    function resetButtonState() {
      if (btnSubmit) btnSubmit.disabled = false;
      if (btnSubmitText) btnSubmitText.textContent = 'Send Message';
      if (btnSubmitIcon) btnSubmitIcon.style.display = '';
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var firstInvalid = null;

      function validateField(fieldId, errorId, testFn) {
        var field  = document.getElementById(fieldId);
        var errMsg = document.getElementById(errorId);
        if (!field) return;
        var isValid = testFn(field.value.trim());
        field.classList.toggle('error', !isValid);
        field.setAttribute('aria-invalid', !isValid ? 'true' : 'false');
        if (errMsg) {
          errMsg.classList.toggle('visible', !isValid);
          errMsg.style.display = isValid ? 'none' : 'block';
        }
        if (!isValid) {
          valid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      }

      validateField('contactName',    'nameError',    function (v) { return v.length >= 2; });
      validateField('contactEmail',   'emailError',   function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
      validateField('contactMessage', 'messageError', function (v) { return v.length >= 10; });

      if (!valid) {
        if (successEl) {
          successEl.classList.remove('visible');
          successEl.style.display = 'none';
        }
        if (errorEl) {
          errorEl.classList.remove('visible');
          errorEl.style.display = 'none';
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Hide prior alerts before submission
      if (successEl) {
        successEl.classList.remove('visible');
        successEl.style.display = 'none';
      }
      if (errorEl) {
        errorEl.classList.remove('visible');
        errorEl.style.display = 'none';
      }

      if (btnSubmit) btnSubmit.disabled = true;
      if (btnSubmitText) btnSubmitText.textContent = 'Sending...';
      if (btnSubmitIcon) btnSubmitIcon.style.display = 'none';

      // Prepare payload formatted for Netlify Forms
      var formData = new FormData(contactForm);
      if (!formData.get('form-name')) {
        formData.append('form-name', 'contact');
      }

      var encodedBody = new URLSearchParams(formData).toString();

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedBody
      })
      .then(function (response) {
        resetButtonState();
        if (response.ok) {
          if (successEl) {
            successEl.classList.add('visible');
            successEl.style.display = 'flex';
          }
          if (errorEl) {
            errorEl.classList.remove('visible');
            errorEl.style.display = 'none';
          }
          contactForm.reset();
          contactForm.querySelectorAll('[aria-invalid]').forEach(function (el) {
            el.removeAttribute('aria-invalid');
          });
          setTimeout(function () {
            if (successEl) successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 100);
        } else {
          throw new Error('Form submission failed: status ' + response.status);
        }
      })
      .catch(function () {
        resetButtonState();
        if (errorEl) {
          errorEl.classList.add('visible');
          errorEl.style.display = 'block';
        }
        if (successEl) {
          successEl.classList.remove('visible');
          successEl.style.display = 'none';
        }
        setTimeout(function () {
          if (errorEl) errorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      });
    });

    // Clear field-level error styles on user typing or select changes
    contactForm.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(function (field) {
      function clearFieldError() {
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');
        var parentGroup = field.closest('.form-group') || field.parentElement;
        if (parentGroup) {
          var errMsg = parentGroup.querySelector('.form-error-msg');
          if (errMsg) {
            errMsg.classList.remove('visible');
            errMsg.style.display = 'none';
          }
        }
      }
      field.addEventListener('input', clearFieldError);
      field.addEventListener('change', clearFieldError);
    });
  }

  /* =================================================================
     PARALLAX (Homepage only)
     ================================================================= */
  if (isHomepage && !prefersReducedMotion) {
    var heroContent   = document.querySelector('.hero-content');
    var heroVideoWrap = document.querySelector('.hero-video-wrap');

    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      var hero = document.getElementById('hero');
      if (!hero) return;
      var heroH = hero.offsetHeight;
      if (scrollY > heroH) return;
      if (heroContent)   heroContent.style.transform   = 'translateY(' + (scrollY * 0.18) + 'px)';
      if (heroVideoWrap) heroVideoWrap.style.transform = 'translateY(' + (scrollY * 0.3)  + 'px)';
    }, { passive: true });
  }

  /* =================================================================
     PROJECT DETAILS MODAL / POPUP (/projects & Cards)
     ================================================================= */
  var projectsData = {
    restaurant: {
      title: 'Restaurant Website & Payment Integration',
      category: 'Hospitality & Dining • Web Platform',
      badge: 'In Progress',
      image: 'assets/preview-restaurant.svg',
      summary: 'A modern, high-conversion web presence designed for a dining establishment, combining an interactive visual menu showcase with a frictionless online table reservation system and secure payment processing.',
      objective: 'To replace static informational pages with a dynamic web application that reduces customer booking friction, highlights menu specialties, and supports automated table booking deposits.',
      capabilities: [
        'Dynamic visual menu with interactive category navigation',
        'Frictionless table reservation & guest booking flow',
        'Secure payment gateway integration for advance deposits',
        'Fully responsive layout optimized for mobile and desktop'
      ],
      tags: ['HTML5 / CSS3', 'Vanilla JavaScript', 'Payment APIs', 'Responsive Design']
    },
    architecture: {
      title: 'Architecture Website & Custom Dashboard',
      category: 'Architecture & Design • Cloud CMS & Dashboard',
      badge: 'In Progress',
      image: 'assets/preview-architecture.svg',
      summary: 'An editorial, visual-first digital portfolio paired with a custom administrative dashboard for real-time portfolio management, inquiry tracking, and cloud data synchronization.',
      objective: 'To provide the architectural studio with an elegant public showcase while giving the studio team full administrative control to publish new project case studies, manage imagery, and review incoming client inquiries without technical complexity.',
      capabilities: [
        'High-resolution architectural portfolio with category filters',
        'Real-time Supabase cloud database synchronization',
        'Custom administrative dashboard with secure authentication',
        'Client inquiry tracking and automated notification alerts'
      ],
      tags: ['Modern JavaScript', 'Supabase Database', 'Supabase Auth', 'RESTful Architecture', 'Cloud Storage']
    },
    mobile: {
      title: 'Custom Mobile Application',
      category: 'Agency Partner • Mobile Platform (Confidential)',
      badge: 'In Progress',
      image: 'assets/preview-mobile.svg',
      summary: 'Engineered under a non-disclosure agreement for a client agency partner, this cross-platform mobile application delivers fluid user experiences, real-time data synchronization, and enterprise-grade security.',
      objective: 'To build a robust mobile solution capable of functioning reliably across varying network conditions, featuring offline data persistence, instant cloud synchronization, and responsive gesture-based navigation.',
      capabilities: [
        'Native-speed cross-platform UI and fluid animations',
        'Offline-first local caching with automated sync on reconnection',
        'Secure token-based authentication and encrypted local storage',
        'Real-time data streaming and push notification support'
      ],
      tags: ['Cross-Platform Mobile', 'Cloud Backend', 'Secure Auth', 'Offline-First Caching', 'Real-Time Sync']
    }
  };

  var modal = document.getElementById('projectModal');
  var modalContent = document.getElementById('projectModalContent');
  var modalCloseBtn = document.getElementById('projectModalClose');
  var modalBackdrop = document.getElementById('projectModalBackdrop');
  var lastFocusedEl = null;

  function openProjectModal(projectId) {
    var data = projectsData[projectId];
    if (!data || !modal || !modalContent) return;

    lastFocusedEl = document.activeElement;

    var capabilitiesHtml = data.capabilities.map(function (c) {
      return '<li>' + c + '</li>';
    }).join('');

    var tagsHtml = data.tags.map(function (t) {
      return '<span class="project-tag">' + t + '</span>';
    }).join('');

    modalContent.innerHTML =
      '<div class="modal-project-visual">' +
        '<img src="' + data.image + '" alt="' + data.title + '" class="modal-project-img">' +
      '</div>' +
      '<div class="modal-project-header">' +
        '<div class="modal-project-badge">' + data.badge + '</div>' +
        '<div class="modal-project-category">' + data.category + '</div>' +
        '<h2 class="modal-project-title">' + data.title + '</h2>' +
        '<p class="modal-project-summary">' + data.summary + '</p>' +
      '</div>' +
      '<div class="modal-block">' +
        '<div class="modal-section-title">The Objective &amp; Scope</div>' +
        '<p>' + data.objective + '</p>' +
      '</div>' +
      '<div class="modal-block">' +
        '<div class="modal-section-title">Key Capabilities</div>' +
        '<ul class="modal-capabilities">' + capabilitiesHtml + '</ul>' +
      '</div>' +
      '<div class="modal-block">' +
        '<div class="modal-section-title">Technologies &amp; Architecture</div>' +
        '<div class="modal-tags">' + tagsHtml + '</div>' +
      '</div>' +
      '<div class="modal-actions">' +
        '<a href="contact.html" class="btn btn-primary">Start a Project Like This &rarr;</a>' +
      '</div>';

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (modal) {
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', closeProjectModal);
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeProjectModal();
      }
    });

    document.addEventListener('click', function (e) {
      var card = e.target.closest('[data-project-id]');
      if (card) {
        e.preventDefault();
        var id = card.getAttribute('data-project-id');
        openProjectModal(id);
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.hasAttribute && e.target.hasAttribute('data-project-id')) {
        e.preventDefault();
        var id = e.target.getAttribute('data-project-id');
        openProjectModal(id);
      }
    });
  }

  /* =================================================================
     IMAGE FALLBACK HANDLER (Unobtrusive delegated capturing listener)
     ================================================================= */
  function applyImageFallback(img) {
    if (!img || !img.getAttribute) return;
    var fallback = img.getAttribute('data-fallback');
    if (fallback && !img.hasAttribute('data-fallback-tried')) {
      img.setAttribute('data-fallback-tried', 'true');
      img.src = fallback;
    }
  }

  // Delegated capturing listener catches image error events as they occur
  document.addEventListener('error', function (event) {
    var target = event.target;
    if (target && target.tagName === 'IMG') {
      applyImageFallback(target);
    }
  }, true);

  // Check for any images that failed before the event listener was registered
  function checkExistingBrokenImages() {
    var imgs = document.querySelectorAll('img[data-fallback]:not([data-fallback-tried])');
    for (var i = 0; i < imgs.length; i++) {
      if (imgs[i].complete && imgs[i].naturalWidth === 0) {
        applyImageFallback(imgs[i]);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkExistingBrokenImages);
  } else {
    checkExistingBrokenImages();
  }

})();
