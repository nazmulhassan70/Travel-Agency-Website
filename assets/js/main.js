/* =====================================================
   Perspec – Main JS with Locomotive Scroll
===================================================== */
document.addEventListener("DOMContentLoaded", function () {
  
  /* ======================
     Loader
  ====================== */
  (function () {
    const MAX_WAIT = 2500;
    let done = false;

    function hideLoader() {
      if (done) return;
      done = true;
      document.body.classList.add("loaded");
      setTimeout(initSmoothScroll, 100);
    }

    // Hide loader after window load or timeout
    window.addEventListener('load', hideLoader);
    setTimeout(hideLoader, MAX_WAIT);
  })();

  /* ======================
     Locomotive Smooth Scroll
  ====================== */
  let scroll;

  function initSmoothScroll() {
    if (typeof LocomotiveScroll === "undefined") return;

    scroll = new LocomotiveScroll({
      el: document.querySelector('[data-scroll-container]'),
      smooth: true,
      multiplier: 1,
      lerp: 0.1,
      tablet: { smooth: true },
      smartphone: { smooth: false }
    });

    /* ======================
       Back to Top
    ====================== */
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
      scroll.on("scroll", ({ scroll: s }) => {
        backToTop.classList.toggle("show", s.y > 300);
      });
    }
    if (backToTop) {
      backToTop.addEventListener("click", (e) => {
        e.preventDefault();
        scroll.scrollTo(0, {
          duration: 1000,
          easing: [0.25, 0.0, 0.35, 1.0]
        });
      });
    }

    /* ======================
       Anchor Navigation Fix
    ====================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;
        e.preventDefault();
        scroll.scrollTo(targetEl, {
          offset: -80,
          duration: 900,
          easing: [0.25, 0.0, 0.35, 1.0]
        });
      });
    });

    /* ======================
       Navbar Scroll Effect
    ====================== */
    const navbar = document.querySelector(".navbar, .custom-navbar");
    if (navbar) {
      let lastY = 0;
      scroll.on("scroll", ({ scroll: s }) => {
        const currentY = s.y;
        const isScrolled = currentY > 50;
        navbar.classList.toggle("scrolled", isScrolled);
        navbar.classList.toggle("is-scrolled", isScrolled);
        if (currentY > lastY && currentY > 100) {
          navbar.classList.add("scroll-down");
          navbar.classList.remove("scroll-up");
        } else {
          navbar.classList.add("scroll-up");
          navbar.classList.remove("scroll-down");
        }
        lastY = currentY;
      });
    }

    /* ======================
       Swiper Gallery
    ====================== */
    if (typeof Swiper !== "undefined" && document.querySelector(".testimonials-grid")) {
      new Swiper(".testimonials-grid", {
        slidesPerView: 3,
        spaceBetween: 32,
        loop: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        },
        navigation: {
          nextEl: ".swiper-next",
          prevEl: ".swiper-prev"
        },
        breakpoints: {
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 }
        },
        on: {
          init: function () { if (scroll) scroll.update(); },
          slideChangeTransitionEnd: function () { if (scroll) scroll.update(); }
        }
      });
    }

  } // end initSmoothScroll

  /* ================================
     FAQ ACCORDION
  ================================ */
  const faqButtons = document.querySelectorAll('.faq-question');
  if (faqButtons.length) {
    faqButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');
        faqButtons.forEach((otherBtn) => {
          const otherItem = otherBtn.parentElement;
          const otherAnswer = otherItem.querySelector('.faq-answer');
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            otherAnswer.style.maxHeight = '0';
          }
        });
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = '0';
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
        setTimeout(() => {
          if (typeof scroll !== 'undefined' && scroll) scroll.update();
        }, 400);
      });
    });
    faqButtons.forEach((btn) => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-answer');
      answer.style.maxHeight = '0';
    });
    const firstFaqItem = document.querySelector('.faq-item.active');
    if (firstFaqItem) {
      const firstAnswer = firstFaqItem.querySelector('.faq-answer');
      if (firstAnswer) firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
    }
  }

  /* ======================
     Mobile Navigation
  ====================== */
  const burger = document.getElementById("burgerMenu");
  const nav = document.getElementById("mobileNav");
  const dropdowns = document.querySelectorAll(".nav-item.home-dd, .nav-item.nav-new-dd");
  
  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("active");
      burger.classList.toggle("open");
      const spans = burger.querySelectorAll("span");
      if (spans.length >= 3) {
        spans[0].classList.toggle("rotate1");
        spans[1].classList.toggle("fade");
        spans[2].classList.toggle("rotate2");
      }
    });
  }

  const mobileLinks = document.querySelectorAll('#mobileNav a[href^="#"]');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 992) {
        nav.classList.remove('active');
        burger.classList.remove('open');
        const spans = burger.querySelectorAll('span');
        if (spans.length >= 3) {
          spans[0].classList.remove('rotate1');
          spans[1].classList.remove('fade');
          spans[2].classList.remove('rotate2');
        }
      }
    });
  });

  if (dropdowns.length) {
    dropdowns.forEach(drop => {
      const link = drop.querySelector(".nav-link");
      if (link) {
        link.addEventListener("click", (e) => {
          if (window.innerWidth <= 992) {
            e.preventDefault();
            drop.classList.toggle("show-dropdown");
          }
        });
      }
    });
  }

  /* ======================
     Custom Tabs
  ====================== */
  const tabButtons = document.querySelectorAll("#locationTabs .nav-link");
  const tabPanels = document.querySelectorAll(".tab-panel");
  if (tabButtons.length && tabPanels.length) {
    tabButtons.forEach(button => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-tab");
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabPanels.forEach(panel => panel.classList.remove("active"));
        button.classList.add("active");
        const targetPanel = document.querySelector(`.tab-panel[data-panel="${target}"]`);
        if (targetPanel) targetPanel.classList.add("active");
      });
    });
  }

  /* ==========================
     Gallery Filter Tabs 
  ========================== */
  const filterButtons = document.querySelectorAll('.gallery-filter .nav-link');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
        setTimeout(() => {
          if (scroll) scroll.update();
        }, 300);
      });
    });
  }

  /* ==========================
     Lightbox 
  ========================== */
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxPano = document.getElementById('lightboxPano');
  const lightboxClose = document.getElementById('lightboxClose');
  const overlay = document.querySelector('.lightbox-overlay');
  const galleryThumbs = document.querySelectorAll('.play-button, .gallery-item');
  
  if (lightbox && lightboxImage && lightboxPano && galleryThumbs.length) {
    galleryThumbs.forEach(item => {
      item.addEventListener('click', () => {
        const type = item.dataset.type;
        const src = item.dataset.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (type === 'image') {
          lightboxPano.style.display = 'none';
          lightboxImage.style.display = 'block';
          lightboxImage.src = src;
        }
        if (type === 'pano') {
          lightboxImage.style.display = 'none';
          lightboxPano.style.display = 'block';
          lightboxPano.src = src;
        }
      });
    });
    
    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      lightboxImage.src = '';
      lightboxPano.src = '';
    }
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (overlay) overlay.addEventListener('click', closeLightbox);
  }

  /* ================================
     CONTACT FORM
  ================================ */
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    const notif = document.createElement("div");
    notif.className = "form-notif";
    notif.style.cssText = `
      display: none;
      margin-top: 14px;
      padding: 12px 16px;
      border-radius: 6px;
      font-size: 0.92rem;
      font-weight: 500;
      transition: opacity 0.3s ease;
    `;
    contactForm.appendChild(notif);

    function showNotif(message, type = "success") {
      notif.textContent = message;
      notif.style.display = "block";
      notif.style.opacity = "1";
      if (type === "success") {
        notif.style.background = "#d1fae5";
        notif.style.color = "#065f46";
        notif.style.border = "1px solid #6ee7b7";
      } else {
        notif.style.background = "#fee2e2";
        notif.style.color = "#991b1b";
        notif.style.border = "1px solid #fca5a5";
      }
      setTimeout(() => {
        notif.style.opacity = "0";
        setTimeout(() => (notif.style.display = "none"), 300);
      }, 5000);
    }

    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const submitBtn = this.querySelector(".btn-submit");
      const originalHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = "Sending...";
      try {
        const response = await fetch("contact.php", {
          method: "POST",
          body: new FormData(contactForm),
        });
        const result = await response.json();
        if (result.success) {
          submitBtn.innerHTML = "✓ Message Sent";
          submitBtn.style.background = "#4CAF50";
          setTimeout(() => {
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
            submitBtn.style.background = "";
            showNotif("Thank you! We will contact you within 24 hours.", "success");
          }, 1800);
        } else {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHTML;
          showNotif(result.message || "Something went wrong. Please try again.", "error");
        }
      } catch (error) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
        showNotif("Network error. Please check your connection and try again.", "error");
      }
    });
  }

}); // end DOMContentLoaded

