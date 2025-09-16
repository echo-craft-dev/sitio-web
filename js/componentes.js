/* ===================================
   COMPONENTES REUTILIZABLES TAILORTECH
   Funcionalidad modular y componentes UI
   =================================== */

// Clase para manejar notificaciones tipo toast
class NotificacionToast {
    constructor() {
        this.contenedor = null;
        this.notificacionesActivas = [];
        this.configurarContenedor();
    }

    // Configurar contenedor principal de notificaciones
    configurarContenedor() {
        this.contenedor = document.createElement('div');
        this.contenedor.id = 'contenedor-notificaciones';
        this.contenedor.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(this.contenedor);
    }

    // Mostrar notificación
    mostrar(mensaje, tipo = 'info', duracion = 5000) {
        const notificacion = this.crearNotificacion(mensaje, tipo);
        this.contenedor.appendChild(notificacion);
        
        // Animar entrada
        requestAnimationFrame(() => {
            notificacion.classList.add('notification-slide-in');
        });
        
        // Programar eliminación automática
        setTimeout(() => {
            this.ocultar(notificacion);
        }, duracion);
        
        return notificacion;
    }

    // Crear elemento de notificación
    crearNotificacion(mensaje, tipo) {
        const notificacion = document.createElement('div');
        notificacion.className = `notificacion-toast notificacion-${tipo}`;
        
        // Configurar estilos
        const estilosBase = `
            background: var(--cristal-primario);
            backdrop-filter: blur(20px);
            border: 1px solid var(--borde-sutil);
            border-radius: 12px;
            padding: 16px 20px;
            margin-bottom: 12px;
            max-width: 350px;
            pointer-events: all;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            color: var(--texto-primario);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        `;
        
        // Estilos específicos por tipo
        const estilosTipo = {
            'exito': 'border-left: 4px solid var(--verde-acento);',
            'error': 'border-left: 4px solid #ef4444;',
            'advertencia': 'border-left: 4px solid var(--naranja-acento);',
            'info': 'border-left: 4px solid var(--azul-acento);'
        };
        
        notificacion.style.cssText = estilosBase + (estilosTipo[tipo] || estilosTipo['info']);
        
        // Crear contenido
        const contenido = document.createElement('div');
        contenido.style.display = 'flex';
        contenido.style.alignItems = 'center';
        contenido.style.justifyContent = 'space-between';
        
        const textoMensaje = document.createElement('span');
        textoMensaje.textContent = mensaje;
        textoMensaje.style.fontSize = '14px';
        textoMensaje.style.fontWeight = '500';
        
        const botonCerrar = document.createElement('button');
        botonCerrar.innerHTML = '×';
        botonCerrar.style.cssText = `
            background: none;
            border: none;
            color: var(--texto-secundario);
            font-size: 18px;
            cursor: pointer;
            margin-left: 12px;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        botonCerrar.addEventListener('click', () => this.ocultar(notificacion));
        
        contenido.appendChild(textoMensaje);
        contenido.appendChild(botonCerrar);
        notificacion.appendChild(contenido);
        
        this.notificacionesActivas.push(notificacion);
        return notificacion;
    }

    // Ocultar notificación
    ocultar(notificacion) {
        notificacion.style.opacity = '0';
        notificacion.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.parentNode.removeChild(notificacion);
            }
            
            // Remover de la lista de activas
            const indice = this.notificacionesActivas.indexOf(notificacion);
            if (indice > -1) {
                this.notificacionesActivas.splice(indice, 1);
            }
        }, 300);
    }
}

// Clase para manejar modales
class ModalPersonalizado {
    constructor() {
        this.modalActivo = null;
        this.configurarEventosGlobales();
    }

    // Configurar eventos globales del modal
    configurarEventosGlobales() {
        // Cerrar modal con tecla ESC
        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && this.modalActivo) {
                this.cerrar();
            }
        });
    }

    // Abrir modal
    abrir(configuracion) {
        if (this.modalActivo) {
            this.cerrar();
        }
        
        const modal = this.crearModal(configuracion);
        document.body.appendChild(modal);
        
        // Prevenir scroll del body
        document.body.style.overflow = 'hidden';
        
        // Animar entrada
        requestAnimationFrame(() => {
            modal.classList.add('modal-fade-in');
        });
        
        this.modalActivo = modal;
        return modal;
    }

    // Crear elemento modal
    crearModal(config) {
        const {
            titulo = 'Modal',
            contenido = '',
            botones = [],
            tamano = 'mediano',
            cerrarAlClickearFondo = true
        } = config;
        
        // Contenedor principal (overlay)
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 10, 15, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            padding: 20px;
            box-sizing: border-box;
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        
        // Modal content
        const modalContent = document.createElement('div');
        modalContent.className = `modal-content modal-${tamano}`;
        
        const anchosPorTamano = {
            'pequeno': '400px',
            'mediano': '600px',
            'grande': '800px',
            'extra-grande': '1000px'
        };
        
        modalContent.style.cssText = `
            background: var(--cristal-primario);
            backdrop-filter: blur(20px);
            border: 1px solid var(--borde-sutil);
            border-radius: 24px;
            max-width: ${anchosPorTamano[tamano] || anchosPorTamano.mediano};
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
            transform: scale(0.9) translateY(20px);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        
        // Header del modal
        const header = document.createElement('div');
        header.className = 'modal-header';
        header.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 24px 24px 0 24px;
            border-bottom: 1px solid var(--borde-sutil);
            margin-bottom: 24px;
        `;
        
        const tituloElemento = document.createElement('h2');
        tituloElemento.textContent = titulo;
        tituloElemento.style.cssText = `
            margin: 0 0 24px 0;
            font-size: var(--texto-2xl);
            font-weight: 700;
            color: var(--texto-primario);
        `;
        
        const botonCerrar = document.createElement('button');
        botonCerrar.innerHTML = '×';
        botonCerrar.className = 'modal-close-btn';
        botonCerrar.style.cssText = `
            background: none;
            border: none;
            font-size: 24px;
            color: var(--texto-secundario);
            cursor: pointer;
            padding: 8px;
            border-radius: 6px;
            transition: all 0.3s ease;
            line-height: 1;
            margin-bottom: 24px;
        `;
        
        botonCerrar.addEventListener('click', () => this.cerrar());
        botonCerrar.addEventListener('mouseenter', () => {
            botonCerrar.style.background = 'var(--cristal-secundario)';
            botonCerrar.style.color = 'var(--texto-primario)';
        });
        botonCerrar.addEventListener('mouseleave', () => {
            botonCerrar.style.background = 'none';
            botonCerrar.style.color = 'var(--texto-secundario)';
        });
        
        header.appendChild(tituloElemento);
        header.appendChild(botonCerrar);
        
        // Body del modal
        const body = document.createElement('div');
        body.className = 'modal-body';
        body.style.cssText = `
            padding: 0 24px;
            color: var(--texto-secundario);
            line-height: 1.6;
        `;
        
        if (typeof contenido === 'string') {
            body.innerHTML = contenido;
        } else if (contenido instanceof HTMLElement) {
            body.appendChild(contenido);
        }
        
        // Footer con botones
        const footer = document.createElement('div');
        footer.className = 'modal-footer';
        footer.style.cssText = `
            display: flex;
            gap: 12px;
            justify-content: flex-end;
            padding: 24px;
            border-top: 1px solid var(--borde-sutil);
            margin-top: 24px;
        `;
        
        // Crear botones
        botones.forEach(botonConfig => {
            const boton = this.crearBotonModal(botonConfig);
            footer.appendChild(boton);
        });
        
        // Si no hay botones, agregar botón de cerrar por defecto
        if (botones.length === 0) {
            const botonCerrarPorDefecto = this.crearBotonModal({
                texto: 'Cerrar',
                tipo: 'secundario',
                callback: () => this.cerrar()
            });
            footer.appendChild(botonCerrarPorDefecto);
        }
        
        // Ensamblar modal
        modalContent.appendChild(header);
        modalContent.appendChild(body);
        if (botones.length > 0 || botones.length === 0) {
            modalContent.appendChild(footer);
        }
        
        overlay.appendChild(modalContent);
        
        // Configurar eventos
        if (cerrarAlClickearFondo) {
            overlay.addEventListener('click', (evento) => {
                if (evento.target === overlay) {
                    this.cerrar();
                }
            });
        }
        
        // Prevenir cierre al clickear contenido
        modalContent.addEventListener('click', (evento) => {
            evento.stopPropagation();
        });
        
        return overlay;
    }

    // Crear botón para modal
    crearBotonModal(config) {
        const {
            texto = 'Botón',
            tipo = 'primario',
            callback = () => {},
            cerrarDespues = true
        } = config;
        
        const boton = document.createElement('button');
        boton.textContent = texto;
        boton.className = `boton-${tipo} boton-modal`;
        
        boton.addEventListener('click', () => {
            callback();
            if (cerrarDespues) {
                this.cerrar();
            }
        });
        
        return boton;
    }

    // Cerrar modal
    cerrar() {
        if (!this.modalActivo) return;
        
        const modal = this.modalActivo;
        
        // Animar salida
        modal.style.opacity = '0';
        const contenido = modal.querySelector('.modal-content');
        if (contenido) {
            contenido.style.transform = 'scale(0.9) translateY(20px)';
        }
        
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
            
            // Restaurar scroll del body
            document.body.style.overflow = '';
            
            this.modalActivo = null;
        }, 400);
    }
}

// Clase para manejar formularios de contacto
class FormularioContacto {
    constructor(selector) {
        this.formulario = document.querySelector(selector);
        this.configurarValidacion();
        this.configurarEnvio();
    }

    // Configurar validación del formulario
    configurarValidacion() {
        if (!this.formulario) return;
        
        const campos = this.formulario.querySelectorAll('input, textarea, select');
        
        campos.forEach(campo => {
            // Validación en tiempo real
            campo.addEventListener('blur', () => this.validarCampo(campo));
            campo.addEventListener('input', () => this.limpiarErrores(campo));
        });
    }

    // Validar campo individual
    validarCampo(campo) {
        const valor = campo.value.trim();
        const tipo = campo.type;
        const requerido = campo.hasAttribute('required');
        
        let esValido = true;
        let mensajeError = '';
        
        // Validar campo requerido
        if (requerido && !valor) {
            esValido = false;
            mensajeError = 'Este campo es requerido';
        }
        
        // Validaciones específicas por tipo
        if (valor && !esValido === false) {
            switch (tipo) {
                case 'email':
                    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!regexEmail.test(valor)) {
                        esValido = false;
                        mensajeError = 'Ingrese un email válido';
                    }
                    break;
                
                case 'tel':
                    const regexTelefono = /^[\+]?[0-9\s\-\(\)]+$/;
                    if (!regexTelefono.test(valor)) {
                        esValido = false;
                        mensajeError = 'Ingrese un teléfono válido';
                    }
                    break;
            }
        }
        
        // Mostrar/ocultar error
        if (esValido) {
            this.limpiarErrores(campo);
        } else {
            this.mostrarError(campo, mensajeError);
        }
        
        return esValido;
    }

    // Mostrar error en campo
    mostrarError(campo, mensaje) {
        this.limpiarErrores(campo);
        
        // Agregar clase de error al campo
        campo.classList.add('campo-error');
        
        // Crear elemento de error
        const elementoError = document.createElement('div');
        elementoError.className = 'mensaje-error';
        elementoError.textContent = mensaje;
        elementoError.style.cssText = `
            color: #ef4444;
            font-size: 12px;
            margin-top: 4px;
            animation: entradaDesdeAbajo 0.3s ease;
        `;
        
        // Insertar después del campo
        campo.parentNode.insertBefore(elementoError, campo.nextSibling);
    }

    // Limpiar errores del campo
    limpiarErrores(campo) {
        campo.classList.remove('campo-error');
        
        const errorExistente = campo.parentNode.querySelector('.mensaje-error');
        if (errorExistente) {
            errorExistente.remove();
        }
    }

    // Configurar envío del formulario
    configurarEnvio() {
        if (!this.formulario) return;
        
        this.formulario.addEventListener('submit', (evento) => {
            this.manejarEnvio(evento);
        });
    }

    // Manejar envío del formulario
    manejarEnvio(evento) {
        evento.preventDefault();
        
        // Validar todos los campos
        const campos = this.formulario.querySelectorAll('input, textarea, select');
        let formularioValido = true;
        
        campos.forEach(campo => {
            if (!this.validarCampo(campo)) {
                formularioValido = false;
            }
        });
        
        if (!formularioValido) {
            window.TailorTech.notificaciones.mostrar(
                'Por favor, corrija los errores en el formulario',
                'error'
            );
            return;
        }
        
        // Simular envío (aquí se integraria con un backend real)
        this.simularEnvio();
    }

    // Simular envío del formulario
    simularEnvio() {
        const botonEnviar = this.formulario.querySelector('button[type="submit"]');
        const textoOriginal = botonEnviar.textContent;
        
        // Estado de carga
        botonEnviar.textContent = 'Enviando...';
        botonEnviar.disabled = true;
        botonEnviar.classList.add('cargando-pulso');
        
        // Simular delay de red
        setTimeout(() => {
            // Restaurar botón
            botonEnviar.textContent = textoOriginal;
            botonEnviar.disabled = false;
            botonEnviar.classList.remove('cargando-pulso');
            
            // Mostrar mensaje de éxito
            window.TailorTech.notificaciones.mostrar(
                '¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.',
                'exito',
                8000
            );
            
            // Limpiar formulario
            this.formulario.reset();
            
        }, 2000);
    }
}

// Clase para manejar carga lazy de imágenes
class CargadorImagenesLazy {
    constructor() {
        this.observador = null;
        this.configurarObservador();
        this.procesarImagenesExistentes();
    }

    // Configurar Intersection Observer para imágenes
    configurarObservador() {
        this.observador = new IntersectionObserver(
            (entradas) => this.manejarIntersecciones(entradas),
            {
                root: null,
                rootMargin: '50px',
                threshold: 0.1
            }
        );
    }

    // Procesar imágenes existentes en la página
    procesarImagenesExistentes() {
        const imagenes = document.querySelectorAll('img[data-src]');
        imagenes.forEach(img => this.observador.observe(img));
    }

    // Manejar intersecciones del observador
    manejarIntersecciones(entradas) {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                this.cargarImagen(entrada.target);
                this.observador.unobserve(entrada.target);
            }
        });
    }

    // Cargar imagen individual
    cargarImagen(img) {
        const src = img.getAttribute('data-src');
        if (!src) return;
        
        // Crear imagen temporal para precarga
        const imgTemp = new Image();
        imgTemp.onload = () => {
            img.src = src;
            img.classList.add('imagen-cargada');
            img.removeAttribute('data-src');
        };
        imgTemp.src = src;
    }
}

// Instancias globales de componentes
(() => {
    console.log('🧩 Inicializando componentes TailorTech...');
    
    // Crear instancias globales
    const notificaciones = new NotificacionToast();
    const modal = new ModalPersonalizado();
    const cargadorImagenes = new CargadorImagenesLazy();
    
    // Formularios de contacto (si existen)
    const formularioContacto = new FormularioContacto('#formulario-contacto');
    
    // Hacer componentes disponibles globalmente
    if (!window.TailorTech) {
        window.TailorTech = {};
    }
    
    window.TailorTech.notificaciones = notificaciones;
    window.TailorTech.modal = modal;
    window.TailorTech.cargadorImagenes = cargadorImagenes;
    window.TailorTech.formularioContacto = formularioContacto;
    
    console.log('✅ Componentes TailorTech inicializados');
})();