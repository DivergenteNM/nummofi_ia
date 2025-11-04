// Tipos para el reporte financiero mensual
export interface MonthlyReport {
  mes: string;
  periodo: {
    month: number;
    year: number;
  };
  ingresos: {
    total: number;
    por_categoria: Record<string, number>;
  };
  egresos: {
    total: number;
    por_categoria: Record<string, number>;
  };
  presupuesto?: {
    ingresos: Record<string, number>;
    egresos: Record<string, number>;
    cumplio_presupuesto: boolean;
  };
  metas_ahorro?: {
    meta_total: number;
    ahorrado: number;
    porcentaje_cumplimiento: number;
    metas_activas: GoalSummary[];
  };
  canales: Record<string, number>;
  analisis: {
    total_transacciones: number;
    promedio_gasto_diario: number;
    categoria_mas_gastada: string;
    porcentaje_ahorro: number;
    balance_neto: number;
  };
  comparacion_mes_anterior?: {
    ingresos_anterior: number;
    egresos_anterior: number;
    variacion_ingresos_porcentaje: number;
    variacion_egresos_porcentaje: number;
  };
  metadata: {
    fecha_generacion: string;
    user_id: string;
  };
}

export interface GoalSummary {
  titulo: string;
  monto_objetivo: number;
  monto_actual: number;
  porcentaje_completado: number;
  fecha_objetivo?: string;
  completada: boolean;
  monto_faltante: number;
}

// Tipos para la respuesta de la IA
export interface AIInsight {
  tipo: 'alerta' | 'felicitacion' | 'recomendacion' | 'info';
  categoria?: string;
  mensaje: string;
  recomendacion?: string;
  impacto_estimado?: string;
}

export interface AIProjection {
  descripcion: string;
  fecha_estimada?: string;
  confianza: number; // 0 a 1
  detalles?: string;
}

export interface AIAnalysisResponse {
  resumen_ejecutivo: string;
  insights: AIInsight[];
  proyecciones: AIProjection[];
  recomendaciones: string[];
  puntuacion_salud_financiera: number; // 0 a 100
  areas_mejora: string[];
  fortalezas: string[];
}

// Tipo para request de análisis simple
export interface SimplePromptRequest {
  prompt: string;
  context?: string;
}

export interface SimplePromptResponse {
  response: string;
  timestamp: string;
}
