# 📤 Guía para Subir a GitHub

## Paso 1: Crear Repositorio en GitHub

1. Ve a https://github.com
2. Haz clic en el botón "New repository" (verde)
3. Nombra tu repositorio: `sistema-reservas-citas`
4. Descripción: "Sistema completo de reservas de citas para pequeños negocios"
5. Selecciona "Public"
6. **NO** marques ninguna opción de inicialización
7. Haz clic en "Create repository"

## Paso 2: Configurar Git Local

Abre PowerShell en la carpeta del proyecto:

```powershell
# Navegar a la carpeta del proyecto
cd "c:\Users\larav\OneDrive\Desktop\reservas de citas"

# Inicializar repositorio Git
git init

# Configurar usuario (reemplaza con tu info)
git config user.name "Tu Nombre"
git config user.email "tu-email@ejemplo.com"

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Sistema completo de reservas de citas"

# Renombrar rama a main
git branch -M main

# Conectar con GitHub (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/sistema-reservas-citas.git

# Subir al repositorio
git push -u origin main
```

## Paso 3: Verificar en GitHub

1. Actualiza la página de tu repositorio en GitHub
2. Verifica que todos los archivos estén subidos
3. Asegúrate de que el README.md se vea correctamente

## Paso 4: Agregar Colaboradores (Opcional)

Si trabajas en grupo:

1. Ve a tu repositorio en GitHub
2. Haz clic en "Settings"
3. Selecciona "Collaborators" en el menú lateral
4. Haz clic en "Add people"
5. Ingresa el username o email de tus compañeros

## Paso 5: Editar README con Nombres

Edita el archivo `README.md` y agrega los nombres del grupo:

```markdown
## 👥 Autores

- Nombre Completo 1
- Nombre Completo 2
- Nombre Completo 3
```

Luego actualiza en GitHub:

```powershell
git add README.md
git commit -m "Agregar nombres de integrantes"
git push
```

## 🔗 Compartir el Link

Copia y comparte este formato:

```
📋 Sistema de Reservas de Citas
🔗 Repositorio: https://github.com/TU-USUARIO/sistema-reservas-citas

👥 Integrantes:
- Nombre Completo 1
- Nombre Completo 2
- Nombre Completo 3

✨ Características:
✅ Frontend: React + Vite
✅ Backend: Node.js + Express
✅ Base de Datos: SQLite
✅ Autenticación: JWT
✅ Correos: Nodemailer
✅ Todas las funcionalidades requeridas implementadas
✅ Sistema 100% funcional

📚 Documentación completa en README.md
🚀 Listo para instalar y usar
```

## 📝 Comandos Git Útiles

```powershell
# Ver estado de los archivos
git status

# Ver cambios realizados
git diff

# Agregar archivos específicos
git add archivo.js

# Agregar todos los cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios
git push

# Ver historial de commits
git log

# Descargar cambios (si hay colaboradores)
git pull

# Ver ramas
git branch

# Crear nueva rama
git checkout -b nombre-rama

# Cambiar de rama
git checkout main
```

## 🛡️ Archivo .gitignore

Ya incluido en el proyecto, evita subir:
- node_modules/
- .env (información sensible)
- database.sqlite (datos locales)
- logs y archivos temporales

## 📸 Capturas de Pantalla (Opcional)

Para mejorar tu README, puedes agregar capturas de pantalla:

1. Toma capturas de:
   - Página principal
   - Lista de servicios
   - Formulario de reserva
   - Panel de administración
   - Dashboard

2. Crea una carpeta `screenshots/` en tu proyecto

3. Sube las imágenes

4. Agrega al README.md:
```markdown
## 📸 Capturas de Pantalla

![Página Principal](screenshots/home.png)
![Servicios](screenshots/servicios.png)
![Panel Admin](screenshots/admin.png)
```

## 🌐 GitHub Pages (Opcional)

Para hospedar el frontend:

1. Instala gh-pages:
```powershell
cd frontend
npm install --save-dev gh-pages
```

2. Agrega al `package.json` del frontend:
```json
"homepage": "https://TU-USUARIO.github.io/sistema-reservas-citas",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Despliega:
```powershell
npm run deploy
```

## ⚠️ Importante

**NO SUBIR INFORMACIÓN SENSIBLE:**
- ❌ NO subas el archivo `.env` con credenciales reales
- ❌ NO subas la base de datos con información real
- ❌ NO subas contraseñas o tokens reales

El archivo `.gitignore` ya protege estos archivos.

## 🎯 Checklist Final

Antes de entregar, verifica:

- [ ] Repositorio creado en GitHub
- [ ] Código subido correctamente
- [ ] README.md visible y completo
- [ ] Nombres de integrantes agregados
- [ ] .gitignore funcionando (node_modules no subido)
- [ ] Link del repositorio copiado
- [ ] Repositorio es público (visible para el profesor)
- [ ] Documentación completa
- [ ] Proyecto funciona correctamente

## 📧 Formato de Entrega

```
Asunto: Entrega Ejercicio 2 - Sistema de Reservas

Hola Profesor,

Adjunto el link de nuestro proyecto:

🔗 GitHub: https://github.com/TU-USUARIO/sistema-reservas-citas

👥 Integrantes del Grupo:
- Nombre Completo 1
- Nombre Completo 2
- Nombre Completo 3

📋 Descripción:
Sistema completo de reservas de citas con todas las funcionalidades requeridas:
✅ Vista del cliente con calendario interactivo
✅ Panel de administración protegido
✅ Gestión de reservas, servicios y horarios
✅ Sistema de correos automático
✅ Base de datos SQLite
✅ Autenticación JWT

📚 Documentación completa en el README.md
🚀 Instrucciones de instalación incluidas

Saludos,
[Tu nombre]
```

## 🆘 Solución de Problemas

### Error: Git no reconocido
```powershell
# Instalar Git desde: https://git-scm.com/download/win
```

### Error: Permission denied (GitHub)
```powershell
# Usar HTTPS en lugar de SSH
git remote set-url origin https://github.com/TU-USUARIO/repo.git
```

### Error: Archivo muy grande
```powershell
# Verificar que .gitignore esté configurado
# Eliminar del tracking:
git rm -r --cached node_modules
git commit -m "Remove node_modules"
```

### Olvidaste agregar .gitignore
```powershell
# Crear .gitignore
# Luego:
git rm -r --cached .
git add .
git commit -m "Add .gitignore"
git push
```

---

**¡Listo para entregar!** 🎉

Si tienes problemas, consulta la documentación oficial:
- Git: https://git-scm.com/doc
- GitHub: https://docs.github.com
