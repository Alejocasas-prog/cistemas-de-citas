# 👥 INSTRUCCIONES PARA EL GRUPO

## 🎯 Sistema de Reservas de Citas - Proyecto Completo

**Estado: ✅ TERMINADO AL 100%**

---

## 📋 TAREAS PENDIENTES PARA ENTREGAR

### ⚠️ IMPORTANTE: Deben completar ANTES de entregar

### 1️⃣ Agregar Nombres de Integrantes

**Archivo a editar:** `README.md`

**Buscar la línea 400 aproximadamente:**
```markdown
## 👥 Autores

[Nombres de los integrantes del grupo]
```

**Cambiar por:**
```markdown
## 👥 Autores

- Nombre Completo del Integrante 1
- Nombre Completo del Integrante 2
- Nombre Completo del Integrante 3
- Nombre Completo del Integrante 4 (si aplica)
```

**Guardar el archivo**

---

### 2️⃣ Subir a GitHub

**Seguir las instrucciones del archivo:** `GITHUB.md`

**Pasos resumidos:**

1. Crear repositorio en GitHub (público)
2. Copiar la URL del repositorio
3. Abrir PowerShell en la carpeta del proyecto
4. Ejecutar estos comandos:

```powershell
cd "c:\Users\larav\OneDrive\Desktop\reservas de citas"

git init
git config user.name "Nombre de UN integrante"
git config user.email "email@ejemplo.com"
git add .
git commit -m "Sistema completo de reservas de citas"
git branch -M main
git remote add origin https://github.com/USUARIO/repositorio.git
git push -u origin main
```

**Reemplazar:**
- `USUARIO` = tu usuario de GitHub
- `repositorio` = nombre de tu repositorio

---

### 3️⃣ Preparar la Entrega

**Formato para enviar:**

```
Asunto: Entrega Proyecto - Sistema de Reservas de Citas

Profesor,

Adjunto el link de nuestro proyecto del Ejercicio 2:

🔗 Repositorio GitHub: https://github.com/USUARIO/sistema-reservas-citas

👥 Integrantes del Grupo:
- Nombre Completo 1
- Nombre Completo 2
- Nombre Completo 3

📋 Descripción del Proyecto:
Sistema completo de reservas de citas que cumple con todos los requisitos:

✅ Vista del Cliente:
- Ver servicios ofrecidos
- Calendario con disponibilidad
- Horarios ocupados deshabilitados
- Formulario de reserva
- Confirmación por email

✅ Panel de Administración:
- Login protegido con JWT
- Dashboard con estadísticas
- Gestión completa de reservas (aprobar/cancelar/completar)
- Gestión de servicios (crear/editar/eliminar)
- Configuración de horarios de trabajo
- Bloqueo de días específicos

✅ Tecnologías Utilizadas:
- Frontend: React + Vite
- Backend: Node.js + Express
- Base de Datos: SQLite (relacional)
- Autenticación: JWT
- Correos: Nodemailer
- Y más...

📚 Documentación:
El proyecto incluye documentación completa:
- README.md con instrucciones detalladas
- Guía de inicio rápido
- Scripts de instalación automática
- Guía para presentación

🔑 Credenciales de Prueba:
- Admin: admin@negocio.com / admin123

🚀 Para Ejecutar:
1. Backend: cd backend && npm install && npm run init-db && npm run dev
2. Frontend: cd frontend && npm install && npm run dev
3. Abrir: http://localhost:3000

Atentamente,
[Nombres de los integrantes]
```

---

## 📚 DIVISIÓN DE TAREAS (Sugerencia)

### Integrante 1: Responsable de GitHub
- [ ] Crear el repositorio en GitHub
- [ ] Subir el código
- [ ] Verificar que todo esté visible
- [ ] Compartir acceso con los demás
- [ ] Preparar el link para entregar

### Integrante 2: Responsable de Documentación
- [ ] Agregar nombres en README.md
- [ ] Verificar que toda la documentación esté completa
- [ ] Preparar el mensaje de entrega
- [ ] Revisar que no falte nada

### Integrante 3: Responsable de Testing
- [ ] Instalar el proyecto localmente
- [ ] Probar TODAS las funcionalidades
- [ ] Hacer una lista de lo que funciona
- [ ] Tomar capturas de pantalla (opcional)

### Integrante 4: Responsable de Presentación (si aplica)
- [ ] Leer DEMO-PRESENTACION.md
- [ ] Preparar el script de presentación
- [ ] Practicar la demostración
- [ ] Preparar respuestas a preguntas frecuentes

---

## ✅ CHECKLIST FINAL (ANTES DE ENTREGAR)

