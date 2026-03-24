# 🔐 Secure Application TDSE

Aplicación web segura con **Spring Boot** (backend) + **HTML/JS** (frontend), desplegada en **AWS EC2** con **HTTPS/TLS** y autenticación **JWT**.

---

## 📊 Arquitectura del Sistema

```
[Browser HTTPS]
      ↓
[Apache httpd - Frontend EC2]
  - Dominio: tdseguillermo.duckdns.org
  - Puerto: 443
      ↓ Reverse Proxy (/api)
[Spring Boot - Backend EC2]
  - Puerto: 8443 (interno)
```

---

## 🎯 Funcionalidades Implementadas

| Función | Estado | Detalle |
|--------|--------|---------|
| Login | ✅ | Usuario + contraseña → JWT |
| Registro | ✅ | Alta de usuario con hash BCrypt |
| Endpoint público | ✅ | Sin autenticación |
| Endpoint protegido | ✅ | Requiere JWT válido |
| HTTPS/TLS | ✅ | Dominio con certificado válido |

---

## 📸 Evidencias del Proyecto (Ubicación Corregida)

### 1) Instalación de Java 17 en servidor backend EC2
![Instalación Java en EC2](images/1.png)

**Qué muestra:**
- Instalación de `java-17-amazon-corretto-headless` en la instancia del backend.
- Preparación del entorno para ejecutar Spring Boot.

---

### 2) Transferencia del JAR al backend y conexión SSH
![Copia de JAR y SSH](images/2.png)

**Qué muestra:**
- Comando `scp` para subir `secure-app-1.0.0.jar` al EC2 de backend.
- Conexión remota para continuar despliegue de la aplicación.

---

### 3) Configuración de DuckDNS con IP pública actual
![DuckDNS actualizado](images/3.png)

**Qué muestra:**
- Dominio `tdseguillermo.duckdns.org` actualizado a `107.22.4.58`.
- Confirmación de sincronización en DuckDNS.

---

### 4) Vista de instancias EC2 en AWS
![Instancias EC2](images/4.png)

**Qué muestra:**
- Panel de AWS con instancias en estado **En ejecución**.
- Evidencia de infraestructura para frontend/backend.

---

### 5) Interfaz de login en producción (frontend)
![Pantalla de login](images/5.png)

**Qué muestra:**
- Página de acceso de la aplicación (`Secure Application - TDSE`).
- Formulario de autenticación para usuario y contraseña.

---

### 6) Dashboard autenticado con sesión activa
![Dashboard autenticado](images/6.png)

**Qué muestra:**
- Usuario autenticado (`eduardo`) en panel de control.
- Confirmación visual de flujo de autenticación y consumo de endpoints.

---

### 7) Configuración de proxy y servicios activos (Apache + Spring)
![Proxy y servicios activos](images/7.png)

**Qué muestra:**
- Configuración `ProxyPass`/`ProxyPassReverse` hacia `172.31.91.173:8443`.
- `apachectl configtest` con resultado correcto.
- Servicios activos: Apache en `443` y Java en `8443`.

---

## 🔄 Flujo General

1. Usuario entra al dominio por HTTPS.
2. Apache sirve frontend y enruta `/api` al backend Spring.
3. Backend valida credenciales y genera JWT.
4. Frontend usa el token para consumir endpoints protegidos.

---

## 🔑 Uso de JWT en el Proyecto

- El token JWT se genera después de login y registro exitoso.
- El frontend guarda el token en `sessionStorage` durante la sesión activa.
- Cada request a rutas protegidas incluye el header `Authorization: Bearer <token>`.
- En el backend, Spring Security valida firma, expiración y formato del token antes de autorizar acceso.
- Este enfoque permitió mantener una autenticación stateless y simple de operar en despliegue AWS.

---

## 🧩 Retos y Conocimientos Aprendidos

### Retos principales
- Configurar correctamente el proxy Apache para enrutar `/api` al backend privado por HTTPS.
- Mantener sincronizado el dominio DuckDNS con la IP pública actual de EC2.
- Ajustar ejecución segura entre dos instancias (frontend y backend) dentro de la VPC.
- Corregir dependencias para cumplir la restricción del curso (sin Lombok, manteniendo JWT).

### Conocimientos adquiridos
- Despliegue real de una app segura en AWS con separación de responsabilidades por servidor.
- Integración práctica de Spring Security + JWT en un flujo completo de autenticación.
- Uso de TLS en producción con dominio dinámico y servicio web público.
- Validación de servicios en Linux con evidencia operativa (`configtest`, puertos y procesos activos).

---

## 🛠️ Stack Tecnológico

- **Backend:** Java 17, Spring Boot, Spring Security, JWT, H2.
- **Frontend:** HTML5, CSS3, JavaScript.
- **Infraestructura:** AWS EC2, Apache httpd, DuckDNS.

---

## ✅ Estado Final

- Backend y frontend desplegados.
- Proxy Apache funcionando.
- Flujo login/registro operativo.
- Evidencias visuales alineadas correctamente con cada etapa.

---

## 👨‍💻 Autor

**Juan Miguel Rojas Chaparro**  
Escuela Colombiana de Ingeniería Julio Garavito  
Taller TDSE - Marzo 2026
