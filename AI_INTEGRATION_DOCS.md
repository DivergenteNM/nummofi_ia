# Documentación: Integración con IA para Análisis Financiero

## 📋 Descripción General

Esta funcionalidad permite generar reportes mensuales completos en formato JSON para ser analizados por un modelo de Inteligencia Artificial. El objetivo es proporcionar insights personalizados, proyecciones y recomendaciones financieras basadas en los hábitos de gasto del usuario.

## 🎯 Objetivo

Crear un **Asistente Financiero Inteligente** que:
- Analice hábitos financieros mensuales
- Proporcione feedback personalizado
- Proyecte el cumplimiento de metas de ahorro
- Sugiera optimizaciones en el presupuesto

### Ejemplo de Insight de IA:
> 💬 "Este mes tus gastos en entretenimiento aumentaron un 25%. Si reduces ese rubro en un 10%, podrías alcanzar tu meta de ahorro 2 semanas antes."

---

## 🏗️ Arquitectura

### Componentes Creados

1. **MonthlyAIReportModel** (`lib/data/models/monthly_ai_report_model.dart`)
   - Modelo de datos para el reporte mensual
   - Incluye métodos `toJson()` y `toFirestore()`
   - Submodelo: `GoalSummary` para resumen de metas

2. **AIReportService** (`lib/core/services/ai_report_service.dart`)
   - Servicio para generar reportes mensuales
   - Recopila datos de transacciones, presupuestos y metas
   - Calcula métricas y comparaciones
   - Guarda reportes en Firestore

3. **CloseMonthScreen** (`lib/screens/close_month_screen.dart`)
   - Pantalla para cerrar el mes
   - Genera y visualiza el reporte
   - Permite copiar/compartir el JSON

---

## 📊 Estructura del JSON Generado

### JSON Completo de Ejemplo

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

### Campos Incluidos

#### Periodo
- `mes`: Nombre legible del mes y año
- `periodo.month`: Número del mes (1-12)
- `periodo.year`: Año

#### Ingresos
- `ingresos.total`: Suma total de ingresos
- `ingresos.por_categoria`: Desglose por categoría

#### Egresos
- `egresos.total`: Suma total de egresos
- `egresos.por_categoria`: Desglose por categoría

#### Presupuesto (opcional)
- `presupuesto.ingresos`: Presupuesto planificado de ingresos
- `presupuesto.egresos`: Presupuesto planificado de egresos
- `presupuesto.cumplio_presupuesto`: Boolean indicando cumplimiento

#### Metas de Ahorro
- `metas_ahorro.meta_total`: Suma de todas las metas activas
- `metas_ahorro.ahorrado`: Total ahorrado en metas
- `metas_ahorro.porcentaje_cumplimiento`: % de progreso general
- `metas_ahorro.metas_activas`: Array con detalles de cada meta

#### Canales
- `canales`: Object con balance por cada canal (banco/efectivo)

#### Análisis
- `analisis.total_transacciones`: Cantidad de transacciones
- `analisis.promedio_gasto_diario`: Promedio de gasto por día
- `analisis.categoria_mas_gastada`: Categoría con más egresos
- `analisis.porcentaje_ahorro`: (ingresos - egresos) / ingresos * 100
- `analisis.balance_neto`: Diferencia entre ingresos y egresos

#### Comparación Mes Anterior
- `comparacion_mes_anterior.ingresos_anterior`: Ingresos del mes previo
- `comparacion_mes_anterior.egresos_anterior`: Egresos del mes previo
- `comparacion_mes_anterior.variacion_ingresos_porcentaje`: % de cambio
- `comparacion_mes_anterior.variacion_egresos_porcentaje`: % de cambio

#### Metadata
- `metadata.fecha_generacion`: Timestamp ISO 8601
- `metadata.user_id`: ID del usuario

---

## 🚀 Uso

### 1. Acceder a la Funcionalidad

Desde el **Dashboard**, presiona el botón:
```
🔵 Cerrar Mes y Generar Reporte IA
```

### 2. Generar el Reporte

1. Verifica el mes y año actual
2. Presiona **"Generar Reporte de IA"**
3. Espera mientras se procesa (unos segundos)

