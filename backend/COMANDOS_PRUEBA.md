# 🧪 Comandos de Prueba - Nummofi AI Backend

Este archivo contiene comandos listos para copiar y pegar en PowerShell para probar tu backend.

## 📋 Pre-requisitos

1. El servidor debe estar corriendo: `npm run dev`
2. Puerto: `3000` (o el que configuraste en `.env`)

---

## ✅ 1. Verificar Estado del Servidor

```powershell
# Health check
curl http://localhost:3000/api/health

# Info de la API
curl http://localhost:3000/api/info

# Raíz
curl http://localhost:3000/
```

---

## 💬 2. Enviar Prompt Simple

```powershell
# Pregunta básica
Invoke-RestMethod -Uri "http://localhost:3000/api/prompt" `
  -Method POST `
  -ContentType "application/json" `
  -Body (@{
    prompt = "¿Cuál es la mejor forma de ahorrar dinero?"
  } | ConvertTo-Json)

# Pregunta con contexto
Invoke-RestMethod -Uri "http://localhost:3000/api/prompt" `
  -Method POST `
  -ContentType "application/json" `
  -Body (@{
    prompt = "¿Cómo puedo reducir mis gastos?"
    context = "Gasto 400,000 COP en entretenimiento mensual"
  } | ConvertTo-Json)
```

---

## 📊 3. Analizar Reporte Financiero Completo

### Usando el archivo de ejemplo:

```powershell
# Navega a la carpeta backend
Set-Location "c:\Users\nicol\OneDrive\Documentos\Dev\IA\nummofi_ia\backend"

# Envía el reporte de ejemplo
$response = Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -InFile "ejemplo_reporte.json"

# Mostrar resultado
$response | ConvertTo-Json -Depth 10

# Extraer solo el resumen
$response.data.resumen_ejecutivo

# Extraer puntuación
$response.data.puntuacion_salud_financiera

# Mostrar insights
$response.data.insights | ForEach-Object {
  Write-Host "$($_.tipo): $($_.mensaje)" -ForegroundColor Cyan
}

# Mostrar recomendaciones
$response.data.recomendaciones | ForEach-Object {
  Write-Host "✅ $_" -ForegroundColor Green
}
```

### Enviando JSON directo:

```powershell
$reporteJson = @"
{
  "mes": "Noviembre 2025",
  "periodo": {
    "month": 11,
    "year": 2025
  },
  "ingresos": {
    "total": 3000000,
    "por_categoria": {
      "Salario": 3000000
    }
  },
  "egresos": {
    "total": 1500000,
    "por_categoria": {
      "Alimentación": 600000,
      "Vivienda": 700000,
      "Transporte": 200000
    }
  },
  "canales": {
    "Banco": 2000000,
    "Efectivo": 500000
  },
  "analisis": {
    "total_transacciones": 30,
    "promedio_gasto_diario": 50000,
    "categoria_mas_gastada": "Vivienda",
    "porcentaje_ahorro": 50.0,
    "balance_neto": 1500000
  },
  "metadata": {
    "fecha_generacion": "2025-11-04T00:00:00.000Z",
    "user_id": "test_user"
  }
}
"@

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -Body $reporteJson

Write-Host "Puntuación: $($response.data.puntuacion_salud_financiera)/100" -ForegroundColor Yellow
```

---

## 🔄 4. Pruebas de Carga (Opcionales)

### Múltiples requests:

```powershell
# 10 health checks rápidos
1..10 | ForEach-Object {
  Write-Host "Request $_" -ForegroundColor Gray
  curl http://localhost:3000/api/health
}

# Medir tiempo de respuesta
Measure-Command {
  Invoke-RestMethod -Uri "http://localhost:3000/api/health"
}
```

---

## 🌐 5. Desde un Dispositivo Externo

**Si quieres probar desde tu celular o tablet en la misma red WiFi:**

1. Obtén tu IP local (PowerShell):
```powershell
ipconfig | Select-String "IPv4"
# Busca algo como: 192.168.1.100
```

2. En tu navegador móvil o Postman:
```
http://TU_IP:3000/api/health
http://TU_IP:3000/api/info
```

3. Desde Flutter (cambia la URL en `flutter_integration_example.dart`):
```dart
static const String baseUrl = 'http://TU_IP:3000/api';
```

---

## 🐛 6. Debug - Ver Logs del Servidor

El servidor imprime logs automáticamente cuando recibe requests.

Busca en la terminal donde ejecutaste `npm run dev`:

```
GET /api/health
📊 Analizando reporte: Octubre 2025
💬 Prompt recibido: "¿Cómo puedo ahorrar más?"
```

---

## 📦 7. Guardar Respuestas en Archivo

```powershell
# Guardar análisis completo en JSON
Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -InFile "ejemplo_reporte.json" `
  | ConvertTo-Json -Depth 10 `
  | Out-File "analisis_resultado.json"

Write-Host "✅ Resultado guardado en analisis_resultado.json" -ForegroundColor Green
```

---

## 🎯 8. Casos de Uso Reales

