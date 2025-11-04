import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.routes';
import { GeminiService } from './services/gemini.service';
import { setGeminiService } from './controllers/ai.controller';

// Cargar variables de entorno
dotenv.config();

// Configuración
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Validar API Key
if (!GEMINI_API_KEY) {
  console.error('❌ ERROR: GEMINI_API_KEY no está configurada en el archivo .env');
  console.error('📝 Obtén tu API key en: https://makersuite.google.com/app/apikey');
  process.exit(1);
}

// Crear aplicación Express
const app: Application = express();

// Middlewares
app.use(cors({
  origin: '*', // Permitir todas las origins (cambiar en producción)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' })); // Permitir JSONs grandes
app.use(express.urlencoded({ extended: true }));

// Logger middleware (solo en desarrollo)
if (NODE_ENV === 'development') {
  app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// Inicializar Gemini Service
const geminiService = new GeminiService(GEMINI_API_KEY, GEMINI_MODEL);
setGeminiService(geminiService);

// Rutas
app.use('/api', apiRoutes);

// Ruta raíz
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: '🤖 Nummofi AI Backend - Servidor funcionando',
    version: '1.0.0',
    status: 'active',
    endpoints: {
      info: '/api/info',
      health: '/api/health',
      analyze: 'POST /api/analyze',
      prompt: 'POST /api/prompt'
    },
    documentation: 'https://github.com/tu-usuario/nummofi-backend'
  });
});

// Manejo de rutas no encontradas
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    path: req.path,
    method: req.method
  });
});

// Manejo de errores global
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error no manejado:', err);
  res.status(500).json({
    error: 'Error interno del servidor',
    message: NODE_ENV === 'development' ? err.message : 'Algo salió mal'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('');
  console.log('🚀 ========================================');
  console.log(`🤖 Nummofi AI Backend`);
  console.log(`📡 Servidor ejecutándose en puerto ${PORT}`);
  console.log(`🌍 URL: http://localhost:${PORT}`);
  console.log(`🔧 Entorno: ${NODE_ENV}`);
  console.log(`🧠 Modelo: ${GEMINI_MODEL}`);
  console.log('🚀 ========================================');
  console.log('');
  console.log('📋 Endpoints disponibles:');
  console.log(`   GET  http://localhost:${PORT}/api/info`);
  console.log(`   GET  http://localhost:${PORT}/api/health`);
  console.log(`   POST http://localhost:${PORT}/api/analyze`);
  console.log(`   POST http://localhost:${PORT}/api/prompt`);
  console.log('');
});

// Manejo de señales de cierre
process.on('SIGTERM', () => {
  console.log('SIGTERM recibido. Cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\nSIGINT recibido. Cerrando servidor...');
  process.exit(0);
});

export default app;
