# 🤖 Nummofi AI Backend

Backend en **TypeScript puro + Express** para integración de **Google Gemini AI** con tu app de Flutter de finanzas personales.

## 📋 Características

- ✅ **Integración con Gemini AI** (API gratuita de Google)
- ✅ **Análisis financiero inteligente** de reportes mensuales
- ✅ **Endpoints REST** listos para consumir desde Flutter
- ✅ **TypeScript** para seguridad de tipos
- ✅ **CORS habilitado** para desarrollo móvil
- ✅ **Sin framework complejo** - Solo Express y lo necesario

---

## 🚀 Instalación Rápida

### 1. Obtener tu API Key de Gemini (GRATIS)

1. Ve a [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Inicia sesión con tu cuenta de Google
3. Haz clic en **"Create API Key"**
4. Copia la API Key generada

### 2. Instalar Dependencias

```bash
cd backend
npm install
```

### 3. Configurar Variables de Entorno

Edita el archivo `.env` y agrega tu API Key:

```env
PORT=3000
GEMINI_API_KEY=TU_API_KEY_AQUI
GEMINI_MODEL=gemini-1.5-flash
NODE_ENV=development
```

### 4. Ejecutar el Servidor

**Modo desarrollo (con hot reload):**
```bash
npm run dev
```

**Modo producción:**
```bash
npm run build
npm start
```

---

## 📡 Endpoints Disponibles

### Base URL
```
http://localhost:3000
```

### 1. **GET /** - Información general
```bash
curl http://localhost:3000/
```

**Respuesta:**
```json
{
  "message": "🤖 Nummofi AI Backend - Servidor funcionando",
  "version": "1.0.0",
  "status": "active",
  "endpoints": { ... }
}
```

---

### 2. **GET /api/info** - Documentación de endpoints
```bash
curl http://localhost:3000/api/info
```

**Respuesta:**
```json
{
  "name": "Nummofi AI Backend",
  "version": "1.0.0",
  "endpoints": {
    "POST /api/analyze": { ... },
    "POST /api/prompt": { ... }
  }
}
```

---

### 3. **GET /api/health** - Estado del servidor
```bash
curl http://localhost:3000/api/health
```

**Respuesta:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-04T10:30:00.000Z",
  "services": {
    "server": "running",
    "gemini": "connected"
  }
}
```

---

### 4. **POST /api/analyze** - Analizar reporte financiero 🔥

Endpoint principal para analizar un reporte mensual completo.

**Request:**
```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d @reporte.json
```

**Body (JSON):**
```json
{
  "mes": "Octubre 2025",
  "periodo": {
    "month": 10,
    "year": 2025
  },
  "ingresos": {
    "total": 2500000,
    "por_categoria": {
      "Salario": 2200000,
      "Freelance": 300000
    }
  },
  "egresos": {
    "total": 1200000,
    "por_categoria": {
      "Alimentación": 500000,
      "Entretenimiento": 400000,
      "Transporte": 200000,
      "Otros": 100000
    }
  },
  "presupuesto": {
    "ingresos": {
      "Salario": 2200000,
      "Freelance": 300000
    },
    "egresos": {
      "Alimentación": 450000,
      "Entretenimiento": 300000,
      "Transporte": 200000,
      "Otros": 150000
    },
    "cumplio_presupuesto": false
  },
  "metas_ahorro": {
    "meta_total": 700000,
    "ahorrado": 500000,
    "porcentaje_cumplimiento": 71.43,
    "metas_activas": [
      {
        "titulo": "Comprar Laptop",
        "monto_objetivo": 700000,
        "monto_actual": 500000,
        "porcentaje_completado": 71.43,
        "fecha_objetivo": "2025-12-31T00:00:00.000",
        "completada": false,
        "monto_faltante": 200000
      }
    ]
  },
  "canales": {
    "Banco Principal": 1500000,
    "Efectivo": 300000,
    "Ahorros": 500000
  },
  "analisis": {
    "total_transacciones": 45,
    "promedio_gasto_diario": 38710,
    "categoria_mas_gastada": "Alimentación",
    "porcentaje_ahorro": 52.0,
    "balance_neto": 1300000
  },
  "comparacion_mes_anterior": {
    "ingresos_anterior": 2300000,
    "egresos_anterior": 1100000,
    "variacion_ingresos_porcentaje": 8.7,
    "variacion_egresos_porcentaje": 9.09
  },
  "metadata": {
    "fecha_generacion": "2025-10-31T23:59:59.000Z",
    "user_id": "user123456"
  }
}
```

**Respuesta (AIAnalysisResponse):**
```json
{
  "success": true,
  "data": {
    "resumen_ejecutivo": "En octubre, lograste un excelente balance con ingresos de COP 2,500,000 y gastos de COP 1,200,000, generando un ahorro neto de COP 1,300,000 (52%). Sin embargo, tus gastos en entretenimiento superaron el presupuesto planificado.",
    "insights": [
      {
        "tipo": "felicitacion",
        "mensaje": "¡Excelente! Tu tasa de ahorro del 52% está muy por encima del promedio recomendado del 20%.",
        "recomendacion": "Mantén este nivel y considera invertir ese excedente."
      },
      {
        "tipo": "alerta",
        "categoria": "Entretenimiento",
        "mensaje": "Gastaste COP 400,000 en entretenimiento, COP 100,000 más de lo presupuestado.",
        "recomendacion": "Reduce en un 15% el próximo mes para cumplir tu presupuesto.",
        "impacto_estimado": "COP 60,000"
      },
      {
        "tipo": "info",
        "categoria": "Metas",
        "mensaje": "Estás al 71.43% de tu meta de laptop. Te faltan COP 200,000.",
        "recomendacion": "Con tu tasa actual de ahorro, podrías alcanzarla en 1 mes."
      }
    ],
    "proyecciones": [
      {
        "descripcion": "Cumplimiento de meta 'Comprar Laptop'",
        "fecha_estimada": "2025-11-30",
        "confianza": 0.88,
        "detalles": "Basado en tu promedio de ahorro mensual de COP 500,000"
      },
      {
        "descripcion": "Balance financiero a fin de año",
        "confianza": 0.75,
        "detalles": "Si mantienes el ritmo actual, podrías tener COP 3,900,000 ahorrados para diciembre"
      }
    ],
    "recomendaciones": [
      "Aumenta tu presupuesto de alimentación en COP 50,000 ya que lo superaste por poco",
      "Considera abrir una cuenta de inversión para tu excedente mensual",
      "Define una nueva meta de ahorro para después de la laptop"
    ],
    "puntuacion_salud_financiera": 82,
    "areas_mejora": [
      "Control de gastos en entretenimiento",
      "Ajuste de presupuesto mensual"
    ],
    "fortalezas": [
      "Excelente tasa de ahorro del 52%",
      "Cumplimiento consistente de metas",
      "Diversificación de canales financieros"
    ]
  },
  "timestamp": "2025-11-04T10:30:00.000Z"
}
```

---

### 5. **POST /api/prompt** - Enviar pregunta simple

Para preguntas o análisis personalizados.

**Request:**
```bash
curl -X POST http://localhost:3000/api/prompt \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "¿Cuánto debería ahorrar mensualmente para comprar una casa en 5 años?",
    "context": "Tengo ingresos de 3 millones mensuales"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "response": "Para comprar una casa en 5 años necesitas definir...",
    "timestamp": "2025-11-04T10:30:00.000Z"
  }
}
```

---

## 📱 Integración con Flutter

### Ejemplo de servicio HTTP en Flutter

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class AIBackendService {
  static const String baseUrl = 'http://localhost:3000/api';
  // Para Android Emulator: 'http://10.0.2.2:3000/api'
  // Para dispositivo físico: 'http://TU_IP_LOCAL:3000/api'

  /// Analizar reporte financiero
  Future<Map<String, dynamic>> analyzeReport(Map<String, dynamic> report) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/analyze'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode(report),
      );

      if (response.statusCode == 200) {
        return jsonDecode(response.body);
      } else {
        throw Exception('Error: ${response.statusCode}');
      }
    } catch (e) {
      print('Error al analizar reporte: $e');
      rethrow;
    }
  }

  /// Enviar prompt simple
  Future<String> sendPrompt(String prompt, {String? context}) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/prompt'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'prompt': prompt,
          'context': context,
        }),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['data']['response'];
      } else {
        throw Exception('Error: ${response.statusCode}');
      }
    } catch (e) {
      print('Error al enviar prompt: $e');
      rethrow;
    }
  }

  /// Verificar salud del servidor
  Future<bool> checkHealth() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/health'));
      return response.statusCode == 200;
    } catch (e) {
      return false;
    }
  }
}
```

