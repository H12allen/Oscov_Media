document.addEventListener('DOMContentLoaded', () => {
  const intro = document.querySelector('.intro-screen');
  const body = document.body;

  // =========================
  // CINEMATIC INTRO CONTROL
  // =========================
  if (intro) {
    body.classList.add('intro-active');

    // cinematic hold duration (trailer feel)
    setTimeout(() => {
      intro.style.transition = 'opacity 1.5s ease, transform 1.5s ease';
      intro.style.opacity = '0';
      intro.style.transform = 'scale(1.05)';

      intro.addEventListener('transitionend', () => {
        intro.remove();
        body.classList.remove('intro-active');
      });
    }, 4500);
  }

  // =========================
  // MOBILE MENU
  // =========================
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-active');
      });
    });
  }

  // =========================
  // SMOOTH SCROLL
  // =========================
  const navbar = document.querySelector('.navbar');

  function smoothScrollTo(targetPosition, duration = 800) {
    const start = window.scrollY;
    const distance = targetPosition - start;
    const startTime = performance.now();

    function animate(time) {
      const progress = Math.min((time - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);

      window.scrollTo(0, start + distance * ease);

      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;

      e.preventDefault();

      const offset = navbar ? navbar.offsetHeight : 80;

      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      smoothScrollTo(top);
    });
  });

  // =========================
  // NAVBAR SCROLL EFFECT
  // =========================
  window.addEventListener('scroll', () => {
    if (!navbar) return;

    navbar.style.transition = 'all 0.3s ease';

    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(0,0,0,0.95)';
      navbar.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
      navbar.style.backdropFilter = 'blur(20px)';
    } else {
      navbar.style.background = 'rgba(0,0,0,0.8)';
      navbar.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
      navbar.style.backdropFilter = 'blur(50px)';
    }
  });

  // =========================
  // SCROLL REVEAL (OPTIMIZED)
  // =========================
  const revealItems = document.querySelectorAll(
    '.service-card, .project-card, .feature-card, .stat-card',
  );

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          entry.target.style.transition = '0.8s ease';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealItems.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    observer.observe(el);
  });

  // =========================
  // COUNTER ANIMATION
  // =========================
  const counters = document.querySelectorAll('.counter');

  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = +counter.getAttribute('data-target');

        let count = 0;
        const speed = target / 100;

        const update = () => {
          count += speed;

          if (count < target) {
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(update);
          } else {
            counter.innerText = target + '+';
          }
        };

        update();
        counterObserver.unobserve(counter);
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach(counter => counterObserver.observe(counter));
});

// =========================
// HOVER VIDEO SYSTEM
// =========================
const mediaCards = document.querySelectorAll('.media-card');

mediaCards.forEach(card => {
  const video = card.querySelector('video');

  if (!video) return;

  card.addEventListener('mouseenter', () => {
    video.currentTime = 0;
    video.play().catch(() => {});
  });

  card.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
});
