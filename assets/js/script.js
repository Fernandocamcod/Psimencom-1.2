// CONFIGURACIÓN EMAILJS CON TUS DATOS REALES
const currentConfig = {
    PUBLIC_KEY: "svoVJvVfVFs5kcSDl",
    SERVICE_ID: "service_g6eersq", 
    TEMPLATE_ID: "template_tcuw0sr"
};

let emailjsReady = false;

// ===== SISTEMA DE CONFIGURACIÓN DINÁMICA DESDE EL PANEL ADMIN =====
function loadAdminConfig() {
    try {
        const adminConfig = JSON.parse(localStorage.getItem('emailjsConfig') || '{}');
        
        if (adminConfig.enabled && adminConfig.publicKey && adminConfig.publicKey !== 'your_public_key_here') {
            console.log("Usando configuración del panel admin");
            return {
                PUBLIC_KEY: adminConfig.publicKey,
                SERVICE_ID: adminConfig.serviceID,
                TEMPLATE_ID: adminConfig.templateID
            };
        }
    } catch (error) {
        console.log("No se pudo cargar configuración del admin, usando por defecto");
    }
    
    return currentConfig;
}

function getActiveConfig() {
    return loadAdminConfig();
}

// INICIALIZAR EMAILJS
function initializeEmailJS() {
    const config = getActiveConfig();
    
    if (!config.PUBLIC_KEY) {
        console.error("Public Key no configurada");
        showError("Configuración de EmailJS incompleta.");
        return false;
    }
    
    try {
        emailjs.init(config.PUBLIC_KEY);
        emailjsReady = true;
        console.log("EmailJS inicializado correctamente");
        console.log("Public Key usada:", config.PUBLIC_KEY);
        return true;
    } catch (error) {
        console.error("Error inicializando EmailJS:", error);
        showError("Error al inicializar el servicio de email.");
        return false;
    }
}

// VERIFICAR CONFIGURACIÓN
function testEmailJSConfiguration() {
    const config = getActiveConfig();
    const required = ['PUBLIC_KEY', 'SERVICE_ID', 'TEMPLATE_ID'];
    const missing = required.filter(key => !config[key]);
    
    if (missing.length > 0) {
        console.error("Configuración faltante:", missing);
        showError("Configuración de EmailJS incompleta. Verifica los IDs.");
        return false;
    }
    
    console.log("Configuración EmailJS verificada");
    console.log("Public Key:", config.PUBLIC_KEY);
    console.log("Service ID:", config.SERVICE_ID);
    console.log("Template ID:", config.TEMPLATE_ID);
    return true;
}

// CUANDO LA PÁGINA CARGUE
document.addEventListener('DOMContentLoaded', function() {
    console.log("Página cargada - Centro Psicológico de Especialidades");
    
    if (!testEmailJSConfiguration()) {
        return;
    }
    
    setupFormHandler();
    setupSmoothScrolling();
    
    if (!initializeEmailJS()) {
        showConfigurationInstructions();
    }
});

// CONFIGURAR FORMULARIO
function setupFormHandler() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this);
        });
        console.log("Formulario configurado");
    }
}