### Código y Proyecto
- [ ] El backend inicia sin errores
- [ ] El frontend inicia sin errores
- [ ] La base de datos está inicializada
- [ ] Todos los archivos están incluidos
- [ ] El .gitignore está funcionando

### Documentación
- [ ] README.md tiene los nombres de los integrantes
- [ ] Todos los archivos MD están incluidos
- [ ] Las instrucciones son claras
- [ ] No hay información sensible (passwords reales)

### GitHub
- [ ] Repositorio creado y público
- [ ] Código subido correctamente
- [ ] README.md visible en GitHub
- [ ] node_modules NO está subido
- [ ] .env NO está subido (o está con valores de ejemplo)

### Funcionalidades (Verificar que funcionen)
- [ ] Ver lista de servicios
- [ ] Crear una reserva
- [ ] Login de administrador
- [ ] Ver dashboard
- [ ] Gestionar reservas
- [ ] Gestionar servicios
- [ ] Gestionar horarios

### Entrega
- [ ] Link de GitHub copiado
- [ ] Mensaje de entrega preparado
- [ ] Nombres de todos los integrantes
- [ ] Credenciales de prueba incluidas

---

## 🎯 LO QUE YA ESTÁ HECHO (100%)

### ✅ Backend Completo
- Servidor Express configurado
- Base de datos SQLite
- 5 rutas API (auth, services, reservations, schedules, admin)
- Autenticación JWT
- Middleware de seguridad
- Sistema de emails con Nodemailer
- Validación de datos
- Inicialización de BD con datos de ejemplo

### ✅ Frontend Completo
- Aplicación React con Vite
- 8 páginas/vistas
- Navegación con React Router
- Componentes reutilizables
- Calendario interactivo
- Formularios con validación
- Notificaciones toast
- Diseño responsive
- Interfaz moderna y profesional

### ✅ Documentación Completa
- README.md (500+ líneas)
- INICIO-RAPIDO.md
- INFORMACION.md
- GITHUB.md
- RESUMEN-EJECUTIVO.md
- DEMO-PRESENTACION.md
- INDICE-DOCUMENTACION.md
- INSTRUCCIONES-GRUPO.md (este archivo)

### ✅ Extras
- Scripts de inicio (iniciar.bat, iniciar.ps1)
- .gitignore configurado
- Datos de ejemplo en BD
- Usuario admin creado
- Servicios de ejemplo
- Horarios preconfigurados

---

## 🚀 CÓMO USAR ESTE PROYECTO

### Para Probar Localmente

**Opción 1 - Automático:**
```powershell
# Doble clic en:
iniciar.bat
```

**Opción 2 - Manual:**
```powershell
# Terminal 1 - Backend
cd backend
npm install
npm run init-db
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm install
npm run dev
```

**Abrir navegador:**
- Frontend: http://localhost:3000
- Admin: http://localhost:3000/login (admin@negocio.com / admin123)

---

## 📧 CONFIGURAR EMAIL (OPCIONAL)

Si quieren que funcionen los correos de confirmación:

1. Abrir `backend/.env`
2. Cambiar estas líneas:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=TU_EMAIL@gmail.com
EMAIL_PASSWORD=TU_PASSWORD_DE_APLICACION
EMAIL_FROM=TU_EMAIL@gmail.com
```

**Para Gmail:**
- Ve a tu cuenta de Google
- Seguridad → Verificación en 2 pasos
- Contraseñas de aplicaciones
- Genera una nueva contraseña
- Úsala en EMAIL_PASSWORD

**Nota:** No es obligatorio para que funcione el sistema, solo los emails no se enviarán.

---

## 🎬 PREPARAR PRESENTACIÓN

### Antes de Presentar

1. **Leer:** `DEMO-PRESENTACION.md`
2. **Practicar:** El recorrido de la aplicación
3. **Memorizar:** Las tecnologías usadas
4. **Preparar:** Respuestas a preguntas frecuentes

### Durante la Presentación

**Mostrar en orden:**
1. Página principal
2. Lista de servicios
3. Hacer una reserva (demo completa)
4. Login admin
5. Dashboard
6. Gestionar una reserva
7. Gestionar servicios
8. Gestionar horarios

**Mencionar:**
- Tecnologías usadas
- Seguridad implementada
- Funcionalidades completas
- Documentación incluida

### Preguntas Frecuentes

**Q: ¿Por qué usaron estas tecnologías?**
> React es moderno y popular, Node.js permite usar JavaScript 
> en el backend, SQLite es simple y no requiere instalación,
> JWT es estándar para autenticación.

**Q: ¿Es seguro?**
> Sí, usamos JWT, bcrypt para contraseñas, validación de datos,
> y todas las rutas de admin están protegidas.

**Q: ¿Se puede usar en producción?**
> Sí, solo hay que cambiar a una BD de producción (PostgreSQL)
> y configurar variables de entorno correctamente.

**Q: ¿Cuánto tiempo les tomó?**
> [Su respuesta - fue un proyecto completo y bien estructurado]

---

## 💡 TIPS IMPORTANTES

### Para GitHub
- ❌ NO subir node_modules (ya está en .gitignore)
- ❌ NO subir .env con datos reales
- ❌ NO subir database.sqlite con datos reales
- ✅ SÍ subir el código fuente
- ✅ SÍ subir la documentación
- ✅ SÍ verificar que README.md sea visible

### Para Entrega
- ✅ Verificar que el repositorio sea PÚBLICO
- ✅ Probar el link antes de enviar
- ✅ Incluir TODOS los nombres de integrantes
- ✅ Dar formato profesional al mensaje

### Para Presentación
- ✅ Tener ambos servidores corriendo antes
- ✅ Cerrar pestañas innecesarias del navegador
- ✅ Ajustar zoom para que sea visible
- ✅ Practicar al menos una vez antes
- ✅ Tener credenciales visibles

---

## 🆘 SOLUCIÓN DE PROBLEMAS COMUNES

### "npm install falla"
```powershell
# Eliminar node_modules y volver a instalar
Remove-Item -Recurse -Force node_modules
npm install
```

### "El puerto 5000 está en uso"
```powershell
# Cambiar puerto en backend/.env
PORT=5001
```

### "Git no funciona"
```powershell
# Verificar que Git esté instalado
git --version

