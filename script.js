// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// ===== Smooth scroll assist for internal links =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const targetId = a.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      siteNav?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
});

// ===== Video Modal =====
const openVideoBtn = document.getElementById('openVideoBtn');
const videoModal = document.getElementById('videoModal');
const closeVideoBtn = document.getElementById('closeVideoBtn');
const iframe = document.querySelector('.video-iframe');

function openVideo() {
  if (!videoModal) return;
  iframe.src = 'https://www.youtube.com/embed/dpEO0RnrI38?autoplay=1';
  videoModal.showModal();
  document.body.style.overflow = 'hidden';
}

function closeVideo() {
  if (!videoModal) return;
  iframe.src = '';
  videoModal.close();
  document.body.style.overflow = 'auto';
}

openVideoBtn?.addEventListener('click', openVideo);
closeVideoBtn?.addEventListener('click', closeVideo);
videoModal?.addEventListener('click', (e) => {
  const rect = videoModal.getBoundingClientRect();
  const inDialog = (
    e.clientX >= rect.left &&
    e.clientX <= rect.right &&
    e.clientY >= rect.top &&
    e.clientY <= rect.bottom
  );
  if (!inDialog) closeVideo();
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
