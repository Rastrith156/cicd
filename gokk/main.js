// ==========================================
// Pipeline animation cycling
// ==========================================
const pipeSteps = document.querySelectorAll('.pipe-step');
if (pipeSteps.length) {
  let current = 0;
  setInterval(() => {
    pipeSteps.forEach(s => s.classList.remove('active'));
    pipeSteps[current].classList.add('active');
    current = (current + 1) % pipeSteps.length;
  }, 900);
}

// ==========================================
// Navbar scroll effect
// ==========================================
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) {
    nav.style.background = window.scrollY > 50
      ? 'rgba(10,13,26,0.97)'
      : 'rgba(10,13,26,0.85)';
  }
});

// ==========================================
// Filter buttons (second.html gallery)
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryCards = document.querySelectorAll('.gallery-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryCards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.style.display = '';
        card.style.animation = 'fadeIn 0.3s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ==========================================
// Animate cards on scroll
// ==========================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.template-card, .gallery-card, .about-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ==========================================
// Download click feedback
// ==========================================
document.querySelectorAll('.btn-download').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const original = this.innerHTML;
    this.innerHTML = '<i class="fa-solid fa-check"></i> Downloading...';
    this.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    setTimeout(() => {
      this.innerHTML = original;
      this.style.background = '';
    }, 1800);
  });
});
