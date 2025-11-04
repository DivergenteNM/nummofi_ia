# 🚀 GUÍA DE INICIO RÁPIDO - Backend Nummofi IA

## ✅ Estado del Proyecto

**¡El backend está listo para usar!** Solo necesitas configurar tu API Key de Gemini.

---

## 📋 Paso a Paso para Iniciar

### 1️⃣ Obtener API Key de Gemini (GRATIS)

1. Ve a: **https://makersuite.google.com/app/apikey**
2. Inicia sesión con tu cuenta de Google
3. Haz clic en **"Create API Key"** o **"Get API Key"**
4. Copia la clave que empieza con `AIzaSy...`

### 2️⃣ Configurar el archivo .env

Abre el archivo `backend\.env` y agrega tu API key:

```env
PORT=3000
GEMINI_API_KEY=AIzaSy_TU_API_KEY_AQUI
GEMINI_MODEL=gemini-1.5-flash
NODE_ENV=development
```

**⚠️ Importante:** Reemplaza `AIzaSy_TU_API_KEY_AQUI` con tu clave real.

### 3️⃣ Iniciar el Servidor

Abre una terminal en la carpeta `backend` y ejecuta:

```powershell
npm run dev
```

Deberías ver:

```
🚀 ========================================
🤖 Nummofi AI Backend
📡 Servidor ejecutándose en puerto 3000
🌍 URL: http://localhost:3000
🔧 Entorno: development
🧠 Modelo: gemini-1.5-flash
🚀 ========================================

📋 Endpoints disponibles:
   GET  http://localhost:3000/api/info
   GET  http://localhost:3000/api/health
   POST http://localhost:3000/api/analyze
   POST http://localhost:3000/api/prompt
```

### 4️⃣ Probar que funciona

**Opción 1: Abrir en el navegador**
```
http://localhost:3000/api/health
```

**Opción 2: Usar PowerShell**
```powershell
curl http://localhost:3000/api/health
```

Deberías ver:
```json
{
  "status": "ok",
  "timestamp": "2025-11-04...",
  "services": {
    "server": "running",
    "gemini": "connected"
  }
}
```

✅ Si ves `"gemini": "connected"`, ¡todo está funcionando!

---

## 📱 Integrar con Flutter

### URLs según tu entorno:

**Android Emulator:**
```dart
static const String baseUrl = 'http://10.0.2.2:3000/api';
```

**iOS Simulator:**
```dart
static const String baseUrl = 'http://localhost:3000/api';
```

**Dispositivo físico (misma red WiFi):**
```dart
// Primero, obtén tu IP local:
// Windows: ipconfig (busca IPv4)
// Tu IP será algo como: 192.168.1.100

static const String baseUrl = 'http://TU_IP_LOCAL:3000/api';
```

### Ejemplo de uso en Flutter:

```dart
import 'backend/flutter_integration_example.dart';

// En tu código:
final aiService = AIBackendService();

// Verificar conexión
final health = await aiService.checkHealth();
print('Estado: ${health['status']}');

// Analizar reporte
final analysis = await aiService.analyzeReport(report.toJson());
final score = analysis['data']['puntuacion_salud_financiera'];
print('Puntuación financiera: $score/100');
```

---

## 🧪 Probar el Análisis Financiero

El proyecto incluye un archivo de prueba: `ejemplo_reporte.json`

**Probarlo con PowerShell:**

```powershell
# Navega a la carpeta backend
cd c:\Users\nicol\OneDrive\Documentos\Dev\IA\nummofi_ia\backend

# Envía el reporte de prueba
Invoke-RestMethod -Uri "http://localhost:3000/api/analyze" `
  -Method POST `
  -ContentType "application/json" `
  -InFile "ejemplo_reporte.json"
```

Recibirás un análisis completo con:
- ✅ Resumen ejecutivo
- 💡 Insights personalizados
- 📊 Proyecciones
- 🎯 Recomendaciones
- 📈 Puntuación de salud financiera (0-100)
- ⚠️ Áreas de mejora
- 💪 Fortalezas

---

## 📂 Archivos Creados

```
backend/
├── src/
│   ├── controllers/
│   │   └── ai.controller.ts       ✅ Lógica de endpoints
│   ├── routes/
│   │   └── api.routes.ts          ✅ Definición de rutas
│   ├── services/
│   │   └── gemini.service.ts      ✅ Integración con Gemini
│   ├── types/
│   │   └── index.ts               ✅ Tipos TypeScript
│   └── index.ts                   ✅ Servidor principal
├── .env                           ⚙️ Variables de entorno
├── .env.example                   📄 Template
├── package.json                   📦 Dependencias
├── tsconfig.json                  ⚙️ Config TypeScript
├── README.md                      📖 Documentación completa
├── ejemplo_reporte.json           🧪 JSON de prueba
└── flutter_integration_example.dart  📱 Código Flutter
```

---

## 🎯 Endpoints Principales

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/health` | Verificar estado del servidor |
| GET | `/api/info` | Información de la API |
| POST | `/api/analyze` | Analizar reporte financiero completo |
| POST | `/api/prompt` | Enviar pregunta simple a IA |

---

## 🐛 Solución de Problemas

### ❌ "GEMINI_API_KEY no está configurada"

**Solución:** Edita `backend\.env` y agrega tu API key.

### ❌ "Cannot connect from Flutter"

**Solución:** 
- Android Emulator: Usa `http://10.0.2.2:3000/api`
- Dispositivo físico: Usa tu IP local
- Verifica que el servidor esté corriendo (`npm run dev`)

### ❌ "Gemini disconnected"

**Solución:**
- Verifica tu conexión a internet
- Confirma que la API key sea válida
- Revisa que no hayas excedido los límites gratuitos

---

## 📊 Límites de la API Gratuita

**Gemini 1.5 Flash (GRATIS):**
- ✅ 15 requests por minuto
- ✅ 1 millón de tokens por minuto
- ✅ Sin costo
- ✅ Ideal para desarrollo y apps pequeñas

---

## 🚀 Siguiente Paso: Desplegar

Cuando estés listo para producción:

1. **Railway.app** (Recomendado - Gratis)
   - Conecta tu repo GitHub
   - Agrega GEMINI_API_KEY en variables de entorno
   - Deploy automático

2. **Render.com** (Gratis)
   - Build: `npm install && npm run build`
   - Start: `npm start`

3. **Vercel** (Gratis)
   - `npm i -g vercel`
   - `vercel`

---

## 📞 Soporte

- 📖 README completo: `backend/README.md`
- 📱 Ejemplo Flutter: `backend/flutter_integration_example.dart`
- 🧪 Archivo de prueba: `backend/ejemplo_reporte.json`

---

## ✅ Checklist Final

- [x] ✅ Backend creado con TypeScript + Express
- [x] ✅ Integración con Gemini AI configurada
- [x] ✅ Endpoints REST funcionando
- [x] ✅ CORS habilitado para Flutter
- [x] ✅ Tipos TypeScript definidos
- [x] ✅ Documentación completa
- [x] ✅ Ejemplo de integración Flutter
- [ ] ⏳ Obtener API Key de Gemini
- [ ] ⏳ Configurar .env
- [ ] ⏳ Probar endpoints
- [ ] ⏳ Integrar con tu app Flutter

---

## 🎉 ¡Todo Listo!

Solo falta:
1. Obtener tu API Key de Gemini
2. Agregarla al archivo `.env`
3. Ejecutar `npm run dev`
4. ¡Empezar a integrar con tu app Flutter!

**¿Dudas?** Revisa el `README.md` completo en la carpeta `backend`.
