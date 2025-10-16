# Mi PWA - Aplicación Web Progresiva

## Descripción
Esta es una Progressive Web App (PWA) básica creada como ejercicio de aprendizaje para el tema de "Componentes y configuración" en el desarrollo de aplicaciones web progresivas.

## Estructura del proyecto
```
/
├── index.html          # Página principal
├── manifest.json       # Manifiesto de la PWA
├── styles.css         # Estilos CSS
├── app.js            # JavaScript principal
├── sw.js             # Service Worker
├── logo.png          # Logo de la aplicación
├── icon-192x192.svg  # Ícono 192x192 (placeholder SVG)
├── icon-512x512.svg  # Ícono 512x512 (placeholder SVG)
└── README.md         # Este archivo
```

## Características implementadas
- ✅ Estructura HTML básica
- ✅ Manifiesto JSON configurado
- ✅ Íconos para diferentes tamaños
- ✅ Service Worker para funcionalidad offline
- ✅ Estilos responsive
- ✅ Detección de modo standalone
- ✅ Botón de instalación automático

## Cómo probar la aplicación

### Opción 1: Servidor Python (recomendado)
```bash
# Navegar al directorio del proyecto
cd /Users/devgeo/Documents/utm/10mo/aplicacionesWebProgresivas

# Ejecutar servidor Python
python3 -m http.server 8000
```

### Opción 2: Servidor Node.js
```bash
# Instalar serve globalmente (si no lo tienes)
npm install -g serve

# Ejecutar servidor
serve -s . -l 8000
```

### Opción 3: Live Server (VS Code)
1. Instalar extensión "Live Server" en VS Code
2. Hacer clic derecho en `index.html`
3. Seleccionar "Open with Live Server"

## Pasos para verificar la PWA

1. **Abrir en navegador**: Ir a `http://localhost:8000`

2. **Abrir DevTools**: Presionar F12

3. **Simular dispositivo móvil**:
   - En DevTools, hacer clic en el ícono de dispositivo móvil
   - Seleccionar un dispositivo móvil (ej: iPhone, Pixel)

4. **Verificar manifiesto**:
   - Ir a la pestaña "Application" (o "Aplicación")
   - En el panel izquierdo, buscar "Manifest"
   - Verificar que todos los campos se muestren correctamente

5. **Probar instalación**:
   - Debería aparecer un botón "Instalar" en la barra de direcciones
   - Al instalar, la app debería abrirse en modo standalone
   - Verificar que aparezca el botón flotante "📱 Instalar App"

## Notas importantes

### Íconos
- Los archivos actuales son SVG de placeholder
- Para producción, crear archivos PNG reales:
  - `icon-192x192.png` (192x192 píxeles)
  - `icon-512x512.png` (512x512 píxeles)
  - `logo.png` (80x80 píxeles recomendado)

### HTTPS
- Para funcionalidad completa de PWA en producción, se requiere HTTPS
- En desarrollo local, `localhost` funciona sin HTTPS

### Service Worker
- Incluido para demostrar funcionalidad offline básica
- Cachea archivos principales de la aplicación

## Personalización
- Cambiar colores en `manifest.json` y `styles.css`
- Actualizar nombre y descripción en `manifest.json`
- Reemplazar placeholder "[Tu Nombre]" en `index.html`
- Añadir más funcionalidad en `app.js`

## Recursos adicionales
- [MDN - Progressive Web Apps](https://developer.mozilla.org/es/docs/Web/Progressive_web_apps)
- [Web App Manifest](https://developer.mozilla.org/es/docs/Web/Manifest)
- [Service Workers](https://developer.mozilla.org/es/docs/Web/API/Service_Worker_API)