// MANEJAR ENVÍO DEL FORMULARIO (CORREGIDO: SIN 'subject')
function handleFormSubmit(form) {
    console.log("Procesando solicitud de cita...");
    
    if (!validateForm()) {
        return;
    }
    
    if (!emailjsReady) {
        showError("El servicio de email no está listo. Recargue la página.");
        return;
    }
    
    const config = getActiveConfig();
    
    // SOLO VARIABLES DEL TEMPLATE (SIN 'subject' ni 'to_email')
    const formData = {
        from_name: document.getElementById('name').value.trim(),
        from_email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        service: document.getElementById('service').value,
        message: document.getElementById('message').value.trim(),
        date: new Date().toLocaleString('es-EC')
    };
    
    console.log("Enviando datos a EmailJS...", formData);
    
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ENVIANDO...';
    
    hideAllMessages();
    
    // ENVÍO CORREGIDO
    emailjs.send(
        config.SERVICE_ID,
        config.TEMPLATE_ID,
        formData,
        config.PUBLIC_KEY
    )
    .then(function(response) {
        console.log("ÉXITO - Email enviado:", response);
        showSuccess();
        form.reset();
        mostrarInfoWhatsApp(formData);
    })
    .catch(function(error) {
        console.error("ERROR EmailJS:", error);
        
        let errorMsg = "No se pudo enviar. ";
        if (error?.status === 412) {
            errorMsg += "Faltan datos en el template. Verifica las variables.";
        } else if (error?.status === 400) {
            errorMsg += "Datos inválidos.";
        } else if (error?.status === 401) {
            errorMsg += "Public Key incorrecta.";
        } else if (error?.status === 429) {
            errorMsg += "Límite alcanzado.";
        } else {
            errorMsg += "Usa WhatsApp: +593 98 400 1305";
        }
        
        showError(errorMsg);
    })
    .finally(function() {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

// MOSTRAR INFO PARA WHATSAPP
function mostrarInfoWhatsApp(formData) {
    const mensajeWhatsApp = `NUEVA SOLICITUD DE CITA

PACIENTE: ${formData.from_name}
EMAIL: ${formData.from_email}
TELÉFONO: ${formData.phone}
SERVICIO: ${formData.service}
FECHA: ${formData.date}

MOTIVO:
${formData.message}

CENTRO PSICOLÓGICO DE ESPECIALIDADES
CONTACTAR EN 24H`;

    const telefono = "593984001305";
    const enlace = `https://wa.me/${telefono}?text=${encodeURIComponent(mensajeWhatsApp)}`;
    
    console.log("===== WHATSAPP =====");
    console.log("Enlace:");
    console.log(enlace);
    console.log("Mensaje:");
    console.log(mensajeWhatsApp);
    console.log("====================");
}

// INSTRUCCIONES DE CONFIGURACIÓN
function showConfigurationInstructions() {
    const config = getActiveConfig();
    console.warn(`
CONFIGURACIÓN EMAILJS

Public Key: ${config.PUBLIC_KEY}
Service ID: ${config.SERVICE_ID}
Template ID: ${config.TEMPLATE_ID}

Asegúrate de:
1. SDK cargado
2. Template publicado
3. "To Email" = williamfernando1981@gmail.com
    `);
}

// VALIDACIÓN
function validateForm() {
    const fields = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        service: document.getElementById('service'),
        message: document.getElementById('message')
    };
    
    Object.values(fields).forEach(field => {
        if (field) field.style.borderColor = '';
    });
    
    let isValid = true;
    let errorMessage = "";
    
    if (!fields.name?.value.trim()) {
        fields.name.style.borderColor = '#dc2626';
        errorMessage = "Ingresa tu nombre completo";
        isValid = false;
    }
    else if (!fields.email?.value.trim()) {
        fields.email.style.borderColor = '#dc2626';
        errorMessage = "Ingresa tu email";
        isValid = false;
    }
    else if (!isValidEmail(fields.email.value.trim())) {
        fields.email.style.borderColor = '#dc2626';
        errorMessage = "Email inválido";
        isValid = false;
    }
    else if (!fields.phone?.value.trim()) {
        fields.phone.style.borderColor = '#dc2626';
        errorMessage = "Ingresa tu teléfono";
        isValid = false;
    }
    else if (!fields.service?.value) {
        fields.service.style.borderColor = '#dc2626';
        errorMessage = "Selecciona un servicio";
        isValid = false;
    }
    else if (!fields.message?.value.trim()) {
        fields.message.style.borderColor = '#dc2626';
        errorMessage = "Escribe tu mensaje";
        isValid = false;
    }
    
    if (!isValid) showError(errorMessage);
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// MENSAJES
function showSuccess() {
    const el = document.getElementById('confirmationMessage');
    if (el) {
        el.style.display = 'flex';
        el.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <div>
                <h4>¡Solicitud Enviada!</h4>
                <p>Te contactaremos en menos de 24 horas.</p>
                <div style="background:#e8f5e8;padding:10px;border-radius:5px;margin-top:10px;font-size:14px;">
                    <strong>Tel:</strong> +593 98 400 1305<br>
                    <strong>Email:</strong> williamfernando1981@gmail.com
                </div>
            </div>
        `;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => el.style.display = 'none', 8000);
    }
}

function showError(message) {
    const el = document.getElementById('errorMessage');
    const text = document.getElementById('errorText');
    if (el && text) {
        text.textContent = message;
        el.style.display = 'flex';
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => el.style.display = 'none', 5000);
    }
}

function hideAllMessages() {
    ['confirmationMessage', 'errorMessage'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

// SCROLL SUAVE
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// DEBUG
window.checkEmailStatus = function() {
    const config = getActiveConfig();
    console.log("=== ESTADO EMAILJS ===");
    console.log("SDK:", typeof emailjs !== 'undefined');
    console.log("Listo:", emailjsReady);
    console.log("Public Key:", config.PUBLIC_KEY);
    console.log("Service:", config.SERVICE_ID);
    console.log("Template:", config.TEMPLATE_ID);
    console.log("======================");
};

// BIENVENIDA
console.log('%c¡Centro Psicológico de Especialidades!', 'color: #b84a39; font-size: 16px; font-weight: bold;');
console.log('%cSistema de citas activo', 'color: #25D366; font-weight: bold;');
console.log('Ejecuta: checkEmailStatus()');