// Fernecito - Landing Page
// Script principal para interactividad

(function() {
    'use strict';

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Animación de scroll para elementos (opcional - puede agregarse más adelante)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animación a las cards de features
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Tracking de clicks en CTAs (preparado para analytics futuro)
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Aquí se puede agregar tracking de eventos
            console.log('CTA clicked:', this.textContent.trim());
        });
    });

    // Prevenir comportamiento por defecto en links del footer
    document.querySelectorAll('.footer-link').forEach(link => {
        link.addEventListener('click', function(e) {
            // Los links del footer deberían tener URLs reales
            // Por ahora solo prevenimos si no tienen href válido
            if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
                e.preventDefault();
            }
        });
    });

})();

