import { Request, Response } from 'express';
import { GeminiService } from '../services/gemini.service';
import { MonthlyReport, SimplePromptRequest } from '../types';

// Obtener instancia del servicio (se inicializa en index.ts)
let geminiService: GeminiService;

export function setGeminiService(service: GeminiService) {
  geminiService = service;
}

/**
 * POST /api/analyze
 * Analiza un reporte financiero mensual completo
 */
export async function analyzeFinancialReport(req: Request, res: Response) {
  try {
    const report: MonthlyReport = req.body;

    // Validación básica
    if (!report || !report.mes || !report.ingresos || !report.egresos) {
      return res.status(400).json({
        error: 'Reporte inválido',
        message: 'El reporte debe incluir: mes, ingresos y egresos'
      });
    }

    console.log(`📊 Analizando reporte: ${report.mes}`);

    const analysis = await geminiService.analyzeFinancialReport(report);

    return res.status(200).json({
      success: true,
      data: analysis,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error en analyzeFinancialReport:', error);
    return res.status(500).json({
      error: 'Error interno del servidor',
      message: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
}

/**
 * POST /api/prompt
 * Envía un prompt simple a Gemini
 */
export async function sendPrompt(req: Request, res: Response) {
  try {
    const { prompt, context }: SimplePromptRequest = req.body;

    if (!prompt || prompt.trim() === '') {
      return res.status(400).json({
        error: 'Prompt vacío',
        message: 'Debes enviar un prompt válido'
      });
    }

    console.log(`💬 Prompt recibido: "${prompt.substring(0, 50)}..."`);

    const response = await geminiService.sendPrompt(prompt, context);

    return res.status(200).json({
      success: true,
      data: response
    });

  } catch (error) {
    console.error('Error en sendPrompt:', error);
    return res.status(500).json({
      error: 'Error interno del servidor',
      message: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
}

/**
 * GET /api/health
 * Verifica el estado del servidor y la conexión con Gemini
 */
export async function healthCheck(req: Request, res: Response) {
  try {
    const geminiConnected = await geminiService.testConnection();

    return res.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        server: 'running',
        gemini: geminiConnected ? 'connected' : 'disconnected'
      }
    });

  } catch (error) {
    return res.status(503).json({
      status: 'error',
      timestamp: new Date().toISOString(),
      services: {
        server: 'running',
        gemini: 'error'
      },
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
}

/**
 * GET /api/info
 * Información sobre los endpoints disponibles
 */
export function getInfo(req: Request, res: Response) {
  return res.status(200).json({
    name: 'Nummofi AI Backend',
    version: '1.0.0',
    description: 'Backend para integración de Gemini AI con app Flutter de finanzas',
    endpoints: {
      'POST /api/analyze': {
        description: 'Analiza un reporte financiero mensual completo',
        body: 'MonthlyReport (JSON)',
        response: 'AIAnalysisResponse'
      },
      'POST /api/prompt': {
        description: 'Envía un prompt simple a Gemini',
        body: '{ prompt: string, context?: string }',
        response: '{ response: string, timestamp: string }'
      },
      'GET /api/health': {
        description: 'Verifica el estado del servidor',
        response: '{ status, timestamp, services }'
      },
      'GET /api/info': {
        description: 'Información sobre la API'
      }
    },
    documentation: 'Ver README.md para más detalles'
  });
}
