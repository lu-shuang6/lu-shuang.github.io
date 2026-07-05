// ===== 导航栏滚动效果 =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});
// ===== 移动端汉堡菜单 =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});
// ===== Intersection Observer 滚动动画 =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});
window.addEventListener('load', () => {
  if (window.scrollY < 50) navbar.classList.remove('scrolled');
});
// ===== 作品集灯箱 + 画廊 =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');
const galleryCounter = document.getElementById('galleryCounter');
let galleryImages = [];
let galleryIndex = 0;

function showGalleryImage(index) {
  galleryIndex = index;
  const prefix = 'images/';
  lightboxImg.src = prefix + galleryImages[index];
  galleryCounter.textContent = (index + 1) + '/' + galleryImages.length;
}

// Handle gallery links
document.querySelectorAll('[data-gallery]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    galleryImages = this.getAttribute('data-images').split(',');
    galleryIndex = 0;
    galleryPrev.style.display = '';
    galleryNext.style.display = '';
    galleryCounter.style.display = '';
    showGalleryImage(0);
    lightbox.classList.add('active');
  });
});

// Handle single image links
document.querySelectorAll('[data-lightbox]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    galleryPrev.style.display = 'none';
    galleryNext.style.display = 'none';
    galleryCounter.style.display = 'none';
    lightboxImg.src = this.getAttribute('href');
    lightbox.classList.add('active');
  });
});

galleryPrev.addEventListener('click', function(e) {
  e.stopPropagation();
  if (galleryImages.length === 0) return;
  let i = galleryIndex - 1;
  if (i < 0) i = galleryImages.length - 1;
  showGalleryImage(i);
});

galleryNext.addEventListener('click', function(e) {
  e.stopPropagation();
  if (galleryImages.length === 0) return;
  let i = galleryIndex + 1;
  if (i >= galleryImages.length) i = 0;
  showGalleryImage(i);
});

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxImg.src = '';
  galleryImages = [];
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft' && galleryImages.length > 0) {
    let i = galleryIndex - 1;
    if (i < 0) i = galleryImages.length - 1;
    showGalleryImage(i);
  }
  if (e.key === 'ArrowRight' && galleryImages.length > 0) {
    let i = galleryIndex + 1;
    if (i >= galleryImages.length) i = 0;
    showGalleryImage(i);
  }
});
