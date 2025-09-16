# 🚀 Sitio Web TailorTech - Documentación de Despliegue

## Información del Proyecto

**Sitio Web**: https://tailortech-sitio-web.netlify.app/  
**Repositorio**: https://github.com/tt-tailortech/sitio-web  
**Empresa**: TailorTech - Soluciones Tecnológicas Personalizadas

---

## 📋 Estructura del Proyecto

```
sitio-tailortech/
├── inicio.html                    # Página principal con hero y servicios destacados
├── servicios.html                 # Página detallada de todos los servicios
├── css/
│   ├── estilos-principales.css    # Sistema completo de diseño glassmorfismo
│   └── animaciones.css           # Efectos visuales y micro-interacciones
├── js/
│   ├── principal.js              # Funcionalidad principal e interacciones
│   └── componentes.js            # Componentes reutilizables (modales, notificaciones)
├── imagenes/                     # Recursos gráficos (vacío por ahora)
├── netlify.toml                  # Configuración de despliegue en Netlify
└── CLAUDE.md                     # Esta documentación
```

---

## 🌐 Despliegue en Netlify

### Método 1: Despliegue Manual via API (Método Usado)

#### Requisitos Previos
- Token de acceso de Netlify: `nfp_Fuwp3UMHFqWPc8frSF4BZX6aRKuUhPcKd5cb`
- Acceso a terminal/línea de comandos

#### Pasos de Despliegue

**1. Crear el Sitio en Netlify**
```bash
export NETLIFY_AUTH_TOKEN="nfp_Fuwp3UMHFqWPc8frSF4BZX6aRKuUhPcKd5cb"

curl -X POST \
-H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
-H "Content-Type: application/json" \
-d '{"name": "tailortech-sitio-web"}' \
https://api.netlify.com/api/v1/sites
```

**2. Preparar Archivos para Despliegue**
```bash
# Crear archivo ZIP con todos los archivos del sitio
zip -r deploy.zip *.html css/ js/ imagenes/ netlify.toml
```

**3. Realizar el Despliegue**
```bash
export NETLIFY_AUTH_TOKEN="nfp_Fuwp3UMHFqWPc8frSF4BZX6aRKuUhPcKd5cb"

curl -X POST \
-H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
-H "Content-Type: application/zip" \
--data-binary @deploy.zip \
"https://api.netlify.com/api/v1/sites/[SITE_ID]/deploys"
```

**4. Verificar Estado del Despliegue**
```bash
curl -H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
"https://api.netlify.com/api/v1/sites/[SITE_ID]/deploys/[DEPLOY_ID]"
```

#### Información del Sitio Actual
- **Site ID**: `a9fd873f-892f-49cb-8787-d1224be2220c`
- **Deploy ID**: `68b6754b92ff1cbc2fb32dee`
- **Estado**: `ready` ✅
- **URL Principal**: https://tailortech-sitio-web.netlify.app/
- **Admin URL**: https://app.netlify.com/projects/tailortech-sitio-web

### Método 2: Despliegue via Drag & Drop (Alternativo)

1. Acceder a https://app.netlify.com/drop
2. Arrastrar la carpeta completa del proyecto
3. Esperar a que termine el proceso de despliegue
4. Obtener URL del sitio generado

### Método 3: Despliegue Continuo desde GitHub (Recomendado para Producción)

Una vez el repositorio esté configurado en GitHub:

1. **Conectar Repositorio en Netlify**:
   - Ir a https://app.netlify.com/
   - Clic en "New site from Git"
   - Seleccionar GitHub y autorizar
   - Elegir repositorio `tt-tailortech/sitio-web`

2. **Configurar Build Settings**:
   - Build command: `echo "Sitio estático listo"`
   - Publish directory: `.` (raíz del proyecto)
   - Rama de producción: `main`

3. **Despliegues Automáticos**:
   - Cada push a `main` desplegará automáticamente
   - Preview builds para pull requests
   - Rollback disponible desde el dashboard

---

## 🔧 Configuración Técnica

### netlify.toml
El archivo `netlify.toml` incluye configuraciones para:

- **Redirecciones**: `/` → `/inicio.html`
- **Headers de Seguridad**: HTTPS, XSS Protection, etc.
- **Cache**: Optimizado para CSS, JS e imágenes
- **Manejo de 404**: Redirige a página principal