### 3. Visualizar y Exportar

Una vez generado:
- ✅ Visualiza el resumen del mes
- 📋 Copia el JSON al portapapeles
- 📤 Comparte el JSON (función por implementar)
- 🔄 Genera un nuevo reporte si es necesario

---

## 💾 Almacenamiento

### Firestore Structure

Los reportes se guardan en Firestore para mantener un historial:

```
artifacts/
  └── {appId}/
      └── users/
          └── {userId}/
              └── ai_reports/
                  ├── 2025_10  (Octubre 2025)
                  ├── 2025_09  (Septiembre 2025)
                  └── ...
```

### Consultar Reportes Previos

```dart
final aiReportService = AIReportService(
  appId: 'default-app-id',
  userId: userId,
);

// Obtener un reporte específico
final report = await aiReportService.getReport(10, 2025);

// Stream de todos los reportes
final stream = aiReportService.getReportsStream();
```

---

## 🤖 Integración con IA (✅ IMPLEMENTADO)

### ✅ Backend TypeScript con Gemini AI

Se ha creado un **backend completo en TypeScript + Express** que se conecta con la **API gratuita de Google Gemini**.

**📁 Ubicación:** `backend/`

**🚀 Características:**
- ✅ Integración con Gemini AI (gratuito)
- ✅ Endpoints REST para Flutter
- ✅ Análisis financiero inteligente
- ✅ CORS habilitado
- ✅ TypeScript con tipos definidos
- ✅ Documentación completa

### 📡 Endpoints Disponibles

**Base URL:** `http://localhost:3000`

#### 1. POST /api/analyze
Analiza un reporte financiero completo y retorna insights de IA.

**Request:**
```json
POST http://localhost:3000/api/analyze
Content-Type: application/json

{
  "mes": "Octubre 2025",
  "ingresos": { ... },
  "egresos": { ... },
  "presupuesto": { ... },
  "metas_ahorro": { ... },
  "canales": { ... },
  "analisis": { ... },
  "metadata": { ... }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "resumen_ejecutivo": "En octubre, lograste un excelente balance...",
    "insights": [
      {
        "tipo": "felicitacion",
        "mensaje": "¡Excelente! Tu tasa de ahorro del 52%...",
        "recomendacion": "Mantén este nivel y considera invertir..."
      },
      {
        "tipo": "alerta",
        "categoria": "Entretenimiento",
        "mensaje": "Gastaste COP 400,000 en entretenimiento...",
        "recomendacion": "Reduce en un 15% el próximo mes...",
        "impacto_estimado": "COP 60,000"
      }
    ],
    "proyecciones": [
      {
        "descripcion": "Cumplimiento de meta 'Comprar Laptop'",
        "fecha_estimada": "2025-11-30",
        "confianza": 0.88,
        "detalles": "Basado en tu promedio de ahorro..."
      }
    ],
    "recomendaciones": [
      "Aumenta tu presupuesto de alimentación...",
      "Considera abrir una cuenta de inversión...",
      "Define una nueva meta de ahorro..."
    ],
    "puntuacion_salud_financiera": 82,
    "areas_mejora": [
      "Control de gastos en entretenimiento",
      "Ajuste de presupuesto mensual"
    ],
    "fortalezas": [
      "Excelente tasa de ahorro del 52%",
      "Cumplimiento consistente de metas"
    ]
  },
  "timestamp": "2025-11-04T10:30:00.000Z"
}
```

#### 2. POST /api/prompt
Envía una pregunta simple a Gemini AI.

```json
POST http://localhost:3000/api/prompt
Content-Type: application/json

{
  "prompt": "¿Cómo puedo ahorrar más este mes?",
  "context": "Gasto mucho en entretenimiento"
}
```

#### 3. GET /api/health
Verifica el estado del servidor y Gemini.

```json
GET http://localhost:3000/api/health

{
  "status": "ok",
  "services": {
    "server": "running",
    "gemini": "connected"
  }
}
```

### 📱 Integración desde Flutter

**Ver archivo completo:** `backend/flutter_integration_example.dart`

