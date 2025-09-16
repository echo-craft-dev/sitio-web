/* ===================================
   FUNCIONALIDAD PÁGINA DE CONTACTO
   Gestión de tabs, formularios y validaciones
   =================================== */

// Clase para manejar la página de contacto
class GestorContacto {
    constructor() {
        // Estado actual
        this.metodoActivo = 'telefono';
        this.formularioValido = false;
        
        // Referencias del DOM
        this.tabs = null;
        this.metodos = null;
        this.formulario = null;
        
        this.inicializar();
    }
    
    // Inicializar gestor de contacto
    inicializar() {
        console.log('📞 Inicializando Gestor de Contacto...');
        
        // Obtener referencias del DOM
        this.obtenerReferenciasDOM();
        
        // Configurar eventos
        this.configurarEventos();
        
        // Configurar formulario
        this.configurarFormulario();
        
        // Mostrar método inicial
        this.mostrarMetodo(this.metodoActivo);
        
        console.log('✅ Gestor de Contacto inicializado');
    }
    
    // Obtener referencias del DOM
    obtenerReferenciasDOM() {
        this.tabs = document.querySelectorAll('.tab-contacto');
        this.metodos = document.querySelectorAll('.metodo-contacto');
        this.formulario = document.getElementById('formulario-contacto');
    }
    
