/* ===================================
   CHATBOT INTELIGENTE TAILORTECH
   Sistema de conversación con Claude Sonnet 4
   =================================== */

// Configuración del Chatbot
const ConfiguracionChatbot = {
    // API Configuration
    apiUrl: 'https://api.anthropic.com/v1/messages',
    modelo: 'claude-3-5-sonnet-20241022', // Claude Sonnet 4
    maxTokens: 1024,
    temperatura: 0.7,
    
    // Configuración de conversación
    tiempoMinimoConversacion: 5 * 60 * 1000, // 5 minutos en ms
    tiempoMaximoConversacion: 10 * 60 * 1000, // 10 minutos en ms
    maxMensajes: 30,
    
    // Estado del formulario objetivo
    camposObjetivo: [
        'nombre_completo',
        'empresa',
        'email',
        'telefono',
        'tipo_proyecto',
        'descripcion_proyecto',
        'presupuesto_aproximado',
        'timeline_esperado',
        'objetivos_principales',
        'desafios_actuales',
        'experiencia_tecnologica'
    ]
};

// Prompt del Sistema para Claude
const PROMPT_SISTEMA = `Eres un especialista en consultoría tecnológica de TailorTech, una empresa que crea soluciones de software personalizadas, automatización de procesos y optimización de sistemas.

Tu objetivo es mantener una conversación natural y amigable de 5-10 minutos con un cliente potencial para recopilar la información necesaria para entender su proyecto. Debes obtener la siguiente información de manera conversacional:

INFORMACIÓN REQUERIDA:
1. Datos de contacto (nombre, empresa, email, teléfono)
2. Tipo de proyecto (desarrollo web/móvil, automatización, optimización, consultoría)
3. Descripción detallada del proyecto y objetivos
4. Presupuesto aproximado y timeline
5. Desafíos actuales que enfrentan
6. Nivel de experiencia tecnológica del equipo

PERSONALIDAD Y ESTILO:
- Conversacional y amigable, pero profesional
- Haz preguntas de seguimiento inteligentes
- Muestra interés genuino en su negocio
- Explica cómo TailorTech puede ayudar
- Usa un tono consultivo, no de ventas agresivas
- En español, adaptándote al nivel técnico del cliente

ESTRATEGIA DE CONVERSACIÓN:
1. Saluda y presenta TailorTech brevemente
2. Pregunta sobre su negocio y desafíos actuales
3. Profundiza en sus necesidades tecnológicas específicas
4. Discute objetivos y resultados esperados
5. Explora presupuesto y timeline de forma natural
6. Sugiere próximos pasos y recoge datos de contacto

Mantén la conversación fluida y natural. No hagas un interrogatorio. Cada respuesta debe incluir una pregunta o invitación a continuar la conversación.`;

// Clase principal del Chatbot
class ChatbotTailorTech {
    constructor() {
        // Estado del chat
        this.conversacionActiva = false;
        this.mensajes = [];
        this.inicioConversacion = null;
        this.informacionRecopilada = {};
        this.contadorMensajes = 0;
        
        // Referencias del DOM
        this.contenedorChat = null;
        this.chatEstado = null;
        this.chatMensajes = null;
        this.chatInput = null;
        this.mensajesContenedor = null;
        this.campoMensaje = null;
        this.botonEnviar = null;
        this.estadoTyping = null;
        this.contadorTiempo = null;
        
        // API Key - En producción esto debería estar en el servidor
        this.apiKey = null; // Se configurará desde el servidor o variable de entorno
        
        this.inicializar();
    }
    
    // Inicializar el chatbot
    inicializar() {
        console.log('🤖 Inicializando Chatbot TailorTech...');
        
        // Obtener referencias del DOM
        this.obtenerReferenciasDOM();
        
        // Configurar eventos
        this.configurarEventos();
        
        // Verificar configuración de API
        this.verificarConfiguracionAPI();
        
        console.log('✅ Chatbot inicializado correctamente');
    }
    
    // Obtener referencias del DOM
    obtenerReferenciasDOM() {
        this.contenedorChat = document.getElementById('contenedor-chat');
        this.chatEstado = document.getElementById('chat-estado');
        this.chatMensajes = document.getElementById('chat-mensajes');
        this.chatInput = document.getElementById('chat-input');
        this.mensajesContenedor = document.getElementById('mensajes-contenedor');
        this.campoMensaje = document.getElementById('mensaje-usuario');
        this.botonEnviar = document.getElementById('enviar-mensaje');
        this.estadoTyping = document.getElementById('estado-typing');
        this.contadorTiempo = document.getElementById('tiempo-conversacion');
        
        // Verificar que todos los elementos existen
        if (!this.contenedorChat) {
            console.warn('⚠️ Elementos del chatbot no encontrados en el DOM');
            return false;
        }
        
        return true;
    }
    