```dart
import 'backend/flutter_integration_example.dart';

// Crear servicio
final aiService = AIBackendService();

// Analizar reporte
final report = await aiReportService.generateMonthlyReport(10, 2025);
final analysis = await aiService.analyzeReport(report.toJson());

// Usar resultados
final score = analysis['data']['puntuacion_salud_financiera'];
final insights = analysis['data']['insights'] as List;
final recomendaciones = analysis['data']['recomendaciones'] as List;

print('Puntuación: $score/100');
for (var insight in insights) {
  print('💡 ${insight['mensaje']}');
}
```

**URLs según entorno:**
- **Android Emulator:** `http://10.0.2.2:3000/api`
- **iOS Simulator:** `http://localhost:3000/api`
- **Dispositivo físico:** `http://TU_IP_LOCAL:3000/api`

### 🚀 Cómo Iniciar el Backend

**Ver guía completa:** `backend/INICIO_RAPIDO.md`

```bash
# 1. Obtener API Key gratuita
# https://makersuite.google.com/app/apikey

# 2. Configurar .env
cd backend
# Editar .env y agregar: GEMINI_API_KEY=tu_key_aqui

# 3. Instalar dependencias (ya hecho)
npm install

# 4. Iniciar servidor
npm run dev

# Servidor corriendo en http://localhost:3000
```

### 📚 Documentación Completa

- **README principal:** `backend/README.md`
- **Guía de inicio:** `backend/INICIO_RAPIDO.md`
- **Ejemplo Flutter:** `backend/flutter_integration_example.dart`
- **JSON de prueba:** `backend/ejemplo_reporte.json`

### 🎯 Características del Análisis de IA

**Resumen ejecutivo:** Párrafo de 3-4 líneas sobre la situación financiera.

**Insights (4-6):** Observaciones clave con tipos:
- 🎉 `felicitacion`: Aspectos positivos
- ⚠️ `alerta`: Áreas de preocupación
- 💡 `recomendacion`: Sugerencias
- ℹ️ `info`: Información relevante

**Proyecciones (2-3):** Predicciones basadas en datos históricos con nivel de confianza.

**Recomendaciones (3-5):** Acciones específicas y accionables.

**Puntuación de Salud Financiera:** 0-100 puntos.

**Áreas de mejora:** Aspectos a trabajar.

**Fortalezas:** Comportamientos financieros positivos.

### 🎨 Servicios de IA

**Actualmente usando:** Google Gemini 1.5 Flash (GRATIS)

**Límites:**
- ✅ 15 requests/minuto
- ✅ 1M tokens/minuto
- ✅ Sin costo

**Alternativas disponibles:**
- Gemini 1.5 Pro (más potente, gratis con límites)
- OpenAI GPT-4 (de pago, excelente calidad)
- Anthropic Claude (de pago, buen razonamiento)

---

## 🔧 Personalización

### Agregar Más Datos al JSON

Si necesitas más información para la IA, edita:

1. **MonthlyAIReportModel** - Agrega nuevas propiedades
2. **AIReportService.generateMonthlyReport()** - Calcula nuevas métricas
3. **toJson()** - Incluye en el JSON de salida

### Ejemplo: Agregar Predicción de Gastos

```dart
// En MonthlyAIReportModel
final double? prediccionGastoProximoMes;

// En toJson()
'prediccion': {
  'gasto_proximo_mes': prediccionGastoProximoMes,
  'basado_en': 'promedio_ultimos_3_meses',
}
```

---

## 📈 Mejoras Futuras

### Fase 1: Historial y Tendencias
- [ ] Pantalla de historial de reportes
- [ ] Gráficos de evolución mensual
- [ ] Comparación multi-mes (últimos 3, 6, 12 meses)

### Fase 2: Integración IA Real
- [ ] Endpoint backend para llamar a la IA
- [ ] Pantalla para mostrar insights de IA
- [ ] Notificaciones con alertas financieras
- [ ] Chat con el asistente IA

### Fase 3: Predicciones
- [ ] ML para predecir gastos futuros
- [ ] Alertas proactivas antes de exceder presupuesto
- [ ] Sugerencias de metas personalizadas

### Fase 4: Gamificación
- [ ] Logros por cumplir metas
- [ ] Comparación anónima con otros usuarios
- [ ] Desafíos mensuales de ahorro

