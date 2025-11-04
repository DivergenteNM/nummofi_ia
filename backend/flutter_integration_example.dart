import 'dart:convert';
import 'package:http/http.dart' as http;

/// Servicio para comunicarse con el backend de IA
/// 
/// Maneja todas las peticiones HTTP hacia el servidor TypeScript con Gemini AI
class AIBackendService {
  // Configuración de URLs según el entorno
  
  // Para desarrollo local (ejecutando servidor en tu PC)
  static const String _localhostUrl = 'http://localhost:3000/api';
  
  // Para Android Emulator (el emulador ve localhost como 10.0.2.2)
  static const String _androidEmulatorUrl = 'http://10.0.2.2:3000/api';
  
  // Para dispositivo físico conectado a la misma red
  // Reemplaza 192.168.1.X con la IP local de tu PC
  static const String _physicalDeviceUrl = 'http://192.168.1.100:3000/api';
  
  // URL en producción (cuando despliegues tu backend)
  static const String _productionUrl = 'https://tu-backend.railway.app/api';

  // URL activa (cambiar según tu caso)
  static const String baseUrl = _androidEmulatorUrl; // Cambia según necesites

  /// Analiza un reporte financiero mensual completo
  /// 
  /// Envía el JSON del reporte al backend y recibe análisis con insights de IA
  /// 
  /// Retorna un Map con la respuesta completa del servidor
  Future<Map<String, dynamic>> analyzeReport(Map<String, dynamic> report) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/analyze'),
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonEncode(report),
      ).timeout(
        const Duration(seconds: 30),
        onTimeout: () {
          throw Exception('Timeout: El servidor tardó demasiado en responder');
        },
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data;
      } else if (response.statusCode == 400) {
        final error = jsonDecode(response.body);
        throw Exception('Error de validación: ${error['message']}');
      } else if (response.statusCode == 500) {
        throw Exception('Error del servidor. Intenta nuevamente.');
      } else {
        throw Exception('Error HTTP: ${response.statusCode}');
      }
    } catch (e) {
      print('❌ Error al analizar reporte: $e');
      rethrow;
    }
  }

  /// Envía un prompt simple a Gemini AI
  /// 
  /// Útil para preguntas personalizadas del usuario
  /// 
  /// [prompt] - La pregunta o solicitud del usuario
  /// [context] - Contexto adicional opcional para mejorar la respuesta
  Future<String> sendPrompt(String prompt, {String? context}) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/prompt'),
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonEncode({
          'prompt': prompt,
          'context': context,
        }),
      ).timeout(
        const Duration(seconds: 20),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['data']['response'] as String;
      } else {
        throw Exception('Error al enviar prompt: ${response.statusCode}');
      }
    } catch (e) {
      print('❌ Error al enviar prompt: $e');
      rethrow;
    }
  }

  /// Verifica si el servidor está funcionando correctamente
  /// 
  /// Útil para mostrar estado de conexión en la UI
  Future<Map<String, dynamic>> checkHealth() async {
    try {
      final response = await http.get(
        Uri.parse('$baseUrl/health'),
      ).timeout(
        const Duration(seconds: 5),
      );

      if (response.statusCode == 200) {
        return jsonDecode(response.body);
      } else {
        throw Exception('Servidor no responde correctamente');
      }
    } catch (e) {
      print('⚠️ No se pudo conectar con el servidor: $e');
      return {
        'status': 'error',
        'services': {
          'server': 'disconnected',
          'gemini': 'unknown',
        }
      };
    }
  }

  /// Obtiene información sobre los endpoints disponibles
  Future<Map<String, dynamic>> getServerInfo() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/info'));
      
      if (response.statusCode == 200) {
        return jsonDecode(response.body);
      } else {
        throw Exception('No se pudo obtener información del servidor');
      }
    } catch (e) {
      print('❌ Error al obtener info: $e');
      rethrow;
    }
  }
}

// ============================================================
// EJEMPLO DE USO EN TU APP FLUTTER
// ============================================================

/*

// 1. Verificar conexión del servidor
final aiService = AIBackendService();

try {
  final health = await aiService.checkHealth();
  
  if (health['status'] == 'ok') {
    print('✅ Servidor conectado');
    print('Gemini: ${health['services']['gemini']}');
  }
} catch (e) {
  print('⚠️ Servidor offline: $e');
}

// 2. Analizar reporte mensual
try {
  // Obtener el reporte desde tu AIReportService
  final aiReportService = AIReportService(
    appId: 'default-app-id',
    userId: userId,
  );
  
  final report = await aiReportService.generateMonthlyReport(
    month: DateTime.now().month,
    year: DateTime.now().year,
  );

  // Enviar al backend para análisis con IA
  final analysisResponse = await aiService.analyzeReport(report.toJson());
  
  // Extraer datos de la respuesta
  final analysis = analysisResponse['data'];
  
  final resumen = analysis['resumen_ejecutivo'];
  final score = analysis['puntuacion_salud_financiera'];
  final insights = analysis['insights'] as List;
  final recomendaciones = analysis['recomendaciones'] as List;
  
  print('📊 Puntuación: $score/100');
  print('📝 Resumen: $resumen');
  
  // Mostrar insights
  for (var insight in insights) {
    print('💡 ${insight['tipo']}: ${insight['mensaje']}');
  }
  
  // Mostrar recomendaciones
  for (var rec in recomendaciones) {
    print('✅ $rec');
  }
  
} catch (e) {
  print('Error al analizar: $e');
  // Mostrar mensaje de error al usuario
}

// 3. Enviar pregunta personalizada
try {
  final pregunta = '¿Cómo puedo ahorrar más dinero este mes?';
  final contexto = 'Mis gastos principales son alimentación y entretenimiento';
  
  final respuesta = await aiService.sendPrompt(
    pregunta,
    context: contexto,
  );
  
  print('🤖 IA: $respuesta');
  
} catch (e) {
  print('Error: $e');
}

*/
