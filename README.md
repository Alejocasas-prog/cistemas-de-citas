# 📅 Sistema de Reservas de Citas

Sistema completo de gestión de reservas para pequeños negocios, desarrollado con Node.js, Express, React y SQLite.

## 🌟 Características Principales

### Vista del Cliente
- ✅ Visualización de servicios disponibles
- ✅ Selección de fecha y hora mediante calendario interactivo
- ✅ Horarios no disponibles automáticamente deshabilitados
- ✅ Formulario de reserva con validación
- ✅ Confirmación por correo electrónico automática

### Panel de Administración
- 🔐 Sistema de autenticación con JWT
- 📊 Dashboard con estadísticas en tiempo real
- 📋 Gestión completa de reservas (aprobar, cancelar, completar)
- 🛠️ Gestión de servicios (crear, editar, eliminar)
- ⏰ Configuración de horarios de trabajo
- 🚫 Bloqueo de días específicos (vacaciones, feriados)
- 📧 Notificaciones por email automáticas

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **SQLite3** - Base de datos relacional
- **JWT** - Autenticación y autorización
- **Bcrypt** - Encriptación de contraseñas
- **Nodemailer** - Servicio de envío de correos
- **Express Validator** - Validación de datos

### Frontend
- **React 18** - Librería UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Enrutamiento
- **Axios** - Cliente HTTP
- **React Calendar** - Selector de fechas
- **React Toastify** - Notificaciones
- **Lucide React** - Iconos
- **date-fns** - Manejo de fechas

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js 16 o superior
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd "reservas de citas"
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

#### Configurar variables de entorno
Edita el archivo `backend/.env` con tus datos:

```env
PORT=5000
JWT_SECRET=tu_clave_secreta_super_segura_cambiar_en_produccion
NODE_ENV=development

# Configuración de Email (Gmail ejemplo)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_contraseña_de_aplicacion
EMAIL_FROM=tu_email@gmail.com

# Base de datos
DB_PATH=./database.sqlite

# Admin por defecto
ADMIN_EMAIL=admin@negocio.com
ADMIN_PASSWORD=admin123
```

**Nota importante sobre Gmail:**
Para usar Gmail, necesitas crear una "Contraseña de aplicación":
1. Ve a tu cuenta de Google → Seguridad
2. Activa la verificación en dos pasos
3. En "Contraseñas de aplicaciones", genera una nueva
4. Usa esa contraseña en `EMAIL_PASSWORD`

#### Inicializar la base de datos

```bash
npm run init-db
```

Este comando creará:
- Base de datos SQLite con todas las tablas
- Usuario administrador por defecto
- 4 servicios de ejemplo
- Horarios de trabajo (Lunes a Viernes, 9 AM - 5 PM)

#### Iniciar el servidor backend

```bash
npm run dev
```

El servidor estará corriendo en `http://localhost:5000`

### 3. Configurar el Frontend

Abre una nueva terminal:

```bash
cd frontend
npm install
```

#### Iniciar el servidor de desarrollo

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:3000`

## 🚀 Uso del Sistema

### Acceso como Cliente

1. Visita `http://localhost:3000`
2. Navega a "Servicios"
3. Selecciona un servicio
4. Elige fecha y hora disponible
5. Completa el formulario con tus datos
6. Confirma la reserva
7. Recibirás un correo de confirmación

### Acceso como Administrador

1. Ve a "Administración" o visita `http://localhost:3000/login`
2. Credenciales por defecto:
   - **Email:** admin@negocio.com
   - **Password:** admin123
3. Accede al panel de administración

#### Panel de Administración

**Dashboard:**
- Visualiza estadísticas en tiempo real
- Total de reservas
- Reservas pendientes, aprobadas y completadas
- Servicios activos

**Gestión de Reservas:**
- Ver todas las reservas con filtros (todas, pendientes, aprobadas, completadas, canceladas)
- Aprobar reservas pendientes
- Cancelar reservas
- Marcar reservas como completadas
- Los clientes reciben email automático cuando cambia el estado

**Gestión de Servicios:**
- Crear nuevos servicios
- Editar servicios existentes
- Desactivar/eliminar servicios
- Configurar nombre, descripción, duración y precio

**Gestión de Horarios:**
- Configurar horarios de trabajo por día de la semana
- Bloquear días específicos (vacaciones, feriados)
- Los días bloqueados aparecen deshabilitados en el calendario del cliente