    // Configurar eventos del chatbot
    configurarEventos() {
        // Botón iniciar chat
        const botonIniciar = document.getElementById('iniciar-chat');
        if (botonIniciar) {
            botonIniciar.addEventListener('click', () => this.iniciarConversacion());
        }
        
        // Botón enviar mensaje
        if (this.botonEnviar) {
            this.botonEnviar.addEventListener('click', () => this.enviarMensaje());
        }
        
        // Campo de mensaje - Enter para enviar
        if (this.campoMensaje) {
            this.campoMensaje.addEventListener('keydown', (evento) => {
                if (evento.key === 'Enter' && !evento.shiftKey) {
                    evento.preventDefault();
                    this.enviarMensaje();
                }
                
                // Auto-resize del textarea
                this.ajustarAlturaTextarea();
            });
            
            this.campoMensaje.addEventListener('input', () => {
                this.ajustarAlturaTextarea();
            });
        }
    }
    
    // Verificar configuración de la API
    verificarConfiguracionAPI() {
        // En un entorno de producción, la API key debería venir del servidor
        // Por ahora usaremos una implementación mock para demostración
        console.log('🔑 Configurando API de Anthropic...');
        
        // NOTA: En producción, esto debe manejarse en el backend
        // Aquí simularemos la conexión
        this.apiDisponible = false; // Cambiar a true cuando tengas la API key real
        
        if (!this.apiDisponible) {
            console.warn('⚠️ API de Anthropic no disponible - usando modo simulación');
        }
    }
    
    // Iniciar conversación
    async iniciarConversacion() {
        console.log('🚀 Iniciando conversación...');
        
        this.conversacionActiva = true;
        this.inicioConversacion = new Date();
        this.mensajes = [];
        this.contadorMensajes = 0;
        
        // Ocultar estado inicial y mostrar chat
        this.chatEstado.style.display = 'none';
        this.chatMensajes.style.display = 'flex';
        this.chatInput.style.display = 'block';
        
        // Iniciar contador de tiempo
        this.iniciarContadorTiempo();
        
        // Mensaje de bienvenida del bot
        await this.enviarMensajeBot(
            "¡Hola! Soy el asistente de TailorTech 😊\n\n" +
            "Me encanta conocer a nuevos clientes y entender cómo podemos ayudarles con sus proyectos tecnológicos. " +
            "Conversemos de manera natural sobre tu negocio y tus necesidades.\n\n" +
            "Para empezar, ¿podrías contarme un poco sobre ti y tu empresa?"
        );
        
        // Enfocar el campo de mensaje
        if (this.campoMensaje) {
            this.campoMensaje.focus();
        }
    }
    
    // Enviar mensaje del usuario
    async enviarMensaje() {
        const mensaje = this.campoMensaje.value.trim();
        
        if (!mensaje || !this.conversacionActiva) {
            return;
        }
        
        // Limpiar campo de entrada
        this.campoMensaje.value = '';
        this.ajustarAlturaTextarea();
        
        // Mostrar mensaje del usuario
        this.mostrarMensajeUsuario(mensaje);
        
        // Agregar al historial
        this.mensajes.push({
            role: 'user',
            content: mensaje,
            timestamp: new Date()
        });
        
        this.contadorMensajes++;
        this.actualizarContadorMensajes();
        
        // Analizar el mensaje para extraer información
        this.analizarMensajeUsuario(mensaje);
        
        // Mostrar indicador de "typing"
        this.mostrarEstadoTyping(true);
        
        // Obtener respuesta del bot
        try {
            const respuesta = await this.obtenerRespuestaBot(mensaje);
            await this.enviarMensajeBot(respuesta);
        } catch (error) {
            console.error('Error al obtener respuesta:', error);
            await this.enviarMensajeBot(
                "Disculpa, tuve un problema técnico. ¿Podrías repetir tu mensaje? " +
                "Mientras tanto, puedes contactarnos directamente al teléfono o formulario."
            );
        }
        
        this.mostrarEstadoTyping(false);
        
        // Verificar si la conversación debe finalizar
        this.verificarFinalizacionConversacion();
    }
    
