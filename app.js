// JavaScript para la PWA
console.log('PWA cargada exitosamente!');

// Funcionalidad de cambio de tema
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = document.getElementById('currentTheme');
    const body = document.body;
    
    // Función para actualizar el indicador de tema
    function updateThemeIndicator(isDark) {
        if (currentTheme) {
            currentTheme.textContent = isDark ? '🌙 Tema Actual: Oscuro' : '🌞 Tema Actual: Claro';
        }
    }
    
    // Cargar tema guardado o usar preferencia del sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Aplicar tema inicial
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
        themeToggle.textContent = '☀️';
        updateThemeIndicator(true);
        console.log('Tema oscuro aplicado');
    } else {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
        themeToggle.textContent = '🌙';
        updateThemeIndicator(false);
        console.log('Tema claro aplicado');
    }
    
    // Manejar clic en botón de cambio de tema
    themeToggle.addEventListener('click', () => {
        const isDarkNow = body.classList.contains('dark-theme');
        
        if (isDarkNow) {
            // Cambiar a tema claro
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
            updateThemeIndicator(false);
            console.log('Cambiado a tema claro');
        } else {
            // Cambiar a tema oscuro
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
            updateThemeIndicator(true);
            console.log('Cambiado a tema oscuro');
        }
        
        // Animación del botón
        themeToggle.style.transform = 'scale(0.8) rotate(180deg)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1) rotate(0deg)';
        }, 200);
        
        // Mostrar notificación visual
        showThemeNotification(body.classList.contains('dark-theme') ? 'Tema Oscuro Activado' : 'Tema Claro Activado');
    });
}

// Función para mostrar notificación del cambio de tema
function showThemeNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--accent-color);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: bold;
        z-index: 1001;
        opacity: 0;
        transform: translateX(100px);
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px var(--shadow);
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remover después de 2 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

// Inicializar tema cuando se carga la página
document.addEventListener('DOMContentLoaded', initTheme);

// Verificar si el navegador soporta Service Workers
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/service-worker.js')
            .then(function(registration) {
                console.log('Service Worker registrado con éxito:', registration.scope);
            })
            .catch(function(err) {
                console.log('Error al registrar Service Worker:', err);
            });
    });
}

// Detectar si la app se ejecuta en modo standalone (instalada)
if (window.matchMedia('(display-mode: standalone)').matches) {
    console.log('La app está ejecutándose en modo standalone');
    document.body.classList.add('standalone');
}

// Función para mostrar información sobre la instalación
function checkInstallPrompt() {
    let deferredPrompt;
    
    window.addEventListener('beforeinstallprompt', (e) => {
        console.log('La PWA puede ser instalada');
        e.preventDefault();
        deferredPrompt = e;
        
        // Aquí puedes mostrar un botón de instalación personalizado
        showInstallButton(deferredPrompt);
    });
}

function showInstallButton(deferredPrompt) {
    const installBtn = document.createElement('button');
    installBtn.textContent = '📱 Instalar App';
    installBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #007bff;
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 14px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 1000;
    `;
    
    installBtn.addEventListener('click', () => {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('Usuario aceptó instalar la PWA');
            } else {
                console.log('Usuario rechazó instalar la PWA');
            }
            deferredPrompt = null;
            installBtn.remove();
        });
    });
    
    document.body.appendChild(installBtn);
}

// Inicializar la funcionalidad de instalación
checkInstallPrompt();
