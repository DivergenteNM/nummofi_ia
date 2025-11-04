import { GoogleGenerativeAI } from '@google/generative-ai';
import { MonthlyReport, AIAnalysisResponse, SimplePromptResponse } from '../types';

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private modelName: string;

  constructor(apiKey: string, modelName: string = 'gemini-1.5-flash') {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.modelName = modelName;
  }

  /**
   * Analiza un reporte financiero mensual y genera insights
   */
  async analyzeFinancialReport(report: MonthlyReport): Promise<AIAnalysisResponse> {
    const model = this.genAI.getGenerativeModel({ model: this.modelName });

    const prompt = this.buildFinancialAnalysisPrompt(report);

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parsear la respuesta JSON de Gemini
      const analysis = this.parseAIResponse(text);
      return analysis;
    } catch (error) {
      console.error('Error al analizar reporte con Gemini:', error);
      throw new Error('Error al procesar el análisis financiero');
    }
  }

  /**
   * Envía un prompt simple a Gemini y retorna la respuesta
   */
  async sendPrompt(prompt: string, context?: string): Promise<SimplePromptResponse> {
    const model = this.genAI.getGenerativeModel({ model: this.modelName });

    const fullPrompt = context 
      ? `Contexto: ${context}\n\nPregunta: ${prompt}`
      : prompt;

    try {
      const result = await model.generateContent(fullPrompt);
      const response = await result.response;
      const text = response.text();

      return {
        response: text,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error al enviar prompt a Gemini:', error);
      throw new Error('Error al comunicarse con Gemini AI');
    }
  }

  /**
   * Genera un chat conversacional (mantiene historial)
   */
  async startChat(history: Array<{ role: string; parts: string }> = []) {
    const model = this.genAI.getGenerativeModel({ model: this.modelName });
    
    // Convertir historial al formato de Gemini
    const geminiHistory = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.parts }]
    }));

    const chat = model.startChat({
      history: geminiHistory,
      generationConfig: {
        maxOutputTokens: 2000,
      },
    });

    return chat;
  }

  /**
   * Construye el prompt para análisis financiero
   */
  private buildFinancialAnalysisPrompt(report: MonthlyReport): string {
    return `
Eres un asesor financiero personal experto especializado en finanzas personales.

Analiza el siguiente reporte financiero mensual en formato JSON y proporciona un análisis completo.

REPORTE FINANCIERO:
${JSON.stringify(report, null, 2)}

Tu análisis debe incluir:

1. **resumen_ejecutivo**: Un párrafo de 3-4 líneas resumiendo la situación financiera del mes.

2. **insights**: Array de 4-6 insights clave (objetos JSON) sobre los hábitos de gasto. Cada insight debe tener:
   - tipo: "alerta" | "felicitacion" | "recomendacion" | "info"
   - categoria: nombre de la categoría (opcional)
   - mensaje: descripción del insight
   - recomendacion: acción específica a tomar (opcional)
   - impacto_estimado: cuánto dinero se ahorraría/ganaría (opcional)

3. **proyecciones**: Array de 2-3 proyecciones realistas (objetos JSON):
   - descripcion: qué se proyecta
   - fecha_estimada: cuándo se cumpliría (formato ISO, opcional)
   - confianza: número entre 0 y 1
   - detalles: información adicional (opcional)

4. **recomendaciones**: Array de 3-5 recomendaciones específicas y accionables (strings).

5. **puntuacion_salud_financiera**: Número del 0 al 100 representando la salud financiera general.

6. **areas_mejora**: Array de 2-4 áreas donde se puede mejorar (strings).

7. **fortalezas**: Array de 2-3 aspectos positivos del comportamiento financiero (strings).

**IMPORTANTE**: 
- Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional antes o después.
- Usa el formato exacto que se especificó arriba.
- Todos los mensajes deben ser en español colombiano, con COP como moneda.
- Sé específico con números y porcentajes del reporte.
- Sé motivador pero realista.

Ejemplo de formato de respuesta:
{
  "resumen_ejecutivo": "...",
  "insights": [
    {
      "tipo": "alerta",
      "categoria": "Entretenimiento",
      "mensaje": "...",
      "recomendacion": "...",
      "impacto_estimado": "COP 50,000"
    }
  ],
  "proyecciones": [
    {
      "descripcion": "...",
      "fecha_estimada": "2025-12-15",
      "confianza": 0.85,
      "detalles": "..."
    }
  ],
  "recomendaciones": ["...", "..."],
  "puntuacion_salud_financiera": 75,
  "areas_mejora": ["...", "..."],
  "fortalezas": ["...", "..."]
}
`;
  }

  /**
   * Parsea la respuesta de texto de Gemini a JSON
   */
  private parseAIResponse(text: string): AIAnalysisResponse {
    try {
      // Limpiar el texto de posibles markdown code blocks
      let cleanText = text.trim();
      
      // Remover ```json y ``` si existen
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (cleanText.startsWith('```')) {
        cleanText = cleanText.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }

      const parsed = JSON.parse(cleanText);
      
      // Validar que tenga las propiedades requeridas
      if (!parsed.resumen_ejecutivo || !parsed.insights || !parsed.recomendaciones) {
        throw new Error('Respuesta de IA incompleta');
      }

      return parsed as AIAnalysisResponse;
    } catch (error) {
      console.error('Error al parsear respuesta de IA:', error);
      console.error('Texto recibido:', text);
      
      // Retornar una respuesta por defecto en caso de error
      return {
        resumen_ejecutivo: 'No se pudo generar el análisis completo. Por favor intenta nuevamente.',
        insights: [{
          tipo: 'info',
          mensaje: 'El análisis no pudo completarse correctamente.',
        }],
        proyecciones: [],
        recomendaciones: ['Revisa tus gastos e ingresos del mes.'],
        puntuacion_salud_financiera: 50,
        areas_mejora: ['Datos insuficientes para análisis'],
        fortalezas: ['Continúa registrando tus transacciones']
      };
    }
  }

  /**
   * Verifica la conexión con Gemini AI
   */
  async testConnection(): Promise<boolean> {
    try {
      const model = this.genAI.getGenerativeModel({ model: this.modelName });
      const result = await model.generateContent('Responde solo con: OK');
      const response = await result.response;
      const text = response.text();
      
      return text.trim().toLowerCase().includes('ok');
    } catch (error) {
      console.error('Error al probar conexión con Gemini:', error);
      return false;
    }
  }
}