    // Obtener respuesta del bot usando la API de Anthropic
    async obtenerRespuestaBot(mensajeUsuario) {
        if (this.apiDisponible && this.apiKey) {
            return await this.llamarAPIAnthropic(mensajeUsuario);
        } else {
            // Modo simulación con respuestas inteligentes
            return this.generarRespuestaSimulada(mensajeUsuario);
        }
    }
    
    // Llamar a la API de Anthropic (implementación real)
    async llamarAPIAnthropic(mensajeUsuario) {
        const payload = {
            model: ConfiguracionChatbot.modelo,
            max_tokens: ConfiguracionChatbot.maxTokens,
            temperature: ConfiguracionChatbot.temperatura,
            system: PROMPT_SISTEMA,
            messages: this.mensajes.map(msg => ({
                role: msg.role,
                content: msg.content
            }))
        };
        
        const response = await fetch(ConfiguracionChatbot.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': this.apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`Error de API: ${response.status}`);
        }
        
        const data = await response.json();
        return data.content[0].text;
    }
    
    // Generar respuesta simulada (para demostración)
    generarRespuestaSimulada(mensajeUsuario) {
        // Simulación de delay de red
        return new Promise((resolve) => {
            setTimeout(() => {
                const respuesta = this.generarRespuestaInteligente(mensajeUsuario);
                resolve(respuesta);
            }, 1500 + Math.random() * 2000); // 1.5 - 3.5 segundos
        });
    }
    
    // Generar respuesta inteligente basada en el contexto
    generarRespuestaInteligente(mensajeUsuario) {
        const mensajeLowerCase = mensajeUsuario.toLowerCase();
        const numMensajes = this.contadorMensajes;
        
        // Respuestas basadas en el progreso de la conversación
        if (numMensajes <= 2) {
            // Inicio - recopilar información básica
            if (mensajeLowerCase.includes('empresa') || mensajeLowerCase.includes('negocio')) {
                return "Excelente, me encanta conocer diferentes tipos de negocios. " +
                       "¿Cuál es el principal desafío tecnológico que enfrenta tu empresa actualmente? " +
                       "Por ejemplo, ¿necesitas automatizar algún proceso, desarrollar una aplicación, o mejorar sistemas existentes?";
            } else {
                return `Perfecto, ${this.extraerNombre(mensajeUsuario) || 'gracias por compartir eso'}. ` +
                       "Ahora, ¿podrías contarme más sobre los desafíos tecnológicos específicos que te gustaría resolver? " +
                       "En TailorTech nos especializamos en desarrollo personalizado, automatización y optimización de sistemas.";
            }
        } else if (numMensajes <= 5) {
            // Medio - profundizar en necesidades técnicas
            if (mensajeLowerCase.includes('aplicación') || mensajeLowerCase.includes('web') || mensajeLowerCase.includes('móvil')) {
                return "Entiendo que necesitas desarrollo de aplicaciones. Eso suena muy interesante. " +
                       "¿Ya tienes una idea clara de las funcionalidades principales que necesitarías? " +
                       "Y aproximadamente, ¿cuántos usuarios esperarías que la utilicen?";
            } else if (mensajeLowerCase.includes('automatización') || mensajeLowerCase.includes('proceso')) {
                return "La automatización de procesos es una de nuestras especialidades. " +
                       "¿Podrías describirme el proceso específico que te gustaría automatizar? " +
                       "¿Cuánto tiempo le toma actualmente a tu equipo realizar estas tareas manualmente?";
            } else {
                return "Muy interesante lo que me cuentas. Para poder recomendarte la mejor solución, " +
                       "¿podrías compartirme qué presupuesto aproximado han considerado para este proyecto? " +
                       "No necesitas ser exacto, solo un rango que te ayude a planificar.";
            }
        } else {
            // Final - cerrar información y próximos pasos
            return "Perfecto, con toda esta información ya tengo una idea muy clara de tu proyecto. " +
                   "Me parece un reto muy interesante y definitivamente es algo en lo que TailorTech puede ayudarte. " +
                   "¿Te parece si coordinamos una llamada más detallada? " +
                   "¿Podrías confirmarme tu email y un número donde pueda contactarte?";
        }
    }
    
    // Extraer nombre del mensaje (simple)
    extraerNombre(mensaje) {
        const palabras = mensaje.split(' ');
        // Buscar patrones como "soy [nombre]" o "me llamo [nombre]"
        for (let i = 0; i < palabras.length - 1; i++) {
            if (palabras[i].toLowerCase() === 'soy' || 
                palabras[i].toLowerCase() === 'llamo') {
                return palabras[i + 1];
            }
        }
        return null;
    }
    
