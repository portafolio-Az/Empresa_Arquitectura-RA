// ===== MENÚ HAMBURGUESA =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en enlaces
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

reveals.forEach(reveal => revealObserver.observe(reveal));

// ===== HERO CAROUSEL =====
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const indicators = document.querySelectorAll('.indicator');
let currentSlide = 0;
const totalSlides = slides.length;

function showSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    currentSlide = index;
    
    // Reset cascade animations
    const slideContent = slides[index].querySelector('.slide-content');
    const cascadeItems = slideContent.querySelectorAll('[class^="cascade-item"]');
    cascadeItems.forEach(item => {
        item.style.animation = 'none';
        item.offsetHeight; // trigger reflow
        item.style.animation = null;
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => showSlide(index));
});

let autoSlide = setInterval(nextSlide, 6000);

[prevBtn, nextBtn, ...indicators].forEach(el => {
    el.addEventListener('click', () => {
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 6000);
    });
});

// ===== SHOWCASE SLIDER =====
const showcaseTrack = document.getElementById('showcaseTrack');
const showcasePrev = document.getElementById('showcasePrev');
const showcaseNext = document.getElementById('showcaseNext');
let showcaseIndex = 0;
const showcaseItems = document.querySelectorAll('.showcase-item');
const itemWidth = showcaseItems[0].offsetWidth + 30; // incluye gap
const visibleShowcase = 3;
const totalShowcase = showcaseItems.length;

function updateShowcase() {
    showcaseTrack.style.transform = `translateX(-${showcaseIndex * itemWidth}px)`;
}

showcaseNext.addEventListener('click', () => {
    if (showcaseIndex < totalShowcase - visibleShowcase) {
        showcaseIndex++;
    } else {
        showcaseIndex = 0;
    }
    updateShowcase();
});

showcasePrev.addEventListener('click', () => {
    if (showcaseIndex > 0) {
        showcaseIndex--;
    } else {
        showcaseIndex = totalShowcase - visibleShowcase;
    }
    updateShowcase();
});

// ===== TESTIMONIALS CAROUSEL =====
const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialDots = document.querySelectorAll('#testimonialDots .dot');
let testimonialIndex = 0;
const testimonialSlides = document.querySelectorAll('.testimonial-card').length / 2; // duplicados

function updateTestimonial(index) {
    if (index >= testimonialSlides) index = 0;
    if (index < 0) index = testimonialSlides - 1;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    
    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    testimonialIndex = index;
}

let testimonialAuto = setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialSlides;
    updateTestimonial(testimonialIndex);
}, 5000);

testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(testimonialAuto);
        updateTestimonial(index);
        testimonialAuto = setInterval(() => {
            testimonialIndex = (testimonialIndex + 1) % testimonialSlides;
            updateTestimonial(testimonialIndex);
        }, 5000);
    });
});

// ===== BOTÓN VOLVER ARRIBA =====
const scrollBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== SCROLL SUAVE PARA ANCLAS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});