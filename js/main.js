/* ═══════════════════════════════════════════════════════
   PRODUCTIONS RAYN — Main JavaScript
   Features: Navbar scroll | Theme | Reveal | Stats |
             Portfolio filter | Lightbox | Reviews slider |
             Service expand | Contact form | Back to top
   ═══════════════════════════════════════════════════════ */

$(function () {
  'use strict';

  /* ── 1. NAVBAR SCROLL ─────────────────────────────── */
  const $nav = $('#mainNav');

  function handleNavScroll() {
    if ($(window).scrollTop() > 60) {
      $nav.addClass('scrolled');
    } else {
      $nav.removeClass('scrolled');
    }
  }

  $(window).on('scroll.nav', handleNavScroll);
  handleNavScroll();

  // Smooth close on mobile nav link click
  $nav.find('.nav-link').on('click', function () {
    const $collapse = $('#navMenu');
    if ($collapse.hasClass('show')) {
      new bootstrap.Collapse($collapse[0]).hide();
    }
  });

  /* ── 2. THEME TOGGLE ──────────────────────────────── */
  const $html     = $('html');
  const $themeBtn = $('#themeToggle');
  const $themeIcon = $('#themeIcon');

  function applyTheme(theme) {
    $html.attr('data-theme', theme);
    $themeIcon.attr('class', theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun');
    try { localStorage.setItem('rayn_theme', theme); } catch(e) {}
  }

  // Load saved theme
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('rayn_theme') || 'dark'; } catch(e) {}
  applyTheme(savedTheme);

  $themeBtn.on('click', function () {
    const current = $html.attr('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ── 3. SCROLL REVEAL ─────────────────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el   = entry.target;
          const delay = parseInt(el.dataset.delay || 0, 10);
          setTimeout(() => el.classList.add('revealed'), delay);
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

  /* ── 4. COUNTER ANIMATION ─────────────────────────── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

  /* ── 5. SERVICE EXPAND ────────────────────────────── */
  $(document).on('click', '.service-toggle', function () {
    const $btn    = $(this);
    const $expand = $btn.next('.service-expand');

    $btn.toggleClass('open');
    $expand.stop(true).slideToggle(300);
  });

  /* ── 6. PORTFOLIO FILTER ──────────────────────────── */
  const $filterBtns = $('.filter-btn');
  const $portItems  = $('.port-item');

  $filterBtns.on('click', function () {
    const filter = $(this).data('filter');

    $filterBtns.removeClass('active');
    $(this).addClass('active');

    $portItems.each(function () {
      const cat = $(this).data('cat');
      if (filter === 'all' || cat === filter) {
        $(this).removeClass('hidden').css({ opacity: 0, transform: 'translateY(20px)' })
          .animate({ opacity: 1 }, 350);
        $(this)[0].style.transform = 'translateY(0)';
      } else {
        $(this).addClass('hidden');
      }
    });
  });

  /* ── 7. LIGHTBOX ──────────────────────────────────── */
  const $lightbox      = $('#lightbox');
  const $lbImg         = $('#lightboxImg');
  const $lbVideo       = $('#lightboxVideo');
  const $lbCaption     = $('#lightboxCaption');
  const $lbClose       = $('#lightboxClose');

  function openLightbox(type, src, caption) {
    if (type === 'video') {
      $lbImg.hide();
      $lbVideo.attr('src', src).show();
    } else {
      $lbVideo.hide().attr('src', '');
      $lbImg.attr('src', src).show();
    }
    $lbCaption.text(caption || '');
    $lightbox.addClass('open');
    $('body').css('overflow', 'hidden');
  }

  function closeLightbox() {
    $lightbox.removeClass('open');
    $lbVideo[0].pause();
    $lbVideo.attr('src', '');
    $('body').css('overflow', '');
  }

  $(document).on('click', '.port-card', function () {
    const type    = $(this).data('lightbox');
    const src     = $(this).data('src');
    const caption = $(this).data('caption');
    openLightbox(type, src, caption);
  });

  $lbClose.on('click', closeLightbox);

  $lightbox.on('click', function (e) {
    if (e.target === this) closeLightbox();
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── 8. REVIEWS SLIDER ────────────────────────────── */
  const $track = $('#reviewsTrack');
  let reviewIdx = 0;
  let reviewCount;
  let reviewVisible;
  let reviewTotal;
  let autoSlide;

  function getReviewVisible() {
    const w = $(window).width();
    if (w >= 1200) return 3;
    if (w >= 768)  return 2;
    return 1;
  }

  function buildDots() {
    const $dots = $('#reviewDots');
    $dots.empty();
    reviewCount   = $track.find('.review-card').length;
    reviewVisible = getReviewVisible();
    reviewTotal   = Math.ceil(reviewCount / reviewVisible);

    for (let i = 0; i < reviewTotal; i++) {
      const $btn = $('<button>').attr('aria-label', 'Go to slide ' + (i + 1));
      if (i === reviewIdx) $btn.addClass('active');
      $btn.on('click', () => goToReview(i));
      $dots.append($btn);
    }
  }

  function goToReview(idx) {
    reviewIdx = Math.max(0, Math.min(idx, reviewTotal - 1));
    const cardW = $track.find('.review-card').first().outerWidth(true);
    const offset = reviewIdx * reviewVisible * cardW;
    $track.css('transform', 'translateX(-' + offset + 'px)');
    $('#reviewDots button').removeClass('active').eq(reviewIdx).addClass('active');
  }

  function startAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      goToReview((reviewIdx + 1) % reviewTotal);
    }, 5000);
  }

  function initReviews() {
    reviewIdx = 0;
    buildDots();
    goToReview(0);
    startAutoSlide();
  }

  initReviews();

  // Touch/swipe support
  let touchStartX = 0;
  $track[0].addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  $track[0].addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goToReview(diff > 0 ? reviewIdx + 1 : reviewIdx - 1);
      startAutoSlide();
    }
  }, { passive: true });

  $(window).on('resize.reviews', debounce(initReviews, 250));

  /* ── 9. CONTACT FORM ──────────────────────────────── */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const $form = $(this);
    const $btn  = $form.find('button[type="submit"]');

    // Basic validation
    let valid = true;
    $form.find('[required]').each(function () {
      if (!$(this).val().trim()) {
        $(this).css('border-color', '#e05252');
        valid = false;
      } else {
        $(this).css('border-color', '');
      }
    });

    if (!valid) return;

    // Simulate submission (replace with actual fetch/AJAX)
    $btn.prop('disabled', true).text('Sending...');

    setTimeout(() => {
      $form[0].reset();
      $btn.prop('disabled', false);
      const lang = document.documentElement.getAttribute('data-lang') || 'en';
      const msg  = (translations && translations[lang] && translations[lang].form_success)
        || 'Thank you! We\'ll be in touch shortly.';
      $('#formSuccess').html(msg).fadeIn(400);
      setTimeout(() => $('#formSuccess').fadeOut(400), 6000);
    }, 1200);
  });

  // Reset field error on input
  $('#contactForm input, #contactForm textarea').on('input', function () {
    $(this).css('border-color', '');
  });

  /* ── 10. BACK TO TOP ──────────────────────────────── */
  const $backTop = $('#backTop');

  $(window).on('scroll.backtop', function () {
    if ($(this).scrollTop() > 500) {
      $backTop.addClass('visible');
    } else {
      $backTop.removeClass('visible');
    }
  });

  $backTop.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600, 'swing');
  });

  /* ── 11. ACTIVE NAV LINK (Scrollspy) ──────────────── */
  const sections = document.querySelectorAll('section[id]');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + id
            );
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach(s => navObserver.observe(s));

  /* ── UTILS ────────────────────────────────────────── */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }
});