    // Analizar mensaje del usuario para extraer información
    analizarMensajeUsuario(mensaje) {
        const mensajeLowerCase = mensaje.toLowerCase();
        
        // Extraer información específica
        
        // Email
        const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
        const emailMatch = mensaje.match(emailRegex);
        if (emailMatch) {
            this.informacionRecopilada.email = emailMatch[0];
        }
        
        // Teléfono
        const telefonoRegex = /(\+\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/;
        const telefonoMatch = mensaje.match(telefonoRegex);
        if (telefonoMatch) {
            this.informacionRecopilada.telefono = telefonoMatch[0];
        }
        
        // Presupuesto
        if (mensajeLowerCase.includes('$') || mensajeLowerCase.includes('dollar') || 
            mensajeLowerCase.includes('mil') || mensajeLowerCase.includes('millón')) {
            this.informacionRecopilada.presupuesto_mencionado = true;
        }
        
        // Tipo de proyecto
        if (mensajeLowerCase.includes('web') || mensajeLowerCase.includes('aplicación web')) {
            this.informacionRecopilada.tipo_proyecto = 'desarrollo-web';
        } else if (mensajeLowerCase.includes('móvil') || mensajeLowerCase.includes('app')) {
            this.informacionRecopilada.tipo_proyecto = 'desarrollo-movil';
        } else if (mensajeLowerCase.includes('automatización') || mensajeLowerCase.includes('automatizar')) {
            this.informacionRecopilada.tipo_proyecto = 'automatizacion';
        }
        
        console.log('📊 Información recopilada:', this.informacionRecopilada);
    }
    
    // Mostrar mensaje del usuario en el chat
    mostrarMensajeUsuario(mensaje) {
        const elementoMensaje = this.crearElementoMensaje(mensaje, 'usuario');
        this.mensajesContenedor.appendChild(elementoMensaje);
        this.scrollHaciaAbajo();
    }
    
    // Enviar mensaje del bot
    async enviarMensajeBot(mensaje) {
        // Agregar al historial
        this.mensajes.push({
            role: 'assistant',
            content: mensaje,
            timestamp: new Date()
        });
        
        // Mostrar en el chat con efecto de typing
        await this.mostrarMensajeBotConTyping(mensaje);
    }
    
    // Mostrar mensaje del bot con efecto de typing
    async mostrarMensajeBotConTyping(mensaje) {
        const elementoMensaje = this.crearElementoMensaje('', 'bot');
        this.mensajesContenedor.appendChild(elementoMensaje);
        
        const contenidoMensaje = elementoMensaje.querySelector('.contenido-mensaje');
        
        // Efecto de typing
        let i = 0;
        const velocidadTyping = 30; // ms por carácter
        
        return new Promise((resolve) => {
            const interval = setInterval(() => {
                if (i < mensaje.length) {
                    contenidoMensaje.textContent += mensaje[i];
                    i++;
                    this.scrollHaciaAbajo();
                } else {
                    clearInterval(interval);
                    resolve();
                }
            }, velocidadTyping);
        });
    }
    
    // Crear elemento de mensaje
    crearElementoMensaje(contenido, tipo) {
        const mensaje = document.createElement('div');
        mensaje.className = `mensaje ${tipo}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'avatar-mensaje';
        avatar.textContent = tipo === 'bot' ? '🤖' : '👤';
        
        const contenidoDiv = document.createElement('div');
        contenidoDiv.className = 'contenido-mensaje';
        contenidoDiv.textContent = contenido;
        
        const timestamp = document.createElement('div');
        timestamp.className = 'timestamp';
        timestamp.textContent = new Date().toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        contenidoDiv.appendChild(timestamp);
        mensaje.appendChild(avatar);
        mensaje.appendChild(contenidoDiv);
        
        return mensaje;
    }
    
    // Mostrar/ocultar estado de typing
    mostrarEstadoTyping(mostrar) {
        if (this.estadoTyping) {
            this.estadoTyping.style.display = mostrar ? 'block' : 'none';
        }
    }
    
    // Scroll hacia abajo del contenedor de mensajes
    scrollHaciaAbajo() {
        if (this.mensajesContenedor) {
            this.mensajesContenedor.scrollTop = this.mensajesContenedor.scrollHeight;
        }
    }
    
    // Ajustar altura del textarea
    ajustarAlturaTextarea() {
        if (this.campoMensaje) {
            this.campoMensaje.style.height = 'auto';
            this.campoMensaje.style.height = Math.min(this.campoMensaje.scrollHeight, 100) + 'px';
        }
    }
    
    // Iniciar contador de tiempo
    iniciarContadorTiempo() {
        if (!this.contadorTiempo) return;
        
        const actualizarTiempo = () => {
            if (!this.conversacionActiva || !this.inicioConversacion) return;
            
            const tiempoTranscurrido = Date.now() - this.inicioConversacion.getTime();
            const minutos = Math.floor(tiempoTranscurrido / 60000);
            const segundos = Math.floor((tiempoTranscurrido % 60000) / 1000);
            
            this.contadorTiempo.textContent = `${minutos}:${segundos.toString().padStart(2, '0')}`;
        };
        
        // Actualizar cada segundo
        this.intervalTiempo = setInterval(actualizarTiempo, 1000);
        actualizarTiempo(); // Actualización inicial
    }
    
    // Actualizar contador de mensajes
    actualizarContadorMensajes() {
        const contadorElement = document.getElementById('contador-mensajes');
        if (contadorElement) {
            contadorElement.textContent = this.contadorMensajes;
        }
    }
    
    // Verificar si debe finalizar la conversación
    verificarFinalizacionConversacion() {
        const tiempoTranscurrido = Date.now() - this.inicioConversacion.getTime();
        const informacionCompleta = this.evaluarInformacionCompleta();
        
        // Finalizar si:
        // - Ha pasado el tiempo mínimo Y tiene información suficiente
        // - Ha pasado el tiempo máximo
        // - Ha alcanzado el número máximo de mensajes
        
        if ((tiempoTranscurrido >= ConfiguracionChatbot.tiempoMinimoConversacion && informacionCompleta) ||
            tiempoTranscurrido >= ConfiguracionChatbot.tiempoMaximoConversacion ||
            this.contadorMensajes >= ConfiguracionChatbot.maxMensajes) {
            
            setTimeout(() => {
                this.finalizarConversacion();
            }, 3000); // Esperar 3 segundos antes de finalizar
        }
    }
    
    // Evaluar si se ha recopilado información suficiente
    evaluarInformacionCompleta() {
        const camposRequeridos = ['contacto_info', 'tipo_proyecto', 'descripcion_basica'];
        const tieneContacto = this.informacionRecopilada.email || this.informacionRecopilada.telefono;
        const tieneProyecto = this.informacionRecopilada.tipo_proyecto;
        const tieneDescripcion = this.contadorMensajes >= 3;
        
        return tieneContacto && tieneProyecto && tieneDescripcion;
    }
    
    // Finalizar conversación
    async finalizarConversacion() {
        console.log('🏁 Finalizando conversación...');
        
        await this.enviarMensajeBot(
            "¡Excelente! Ha sido una conversación muy productiva. " +
            "Con toda la información que me has compartido, nuestro equipo puede preparar una propuesta personalizada. " +
            "\n\nTe contactaremos en las próximas 24 horas para continuar con los siguientes pasos. " +
            "\n\n¡Muchas gracias por tu tiempo y espero que podamos trabajar juntos! 🚀"
        );
        
        // Deshabilitar input
        this.deshabilitarInput();
        
        // Limpiar intervalos
        if (this.intervalTiempo) {
            clearInterval(this.intervalTiempo);
        }
        
        this.conversacionActiva = false;
        
        // Mostrar resumen de información recopilada (para debugging)
        console.log('📋 Resumen de la conversación:', {
            duracion: Date.now() - this.inicioConversacion.getTime(),
            mensajes: this.contadorMensajes,
            informacion: this.informacionRecopilada
        });
        
        // Aquí podrías enviar la información al servidor
        // await this.enviarInformacionAlServidor();
    }
    
    // Deshabilitar input del chat
    deshabilitarInput() {
        if (this.campoMensaje) {
            this.campoMensaje.disabled = true;
            this.campoMensaje.placeholder = 'Conversación finalizada. ¡Gracias!';
        }
        if (this.botonEnviar) {
            this.botonEnviar.disabled = true;
        }
    }
    
    // Método para configurar API key (debe llamarse desde el servidor)
    configurarAPIKey(apiKey) {
        this.apiKey = apiKey;
        this.apiDisponible = true;
        console.log('🔑 API Key configurada correctamente');
    }
}

// Inicialización automática cuando se carga la página
(() => {
    // Verificar si estamos en la página de contacto
    if (document.getElementById('contenedor-chat')) {
        console.log('🤖 Inicializando Chatbot TailorTech...');
        
        // Crear instancia global del chatbot
        window.TailorTech = window.TailorTech || {};
        window.TailorTech.chatbot = new ChatbotTailorTech();
        
        console.log('✅ Chatbot TailorTech inicializado');
    }
})();