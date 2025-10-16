# Script para iniciar ambos servidores en Windows PowerShell

Write-Host "===================================" -ForegroundColor Green
Write-Host "Sistema de Reservas de Citas" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Green
Write-Host ""

# Iniciar Backend
Write-Host "Iniciando Backend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\larav\OneDrive\Desktop\reservas de citas\backend'; npm run dev"

Start-Sleep -Seconds 3

# Iniciar Frontend
Write-Host "Iniciando Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\larav\OneDrive\Desktop\reservas de citas\frontend'; npm run dev"

Write-Host ""
Write-Host "===================================" -ForegroundColor Green
Write-Host "Servidores iniciados!" -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Admin: admin@negocio.com / admin123" -ForegroundColor Magenta
Write-Host "===================================" -ForegroundColor Green