## 📧 Configuración de Correos

El sistema envía correos automáticos en los siguientes casos:

1. **Confirmación de reserva:** Cuando un cliente crea una reserva
2. **Reserva aprobada:** Cuando el admin aprueba una reserva
3. **Reserva cancelada:** Cuando el admin cancela una reserva
4. **Reserva completada:** Cuando el admin marca una reserva como completada

Los correos incluyen:
- Detalles completos de la reserva
- Información del servicio
- Fecha y hora
- Datos de contacto
- Diseño HTML profesional

## 🗄️ Estructura de la Base de Datos

### Tablas

**users** - Usuarios administradores
- id, email, password, name, role, created_at

**services** - Servicios ofrecidos
- id, name, description, duration, price, active, created_at

**reservations** - Reservas de clientes
- id, service_id, client_name, client_email, client_phone, reservation_date, reservation_time, status, notes, created_at

**work_schedules** - Horarios de trabajo
- id, day_of_week, start_time, end_time, is_active, created_at

**blocked_dates** - Días bloqueados
- id, date, reason, created_at

## 🔐 Seguridad

- ✅ Contraseñas encriptadas con bcrypt
- ✅ Autenticación JWT con expiración de 24 horas
- ✅ Middleware de autenticación para rutas protegidas
- ✅ Validación de datos en backend
- ✅ Protección contra inyección SQL (prepared statements)
- ✅ CORS configurado
- ✅ Variables de entorno para datos sensibles

## 📱 Características Responsive

- ✅ Diseño completamente responsive
- ✅ Funciona en móviles, tablets y desktop
- ✅ Interfaz moderna y profesional
- ✅ Iconos intuitivos
- ✅ Notificaciones toast para feedback

## 🎨 Personalización

### Cambiar colores
Edita `frontend/src/index.css`:

```css
:root {
  --primary-color: #4CAF50;  /* Color principal */
  --secondary-color: #2196F3; /* Color secundario */
  /* ... más colores */
}
```

### Modificar horarios de trabajo
Edita el rango de horas disponibles en `frontend/src/pages/Booking.jsx`:

```javascript
// Línea ~72
for (let hour = 9; hour < 17; hour++) { // Cambiar 9 y 17
```

### Cambiar duración de slots
Edita el incremento en `frontend/src/pages/Booking.jsx`:

```javascript
times.push(`${hour.toString().padStart(2, '0')}:00`);
times.push(`${hour.toString().padStart(2, '0')}:30`); // 30 minutos
```

## 🧪 Testing

### Probar el sistema

1. Crear una reserva como cliente
2. Verificar que llegue el correo de confirmación
3. Login como admin
4. Aprobar la reserva
5. Verificar que el cliente reciba el correo de aprobación

## 📝 Scripts Disponibles

### Backend
```bash
npm start          # Iniciar servidor en producción
npm run dev        # Iniciar con nodemon (desarrollo)
npm run init-db    # Inicializar/resetear base de datos
```

### Frontend
```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build para producción
npm run preview    # Preview del build
```

## 🚀 Despliegue en Producción

### Backend

1. Configurar variables de entorno en el servidor
2. Cambiar `NODE_ENV=production`
3. Usar un servidor de proceso como PM2:
```bash
npm install -g pm2
pm2 start server.js --name "reservas-backend"
```

### Frontend

```bash
npm run build
```

Los archivos optimizados estarán en `frontend/dist/`

Puedes servirlos con:
- Vercel
- Netlify
- GitHub Pages
- Nginx
- Apache

### Base de Datos

Para producción, considera migrar a:
- PostgreSQL
- MySQL
- MongoDB

## 🐛 Solución de Problemas

### El correo no se envía
- Verifica las credenciales en `.env`
- Si usas Gmail, asegúrate de usar una contraseña de aplicación
- Revisa la consola del backend para errores

### Error al conectar backend y frontend
- Verifica que el backend esté corriendo en el puerto 5000
- Revisa la configuración del proxy en `vite.config.js`

### La base de datos no se crea
- Ejecuta `npm run init-db` en el directorio backend
- Verifica permisos de escritura en la carpeta

## 📄 Licencia

MIT

## 👥 Autores

[Nombres de los integrantes del grupo]

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para soporte, contacta a [tu-email@ejemplo.com]

---

**¡Gracias por usar nuestro Sistema de Reservas!** 🎉