/* ======================
   Hero Swiper
====================== */
if (typeof Swiper !== 'undefined' && document.querySelector('.hero-swiper')) {
  new Swiper('.hero-swiper', {
    loop: true,
    speed: 1200,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    allowTouchMove: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.hero-slider .swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.hero-swiper-next',
      prevEl: '.hero-swiper-prev'
    }
  });
}

/* ======================
   Counter
====================== */
(function() {
  'use strict';
  
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters || counters.length === 0) return;
    const speed = 200;
    const observerOptions = { threshold: 0.5, rootMargin: '0px' };
    if (!('IntersectionObserver' in window)) {
      counters.forEach(counter => {
        if (counter) {
          const target = counter.getAttribute('data-target');
          if (target) counter.textContent = target;
        }
      });
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries || entries.length === 0) return;
      entries.forEach(entry => {
        if (entry && entry.isIntersecting && entry.target) {
          const counter = entry.target;
          const targetAttr = counter.getAttribute('data-target');
          if (!targetAttr || isNaN(targetAttr)) return;
          const target = +targetAttr;
          const increment = target / speed;
          let current = 0;
          counter.classList.add('counting');
          const updateCounter = () => {
            if (!counter || !document.body.contains(counter)) return;
            current += increment;
            if (current < target) {
              counter.textContent = Math.ceil(current);
              setTimeout(updateCounter, 10);
            } else {
              counter.textContent = target;
            }
          };
          updateCounter();
          observer.unobserve(counter);
        }
      });
    }, observerOptions);
    counters.forEach(counter => {
      if (counter && counter instanceof Element) {
        try { observer.observe(counter); } catch (error) { console.error('Error observing counter:', error); }
      }
    });
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateCounters);
  } else {
    animateCounters();
  }
})();

/* =====================================================
   DARK MODE TOGGLE
===================================================== */
const darkToggle = document.getElementById('dark-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  if (darkToggle) darkToggle.checked = true;
}

if (darkToggle) {
  darkToggle.addEventListener('change', () => {
    if (darkToggle.checked) {
      body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  });
}