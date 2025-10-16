# 🐛 DEBUGGING - Error 400 al Crear Reserva

## Problema
Error 400 (Bad Request) al intentar crear una reserva.

## Causa Probable
El backend está rechazando los datos debido a validación de campos.

## Solución Aplicada

### 1. Mejorado el manejo de errores en el frontend
- Ahora muestra el mensaje de error específico del backend
- Agregados console.log para debugging
- Muestra qué campo está fallando exactamente

### 2. Enviando datos explícitamente
Cambié de:
```javascript
const reservationData = {
  service_id: parseInt(serviceId),
  ...formData,
  reservation_date: format(selectedDate, 'yyyy-MM-dd'),
  reservation_time: selectedTime,
};
```

A:
```javascript
const reservationData = {
  service_id: parseInt(serviceId),
  client_name: formData.client_name,
  client_email: formData.client_email,
  client_phone: formData.client_phone,
  notes: formData.notes || '',
  reservation_date: format(selectedDate, 'yyyy-MM-dd'),
  reservation_time: selectedTime,
};
```

## 🧪 Cómo Verificar el Error Exacto

1. **Abre la Consola del Navegador** (F12)
2. **Ve a la pestaña Console**
3. **Intenta crear una reserva**
4. **Mira los mensajes:**
   - "Enviando reserva:" - muestra los datos que se envían
   - "Error completo:" - muestra el error completo
   - "Respuesta del servidor:" - muestra qué dice el backend

## 📝 Pasos para Probar

1. Ve a http://localhost:3000/servicios
2. Selecciona "Corte de Cabello"
3. Selecciona una fecha futura (no fin de semana)
4. Selecciona un horario disponible
5. Completa el formulario:
   - Nombre: "Juan Pérez"
   - Email: "juan@ejemplo.com"
   - Teléfono: "555-1234"
   - Notas: (opcional)
6. Clic en "Confirmar Reserva"
7. **Mira la consola** para ver qué error aparece

## 🔍 Posibles Causas del Error 400

1. **Campo vacío** - Algún campo requerido está vacío
2. **Email inválido** - El formato del email no es correcto
3. **Fecha incorrecta** - El formato de fecha no es el esperado
4. **service_id inválido** - El ID del servicio no es un número

## ✅ Qué Revisar en la Consola

Busca un mensaje como:
```
Enviando reserva: {
  service_id: 1,
  client_name: "Juan Pérez",
  client_email: "juan@ejemplo.com",
  client_phone: "555-1234",
  notes: "",
  reservation_date: "2025-10-20",
  reservation_time: "10:00"
}
```

Y luego busca:
```
Respuesta del servidor: {
  errors: [
    { msg: "El nombre es requerido", param: "client_name" }
  ]
}
```

Esto te dirá exactamente qué campo está fallando.

## 🔧 Solución Alternativa

Si el error persiste, puedes probar directamente con el API:

### Usando PowerShell:

```powershell
$body = @{
    service_id = 1
    client_name = "Juan Pérez"
    client_email = "juan@ejemplo.com"
    client_phone = "555-1234"
    notes = "Test"
    reservation_date = "2025-10-20"
    reservation_time = "10:00"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/reservations" -Method POST -Body $body -ContentType "application/json"
```

### Usando curl (si lo tienes instalado):

```bash
curl -X POST http://localhost:5000/api/reservations \
  -H "Content-Type: application/json" \
  -d '{
    "service_id": 1,
    "client_name": "Juan Pérez",
    "client_email": "juan@ejemplo.com",
    "client_phone": "555-1234",
    "notes": "Test",
    "reservation_date": "2025-10-20",
    "reservation_time": "10:00"
  }'
```

Si esto funciona, el problema está en el frontend.
Si esto también falla, el problema está en el backend.

## 📊 Datos de Prueba Válidos

Usa estos datos para probar:

- **Servicio:** Corte de Cabello (ID: 1)
- **Fecha:** 20/10/2025 (lunes)
- **Hora:** 10:00
- **Nombre:** Juan Pérez
- **Email:** juan@ejemplo.com
- **Teléfono:** 555-1234
- **Notas:** Prueba de reserva

---

**Próximo paso:** Intenta crear una reserva y comparte lo que aparece en la consola del navegador.
