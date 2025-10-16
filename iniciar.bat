@echo off
echo ===================================
echo Sistema de Reservas de Citas
echo ===================================
echo.
echo Iniciando Backend...
cd backend
start cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo Iniciando Frontend...
cd ..\frontend
start cmd /k "npm run dev"
echo.
echo ===================================
echo Servidores iniciados!
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Admin: admin@negocio.com / admin123
echo ===================================
pause
