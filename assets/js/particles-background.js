// SISTEMA DE PARTÍCULAS PARA BACKGROUND
document.addEventListener('DOMContentLoaded', function() {
    createParticlesBackground();
});

function createParticlesBackground() {
    // Crear contenedor
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-background';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particlesContainer);
    
    // Crear partículas
    for (let i = 0; i < 30; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    const size = Math.random() * 8+ 2;
    const colors = [
        'rgba(132, 191, 230, 0.2)',  // Azul suave
        'rgba(220, 170, 241, 0.2)',  // Púrpura suave  
        'rgba(143, 219, 241, 0.2)',  // Verde suave
        'rgba(247, 220, 112, 0.2)',  // Amarillo suave
    ];
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%;
        animation: floatParticle ${Math.random() * 25 + 15}s infinite linear;
    `;
    
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    
    container.appendChild(particle);
}

// Agregar los keyframes dinámicamente
const style = document.createElement('style');
style.textContent = `
@keyframes floatParticle {
    0% { transform: translate(0, 0) rotate(0deg); opacity: 0.7; }
    25% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(90deg); opacity: 0.4; }
    50% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(180deg); opacity: 0.8; }
    75% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(270deg); opacity: 0.3; }
    100% { transform: translate(0, 0) rotate(360deg); opacity: 0.7; }
}
`;
document.head.appendChild(style);