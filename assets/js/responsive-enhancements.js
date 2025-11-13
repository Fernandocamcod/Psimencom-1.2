// MEJORAS AVANZADAS DE RESPONSIVIDAD
document.addEventListener('DOMContentLoaded', function() {
    // 1. Detectar dispositivo y orientación
    detectDeviceType();
    
    // 2. Mejorar imágenes responsivas
    enhanceResponsiveImages();
    
    // 3. Optimizar menú para móviles
    optimizeMobileMenu();
    
    // 4. Gestión de touch mejorada
    enhanceTouchInteractions();
});

function detectDeviceType() {
    const isMobile = window.innerWidth <= 768;
    const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
    const isDesktop = window.innerWidth > 1024;
    const isLandscape = window.innerWidth > window.innerHeight;
    
    // Añadir clases al body para CSS específico
    if (isMobile) document.body.classList.add('is-mobile');
    if (isTablet) document.body.classList.add('is-tablet');
    if (isDesktop) document.body.classList.add('is-desktop');
    if (isLandscape) document.body.classList.add('is-landscape');
    
    // Actualizar al cambiar tamaño
    window.addEventListener('resize', function() {
        document.body.classList.remove('is-mobile', 'is-tablet', 'is-desktop', 'is-landscape');
        detectDeviceType();
    });
}

function enhanceResponsiveImages() {
    // Lazy loading mejorado
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        }
    });
}

function optimizeMobileMenu() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        link.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

function enhanceTouchInteractions() {
    // Prevenir zoom doble tap en botones
    const interactiveElements = document.querySelectorAll('.hero-button, .submit-btn, .cta-button');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function(e) {
            if (e.touches.length > 1) {
                e.preventDefault();
            }
        }, { passive: false });
    });
}

// Gestión de cambios de orientación
window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});