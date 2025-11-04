import { Router } from 'express';
import {
  analyzeFinancialReport,
  sendPrompt,
  healthCheck,
  getInfo
} from '../controllers/ai.controller';

const router = Router();

/**
 * Rutas de la API
 */

// Información de la API
router.get('/info', getInfo);

// Health check
router.get('/health', healthCheck);

// Análisis financiero completo
router.post('/analyze', analyzeFinancialReport);

// Prompt simple
router.post('/prompt', sendPrompt);

export default router;
