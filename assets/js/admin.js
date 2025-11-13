// ADMIN.JS - SISTEMA COMPLETO DE ADMINISTRACIÓN MEJORADO
class AdminPanel {
    constructor() {
        this.appointments = [];
        this.professionals = [];
        this.websiteContent = {};
        this.init();
    }

    init() {
        this.loadData();
        this.initializeCharts();
        this.setupEventListeners();
        this.renderAppointments();
        this.renderProfessionals();
        this.loadWebsiteContent();
        this.createAnimatedLines();
        this.updateDateTime();
    }

    // Crear líneas animadas
    createAnimatedLines() {
        const container = document.querySelector('.header-animation-container');
        if (!container) return;

        // Crear múltiples líneas con diferentes animaciones
        const animations = [
            'moveLineHorizontal',
            'moveLineHorizontalReverse', 
            'moveLineVertical',
            'moveLineVerticalReverse',
            'moveLineDiagonal1',
            'moveLineDiagonal2'
        ];

        for (let i = 0; i < 6; i++) {
            const line = document.createElement('div');
            line.className = `moving-line line-visible-${(i % 3) + 1}`;
            
            // Posición aleatoria
            const top = Math.random() * 100;
            const left = Math.random() * 100;
            
            line.style.top = `${top}%`;
            line.style.left = `${left}%`;
            line.style.animationName = animations[i % animations.length];
            line.style.animationDelay = `${i * 0.5}s`;
            line.style.animationDuration = `${4 + Math.random() * 2}s`;
            
            container.appendChild(line);
        }
    }

