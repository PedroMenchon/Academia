
// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on nav links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scroll for CTA button
const plansBtn = document.getElementById('plans-btn');
const plansSection = document.getElementById('plans');

plansBtn.addEventListener('click', () => {
    plansSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Smooth scroll for all navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Header background change on scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.style.background = 'rgba(13, 13, 13, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = 'rgba(13, 13, 13, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Button hover effects
const buttons = document.querySelectorAll('.cta-button, .plan-button');
buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0) scale(1)';
    });
});

// Card hover effects
const cards = document.querySelectorAll('.unit-card, .plan-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('popular')) {
            card.style.transform = 'translateY(0)';
        } else {
            card.style.transform = 'scale(1.05)';
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.unit-card, .plan-card, .feature-item, .about-text, .about-images');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease';
    observer.observe(el);
});

// VERSÃO AVANÇADA - Com detecção mobile/desktop:
const matriculeButtons = document.querySelectorAll('.plan-button');
matriculeButtons.forEach(button => {
    button.addEventListener('click', () => {
        // CONFIGURE SEU WHATSAPP AQUI:
        const numeroWhatsApp = "5511999999999"; // ← SEU NÚMERO
        const mensagem = "Olá! Gostaria de me matricular no curso."; // ← SUA MENSAGEM
        
        const mensagemCodificada = encodeURIComponent(mensagem);
        
        // Detecta se é mobile ou desktop
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        let urlWhatsApp;
        if (isMobile) {
            // Mobile: abre o app WhatsApp diretamente
            urlWhatsApp = `whatsapp://send?phone=${numeroWhatsApp}&text=${mensagemCodificada}`;
        } else {
            // Desktop: abre WhatsApp Web
            urlWhatsApp = `https://web.whatsapp.com/send?phone=${numeroWhatsApp}&text=${mensagemCodificada}`;
        }
        
        window.open(urlWhatsApp, '_blank');
    });
});

// Social links click tracking (optional)
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const platform = link.href.includes('instagram') ? 'Instagram' : 'WhatsApp';
        console.log(`Usuário clicou no link do ${platform}`);
        // Here you could add analytics tracking
    });
});

// Performance: Lazy loading for images (if needed)
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });
}

// Add loading class to body
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Simple preloader (optional)
document.addEventListener('DOMContentLoaded', () => {
    // Hide any preloader if you add one
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 300);
        }, 1000);
    }
});