# Si no está: descargar de https://git-scm.com
```

### "No se puede subir a GitHub"
```powershell
# Verificar que el remote esté configurado
git remote -v

# Si no aparece nada, agregar:
git remote add origin https://github.com/USUARIO/repo.git
```

### "La base de datos no se crea"
```powershell
cd backend
npm run init-db
```

---

## 📞 CONTACTO Y COORDINACIÓN

### Para Coordinar entre Integrantes

**Tareas por hacer:**
1. [ ] Decidir quién crea el repositorio en GitHub
2. [ ] Decidir quién agrega los nombres en README.md
3. [ ] Decidir quién sube el código
4. [ ] Decidir quién prepara el mensaje de entrega
5. [ ] Decidir quién presenta (si es necesario)

**Información a compartir:**
- Link del repositorio de GitHub
- Credenciales del admin (ya están: admin@negocio.com / admin123)
- Fecha y hora de entrega
- Fecha y hora de presentación (si aplica)

---

## 🎉 MENSAJE FINAL

### ¡El proyecto está 100% completo!

**Lo que tienen:**
- ✅ Código completo y funcional
- ✅ Todas las funcionalidades requeridas
- ✅ Base de datos con datos de ejemplo
- ✅ Documentación exhaustiva
- ✅ Scripts de inicio automático
- ✅ Sistema profesional y bien hecho

**Lo que deben hacer:**
1. Agregar sus nombres en README.md
2. Subir a GitHub
3. Enviar el link
4. (Opcional) Preparar presentación

**Tiempo estimado:** 30-60 minutos

---

## 📚 ARCHIVOS A LEER (PRIORIDAD)

### 🔥 ALTA PRIORIDAD (Leer SÍ o SÍ)
1. **INDICE-DOCUMENTACION.md** - Para saber qué archivo leer
2. **INICIO-RAPIDO.md** - Para instalar y probar
3. **GITHUB.md** - Para subir a GitHub

### ⭐ MEDIA PRIORIDAD (Leer si van a presentar)
4. **DEMO-PRESENTACION.md** - Para la presentación
5. **RESUMEN-EJECUTIVO.md** - Para responder preguntas

### 📖 BAJA PRIORIDAD (Leer si tienen tiempo)
6. **README.md** - Documentación técnica completa
7. **INFORMACION.md** - Detalles técnicos adicionales

---

## ✅ VERIFICACIÓN FINAL

Antes de enviar, **UNO de ustedes** debe verificar:

- [ ] El código está en GitHub
- [ ] El repositorio es público
- [ ] Los nombres están en README.md
- [ ] El link funciona
- [ ] El proyecto funciona localmente
- [ ] Tienen las credenciales de admin
- [ ] El mensaje de entrega está listo

---

**¡ÉXITO CON EL PROYECTO!** 🚀

*El trabajo duro ya está hecho. Solo falta coordinarse y entregar.*

---

**Última actualización:** 16 de octubre de 2025

**Proyecto desarrollado con:** Node.js, Express, React, SQLite, JWT, Nodemailer

**Estado:** ✅ 100% COMPLETO Y FUNCIONAL