### Uso desde Flutter

```dart
// 1. Analizar reporte
final aiService = AIBackendService();
final report = await aiReportService.generateMonthlyReport(10, 2025);

final analysis = await aiService.analyzeReport(report.toJson());
final insights = analysis['data']['insights'];
final score = analysis['data']['puntuacion_salud_financiera'];

print('Puntuación de salud financiera: $score/100');

// 2. Enviar pregunta personalizada
final response = await aiService.sendPrompt(
  '¿Cómo puedo ahorrar más este mes?',
  context: 'Gasto mucho en comida',
);
print(response);
```

---

## 🔧 Scripts de NPM

| Script | Comando | Descripción |
|--------|---------|-------------|
| `dev` | `npm run dev` | Inicia servidor en modo desarrollo con hot-reload |
| `build` | `npm run build` | Compila TypeScript a JavaScript |
| `start` | `npm start` | Inicia servidor compilado (producción) |

---

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── controllers/
│   │   └── ai.controller.ts      # Lógica de endpoints
│   ├── routes/
│   │   └── api.routes.ts         # Definición de rutas
│   ├── services/
│   │   └── gemini.service.ts     # Integración con Gemini
│   ├── types/
│   │   └── index.ts              # Tipos TypeScript
│   └── index.ts                  # Punto de entrada
├── .env                          # Variables de entorno
├── .env.example                  # Template de .env
├── .gitignore                    # Archivos ignorados
├── package.json                  # Dependencias
├── tsconfig.json                 # Config de TypeScript
└── README.md                     # Esta documentación
```

---

## 🧪 Probar la API

### Con curl (Windows PowerShell)

```powershell
# Health check
curl http://localhost:3000/api/health