### A. Usuario gasta mucho en una categoría:

```powershell
$reporte = @{
  mes = "Octubre 2025"
  periodo = @{ month = 10; year = 2025 }
  ingresos = @{
    total = 2500000
    por_categoria = @{ Salario = 2500000 }
  }
  egresos = @{
    total = 2000000
    por_categoria = @{
      Entretenimiento = 1200000  # ⚠️ Muy alto!
      Alimentación = 500000
      Transporte = 300000
    }
  }
  canales = @{ Banco = 1000000 }
  analisis = @{
    total_transacciones = 25
    promedio_gasto_diario = 66666
    categoria_mas_gastada = "Entretenimiento"
    porcentaje_ahorro = 20.0
    balance_neto = 500000
  }
  metadata = @{
    fecha_generacion = (Get-Date).ToString("o")
    user_id = "test_user"
  }
} | ConvertTo-Json -Depth 10

Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -Body $reporte
```

### B. Usuario ahorra mucho (felicitación):

```powershell
$reporte = @{
  mes = "Octubre 2025"
  periodo = @{ month = 10; year = 2025 }
  ingresos = @{
    total = 3000000
    por_categoria = @{ Salario = 3000000 }
  }
  egresos = @{
    total = 900000  # Solo 30% de gastos
    por_categoria = @{
      Alimentación = 400000
      Transporte = 300000
      Servicios = 200000
    }
  }
  canales = @{ Banco = 3000000 }
  analisis = @{
    total_transacciones = 20
    promedio_gasto_diario = 30000
    categoria_mas_gastada = "Alimentación"
    porcentaje_ahorro = 70.0  # ⭐ Excelente!
    balance_neto = 2100000
  }
  metadata = @{
    fecha_generacion = (Get-Date).ToString("o")
    user_id = "test_user"
  }
} | ConvertTo-Json -Depth 10

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -Body $reporte

Write-Host "`n🎉 RESULTADO:" -ForegroundColor Green
Write-Host $response.data.resumen_ejecutivo
Write-Host "`n📊 Puntuación: $($response.data.puntuacion_salud_financiera)/100"
```

---

## 🔥 9. Script Completo de Test

**Guarda esto en un archivo `test.ps1` y ejecútalo:**

```powershell
# test.ps1
Write-Host "🧪 Iniciando pruebas del backend..." -ForegroundColor Cyan

# 1. Health check
Write-Host "`n1️⃣ Health Check..." -ForegroundColor Yellow
$health = Invoke-RestMethod http://localhost:3000/api/health
if ($health.status -eq "ok") {
  Write-Host "✅ Servidor OK" -ForegroundColor Green
  Write-Host "✅ Gemini: $($health.services.gemini)" -ForegroundColor Green
} else {
  Write-Host "❌ Servidor con problemas" -ForegroundColor Red
  exit
}

# 2. Prompt simple
Write-Host "`n2️⃣ Probando prompt simple..." -ForegroundColor Yellow
$prompt = @{
  prompt = "Dame un consejo financiero en una línea"
} | ConvertTo-Json

$respuesta = Invoke-RestMethod -Uri "http://localhost:3000/api/prompt" `
  -Method POST -ContentType "application/json" -Body $prompt

Write-Host "🤖 IA dice: $($respuesta.data.response)"

# 3. Análisis de reporte
Write-Host "`n3️⃣ Analizando reporte financiero..." -ForegroundColor Yellow
$analisis = Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST -ContentType "application/json" `
  -InFile "ejemplo_reporte.json"

Write-Host "📊 Puntuación: $($analisis.data.puntuacion_salud_financiera)/100" -ForegroundColor Cyan
Write-Host "💡 Insights encontrados: $($analisis.data.insights.Count)"
Write-Host "✅ Recomendaciones: $($analisis.data.recomendaciones.Count)"

Write-Host "`n✅ TODAS LAS PRUEBAS PASARON" -ForegroundColor Green
```

**Ejecutar:**
```powershell
cd c:\Users\nicol\OneDrive\Documentos\Dev\IA\nummofi_ia\backend
.\test.ps1
```

---

## 📝 Notas Importantes

- Todos estos comandos asumen que el servidor está en `localhost:3000`
- Si usas otro puerto, cambia `3000` por tu puerto
- Para Android Emulator, usa `10.0.2.2` en lugar de `localhost`
- Los comandos con `-InFile` requieren que estés en la carpeta `backend`

---

## 🎓 Tips

1. **Ver JSON formateado:**
```powershell
$response | ConvertTo-Json -Depth 10
```

2. **Guardar en archivo:**
```powershell
$response | ConvertTo-Json -Depth 10 | Out-File "resultado.json"
```

3. **Medir tiempo:**
```powershell
Measure-Command { Invoke-RestMethod http://localhost:3000/api/health }
```

4. **Múltiples requests:**
```powershell
1..5 | ForEach-Object { Invoke-RestMethod http://localhost:3000/api/health }
```

---

¡Copia estos comandos y prueba tu backend! 🚀