    // Configurar eventos
    configurarEventos() {
        // Eventos de tabs
        this.tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const metodo = tab.getAttribute('data-tab');
                this.cambiarMetodo(metodo);
            });
        });
        
        // Evento del formulario
        if (this.formulario) {
            this.formulario.addEventListener('submit', (evento) => {
                this.manejarEnvioFormulario(evento);
            });
            
            // Evento de reset
            const botonLimpiar = this.formulario.querySelector('.boton-limpiar');
            if (botonLimpiar) {
                botonLimpiar.addEventListener('click', () => {
                    this.limpiarFormulario();
                });
            }
        }
    }
    
    // Cambiar método de contacto
    cambiarMetodo(nuevoMetodo) {
        if (nuevoMetodo === this.metodoActivo) return;
        
        console.log(`📋 Cambiando método de contacto: ${this.metodoActivo} → ${nuevoMetodo}`);
        
        // Actualizar tabs
        this.tabs.forEach(tab => {
            tab.classList.remove('activo');
            if (tab.getAttribute('data-tab') === nuevoMetodo) {
                tab.classList.add('activo');
            }
        });
        
        // Ocultar método actual con animación
        const metodoActual = document.getElementById(`metodo-${this.metodoActivo}`);
        if (metodoActual) {
            metodoActual.style.opacity = '0';
            metodoActual.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                metodoActual.classList.remove('activo');
                this.mostrarMetodo(nuevoMetodo);
            }, 300);
        }
        
        this.metodoActivo = nuevoMetodo;
        
        // Notificación de cambio
        if (window.TailorTech && window.TailorTech.notificaciones) {
            const nombreMetodo = this.obtenerNombreMetodo(nuevoMetodo);
            window.TailorTech.notificaciones.mostrar(
                `Método de contacto cambiado a: ${nombreMetodo}`,
                'info',
                3000
            );
        }
    }
    
    // Mostrar método específico
    mostrarMetodo(metodo) {
        const elementoMetodo = document.getElementById(`metodo-${metodo}`);
        if (elementoMetodo) {
            elementoMetodo.classList.add('activo');
            
            // Animar entrada
            setTimeout(() => {
                elementoMetodo.style.opacity = '1';
                elementoMetodo.style.transform = 'translateY(0)';
            }, 50);
            
            // Enfocar elemento apropiado
            this.enfocarElemento(metodo);
        }
    }
    
    // Enfocar elemento apropiado según el método
    enfocarElemento(metodo) {
        setTimeout(() => {
            switch (metodo) {
                case 'formulario':
                    const primerCampo = document.getElementById('nombre');
                    if (primerCampo) primerCampo.focus();
                    break;
                case 'chatbot':
                    // El chatbot maneja su propio focus
                    break;
                default:
                    // No hacer nada para teléfono
                    break;
            }
        }, 400);
    }
    
    // Obtener nombre amigable del método
    obtenerNombreMetodo(metodo) {
        const nombres = {
            'telefono': 'Llamada Directa',
            'formulario': 'Formulario de Contacto',
            'chatbot': 'Chat Inteligente'
        };
        return nombres[metodo] || metodo;
    }
    
    // Configurar formulario
    configurarFormulario() {
        if (!this.formulario) return;
        
        // Configurar validación en tiempo real
        this.configurarValidacionTiempoReal();
        
        // Configurar contador de caracteres
        this.configurarContadorCaracteres();
        
        // Configurar autocompletado inteligente
        this.configurarAutocompletado();
    }
    
    // Configurar validación en tiempo real
    configurarValidacionTiempoReal() {
        const campos = this.formulario.querySelectorAll('input, textarea, select');
        
        campos.forEach(campo => {
            // Validar al perder el focus
            campo.addEventListener('blur', () => {
                this.validarCampo(campo);
            });
            
            // Limpiar errores al escribir
            campo.addEventListener('input', () => {
                if (campo.classList.contains('campo-error')) {
                    this.limpiarErrorCampo(campo);
                }
            });
        });
    }
    
    // Validar campo individual
    validarCampo(campo) {
        const valor = campo.value.trim();
        const tipo = campo.type;
        const requerido = campo.hasAttribute('required');
        const id = campo.id;
        
        let esValido = true;
        let mensajeError = '';
        
        // Validar campo requerido
        if (requerido && !valor) {
            esValido = false;
            mensajeError = 'Este campo es requerido';
        }
        
        // Validaciones específicas
        if (valor && esValido) {
            switch (tipo) {
                case 'email':
                    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!regexEmail.test(valor)) {
                        esValido = false;
                        mensajeError = 'Ingresa un email válido';
                    }
                    break;
                
                case 'tel':
                    const regexTelefono = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                    if (!regexTelefono.test(valor)) {
                        esValido = false;
                        mensajeError = 'Ingresa un teléfono válido (mínimo 10 dígitos)';
                    }
                    break;
                
                case 'text':
                    if (id === 'nombre' && valor.length < 2) {
                        esValido = false;
                        mensajeError = 'El nombre debe tener al menos 2 caracteres';
                    }
                    break;
            }
        }
        
        // Validación específica para textarea de mensaje
        if (campo.tagName === 'TEXTAREA' && id === 'mensaje') {
            if (requerido && valor.length < 20) {
                esValido = false;
                mensajeError = 'Describe tu proyecto con al menos 20 caracteres';
            } else if (valor.length > 1000) {
                esValido = false;
                mensajeError = 'El mensaje no puede exceder 1000 caracteres';
            }
        }
        
        // Aplicar resultado de validación
        if (esValido) {
            this.marcarCampoValido(campo);
        } else {
            this.marcarCampoError(campo, mensajeError);
        }
        
        // Actualizar estado del formulario
        this.actualizarEstadoFormulario();
        
        return esValido;
    }
    
    // Marcar campo como válido
    marcarCampoValido(campo) {
        campo.classList.remove('campo-error');
        campo.classList.add('campo-valido');
        this.limpiarErrorCampo(campo);
    }
    
    // Marcar campo con error
    marcarCampoError(campo, mensaje) {
        campo.classList.remove('campo-valido');
        campo.classList.add('campo-error');
        this.mostrarErrorCampo(campo, mensaje);
    }
    
    // Mostrar error en campo
    mostrarErrorCampo(campo, mensaje) {
        // Limpiar error existente
        this.limpiarErrorCampo(campo);
        
        // Crear elemento de error
        const elementoError = document.createElement('div');
        elementoError.className = 'mensaje-error-campo';
        elementoError.textContent = mensaje;
        elementoError.style.cssText = `
            color: #ef4444;
            font-size: 12px;
            margin-top: 4px;
            animation: entradaDesdeAbajo 0.3s ease;
            display: block;
        `;
        
        // Insertar después del campo
        campo.parentNode.appendChild(elementoError);
    }
    
    // Limpiar error del campo
    limpiarErrorCampo(campo) {
        const errorExistente = campo.parentNode.querySelector('.mensaje-error-campo');
        if (errorExistente) {
            errorExistente.remove();
        }
    }
    
    // Configurar contador de caracteres para textarea
    configurarContadorCaracteres() {
        const textarea = document.getElementById('mensaje');
        const contador = document.querySelector('.contador-caracteres .caracteres-actuales');
        
        if (textarea && contador) {
            const actualizarContador = () => {
                const caracteres = textarea.value.length;
                contador.textContent = caracteres;
                
                // Cambiar color según el límite
                const contadorContenedor = contador.parentElement;
                if (caracteres > 900) {
                    contadorContenedor.style.color = '#ef4444'; // Rojo
                } else if (caracteres > 700) {
                    contadorContenedor.style.color = '#f59e0b'; // Amarillo
                } else {
                    contadorContenedor.style.color = 'var(--texto-silenciado)';
                }
            };
            
            textarea.addEventListener('input', actualizarContador);
            actualizarContador(); // Inicial
        }
    }
    
    // Configurar autocompletado inteligente
    configurarAutocompletado() {
        // Detectar información del usuario para autocompletado
        const nombreCampo = document.getElementById('nombre');
        const emailCampo = document.getElementById('email');
        
        if (nombreCampo && emailCampo) {
            // Autocompletado basado en email
            emailCampo.addEventListener('input', () => {
                const email = emailCampo.value;
                if (email.includes('@') && !nombreCampo.value) {
                    const parteLocal = email.split('@')[0];
                    const nombreSugerido = this.extraerNombreDeEmail(parteLocal);
                    if (nombreSugerido) {
                        nombreCampo.placeholder = `¿Tu nombre es ${nombreSugerido}?`;
                    }
                }
            });
        }
    }
    
    // Extraer nombre sugerido del email
    extraerNombreDeEmail(parteLocal) {
        // Limpiar y formatear
        const limpio = parteLocal.replace(/[0-9._-]/g, ' ');
        const palabras = limpio.split(' ').filter(p => p.length > 1);
        
        if (palabras.length > 0) {
            return palabras.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
        }
        
        return null;
    }
    
    // Actualizar estado general del formulario
    actualizarEstadoFormulario() {
        if (!this.formulario) return;
        
        const campos = this.formulario.querySelectorAll('input[required], textarea[required], select[required]');
        let todosValidos = true;
        
        campos.forEach(campo => {
            if (campo.classList.contains('campo-error') || !campo.value.trim()) {
                todosValidos = false;
            }
        });
        
        this.formularioValido = todosValidos;
        
        // Actualizar botón de envío
        const botonEnviar = this.formulario.querySelector('.boton-enviar');
        if (botonEnviar) {
            if (todosValidos) {
                botonEnviar.classList.add('formulario-valido');
                botonEnviar.disabled = false;
            } else {
                botonEnviar.classList.remove('formulario-valido');
                botonEnviar.disabled = true;
            }
        }
    }
    
    // Manejar envío del formulario
    async manejarEnvioFormulario(evento) {
        evento.preventDefault();
        
        console.log('📤 Procesando envío del formulario...');
        
        // Validar todos los campos
        const campos = this.formulario.querySelectorAll('input, textarea, select');
        let formularioCompleteValido = true;
        
        campos.forEach(campo => {
            if (!this.validarCampo(campo)) {
                formularioCompleteValido = false;
            }
        });
        
        if (!formularioCompleteValido) {
            if (window.TailorTech && window.TailorTech.notificaciones) {
                window.TailorTech.notificaciones.mostrar(
                    'Por favor, corrige los errores en el formulario',
                    'error'
                );
            }
            return;
        }
        
        // Obtener datos del formulario
        const datosFormulario = this.obtenerDatosFormulario();
        
        // Mostrar estado de carga
        this.mostrarEstadoCarga(true);
        
        try {
            // Simular envío (en producción conectar con backend)
            await this.enviarFormulario(datosFormulario);
            
            // Mostrar éxito
            this.mostrarExito();
            
            // Limpiar formulario
            setTimeout(() => {
                this.limpiarFormulario();
            }, 2000);
            
        } catch (error) {
            console.error('Error al enviar formulario:', error);
            this.mostrarError();
        } finally {
            this.mostrarEstadoCarga(false);
        }
    }
    
    // Obtener datos del formulario
    obtenerDatosFormulario() {
        const formData = new FormData(this.formulario);
        const datos = {};
        
        for (const [key, value] of formData.entries()) {
            datos[key] = value;
        }
        
        // Agregar metadatos
        datos.timestamp = new Date().toISOString();
        datos.metodo_contacto = 'formulario';
        datos.user_agent = navigator.userAgent;
        
        console.log('📋 Datos del formulario:', datos);
        return datos;
    }
    
    // Enviar formulario (simulated)
    async enviarFormulario(datos) {
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // En producción, hacer request al backend
        /*
        const response = await fetch('/api/contacto', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        if (!response.ok) {
            throw new Error('Error en el envío');
        }
        */
        
        console.log('✅ Formulario enviado exitosamente');
    }
    
    // Mostrar estado de carga
    mostrarEstadoCarga(mostrar) {
        const botonEnviar = this.formulario.querySelector('.boton-enviar');
        const textoBoton = botonEnviar.querySelector('.texto-boton');
        const iconoBoton = botonEnviar.querySelector('.icono-envio');
        
        if (mostrar) {
            botonEnviar.disabled = true;
            botonEnviar.classList.add('cargando');
            textoBoton.textContent = 'Enviando...';
            iconoBoton.textContent = '⏳';
            
            // Agregar animación de pulso
            botonEnviar.style.animation = 'pulso 1s infinite';
        } else {
            botonEnviar.disabled = false;
            botonEnviar.classList.remove('cargando');
            textoBoton.textContent = 'Enviar Mensaje';
            iconoBoton.textContent = '📤';
            botonEnviar.style.animation = '';
        }
    }
    
    // Mostrar mensaje de éxito
    mostrarExito() {
        if (window.TailorTech && window.TailorTech.notificaciones) {
            window.TailorTech.notificaciones.mostrar(
                '¡Mensaje enviado correctamente! Te responderemos en menos de 24 horas.',
                'exito',
                8000
            );
        }
        
        // Mostrar modal de confirmación si está disponible
        if (window.TailorTech && window.TailorTech.modal) {
            window.TailorTech.modal.abrir({
                titulo: '¡Mensaje Enviado!',
                contenido: `
                    <div style="text-align: center; padding: 20px;">
                        <div style="font-size: 48px; margin-bottom: 20px;">✅</div>
                        <h3 style="color: var(--texto-primario); margin-bottom: 16px;">¡Gracias por contactarnos!</h3>
                        <p style="color: var(--texto-secundario); line-height: 1.6;">
                            Hemos recibido tu mensaje y nuestro equipo lo revisará cuidadosamente. 
                            Te responderemos en menos de 24 horas con una propuesta inicial.
                        </p>
                        <p style="color: var(--texto-secundario); margin-top: 16px; font-size: 14px;">
                            También puedes llamarnos directamente al +1 (555) 123-4567
                        </p>
                    </div>
                `,
                botones: [
                    {
                        texto: 'Perfecto',
                        tipo: 'primario',
                        callback: () => console.log('Modal cerrado')
                    }
                ]
            });
        }
    }
    
    // Mostrar mensaje de error
    mostrarError() {
        if (window.TailorTech && window.TailorTech.notificaciones) {
            window.TailorTech.notificaciones.mostrar(
                'Hubo un error al enviar el mensaje. Por favor, intenta de nuevo o llámanos directamente.',
                'error',
                6000
            );
        }
    }
    
    // Limpiar formulario
    limpiarFormulario() {
        if (!this.formulario) return;
        
        // Limpiar campos
        this.formulario.reset();
        
        // Limpiar clases de validación
        const campos = this.formulario.querySelectorAll('input, textarea, select');
        campos.forEach(campo => {
            campo.classList.remove('campo-error', 'campo-valido');
            this.limpiarErrorCampo(campo);
        });
        
        // Restablecer contador de caracteres
        const contador = document.querySelector('.contador-caracteres .caracteres-actuales');
        if (contador) {
            contador.textContent = '0';
            contador.parentElement.style.color = 'var(--texto-silenciado)';
        }
        
        // Actualizar estado del formulario
        this.actualizarEstadoFormulario();
        
        console.log('🧹 Formulario limpio');
    }
}

// Inicialización automática
(() => {
    // Verificar si estamos en la página de contacto
    if (document.querySelector('.seccion-metodos-contacto')) {
        console.log('📞 Inicializando Gestor de Contacto...');
        
        // Esperar a que el DOM esté completamente cargado
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                inicializarGestorContacto();
            });
        } else {
            inicializarGestorContacto();
        }
    }
    
    function inicializarGestorContacto() {
        // Crear instancia global
        window.TailorTech = window.TailorTech || {};
        window.TailorTech.gestorContacto = new GestorContacto();
        
        console.log('✅ Gestor de Contacto inicializado');
    }
})();