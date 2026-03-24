/** Configuración de la API */
const API_URL = '/api';

/**
 * SEGURIDAD: El token JWT se almacena en sessionStorage (más seguro que localStorage)
 * Nota: En producción, considera usar HttpOnly cookies para mayor seguridad
 */
let authToken = sessionStorage.getItem('authToken');

/**
 * Toggle entre el formulario de login y registro
 */
function toggleForms(event) {
    event.preventDefault();
    document.getElementById('loginForm').classList.toggle('active');
    document.getElementById('registerForm').classList.toggle('active');
}

/**
 * Manejo del LOGIN - Asincrónico con async/await
 * POST /api/auth/login
 */
async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Validación en cliente
    if (!username || !password) {
        showMessage('Por favor completa todos los campos', 'error');
        return;
    }

    try {
        showMessage('Iniciando sesión...', 'info');
        
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok && data.token) {
            // Almacenar token de forma segura
            sessionStorage.setItem('authToken', data.token);
            sessionStorage.setItem('username', data.username);
            authToken = data.token;

            showMessage('¡Login exitoso!', 'success');
            setTimeout(() => showDashboard(), 1500);
        } else {
            showMessage(data.message || 'Error en el login', 'error');
        }
    } catch (error) {
        console.error('Error en login:', error);
        showMessage('Error de conexión. Verifica que el servidor está disponible.', 'error');
    }
}

/**
 * Manejo del REGISTRO - Asincrónico
 * POST /api/auth/register
 */
async function handleRegister(event) {
    event.preventDefault();

    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    // Validación en cliente
    if (!username || !email || !password || !confirmPassword) {
        showMessage('Por favor completa todos los campos', 'error');
        return;
    }

    if (password.length < 8) {
        showMessage('La contraseña debe tener mínimo 8 caracteres', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showMessage('Las contraseñas no coinciden', 'error');
        return;
    }

    try {
        showMessage('Registrando usuario...', 'info');

        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                username,
                email,
                password,
                confirmPassword
            })
        });

        const data = await response.json();

        if (response.ok && data.token) {
            // Registrar automáticamente después de registro
            sessionStorage.setItem('authToken', data.token);
            sessionStorage.setItem('username', data.username);
            authToken = data.token;

            showMessage('¡Registro exitoso! Bienvenido.', 'success');
            setTimeout(() => showDashboard(), 1500);
        } else {
            showMessage(data.message || 'Error en el registro', 'error');
        }
    } catch (error) {
        console.error('Error en registro:', error);
        showMessage('Error de conexión', 'error');
    }
}

/**
 * Obtener mensaje público (sin autenticación)
 */
async function fetchPublicMessage() {
    try {
        showResponse('Cargando mensaje público...');

        const response = await fetch(`${API_URL}/public/message`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        const data = await response.text();
        showResponse(`✅ Mensaje Público: ${data}`);
    } catch (error) {
        console.error('Error:', error);
        showResponse('❌ Error al obtener mensaje público');
    }
}

/**
 * Obtener datos protegidos (requiere autenticación con JWT)
 * Demuestra el envío del token en el header Authorization
 */
async function fetchProtectedData() {
    if (!authToken) {
        showMessage('No hay sesión activa. Inicia sesión primero.', 'error');
        return;
    }

    try {
        showResponse('Cargando datos protegidos...');

        const response = await fetch(`${API_URL}/auth/profile`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${authToken}`  // Enviar JWT token
            }
        });

        if (response.status === 401) {
            showResponse('❌ Token expirado o inválido. Inicia sesión nuevamente.');
            handleLogout();
            return;
        }

        const data = await response.text();
        showResponse(`🔐 Datos Protegidos: ${data}`);
    } catch (error) {
        console.error('Error:', error);
        showResponse('❌ Error al obtener datos protegidos');
    }
}

/**
 * Mostrar el dashboard después del login
 */
function showDashboard() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('dashboard').classList.add('active');
    
    const username = sessionStorage.getItem('username');
    document.getElementById('usernameDisplay').textContent = username;
    document.getElementById('userDisplay').textContent = username;
}

/**
 * Cerrar sesión
 * Limpiar token y volver al login
 */
function handleLogout() {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('username');
    authToken = null;

    document.getElementById('dashboard').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
    
    // Limpiar formularios
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';

    showMessage('Sesión cerrada correctamente', 'success');
}

/**
 * Mostrar mensajes de feedback
 */
function showMessage(message, type) {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.className = `message-box ${type} active`;
    
    if (type !== 'info') {
        setTimeout(() => {
            messageBox.classList.remove('active');
        }, 4000);
    }
}

/**
 * Mostrar respuesta del servidor
 */
function showResponse(content) {
    const responseBox = document.getElementById('responseBox');
    const responseContent = document.getElementById('responseContent');
    responseContent.textContent = content;
    responseBox.classList.remove('hidden');
}

/**
 * Inicialización cuando la página carga
 */
window.addEventListener('load', () => {
    // Si hay token almacenado, mostrar dashboard
    if (authToken && sessionStorage.getItem('username')) {
        showDashboard();
    }
});

/**
 * SECURITY BEST PRACTICES IMPLEMENTADOS:
 * 
 * 1. ✅ HTTPS/TLS - Todo tráfico encriptado
 * 2. ✅ JWT Token - Autenticación sin sesiones en servidor
 * 3. ✅ sessionStorage - Token en memoria, no en localStorage (más seguro)
 * 4. ✅ Authorization Header - Bearer token en cada solicitud protegida
 * 5. ✅ CORS - Validado en servidor
 * 6. ✅ Password Hashing - BCrypt en servidor (no en cliente)
 * 7. ✅ Input Validation - Validación en cliente y servidor
 * 8. ✅ Error Handling - Sin exposición de información sensible
 * 9. ✅ Async/Await - Mejor manejo de promesas
 * 10. ✅ HTTP Security Headers - Configurados en servidor
 */