### Variables de Entorno
```bash
# Token para despliegues manuales
NETLIFY_AUTH_TOKEN="nfp_Fuwp3UMHFqWPc8frSF4BZX6aRKuUhPcKd5cb"

# ID del sitio (para scripts de despliegue)
NETLIFY_SITE_ID="a9fd873f-892f-49cb-8787-d1224be2220c"
```

---

## 🎨 Características del Sitio

### Sistema de Diseño
- **Tema**: Glassmorfismo oscuro con acentos púrpura/azul
- **Tipografía**: Inter (Google Fonts)
- **Responsive**: Mobile-first, breakpoints en 768px y 1200px
- **Animaciones**: Entrada escalonada, hover effects, partículas flotantes

### Páginas Incluidas
1. **inicio.html**: 
   - Hero principal con call-to-actions
   - Servicios destacados en tarjetas interactivas
   - Sección "Sobre Nosotros" con beneficios
   - Footer completo

2. **servicios.html**:
   - Desarrollo de Software Personalizado
   - Automatización de Procesos  
   - Optimización de Sistemas
   - Consultoría Tecnológica
   - Timeline del proceso de trabajo

### Funcionalidades JavaScript
- Navegación suave entre secciones
- Efectos parallax y tilt en tarjetas
- Sistema de notificaciones toast
- Modales personalizables
- Carga lazy de imágenes
- Animaciones basadas en scroll

---

## 📝 Comandos de Desarrollo

### Despliegue Local
```bash
# Servidor local simple (requiere Python)
cd sitio-tailortech
python3 -m http.server 8000
# Acceder a: http://localhost:8000/inicio.html
```

### Scripts de Utilidad

**Script de Despliegue Rápido** (crear como `deploy.sh`):
```bash
#!/bin/bash
export NETLIFY_AUTH_TOKEN="nfp_Fuwp3UMHFqWPc8frSF4BZX6aRKuUhPcKd5cb"
SITE_ID="a9fd873f-892f-49cb-8787-d1224be2220c"

echo "🔄 Empaquetando sitio..."
zip -r deploy.zip *.html css/ js/ imagenes/ netlify.toml

echo "🚀 Desplegando a Netlify..."
DEPLOY_RESPONSE=$(curl -s -X POST \
-H "Authorization: Bearer $NETLIFY_AUTH_TOKEN" \
-H "Content-Type: application/zip" \
--data-binary @deploy.zip \
"https://api.netlify.com/api/v1/sites/$SITE_ID/deploys")

DEPLOY_ID=$(echo $DEPLOY_RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)
echo "✅ Deploy ID: $DEPLOY_ID"
echo "🌐 Sitio: https://tailortech-sitio-web.netlify.app/"

rm deploy.zip
echo "🧹 Archivos temporales eliminados"
```

---

## 🔐 Información de Acceso

### Netlify
- **Dashboard**: https://app.netlify.com/projects/tailortech-sitio-web
- **Token**: `nfp_Fuwp3UMHFqWPc8frSF4BZX6aRKuUhPcKd5cb`
- **Team**: Tailor_team

### GitHub
- **Repositorio**: https://github.com/tt-tailortech/sitio-web
- **Token**: `[TOKEN_REMOVED_FOR_SECURITY]`
- **Organización**: tt-tailortech

---

## 🚨 Troubleshooting

### Problemas Comunes

**Deploy falla con estado "new"**:
- Usar método ZIP en lugar de TAR
- Verificar que todos los archivos estén incluidos
- Esperar 15-30 segundos antes de verificar estado

**Sitio no carga correctamente**:
- Verificar rutas en `netlify.toml`
- Confirmar que `inicio.html` existe en la raíz
- Revisar logs en Netlify dashboard

**Animaciones no funcionan en móvil**:
- Verificar que `prefers-reduced-motion` esté configurado
- Confirmar que archivos CSS se cargan correctamente

### Contacto de Soporte
- **Desarrollador**: Claude (Anthropic)
- **Proyecto**: TailorTech Sitio Web
- **Fecha de Creación**: Septiembre 2025

---

## 📈 Próximos Pasos Recomendados

1. **Configurar Despliegue Continuo desde GitHub**
2. **Agregar Formulario de Contacto Funcional**  
3. **Implementar Analytics (Google Analytics/Netlify Analytics)**
4. **Optimizar Imágenes y Assets**
5. **Configurar Dominio Personalizado**
6. **Agregar Tests E2E con Cypress**
7. **Implementar CMS Headless (Netlify CMS)**

---

*Última actualización: Septiembre 2025*  
*Sitio Web: https://tailortech-sitio-web.netlify.app/*