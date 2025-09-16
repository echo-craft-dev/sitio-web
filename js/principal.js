/* ===================================
   JAVASCRIPT PRINCIPAL TAILORTECH
   Interacciones y funcionalidad principal
   =================================== */

// Configuración global del sitio
const ConfiguracionSitio = {
    // Configuraciones de animación
    duracionAnimacion: 300,
    retardoAnimacion: 100,
    
    // Configuraciones de UI
    offsetScrollNavegacion: 100,
    velocidadScrollSuave: 80,
    
    // Configuraciones de efectos
    intensidadParallax: 0.5,
    numeroParticulas: 20
};

// Clase principal para manejar la inicialización del sitio
class InicializadorSitio {
    constructor() {
        this.estaInicializado = false;
        this.observadorInterseccion = null;
        this.elementosAnimados = [];
        this.particulasActivas = [];
    }

    // Método principal de inicialización
    inicializar() {
        if (this.estaInicializado) return;
        
        console.log('🚀 Inicializando TailorTech...');
        
        // Configurar eventos principales
        this.configurarEventos();
        
        // Configurar animaciones de entrada
        this.configurarAnimacionesEntrada();
        
        // Configurar efectos de parallax
        this.configurarParallax();
        
        // Configurar partículas de fondo
        this.configurarParticulas();
        
        // Configurar navegación suave
        this.configurarNavegacionSuave();
        
        // Configurar efectos de hover avanzados
        this.configurarEfectosHover();
        
        // Marcar como inicializado
        this.estaInicializado = true;
        
        console.log('✅ TailorTech inicializado correctamente');
    }

    // Configurar eventos del DOM
    configurarEventos() {
        // Evento de carga completa del DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.alCargarDOM());
        } else {
            this.alCargarDOM();
        }
        
        // Eventos de ventana
        window.addEventListener('resize', () => this.redimensionarVentana());
        window.addEventListener('scroll', () => this.manejarScroll());
        