    // Actualizar fecha y hora
    updateDateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        const dateTimeString = now.toLocaleDateString('es-ES', options);
        const dateElement = document.querySelector('.admin-welcome p');
        if (dateElement) {
            dateElement.textContent = `Panel de control del Centro Psicológico - ${dateTimeString}`;
        }
    }

    // Cargar datos desde localStorage
    loadData() {
        try {
            // Cargar citas
            const savedAppointments = localStorage.getItem('adminAppointments');
            this.appointments = savedAppointments ? JSON.parse(savedAppointments) : this.getSampleAppointments();
            
            // Cargar profesionales
            const savedProfessionals = localStorage.getItem('adminProfessionals');
            this.professionals = savedProfessionals ? JSON.parse(savedProfessionals) : this.getSampleProfessionals();
            
            // Cargar contenido del sitio
            const savedContent = localStorage.getItem('websiteContent');
            this.websiteContent = savedContent ? JSON.parse(savedContent) : this.getDefaultContent();
        } catch (error) {
            console.error('Error loading data:', error);
            this.appointments = this.getSampleAppointments();
            this.professionals = this.getSampleProfessionals();
            this.websiteContent = this.getDefaultContent();
        }
    }

    // Datos de ejemplo mejorados
    getSampleAppointments() {
        return [
            {
                id: 1,
                patientName: "María González",
                patientEmail: "maria@email.com",
                patientPhone: "+1 234 567 8900",
                date: new Date().toISOString().split('T')[0],
                time: "10:00",
                service: "Ansiedad",
                status: "confirmed",
                notes: "Primera consulta - evaluación inicial",
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                patientName: "Carlos Rodríguez",
                patientEmail: "carlos@email.com",
                patientPhone: "+1 234 567 8901",
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                time: "14:30",
                service: "Depresión",
                status: "pending",
                notes: "Seguimiento mensual - medicación",
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                patientName: "Ana López",
                patientEmail: "ana@email.com",
                patientPhone: "+1 234 567 8902",
                date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
                time: "16:00",
                service: "Terapia de Pareja",
                status: "confirmed",
                notes: "Sesión conjunta",
                createdAt: new Date().toISOString()
            }
        ];
    }

    getSampleProfessionals() {
        return [
            {
                id: 1,
                name: "Dra. Ana Martínez",
                specialty: "Psicología Clínica",
                email: "ana.martinez@psicologia.com",
                phone: "+1 234 567 8902",
                availability: "Lunes a Viernes 9:00-18:00",
                notes: "Especialista en terapia cognitivo-conductual con 10 años de experiencia",
                image: null
            },
            {
                id: 2,
                name: "Dr. Roberto Sánchez",
                specialty: "Psiquiatría",
                email: "roberto.sanchez@psiquiatria.com",
                phone: "+1 234 567 8903",
                availability: "Martes y Jueves 14:00-20:00",
                notes: "Especialista en trastornos del estado de ánimo y psicofarmacología",
                image: null
            }
        ];
    }

    getDefaultContent() {
        return {
            missionTitle: "Nuestra Misión",
            missionText: "Brindar servicios psicológicos de excelencia, accesibles y personalizados para el bienestar integral de nuestros pacientes mediante un enfoque humano y profesional.",
            visionTitle: "Nuestra Visión",
            visionText: "Ser el centro psicológico de referencia en el cuidado de la salud mental, reconocido por nuestra excelencia profesional, innovación terapéutica y compromiso con el bienestar emocional de la comunidad.",
            heroTitle: "Cuidamos de tu Salud Mental",
            heroDescription: "Ofrecemos atención psicológica especializada con profesionales calificados para tu bienestar emocional y mental. Tu salud es nuestra prioridad."
        };
    }

    // Inicializar gráficos mejorados
    initializeCharts() {
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js no está cargado');
            return;
        }

        this.createAppointmentsChart();
        this.createActivityChart();
    }

    createAppointmentsChart() {
        const ctx = document.getElementById('appointmentsChart');
        if (!ctx) return;

        const confirmed = this.appointments.filter(a => a.status === 'confirmed').length;
        const pending = this.appointments.filter(a => a.status === 'pending').length;
        const cancelled = this.appointments.filter(a => a.status === 'cancelled').length;

        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Confirmadas', 'Pendientes', 'Canceladas'],
                datasets: [{
                    data: [confirmed, pending, cancelled],
                    backgroundColor: ['#27ae60', '#f39c12', '#e74c3c'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    title: {
                        display: true,
                        text: 'Distribución de Citas',
                        font: {
                            size: 16
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    createActivityChart() {
        const ctx = document.getElementById('activityChart');
        if (!ctx) return;

        // Datos de ejemplo para actividad semanal
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                datasets: [{
                    label: 'Citas Realizadas',
                    data: [12, 19, 15, 17, 14, 8, 5],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Actividad Semanal',
                        font: {
                            size: 16
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Configurar event listeners mejorados
    setupEventListeners() {
        // Navegación por pestañas
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const target = tab.dataset.tab;
                this.switchTab(target);
            });
        });

        // Formularios
        document.getElementById('newAppointmentForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.createAppointment();
        });

        document.getElementById('newProfessionalForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.createProfessional();
        });

        document.getElementById('contentForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveWebsiteContent();
        });

        // Botones de acción
        document.getElementById('exportDataBtn')?.addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importDataBtn')?.addEventListener('click', () => {
            document.getElementById('importFile').click();
        });

        document.getElementById('importFile')?.addEventListener('change', (e) => {
            this.importData(e.target.files[0]);
        });

        document.getElementById('quickAppointmentBtn')?.addEventListener('click', () => {
            this.switchTab('appointments');
        });

        // Filtros
        document.querySelectorAll('.admin-filter').forEach(filter => {
            filter.addEventListener('change', (e) => {
                this.filterAppointments(e.target.value);
            });
        });

        // Actualizar fecha y hora cada minuto
        setInterval(() => {
            this.updateDateTime();
        }, 60000);
    }

    // Cambiar entre pestañas
    switchTab(tabName) {
        // Actualizar pestañas activas
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.admin-tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Activar pestaña seleccionada
        const selectedTab = document.querySelector(`[data-tab="${tabName}"]`);
        const selectedContent = document.getElementById(`${tabName}Tab`);
        
        if (selectedTab && selectedContent) {
            selectedTab.classList.add('active');
            selectedContent.classList.add('active');
        }

        // Actualizar gráficos si es necesario
        if (tabName === 'dashboard') {
            setTimeout(() => {
                this.initializeCharts();
            }, 100);
        }
    }

    // GESTIÓN DE CITAS MEJORADA
    renderAppointments() {
        this.renderRecentAppointments();
        this.renderAllAppointments();
        this.updateAppointmentStats();
    }

    renderRecentAppointments() {
        const tbody = document.querySelector('#appointmentsTable tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        const recentAppointments = this.appointments
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        recentAppointments.forEach(appointment => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="patient-info">
                        <strong>${appointment.patientName}</strong>
                        <small>${appointment.patientEmail}</small>
                    </div>
                </td>
                <td>${this.formatDate(appointment.date)}</td>
                <td>${appointment.time}</td>
                <td>${appointment.service}</td>
                <td><span class="status-badge status-${appointment.status}">${this.getStatusText(appointment.status)}</span></td>
                <td>
                    <div class="appointment-actions">
                        <button class="admin-btn primary small" onclick="adminPanel.editAppointment(${appointment.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="admin-btn danger small" onclick="adminPanel.deleteAppointment(${appointment.id})" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                        ${appointment.status !== 'confirmed' ? 
                            `<button class="admin-btn success small" onclick="adminPanel.confirmAppointment(${appointment.id})" title="Confirmar">
                                <i class="fas fa-check"></i>
                            </button>` : ''
                        }
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderAllAppointments() {
        const tbody = document.getElementById('allAppointmentsTable');
        if (!tbody) return;

        tbody.innerHTML = '';

        this.appointments
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .forEach(appointment => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${appointment.patientName}</td>
                    <td>${this.formatDate(appointment.date)}</td>
                    <td>${appointment.time}</td>
                    <td><span class="status-badge status-${appointment.status}">${this.getStatusText(appointment.status)}</span></td>
                    <td>
                        <div class="appointment-actions">
                            <button class="admin-btn primary small" onclick="adminPanel.editAppointment(${appointment.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="admin-btn danger small" onclick="adminPanel.deleteAppointment(${appointment.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                `;
                tbody.appendChild(tr);
            });
    }

    filterAppointments(status) {
        const tbody = document.getElementById('allAppointmentsTable');
        if (!tbody) return;

        const rows = tbody.querySelectorAll('tr');
        rows.forEach(row => {
            const statusBadge = row.querySelector('.status-badge');
            if (status === 'all' || statusBadge.textContent.toLowerCase().includes(status)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }

    getStatusText(status) {
        const statusMap = {
            'pending': 'Pendiente',
            'confirmed': 'Confirmada',
            'cancelled': 'Cancelada'
        };
        return statusMap[status] || status;
    }

    formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('es-ES', options);
    }

    createAppointment() {
        const form = document.getElementById('newAppointmentForm');
        const formData = new FormData(form);
        
        const newAppointment = {
            id: Date.now(),
            patientName: formData.get('patientName'),
            patientEmail: formData.get('patientEmail'),
            patientPhone: formData.get('patientPhone'),
            date: formData.get('appointmentDate'),
            time: formData.get('appointmentTime'),
            service: formData.get('service'),
            status: 'pending',
            notes: formData.get('notes'),
            createdAt: new Date().toISOString()
        };

        this.appointments.push(newAppointment);
        this.saveAppointments();
        this.renderAppointments();
        this.initializeCharts(); // Actualizar gráficos
        
        form.reset();
        this.showNotification('Cita creada exitosamente', 'success');
    }

    editAppointment(appointmentId) {
        const appointment = this.appointments.find(a => a.id === appointmentId);
        if (!appointment) return;

        // Implementar modal de edición (simulado por ahora)
        const newStatus = appointment.status === 'confirmed' ? 'pending' : 'confirmed';
        appointment.status = newStatus;
        this.saveAppointments();
        this.renderAppointments();
        this.showNotification(`Cita ${newStatus === 'confirmed' ? 'confirmada' : 'pendiente'}`, 'info');
    }

    deleteAppointment(appointmentId) {
        if (confirm('¿Está seguro de que desea eliminar esta cita?')) {
            this.appointments = this.appointments.filter(a => a.id !== appointmentId);
            this.saveAppointments();
            this.renderAppointments();
            this.initializeCharts(); // Actualizar gráficos
            this.showNotification('Cita eliminada exitosamente', 'success');
        }
    }

    confirmAppointment(appointmentId) {
        const appointment = this.appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = 'confirmed';
            this.saveAppointments();
            this.renderAppointments();
            this.showNotification('Cita confirmada exitosamente', 'success');
        }
    }

    updateAppointmentStats() {
        const total = this.appointments.length;
        const confirmed = this.appointments.filter(a => a.status === 'confirmed').length;
        const pending = this.appointments.filter(a => a.status === 'pending').length;
        const totalProfessionals = this.professionals.length;

        document.querySelectorAll('.stat-value').forEach(element => {
            const statType = element.dataset.stat;
            let value = 0;
            
            switch(statType) {
                case 'totalAppointments': value = total; break;
                case 'confirmedAppointments': value = confirmed; break;
                case 'pendingAppointments': value = pending; break;
                case 'totalProfessionals': value = totalProfessionals; break;
            }
            
            this.animateValue(element, 0, value, 1000);
        });
    }

    // GESTIÓN DE PROFESIONALES MEJORADA
    renderProfessionals() {
        const container = document.getElementById('professionalsList');
        if (!container) return;

        container.innerHTML = '';

        if (this.professionals.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 40px; color: #7f8c8d;">
                    <i class="fas fa-user-md" style="font-size: 48px; margin-bottom: 20px;"></i>
                    <p>No hay profesionales registrados</p>
                </div>
            `;
            return;
        }

        this.professionals.forEach(professional => {
            const card = document.createElement('div');
            card.className = 'professional-card';
            card.innerHTML = `
                <div class="professional-header">
                    <div class="professional-info">
                        <h4>${professional.name}</h4>
                        <div class="professional-specialty">${professional.specialty}</div>
                    </div>
                    <div class="professional-actions">
                        <button class="admin-btn primary small" onclick="adminPanel.editProfessional(${professional.id})" title="Editar">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="admin-btn danger small" onclick="adminPanel.deleteProfessional(${professional.id})" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="professional-contact">
                    <p><i class="fas fa-envelope"></i> ${professional.email}</p>
                    <p><i class="fas fa-phone"></i> ${professional.phone}</p>
                    <p><i class="fas fa-clock"></i> ${professional.availability}</p>
                    ${professional.notes ? `<p><i class="fas fa-sticky-note"></i> ${professional.notes}</p>` : ''}
                </div>
            `;
            container.appendChild(card);
        });
    }

    createProfessional() {
        const form = document.getElementById('newProfessionalForm');
        const formData = new FormData(form);
        
        const newProfessional = {
            id: Date.now(),
            name: formData.get('professionalName'),
            specialty: formData.get('specialty'),
            email: formData.get('professionalEmail'),
            phone: formData.get('professionalPhone'),
            availability: formData.get('availability'),
            notes: formData.get('professionalNotes'),
            image: null
        };

        this.professionals.push(newProfessional);
        this.saveProfessionals();
        this.renderProfessionals();
        this.updateAppointmentStats();
        
        form.reset();
        this.showNotification('Profesional agregado exitosamente', 'success');
    }

    editProfessional(professionalId) {
        const professional = this.professionals.find(p => p.id === professionalId);
        if (!professional) return;

        // Simular edición
        const newName = prompt('Nuevo nombre:', professional.name);
        if (newName) {
            professional.name = newName;
            this.saveProfessionals();
            this.renderProfessionals();
            this.showNotification('Profesional actualizado exitosamente', 'success');
        }
    }

    deleteProfessional(professionalId) {
        if (confirm('¿Está seguro de que desea eliminar este profesional?')) {
            this.professionals = this.professionals.filter(p => p.id !== professionalId);
            this.saveProfessionals();
            this.renderProfessionals();
            this.updateAppointmentStats();
            this.showNotification('Profesional eliminado exitosamente', 'success');
        }
    }

    // GESTIÓN DE CONTENIDO DEL SITIO WEB
    loadWebsiteContent() {
        const form = document.getElementById('contentForm');
        if (!form) return;

        // Cargar valores en el formulario
        Object.keys(this.websiteContent).forEach(key => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = this.websiteContent[key];
            }
        });

        this.updateContentPreview();
    }

    saveWebsiteContent() {
        const form = document.getElementById('contentForm');
        const formData = new FormData(form);
        
        // Actualizar contenido
        Object.keys(this.websiteContent).forEach(key => {
            if (formData.has(key)) {
                this.websiteContent[key] = formData.get(key);
            }
        });

        this.saveContent();
        this.updateContentPreview();
        this.showNotification('Contenido del sitio guardado exitosamente', 'success');
    }

    updateContentPreview() {
        const preview = document.getElementById('contentPreview');
        if (!preview) return;

        preview.innerHTML = `
            <div class="mission-vision-preview">
                <h3 style="color: #2c3e50; margin-bottom: 15px;">${this.websiteContent.missionTitle}</h3>
                <p style="color: #5a6c7d; line-height: 1.6; margin-bottom: 25px;">${this.websiteContent.missionText}</p>
                
                <hr style="margin: 25px 0; border: none; border-top: 2px solid #ecf0f1;">
                
                <h3 style="color: #2c3e50; margin-bottom: 15px;">${this.websiteContent.visionTitle}</h3>
                <p style="color: #5a6c7d; line-height: 1.6; margin-bottom: 25px;">${this.websiteContent.visionText}</p>
                
                <div style="background: linear-gradient(135deg, #667eea, #764ba2); padding: 20px; border-radius: 10px; margin-top: 25px;">
                    <h3 style="color: white; margin-bottom: 10px;">${this.websiteContent.heroTitle}</h3>
                    <p style="color: rgba(255,255,255,0.9); margin: 0;">${this.websiteContent.heroDescription}</p>
                </div>
            </div>
        `;
    }

    // PERSISTENCIA DE DATOS
    saveAppointments() {
        localStorage.setItem('adminAppointments', JSON.stringify(this.appointments));
    }

    saveProfessionals() {
        localStorage.setItem('adminProfessionals', JSON.stringify(this.professionals));
    }

    saveContent() {
        localStorage.setItem('websiteContent', JSON.stringify(this.websiteContent));
    }

    // EXPORTAR/IMPORTAR DATOS MEJORADO
    exportData() {
        const data = {
            appointments: this.appointments,
            professionals: this.professionals,
            websiteContent: this.websiteContent,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cpe-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showNotification('Datos exportados exitosamente', 'success');
    }

    importData(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (confirm('¿Está seguro de que desea importar estos datos? Se sobrescribirán los datos actuales.')) {
                    if (data.appointments) this.appointments = data.appointments;
                    if (data.professionals) this.professionals = data.professionals;
                    if (data.websiteContent) this.websiteContent = data.websiteContent;

                    this.saveAppointments();
                    this.saveProfessionals();
                    this.saveContent();
                    
                    this.renderAppointments();
                    this.renderProfessionals();
                    this.loadWebsiteContent();
                    this.initializeCharts();
                    
                    this.showNotification('Datos importados exitosamente', 'success');
                }
            } catch (error) {
                this.showNotification('Error al importar datos: archivo inválido', 'error');
            }
        };
        reader.readAsText(file);
    }

    // UTILIDADES MEJORADAS
    animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    showNotification(message, type = 'info') {
        // Remover notificaciones existentes
        document.querySelectorAll('.admin-notification').forEach(notification => {
            notification.remove();
        });

        const notification = document.createElement('div');
        notification.className = `admin-notification admin-notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
        `;

        document.body.appendChild(notification);

        // Auto-remover después de 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
}

// Inicializar el panel de administración
let adminPanel;

document.addEventListener('DOMContentLoaded', function() {
    adminPanel = new AdminPanel();
});

// Hacer disponible globalmente para los event listeners
window.adminPanel = adminPanel;