---

## 🐛 Troubleshooting

### Error: "Usuario no autenticado"
**Solución:** Asegúrate de que Firebase Auth esté inicializado correctamente.

### Error: "No hay transacciones"
**Solución:** El reporte se genera aunque no haya datos, pero será vacío. Agrega transacciones primero.

### El JSON no se copia
**Solución:** Verifica permisos de portapapeles en Android/iOS.

### Firestore permission denied
**Solución:** Actualiza las reglas de Firestore:
```javascript
match /artifacts/{appId}/users/{userId}/ai_reports/{reportId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
```

---

## 📝 Ejemplo de Uso Completo

```dart
// 1. Inicializar el servicio
final aiReportService = AIReportService(
  appId: 'my-app',
  userId: 'user123',
);

// 2. Generar reporte del mes actual
final report = await aiReportService.generateMonthlyReport(
  month: DateTime.now().month,
  year: DateTime.now().year,
);

// 3. Guardar en Firestore
await aiReportService.saveReport(report);

// 4. Convertir a JSON
final jsonMap = report.toJson();
final jsonString = JsonEncoder.withIndent('  ').convert(jsonMap);

// 5. Enviar a API de IA (ejemplo)
final response = await http.post(
  Uri.parse('https://mi-api.com/analyze'),
  headers: {'Content-Type': 'application/json'},
  body: jsonString,
);

// 6. Procesar respuesta de IA
final insights = jsonDecode(response.body);
```

---

## 📞 Contacto y Soporte

Para dudas o sugerencias sobre esta funcionalidad:
- Revisar el código en `lib/core/services/ai_report_service.dart`
- Consultar modelos en `lib/data/models/monthly_ai_report_model.dart`

---

## 🎓 Notas Importantes

### ¿Por qué TypeScript puro en lugar de NestJS?

Para esta integración específica con Gemini AI:
- ✅ **Más simple:** Solo 5 archivos principales vs ~20 en NestJS
- ✅ **Más rápido:** Setup en minutos, no horas
- ✅ **Menos overhead:** No necesitas decoradores ni DI complejo
- ✅ **Mismo resultado:** Endpoints REST funcionales
- ✅ **Fácil de entender:** Código directo y claro

**Cuándo usar NestJS:**
- Proyectos grandes con múltiples módulos
- Equipos grandes que necesitan estructura estricta
- Microservicios complejos
- Necesitas GraphQL, WebSockets, etc.

**Cuándo usar Express puro (como aquí):**
- APIs simples con pocos endpoints
- Proyectos personales o pequeños
- Quieres aprender los fundamentos
- Necesitas velocidad de desarrollo

### Costos y Límites

**Backend (TypeScript):**
- 💰 GRATIS (código open source)
- 💻 Tu propia máquina para desarrollo
- ☁️ Hosting gratuito: Railway, Render, Vercel

**Gemini AI:**
- 💰 GRATIS hasta 15 requests/minuto
- ✅ Suficiente para desarrollo y apps pequeñas
- 📊 ~450 análisis por mes sin costo

**Producción (cuando crezcas):**
- Railway Pro: ~$5/mes
- Gemini Pro: Pay-as-you-go (céntimos por request)

### Seguridad en Producción

**Antes de desplegar:**

1. **Limitar CORS:**
```typescript
app.use(cors({
  origin: 'https://tu-app.com', // Solo tu dominio
  credentials: true
}));
```

2. **Rate limiting:**
```bash
npm install express-rate-limit
```

3. **Validación de entrada:**
```bash
npm install joi
```

4. **Helmet (seguridad headers):**
```bash
npm install helmet
```

### Alternativas de IA

Si quieres probar otras IAs, el código es fácil de adaptar:

**OpenAI GPT-4:**
```typescript
npm install openai
// Cambiar GeminiService por OpenAIService
```

**Anthropic Claude:**
```typescript
npm install @anthropic-ai/sdk
// Similar al servicio de Gemini
```

---

**Última actualización:** 4 de Noviembre de 2025
**Versión:** 2.0
**Estado:** ✅ Backend implementado y listo para integración con Flutter
