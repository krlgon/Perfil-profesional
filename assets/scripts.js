// Animación de barras de habilidades al cargar
        window.addEventListener('load', function() {
            const skillBars = document.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        });

        // Smooth scroll para navegación
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Cerrar menú móvil si está abierto
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        navbarCollapse.classList.remove('show');
                    }
                }
            });
        });

        // Manejo del formulario de contacto con cookies
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                telefono: document.getElementById('telefono').value,
                asunto: document.getElementById('asunto').value,
                mensaje: document.getElementById('mensaje').value,
                fecha: new Date().toLocaleString('es-CO')
            };
            
            // Guardar en cookies
            const mensajes = getCookieMessages();
            mensajes.push(formData);
            setCookie('mensajes_contacto', JSON.stringify(mensajes), 30);
            
            // Mostrar alerta de éxito
            const alert = document.getElementById('successAlert');
            alert.style.display = 'block';
            
            // Limpiar formulario
            this.reset();
            
            // Ocultar alerta después de 5 segundos
            setTimeout(() => {
                alert.style.display = 'none';
            }, 5000);
            
            // Scroll hacia arriba del formulario
            document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
        });

        // Funciones para manejo de cookies
        function setCookie(name, value, days) {
            let expires = "";
            if (days) {
                const date = new Date();
                date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
                expires = "; expires=" + date.toUTCString();
            }
            document.cookie = name + "=" + (value || "") + expires + "; path=/";
        }

        function getCookie(name) {
            const nameEQ = name + "=";
            const ca = document.cookie.split(';');
            for (let i = 0; i < ca.length; i++) {
                let c = ca[i];
                while (c.charAt(0) === ' ') c = c.substring(1, c.length);
                if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
            }
            return null;
        }

        function getCookieMessages() {
            const messages = getCookie('mensajes_contacto');
            return messages ? JSON.parse(messages) : [];
        }

        // Función para ver mensajes guardados
        function viewMessages() {
            const mensajes = getCookieMessages();
            
            if (mensajes.length === 0) {
                alert('No hay mensajes guardados todavía.');
                return;
            }
            
            // Crear o actualizar sección de mensajes
            let messagesSection = document.getElementById('mensajes-section');
            
            if (!messagesSection) {
                messagesSection = document.createElement('section');
                messagesSection.id = 'mensajes-section';
                messagesSection.className = 'section';
                
                const mainContent = document.querySelector('.main-content');
                mainContent.appendChild(messagesSection);
            }
            
            let html = `
                <h2 class="section-title">
                    <i class="fas fa-inbox"></i>
                    Mensajes Recibidos (${mensajes.length})
                </h2>
                <div class="messages-container">
            `;
            
            mensajes.forEach((mensaje, index) => {
                html += `
                    <div class="message-item">
                        <div class="message-header">
                            <span><i class="fas fa-user"></i> ${mensaje.nombre}</span>
                            <span><i class="fas fa-calendar"></i> ${mensaje.fecha}</span>
                        </div>
                        <p><strong><i class="fas fa-envelope"></i> Email:</strong> ${mensaje.email}</p>
                        ${mensaje.telefono ? `<p><strong><i class="fas fa-phone"></i> Teléfono:</strong> ${mensaje.telefono}</p>` : ''}
                        <p><strong><i class="fas fa-tag"></i> Asunto:</strong> ${mensaje.asunto}</p>
                        <p><strong><i class="fas fa-comment"></i> Mensaje:</strong></p>
                        <p style="background: white; padding: 15px; border-radius: 5px; margin-top: 10px;">${mensaje.mensaje}</p>
                    </div>
                `;
            });
            
            html += `
                    <button class="btn-custom" onclick="clearMessages()" style="background: linear-gradient(135deg, #e74c3c, #c0392b); margin-top: 20px;">
                        <i class="fas fa-trash"></i> Limpiar todos los mensajes
                    </button>
                </div>
            `;
            
            messagesSection.innerHTML = html;
            messagesSection.scrollIntoView({ behavior: 'smooth' });
        }

        // Función para limpiar mensajes
        function clearMessages() {
            if (confirm('¿Estás seguro de que quieres eliminar todos los mensajes?')) {
                document.cookie = 'mensajes_contacto=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                const messagesSection = document.getElementById('mensajes-section');
                if (messagesSection) {
                    messagesSection.remove();
                }
                alert('Todos los mensajes han sido eliminados.');
            }
        }

        // Contador de visitas usando cookies
        function updateVisitCounter() {
            let visits = getCookie('visit_count');
            visits = visits ? parseInt(visits) + 1 : 1;
            setCookie('visit_count', visits, 365);
            
            // Mostrar contador si lo deseas
            console.log('Visitas a esta página: ' + visits);
        }

        // Guardar preferencias de usuario
        function saveUserPreference(key, value) {
            setCookie('pref_' + key, value, 365);
        }

        function getUserPreference(key) {
            return getCookie('pref_' + key);
        }

        // Inicializar al cargar la página
        updateVisitCounter();

        // Detectar cambios en el tema (ejemplo de uso de cookies para preferencias)
        const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
        if (prefersDarkScheme.matches && !getUserPreference('theme')) {
            saveUserPreference('theme', 'dark');
        }

        // Efecto parallax sutil en el scroll
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const header = document.querySelector('.profile-header');
            if (header) {
                header.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
            }
        });

        // Validación adicional del formulario
        const inputs = document.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() !== '' && this.checkValidity()) {
                    this.style.borderColor = '#27ae60';
                } else if (this.value.trim() !== '') {
                    this.style.borderColor = '#e74c3c';
                }
            });

            input.addEventListener('focus', function() {
                this.style.borderColor = '#3498db';
            });
        });

        // Agregar tooltips a las habilidades
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.transition = 'transform 0.3s';
            });

            item.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });

        // Función para exportar datos del CV (ejemplo adicional)
        function exportCVData() {
            const cvData = {
                nombre: "Karol Julieth González García",
                profesion: "Técnico en Programación de Software",
                contacto: {
                    telefono: "312 515 6797",
                    email: "karolgar2307@gmail.com",
                    direccion: "Cra 68c #2a-47, Bogotá"
                },
                habilidades: {
                    tecnicas: ["HTML & CSS", "JavaScript", "Python", "Java", "Excel"],
                    blandas: ["Empatía", "Responsabilidad", "Comunicación", "Creatividad"]
                },
                mensajes: getCookieMessages()
            };
            
            return cvData;
        }

        // Botón para descargar datos (opcional)
        function downloadCVData() {
            const data = exportCVData();
            const dataStr = JSON.stringify(data, null, 2);
            const dataBlob = new Blob([dataStr], {type: 'application/json'});
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'cv-data.json';
            link.click();
        }

        // Animación de entrada para las tarjetas
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });

        document.querySelectorAll('.card-custom').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });

        // Log de actividad del usuario (usando cookies)
        function logActivity(action) {
            const activities = getCookie('user_activities');
            const activityLog = activities ? JSON.parse(activities) : [];
            
            activityLog.push({
                action: action,
                timestamp: new Date().toISOString()
            });
            
            // Mantener solo las últimas 50 actividades
            if (activityLog.length > 50) {
                activityLog.shift();
            }
            
            setCookie('user_activities', JSON.stringify(activityLog), 7);
        }

        // Registrar actividad al hacer scroll a cada sección
        const sections = document.querySelectorAll('.section');
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id || entry.target.querySelector('h2').textContent;
                    logActivity('Visitó sección: ' + sectionId);
                }
            });
        }, {
            threshold: 0.5
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

        // Registrar cuando se envía un formulario
        document.getElementById('contactForm').addEventListener('submit', function() {
            logActivity('Envió formulario de contacto');
        });

        console.log('%c¡Bienvenido al CV de Karol! ', 'background: #3498db; color: white; font-size: 20px; padding: 10px;');
        console.log('%cEsta página web fue creada con HTML5, CSS3, JavaScript y Bootstrap', 'color: #2c3e50; font-size: 14px;');