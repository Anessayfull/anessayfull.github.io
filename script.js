// Animasi tiap section muncul dengan IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show'); // animasi ulang jika scroll balik
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('section').forEach(el => observer.observe(el));

// Observer untuk animasi fade-in elegan
const fadeInObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.animate-fade-in').forEach(el => fadeInObserver.observe(el));

// Fade + Zoom Observer dengan delay
const fadeZoomObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const elements = entry.target.querySelectorAll('.animate-fade-zoom');
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add('show');
        }, index * 200); // jeda antar elemen
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach(sec => fadeZoomObserver.observe(sec));

// ======================
// Fungsi reset animasi ulang untuk beranda
function resetAnimationClass(element, className) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth; // trigger reflow supaya animasi bisa ulang
  element.classList.add(className);
}

function animateBerandaSection(section) {
  const fallingText = section.querySelector('.falling-text');
  resetAnimationClass(fallingText, 'animate-fall');

  const fromLeft = section.querySelector('.from-left');
  resetAnimationClass(fromLeft, 'animate-slide-left');

  const fromRight = section.querySelector('.from-right');
  resetAnimationClass(fromRight, 'animate-slide-right');

  const btn = section.querySelector('.btn');
  resetAnimationClass(btn, 'animate-slide-up');
}

// ======================
// Observer khusus animasi beranda
const beranda = document.querySelector('#beranda');
const berandaObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBerandaSection(beranda);
    }
  });
}, { threshold: 0.5 });
berandaObserver.observe(beranda);

// ======================
// Animasi klik navbar (smooth fade out, scroll, fade in)
const links = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');
let isAnimating = false;

function hideAllSections() {
  sections.forEach(sec => sec.classList.remove('show'));
}

function showSection(id) {
  const target = document.querySelector(id);
  if (!target) return;
  target.classList.add('show');

  if (id === '#beranda') {
    animateBerandaSection(target);
  }
}

// Munculkan section awal
showSection('#beranda');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    if (isAnimating) return;

    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (!targetSection) return;

    isAnimating = true;
    hideAllSections();

    setTimeout(() => {
      window.scrollTo({
        top: targetSection.offsetTop,
        behavior: 'auto'
      });
      showSection(targetId);

      setTimeout(() => {
        isAnimating = false;
      }, 1000);
    }, 600);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const fromLeft = document.querySelector('.from-left');
  const fromRight = document.querySelector('.from-right');

  if (fromLeft) fromLeft.style.animationPlayState = 'running';
  if (fromRight) fromRight.style.animationPlayState = 'running';

  // Pause animasi setelah selesai supaya tidak loop lagi
  setTimeout(() => {
    if (fromLeft) fromLeft.style.animationPlayState = 'paused';
    if (fromRight) fromRight.style.animationPlayState = 'paused';
  }, 3000); // sesuai durasi animasi 3s
});

document.addEventListener('DOMContentLoaded', () => {
  const options = {
    root: null,
    threshold: 0.5,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const target = entry.target;
      if (entry.isIntersecting) {
        // Trigger animasi roles
        const fromLeft = target.querySelector('.from-left');
        const fromRight = target.querySelector('.from-right');
        if (fromLeft) fromLeft.classList.add('animate');
        if (fromRight) fromRight.classList.add('animate');

        // Trigger animasi kontak heading
        if (target.classList.contains('kontak-section')) {
          const kontakHeading = target.querySelector('h2');
          if (kontakHeading) kontakHeading.classList.add('animate');
        }
      } else {
        // Reset animasi
        const fromLeft = target.querySelector('.from-left');
        const fromRight = target.querySelector('.from-right');
        if (fromLeft) {
          fromLeft.classList.remove('animate');
          fromLeft.style.animation = 'none'; // reset animasi agar bisa jalan lagi
          fromLeft.offsetHeight; // trigger reflow
          fromLeft.style.animation = '';
        }
        if (fromRight) {
          fromRight.classList.remove('animate');
          fromRight.style.animation = 'none';
          fromRight.offsetHeight;
          fromRight.style.animation = '';
        }

if (target.id === 'kontak') {
  const animatedElements = target.querySelectorAll('.animate-fade-zoom');
  animatedElements.forEach(el => el.classList.remove('show'));
}

      }
    });
  }, options);

  document.querySelectorAll('section').forEach(section => observer.observe(section));
});