        // Evento de carga completa de recursos
        window.addEventListener('load', () => this.alCargarCompleto());
    }

    // Ejecutar cuando el DOM esté listo
    alCargarDOM() {
        console.log('📄 DOM cargado, configurando elementos...');
        this.aplicarAnimacionesIniciales();
    }

    // Ejecutar cuando todos los recursos estén cargados
    alCargarCompleto() {
        console.log('🎨 Recursos cargados, activando efectos visuales...');
        this.activarEfectosVisuales();
    }

    // Aplicar animaciones iniciales a elementos visibles
    aplicarAnimacionesIniciales() {
        const elementosConAnimacion = document.querySelectorAll(
            '.animacion-entrada, .animacion-entrada-delay-1, .animacion-entrada-delay-2, ' +
            '.animacion-entrada-delay-3, .animacion-entrada-delay-4, .animacion-entrada-delay-5'
        );
        
        // Configurar Intersection Observer para elementos que entran en viewport
        this.observadorInterseccion = new IntersectionObserver(
            (entradas) => this.manejarIntersecciones(entradas),
            {
                root: null,
                rootMargin: '0px 0px -50px 0px',
                threshold: 0.1
            }
        );
        
        // Observar elementos con animaciones
        elementosConAnimacion.forEach(elemento => {
            // Inicialmente ocultos
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            
            // Agregar a la lista de observación
            this.observadorInterseccion.observe(elemento);
        });
    }

    // Manejar intersecciones del Intersection Observer
    manejarIntersecciones(entradas) {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting && entrada.intersectionRatio > 0.1) {
                this.animarElementoEntrada(entrada.target);
                this.observadorInterseccion.unobserve(entrada.target);
            }
        });
    }

    // Animar elemento cuando entra en viewport
    animarElementoEntrada(elemento) {
        // Obtener el retraso de animación basado en la clase
        let retraso = 0;
        const clases = elemento.classList;
        
        if (clases.contains('animacion-entrada-delay-1')) retraso = 200;
        else if (clases.contains('animacion-entrada-delay-2')) retraso = 400;
        else if (clases.contains('animacion-entrada-delay-3')) retraso = 600;
        else if (clases.contains('animacion-entrada-delay-4')) retraso = 800;
        else if (clases.contains('animacion-entrada-delay-5')) retraso = 1000;
        
        setTimeout(() => {
            elemento.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            elemento.style.opacity = '1';
            elemento.style.transform = 'translateY(0) scale(1)';
            
            // Agregar clase de elemento animado
            elemento.classList.add('elemento-animado');
        }, retraso);
    }

    // Configurar animaciones de entrada para elementos
    configurarAnimacionesEntrada() {
        // Las animaciones se manejan principalmente con CSS
        // Aquí agregamos lógica adicional si es necesario
        console.log('🎭 Configurando animaciones de entrada...');
    }

    // Configurar efectos de parallax
    configurarParallax() {
        console.log('🌊 Configurando efectos parallax...');
        
        // Obtener elementos con parallax
        this.elementosParallax = document.querySelectorAll('.efecto-scroll-parallax');
        
        if (this.elementosParallax.length === 0) return;
        
        // Aplicar efecto parallax inicial
        this.aplicarParallax();
    }

    // Aplicar efecto parallax basado en scroll
    aplicarParallax() {
        const scrollY = window.pageYOffset;
        
        this.elementosParallax.forEach((elemento, indice) => {
            const velocidad = (indice + 1) * ConfiguracionSitio.intensidadParallax;
            const yPos = -(scrollY * velocidad);
            elemento.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Configurar sistema de partículas de fondo
    configurarParticulas() {
        console.log('✨ Configurando partículas de fondo...');
        
        const contenedorParticulas = document.createElement('div');
        contenedorParticulas.className = 'fondo-particulas';
        document.body.appendChild(contenedorParticulas);
        
        // Crear partículas
        for (let i = 0; i < ConfiguracionSitio.numeroParticulas; i++) {
            this.crearParticula(contenedorParticulas);
        }
    }

    // Crear una partícula individual
    crearParticula(contenedor) {
        const particula = document.createElement('div');
        particula.className = 'particula';
        
        // Posición y propiedades aleatorias
        const tamano = Math.random() * 4 + 2;
        const posicionX = Math.random() * window.innerWidth;
        const duracion = Math.random() * 20 + 15;
        const retraso = Math.random() * 20;
        
        // Aplicar estilos
        particula.style.left = posicionX + 'px';
        particula.style.width = tamano + 'px';
        particula.style.height = tamano + 'px';
        particula.style.animationDuration = duracion + 's';
        particula.style.animationDelay = retraso + 's';
        particula.style.opacity = Math.random() * 0.5 + 0.2;
        
        contenedor.appendChild(particula);
        this.particulasActivas.push(particula);
    }

    // Configurar navegación suave
    configurarNavegacionSuave() {
        console.log('🧭 Configurando navegación suave...');
        
        // Obtener todos los enlaces de navegación interna
        const enlacesSuaves = document.querySelectorAll('a[href^="#"]');
        
        enlacesSuaves.forEach(enlace => {
            enlace.addEventListener('click', (evento) => {
                this.manejarClickNavegacionSuave(evento, enlace);
            });
        });
        
        // Actualizar navegación activa basada en scroll
        this.actualizarNavegacionActiva();
    }

    // Manejar click en navegación suave
    manejarClickNavegacionSuave(evento, enlace) {
        const href = enlace.getAttribute('href');
        
        // Salir si no es un enlace interno válido
        if (!href || href === '#') return;
        
        const objetivo = document.querySelector(href);
        if (!objetivo) return;
        
        // Prevenir comportamiento por defecto
        evento.preventDefault();
        
        // Calcular posición objetivo
        const posicionObjetivo = objetivo.offsetTop - ConfiguracionSitio.offsetScrollNavegacion;
        
        // Scroll suave hacia el objetivo
        this.scrollSuaveHacia(posicionObjetivo);
        
        // Actualizar estado activo del enlace
        this.actualizarEnlaceActivo(enlace);
    }

    // Función de scroll suave personalizada
    scrollSuaveHacia(posicionObjetivo) {
        const posicionInicial = window.pageYOffset;
        const distancia = posicionObjetivo - posicionInicial;
        const duracion = Math.abs(distancia) / ConfiguracionSitio.velocidadScrollSuave * 10;
        
        let inicio = null;
        
        const animarScroll = (tiempoActual) => {
            if (inicio === null) inicio = tiempoActual;
            
            const progreso = (tiempoActual - inicio) / duracion;
            const factor = this.easeInOutCubic(Math.min(progreso, 1));
            
            window.scrollTo(0, posicionInicial + (distancia * factor));
            
            if (progreso < 1) {
                requestAnimationFrame(animarScroll);
            }
        };
        
        requestAnimationFrame(animarScroll);
    }

    // Función de easing cúbica
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }

    // Actualizar enlace activo en navegación
    actualizarEnlaceActivo(enlaceActivo) {
        // Remover clase activa de todos los enlaces
        document.querySelectorAll('.enlace-nav').forEach(enlace => {
            enlace.classList.remove('activo');
        });
        
        // Agregar clase activa al enlace seleccionado
        enlaceActivo.classList.add('activo');
    }

    // Actualizar navegación activa basada en scroll
    actualizarNavegacionActiva() {
        // Esta funcionalidad se puede expandir para destacar automáticamente
        // la sección visible en el viewport
        console.log('📍 Sistema de navegación activa configurado');
    }

    // Configurar efectos de hover avanzados
    configurarEfectosHover() {
        console.log('🎨 Configurando efectos de hover avanzados...');
        
        // Efecto de cursor personalizado para tarjetas
        this.configurarCursorPersonalizado();
        
        // Efectos de tilt para tarjetas
        this.configurarEfectoTilt();
        
        // Efectos de magnetismo para botones
        this.configurarEfectoMagnetico();
    }

    // Configurar cursor personalizado
    configurarCursorPersonalizado() {
        const tarjetas = document.querySelectorAll('.tarjeta-servicio, .tarjeta-cristal');
        
        tarjetas.forEach(tarjeta => {
            tarjeta.addEventListener('mouseenter', () => {
                document.body.style.cursor = 'pointer';
            });
            
            tarjeta.addEventListener('mouseleave', () => {
                document.body.style.cursor = 'default';
            });
        });
    }

    // Configurar efecto tilt para tarjetas
    configurarEfectoTilt() {
        const tarjetas = document.querySelectorAll('.tarjeta-servicio');
        
        tarjetas.forEach(tarjeta => {
            tarjeta.addEventListener('mousemove', (evento) => {
                this.aplicarEfectoTilt(evento, tarjeta);
            });
            
            tarjeta.addEventListener('mouseleave', () => {
                this.resetearEfectoTilt(tarjeta);
            });
        });
    }

    // Aplicar efecto tilt a tarjeta
    aplicarEfectoTilt(evento, elemento) {
        const rect = elemento.getBoundingClientRect();
        const x = evento.clientX - rect.left;
        const y = evento.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        elemento.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    }

    // Resetear efecto tilt
    resetearEfectoTilt(elemento) {
        elemento.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }

    // Configurar efecto magnético para botones
    configurarEfectoMagnetico() {
        const botones = document.querySelectorAll('.boton-principal, .boton-secundario');
        
        botones.forEach(boton => {
            boton.addEventListener('mousemove', (evento) => {
                this.aplicarEfectoMagnetico(evento, boton);
            });
            
            boton.addEventListener('mouseleave', () => {
                this.resetearEfectoMagnetico(boton);
            });
        });
    }

    // Aplicar efecto magnético
    aplicarEfectoMagnetico(evento, elemento) {
        const rect = elemento.getBoundingClientRect();
        const x = evento.clientX - rect.left - rect.width / 2;
        const y = evento.clientY - rect.top - rect.height / 2;
        
        const intensidad = 0.3;
        elemento.style.transform = `translate(${x * intensidad}px, ${y * intensidad}px) scale(1.02)`;
    }

    // Resetear efecto magnético
    resetearEfectoMagnetico(elemento) {
        elemento.style.transform = 'translate(0px, 0px) scale(1)';
    }

    // Manejar evento de scroll
    manejarScroll() {
        // Aplicar parallax si está configurado
        if (this.elementosParallax && this.elementosParallax.length > 0) {
            requestAnimationFrame(() => this.aplicarParallax());
        }
        
        // Actualizar navegación si es necesario
        // this.actualizarNavegacionPorScroll();
    }

    // Manejar redimensionado de ventana
    redimensionarVentana() {
        console.log('🔄 Redimensionando elementos...');
        
        // Recrear partículas si es necesario
        this.recrearParticulas();
        
        // Recalcular efectos si es necesario
        this.recalcularEfectos();
    }

    // Recrear partículas después del redimensionado
    recrearParticulas() {
        // Remover partículas existentes
        this.particulasActivas.forEach(particula => particula.remove());
        this.particulasActivas = [];
        
        // Recrear partículas
        const contenedor = document.querySelector('.fondo-particulas');
        if (contenedor) {
            for (let i = 0; i < ConfiguracionSitio.numeroParticulas; i++) {
                this.crearParticula(contenedor);
            }
        }
    }

    // Recalcular efectos después del redimensionado
    recalcularEfectos() {
        // Lógica para recalcular efectos que dependan del tamaño de ventana
        console.log('⚡ Efectos recalculados');
    }

    // Activar efectos visuales después de la carga completa
    activarEfectosVisuales() {
        // Agregar clases para efectos que requieren recursos cargados
        document.body.classList.add('efectos-visuales-activos');
        
        // Activar animaciones de fondo
        this.activarAnimacionesFondo();
    }

    // Activar animaciones de fondo
    activarAnimacionesFondo() {
        const fondoGradiente = document.querySelector('.fondo-gradiente');
        if (fondoGradiente) {
            fondoGradiente.style.animationPlayState = 'running';
        }
    }
}

// Utilidades adicionales
const UtilidadesSitio = {
    // Función para debuggear elementos
    debug: (mensaje, elemento = null) => {
        if (console && console.log) {
            console.log(`🔧 DEBUG: ${mensaje}`, elemento);
        }
    },
    
    // Función para detectar dispositivos móviles
    esMobil: () => {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },
    
    // Función para detectar preferencia de movimiento reducido
    prefiereMenorMovimiento: () => {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
    
    // Función para generar ID único
    generarIdUnico: () => {
        return 'id-' + Math.random().toString(36).substr(2, 9);
    }
};

// Inicialización global cuando el script se carga
(() => {
    console.log('🌟 Cargando TailorTech JavaScript...');
    
    // Crear instancia del inicializador
    const sitio = new InicializadorSitio();
    
    // Hacer disponible globalmente para debugging
    window.TailorTech = {
        sitio: sitio,
        config: ConfiguracionSitio,
        utils: UtilidadesSitio
    };
    
    // Inicializar el sitio
    sitio.inicializar();
    
    console.log('🚀 TailorTech JavaScript cargado exitosamente');
})();