# 🚀 Guía de Inicio Rápido

## Instalación en Windows (PowerShell)

### 1. Backend

```powershell
# Navegar al directorio backend
cd backend

# Instalar dependencias
npm install

# Inicializar base de datos
npm run init-db

# Iniciar servidor
npm run dev
```

El backend estará corriendo en: http://localhost:5000

### 2. Frontend (Nueva terminal)

```powershell
# Navegar al directorio frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar aplicación
npm run dev
```

El frontend estará disponible en: http://localhost:3000

## 🔑 Credenciales de Administrador

- **Email:** admin@negocio.com
- **Contraseña:** admin123

## ⚙️ Configuración del Correo

Para que funcionen los correos de confirmación, edita `backend/.env`:

### Opción 1: Gmail
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_contraseña_de_aplicacion
EMAIL_FROM=tu_email@gmail.com
```

**Importante:** Usa una contraseña de aplicación de Gmail, no tu contraseña normal.

### Opción 2: Outlook/Hotmail
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=tu_email@outlook.com
EMAIL_PASSWORD=tu_contraseña
EMAIL_FROM=tu_email@outlook.com
```

### Opción 3: Otros servicios
- **Mailgun**
- **SendGrid**
- **Amazon SES**

## 📋 Lista de Verificación

- [ ] Node.js instalado (versión 16+)
- [ ] Backend instalado y corriendo en puerto 5000
- [ ] Frontend instalado y corriendo en puerto 3000
- [ ] Base de datos inicializada
- [ ] Configuración de email completada
- [ ] Acceso al panel de admin funcionando

## 🧪 Probar el Sistema

1. **Como Cliente:**
   - Visita http://localhost:3000
   - Ve a "Servicios"
   - Selecciona un servicio
   - Crea una reserva

2. **Como Admin:**
   - Ve a "Administración"
   - Login con las credenciales por defecto
   - Gestiona reservas, servicios y horarios

## 📦 Servicios de Ejemplo

El sistema incluye estos servicios por defecto:
- Corte de Cabello - $15.00 - 30 min
- Consulta General - $50.00 - 45 min
- Manicure - $25.00 - 60 min
- Masaje Relajante - $45.00 - 60 min

## 🔧 Comandos Útiles

### Backend
```powershell
npm run dev        # Modo desarrollo
npm start          # Modo producción
npm run init-db    # Reiniciar base de datos
```

### Frontend
```powershell
npm run dev        # Modo desarrollo
npm run build      # Compilar para producción
npm run preview    # Vista previa del build
```

## ❓ Solución Rápida de Problemas

### Error: Puerto 5000 en uso
```powershell
# Cambiar puerto en backend/.env
PORT=5001
```

### Error: No se encuentran módulos
```powershell
# Eliminar node_modules y reinstalar
rm -r node_modules
npm install
```

### Error: Base de datos bloqueada
```powershell
# Eliminar base de datos y reinicializar
rm database.sqlite
npm run init-db
```

## 📚 Documentación Completa

Para más detalles, consulta el archivo `README.md` principal.

## 🎯 Próximos Pasos

1. Personaliza los servicios en el panel de admin
2. Configura tus horarios de trabajo
3. Bloquea días festivos/vacaciones
4. Cambia los colores del tema (opcional)
5. Configura tu servicio de email

## 💡 Tips

- Los clientes pueden reservar con hasta 60 días de anticipación
- Las reservas se pueden hacer de 9 AM a 5 PM (configurable)
- Los fines de semana están bloqueados por defecto
- Todos los cambios de estado envían emails automáticamente

---

¿Necesitas ayuda? Revisa el README.md completo o contacta al equipo de desarrollo.
