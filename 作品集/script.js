// Portfolio JavaScript - Enhanced with Advanced Animations
let currentLang = 'en';

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initCustomCursor();
    initHeroParallax();
    initSectionAnimations();
});

window.addEventListener('load', () => {
    initScrollAnimations();
});

// ==================== Custom Cursor ====================
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    
    if (!cursor || !follower) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Smooth cursor animation
    function animateCursor() {
        // Cursor
        cursorX += (mouseX - cursorX) * 0.9;
        cursorY += (mouseY - cursorY) * 0.9;
        cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px)`;
        
        // Follower
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        follower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Scale on hover
    const hoverElements = document.querySelectorAll('a, button, .work, .filter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px) scale(2)`;
            follower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px) scale(1.5)`;
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = `translate(${cursorX - 5}px, ${cursorY - 5}px) scale(1)`;
            follower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px) scale(1)`;
        });
    });
}

// ==================== Hero Multi-layer Parallax ====================
function initHeroParallax() {
    const heroContent = document.querySelector('.hero-content');
    const heroLines = document.querySelectorAll('.hero-line');
    const heroShapes = document.querySelectorAll('.hero-shape');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Hero content fade and move
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
            heroContent.style.opacity = Math.max(0, 1 - scrolled / 600);
        }
        
        // Multi-layer title parallax
        heroLines.forEach((line, index) => {
            const speed = line.dataset.speed || 0.5;
            line.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Background shapes parallax
        heroShapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
        });
    });
}

// ==================== Section Animation on Scroll ====================
function initSectionAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.2
    });
    
    // Observe section headers
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

// Mobile menu toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Experience tabs
document.querySelectorAll('.exp-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        document.querySelectorAll('.exp-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.exp-content').forEach(c => c.classList.remove('active'));
        document.getElementById(tab).classList.add('active');
    });
});

// Works filter
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        document.querySelectorAll('.work').forEach(work => {
            const category = work.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                work.classList.remove('hidden');
                setTimeout(() => work.classList.add('visible'), 50);
            } else {
                work.classList.remove('visible');
                work.classList.add('hidden');
            }
        });
    });
});

// Scroll animations
function initScrollAnimations() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.work, .about-text p, .exp-item').forEach(el => observer.observe(el));
}

// Section titles parallax
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            sectionParallax();
            ticking = false;
        });
        ticking = true;
    }
});

function sectionParallax() {
    document.querySelectorAll('.section-title').forEach(title => {
        const rect = title.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = (window.innerHeight - rect.top) * 0.03;
            title.style.transform = `translateX(${speed}px)`;
        }
    });
}

// Smooth reveal for work descriptions
document.querySelectorAll('.work').forEach(work => {
    work.addEventListener('mouseenter', () => {
        const desc = work.querySelector('.work-desc');
        if (desc) {
            desc.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
});

// Add magnetic effect to buttons
document.querySelectorAll('.filter-btn, .nav-link').forEach(btn => {
    btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

console.log('%cNerida L. Chou Portfolio - Enhanced Edition', 'font-family: Noto Serif TC; font-size: 18px; font-weight: 600; color: #D4AF37;');