# Análisis de reporte
curl -X POST http://localhost:3000/api/analyze `
  -H "Content-Type: application/json" `
  -d "@ejemplo_reporte.json"
```

### Con Postman

1. Importa la colección (crear archivo `Nummofi.postman_collection.json`)
2. Configura la variable `{{baseUrl}}` = `http://localhost:3000`
3. Ejecuta los requests

### Con navegador

Abre: `http://localhost:3000/api/info`

---

## 🌐 Despliegue

### Opción 1: Railway.app (Gratis)

1. Crea cuenta en [Railway](https://railway.app)
2. Conecta tu repositorio GitHub
3. Agrega variables de entorno (GEMINI_API_KEY)
4. Deploy automático

### Opción 2: Render.com (Gratis)

1. Crea cuenta en [Render](https://render.com)
2. New > Web Service
3. Conecta repo y configura:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
4. Agrega variables de entorno

### Opción 3: Vercel (Gratis)

1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel`
3. Sigue las instrucciones

---

## 🔐 Seguridad

### Recomendaciones para producción:

1. **Limitar CORS:**
```typescript
app.use(cors({
  origin: 'https://tu-app-flutter.com',
  methods: ['POST', 'GET']
}));
```

2. **Rate limiting:**
```bash
npm install express-rate-limit
```

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // 100 requests por IP
});

app.use('/api/', limiter);
```

3. **Variables de entorno:** 
   - Nunca commitees el archivo `.env`
   - Usa secretos en tu plataforma de deploy

---

## 🐛 Solución de Problemas

### Error: "GEMINI_API_KEY no está configurada"

**Solución:** Verifica que tu archivo `.env` tenga la API key:
```env
GEMINI_API_KEY=AIzaSy...
```

### Error: "Cannot connect to Gemini"

**Solución:** 
1. Verifica tu conexión a internet
2. Confirma que la API key sea válida
3. Revisa límites de uso gratuito

### Error de CORS desde Flutter

**Solución para desarrollo:**

**Android Emulator:**
```dart
const baseUrl = 'http://10.0.2.2:3000/api';
```

**iOS Simulator:**
```dart
const baseUrl = 'http://localhost:3000/api';
```

**Dispositivo físico:**
```dart
const baseUrl = 'http://192.168.1.X:3000/api'; // Tu IP local
```

---

## 📊 Límites de Gemini API (Gratis)

- **Modelo:** `gemini-1.5-flash`
- **Requests:** 15 RPM (requests por minuto)
- **Tokens:** 1 millón por minuto
- **Costo:** GRATIS

Para límites mayores, considera `gemini-1.5-pro` o planes de pago.

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit: `git commit -m 'Agrega nueva funcionalidad'`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

---

## 📝 Licencia

MIT License - Úsalo libremente en tus proyectos.

---

## 📞 Soporte

- 📧 Email: tu-email@ejemplo.com
- 💬 Issues: [GitHub Issues](https://github.com/tu-usuario/nummofi-backend/issues)
- 📖 Docs: Ver este README

---

## 🎉 ¡Listo para usar!

```bash
cd backend
npm install
npm run dev
```

Abre `http://localhost:3000` y comienza a integrar IA en tu app de Flutter! 🚀
