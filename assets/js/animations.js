// SISTEMA DE LÍNEAS OSCURAS PARA HEADER
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initHeaderAnimations, 100);
});

function initHeaderAnimations() {
    const header = document.querySelector('header');
    if (!header) return;
    
    // Forzar estilos necesarios
    header.style.position = 'relative';
    header.style.overflow = 'hidden';
    header.style.minHeight = '120px';
    
    // Crear o obtener contenedor
    let animationContainer = header.querySelector('.header-animation-container');
    if (!animationContainer) {
        animationContainer = document.createElement('div');
        animationContainer.className = 'header-animation-container';
        header.insertBefore(animationContainer, header.firstChild);
    }
    
    // Crear líneas oscuras
    createDarkMovingLines(animationContainer);
}

function createDarkMovingLines(container) {
    container.innerHTML = '';
    
    // Líneas horizontales oscuras
    createDarkLine(container, 'horizontal', 15, '3px', 'moveLineHorizontal', 0.8);
    createDarkLine(container, 'horizontal', 35, '2px', 'moveLineHorizontalReverse', 0.7);
    createDarkLine(container, 'horizontal', 65, '1px', 'moveLineHorizontal', 0.6);
    createDarkLine(container, 'horizontal', 85, '2px', 'moveLineHorizontalReverse', 0.7);
    
    // Líneas verticales oscuras
    createDarkLine(container, 'vertical', 20, '2px', 'moveLineVertical', 0.6);
    createDarkLine(container, 'vertical', 50, '1px', 'moveLineVerticalReverse', 0.5);
    createDarkLine(container, 'vertical', 80, '3px', 'moveLineVertical', 0.7);
    
    // Líneas diagonales oscuras
    createDarkLine(container, 'diagonal', 0, '2px', 'moveLineDiagonal1', 0.6);
    createDarkLine(container, 'diagonal', 0, '1px', 'moveLineDiagonal2', 0.5);
}

function createDarkLine(container, type, position, thickness, animation, opacity) {
    const line = document.createElement('div');
    line.className = 'moving-line';
    
    // ASIGNAR COLOR OSCURO ALEATORIO
    const darkColors = ['line-dark-1', 'line-dark-2', 'line-dark-3', 'line-psycho-1', 'line-psycho-2'];
    const randomColor = darkColors[Math.floor(Math.random() * darkColors.length)];
    line.classList.add(randomColor);
    
    // Configurar tipo de línea
    switch(type) {
        case 'horizontal':
            line.style.width = '100%';
            line.style.height = thickness;
            line.style.top = `${position}%`;
            line.style.left = '0';
            line.style.animationName = animation;
            break;
            
        case 'vertical':
            line.style.width = thickness;
            line.style.height = '100%';
            line.style.left = `${position}%`;
            line.style.top = '0';
            line.style.animationName = animation;
            break;
            
        case 'diagonal':
            line.style.width = '200%';
            line.style.height = thickness;
            line.style.top = '0';
            line.style.left = '0';
            line.style.transformOrigin = '0 0';
            
            if (animation === 'moveLineDiagonal1') {
                line.style.transform = 'rotate(25deg)';
            } else {
                line.style.transform = 'rotate(-25deg)';
            }
            line.style.animationName = animation;
            break;
    }
    
    // Configurar animación
    line.style.animationDuration = `${Math.random() * 3 + 4}s`;
    line.style.opacity = opacity;
    line.style.animationDelay = `${Math.random() * 1.5}s`;
    
    container.appendChild(line);
}

// Función de verificación
function checkDarkAnimations() {
    const container = document.querySelector('.header-animation-container');
    const lines = document.querySelectorAll('.moving-line');
    
    console.log('✅ Líneas oscuras creadas:', lines.length);
    console.log('🎯 Deberían ser visibles ahora en fondo claro');
}

setTimeout(checkDarkAnimations, 2000);