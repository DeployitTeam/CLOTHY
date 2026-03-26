/* ============================================
   CLOTHY — Main Application Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- DOM References ----
  const navbar        = document.getElementById('navbar');
  const hamburgerBtn  = document.getElementById('hamburger-btn');
  const mobileMenu    = document.getElementById('mobile-menu');
  const searchBtn     = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose   = document.getElementById('search-close');
  const searchInput   = document.getElementById('search-input');
  const loginBtn      = document.getElementById('login-btn');
  const loginModal    = document.getElementById('login-modal');
  const loginClose    = document.getElementById('login-close');
  const loginBackdrop = document.getElementById('login-backdrop');
  const loginBack     = document.getElementById('login-back');

  // Hero elements
  const heroBg          = document.getElementById('hero-bg');
  const heroMedia       = document.getElementById('hero-media');
  const heroMediaOverlay= document.getElementById('hero-media-overlay');
  const heroTitle       = document.getElementById('hero-title');

  // ============================================
  // 1. NAVBAR — Scroll Effect
  // ============================================
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============================================
  // 2. MOBILE MENU
  // ============================================
  hamburgerBtn.addEventListener('click', () => {
    const isOpening = !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('is-open');

    // On mobile: force glass effect while menu is open
    if (window.innerWidth < 1024) {
      if (isOpening) {
        navbar.classList.add('scrolled');
      } else if (window.scrollY <= 50) {
        navbar.classList.remove('scrolled');
      }
    }
  });

  window.closeMobileMenu = () => {
    mobileMenu.classList.remove('open');
    hamburgerBtn.classList.remove('is-open');
    // Remove glass only if not scrolled
    if (window.innerWidth < 1024 && window.scrollY <= 50) {
      navbar.classList.remove('scrolled');
    }
  };

  // ============================================
  // 3. SEARCH OVERLAY
  // ============================================
  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    setTimeout(() => searchInput.focus(), 300);
  });

  searchClose.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
  });

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchOverlay.classList.remove('active');
      loginModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ============================================
  // 4. HERO — Scroll Expand Effect
  // ============================================
  const heroSectionExists = document.getElementById('hero');
  
  if (heroSectionExists) {
    let scrollProgress = 0;
    let mediaFullyExpanded = false;
    const isMobile = () => window.innerWidth < 768;

    function updateHero() {
      const progress = scrollProgress;
      const mobile = isMobile();

      // Media dimensions
      const mediaW = 300 + progress * (mobile ? 650 : 1250);
      const mediaH = 400 + progress * (mobile ? 200 : 400);

      heroMedia.style.width  = `${mediaW}px`;
      heroMedia.style.height = `${mediaH}px`;
      heroMedia.style.maxWidth  = '95vw';
      heroMedia.style.maxHeight = '85vh';

      // Background opacity
      heroBg.style.opacity = 1 - progress;

      // Media overlay
      heroMediaOverlay.style.opacity = 0.45 - progress * 0.3;

      // Fade out main title as image expands
      if (heroTitle) {
        heroTitle.style.opacity = Math.max(1 - progress * 2, 0);
      }
    }

    // Desktop: wheel event
    window.addEventListener('wheel', (e) => {
      if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
        mediaFullyExpanded = false;
        scrollProgress = 0.99;
        e.preventDefault();
        updateHero();
      } else if (!mediaFullyExpanded) {
        e.preventDefault();
        const delta = e.deltaY * 0.0009;
        scrollProgress = Math.min(Math.max(scrollProgress + delta, 0), 1);
        
        if (scrollProgress >= 1) {
          mediaFullyExpanded = true;
        }
        updateHero();
      }
    }, { passive: false });

    // Mobile: touch events
    let touchStartY = 0;

    window.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
      if (!touchStartY) return;
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY;

      if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
        mediaFullyExpanded = false;
        scrollProgress = 0.99;
        e.preventDefault();
        updateHero();
      } else if (!mediaFullyExpanded) {
        e.preventDefault();
        const factor = deltaY < 0 ? 0.008 : 0.005;
        const delta = deltaY * factor;
        scrollProgress = Math.min(Math.max(scrollProgress + delta, 0), 1);

        if (scrollProgress >= 1) {
          mediaFullyExpanded = true;
        }
        updateHero();
        touchStartY = touchY;
      }
    }, { passive: false });

    window.addEventListener('touchend', () => {
      touchStartY = 0;
    });

    // Lock scroll while hero is expanding
    window.addEventListener('scroll', () => {
      if (!mediaFullyExpanded) {
        window.scrollTo(0, 0);
      }
    });

    // Initial render
    updateHero();

    // ============================================
    // 4.1 HERO — ETHEREAL BACKGROUND ANIMATION
    // ============================================
    const hueMatrix = document.getElementById('hue-rotate-matrix');
    if (hueMatrix) {
      function animateEthereal(timestamp) {
        const degrees = (timestamp / 1000) * 62;
        hueMatrix.setAttribute('values', (degrees % 360).toString());
        requestAnimationFrame(animateEthereal);
      }
      requestAnimationFrame(animateEthereal);
    }
  }

  // ============================================
  // 5. PARALLAX FEATURE SECTION
  // ============================================
  const parallaxRows = document.querySelectorAll('.parallax-row');
  
  if (parallaxRows.length > 0) {
    window.addEventListener('scroll', () => {
      const windowHeight = window.innerHeight;
      
      parallaxRows.forEach((row) => {
        const rect = row.getBoundingClientRect();
        
        let progress = 0;
        const totalDist = windowHeight + (rect.height / 2); // from top of element at bottom, to center of element at top
        const currentScroll = windowHeight - rect.top; // 0 when element top is exactly at window bottom
        
        if (currentScroll > 0) {
          progress = Math.min(Math.max(currentScroll / totalDist, 0), 1);
        }

        // Apply transforms
        // Y: [-50, 0] over [0, 1]
        const yProgress = progress; // 0 to 1
        const translateVal = -50 + (yProgress * 50);
        
        // Opacity/Clip: [0, 1] and [100%, 0%] over [0, 0.7].
        let opClipProgress = Math.min(progress / 0.7, 1);
        
        const textWrap = row.querySelector('.parallax-text-wrap');
        const desc = row.querySelector('.parallax-desc');
        const imgWrap = row.querySelector('.parallax-img-wrap');
        
        if (textWrap) textWrap.style.transform = `translateY(${translateVal}px)`;
        if (desc) desc.style.transform = `translateY(${translateVal}px)`;
        if (imgWrap) {
           imgWrap.style.opacity = opClipProgress;
           imgWrap.style.clipPath = `inset(0 ${100 - (opClipProgress * 100)}% 0 0)`;
        }
      });
    });
    // Trigger once on load
    window.dispatchEvent(new Event('scroll'));
  }

  // ============================================
  // 6. SLIDESHOW LOGIC
  // ============================================
  const slides = document.querySelectorAll('.slideshow .slide');
  const slidePrev = document.querySelector('.slideshow .nav.left');
  const slideNext = document.querySelector('.slideshow .nav.right');
  const slideCounter = document.querySelector('.slideshow .counter');
  let currentSlide = 0;

  console.log("Carousel init, slides:", slides.length, "prev:", !!slidePrev, "next:", !!slideNext);

  function updateSlide(index) {
    console.log("Updating to slide:", index);
    slides.forEach((s, i) => {
      if (i === index) {
        s.classList.add('active');
        s.style.pointerEvents = 'auto';
      } else {
        s.classList.remove('active');
        s.style.pointerEvents = 'none';
      }
    });
    if (slideCounter) {
      slideCounter.innerText = `0${index + 1} / 0${slides.length}`;
    }
  }

  if (slides.length > 0) {
    if (slidePrev) {
      slidePrev.addEventListener('click', () => {
        console.log("Prev clicked");
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlide(currentSlide);
      });
    }

    if (slideNext) {
      slideNext.addEventListener('click', () => {
        console.log("Next clicked");
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlide(currentSlide);
      });
    }

    // Initialize first slide state explicitly
    updateSlide(0);

    // Auto-advance
    setInterval(() => {
      console.log("Auto-advancing...");
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlide(currentSlide);
    }, 4000);
  }

  // ============================================
  // 7. FOOTER — Animate on scroll
  // ============================================
  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.15 });

  const footerBrand = document.getElementById('footer-brand');
  if (footerBrand) footerObserver.observe(footerBrand);

  for (let i = 1; i <= 4; i++) {
    const sec = document.getElementById(`footer-sec-${i}`);
    if (sec) {
      sec.style.transitionDelay = `${0.1 + i * 0.1}s`;
      footerObserver.observe(sec);
    }
  }

  // ============================================
  // 7. LOGIN MODAL
  // ============================================
  const authViews = {
    'signin': document.getElementById('view-signin'),
    'signup': document.getElementById('view-signup'),
    'forgot': document.getElementById('view-forgot'),
    'reset-success': document.getElementById('view-reset-success'),
  };

  function showAuthView(viewName) {
    Object.values(authViews).forEach(v => v.classList.remove('active'));
    authViews[viewName].classList.add('active');

    // Show/hide back button
    loginBack.style.display = viewName === 'signin' ? 'none' : 'flex';
  }

  function openLoginModal() {
    showAuthView('signin');
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLoginModal() {
    loginModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  loginBtn.addEventListener('click', openLoginModal);
  loginClose.addEventListener('click', closeLoginModal);
  loginBackdrop.addEventListener('click', closeLoginModal);
  loginBack.addEventListener('click', () => showAuthView('signin'));

  // Navigation between views
  document.getElementById('goto-signup').addEventListener('click', () => showAuthView('signup'));
  document.getElementById('goto-forgot').addEventListener('click', () => showAuthView('forgot'));
  document.getElementById('goto-signin-from-signup').addEventListener('click', () => showAuthView('signin'));
  document.getElementById('goto-signin-from-forgot').addEventListener('click', () => showAuthView('signin'));
  document.getElementById('goto-signin-from-reset').addEventListener('click', () => showAuthView('signin'));

  // Toggle password visibility
  document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
          </svg>`;
      } else {
        input.type = 'password';
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>`;
      }
    });
  });

  // Form submissions (simulated)
  document.getElementById('signin-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('signin-submit');
    const errorEl   = document.getElementById('signin-error');
    
    submitBtn.textContent = 'Iniciando sesión...';
    submitBtn.disabled = true;
    errorEl.classList.remove('visible');

    await new Promise(r => setTimeout(r, 1500));
    
    errorEl.textContent = 'Email o contraseña incorrectos (demo)';
    errorEl.classList.add('visible');
    submitBtn.textContent = 'Iniciar Sesión';
    submitBtn.disabled = false;
  });

  document.getElementById('signup-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('signup-submit');
    const errorEl   = document.getElementById('signup-error');

    submitBtn.textContent = 'Creando cuenta...';
    submitBtn.disabled = true;
    errorEl.classList.remove('visible');

    await new Promise(r => setTimeout(r, 1500));

    errorEl.textContent = 'Este email ya está registrado (demo)';
    errorEl.classList.add('visible');
    submitBtn.textContent = 'Crear Cuenta';
    submitBtn.disabled = false;
  });

  document.getElementById('forgot-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('forgot-submit');

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1500));

    submitBtn.textContent = 'Enviar Enlace';
    submitBtn.disabled = false;
    showAuthView('reset-success');
  });

  // ============================================
  // 8. THEME TOGGLE (Light / Dark Mode)
  // ============================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel  = themeToggle ? themeToggle.querySelector('span') : null;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro';
    }
  }

  // Restore saved preference (or default dark)
  const savedTheme = localStorage.getItem('clothy-theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('clothy-theme', next);
    });
  }
});
