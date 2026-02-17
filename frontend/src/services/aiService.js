import { GoogleGenerativeAI } from '@google/generative-ai';

// Inicializar Gemini AI
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const analyzeWorkflow = async (query, projectData) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    Eres un experto en optimización de procesos de producción y análisis de flujos de trabajo.
    
    DATOS DEL PROYECTO ACTUAL:
    - Máquinas: ${JSON.stringify(projectData.machines || [])}
    - Flujos de trabajo: ${JSON.stringify(projectData.workflows || [])}
    - Layout: ${JSON.stringify(projectData.layout || {})}
    
    PREGUNTA DEL USUARIO: ${query}
    
    Por favor, proporciona:
    1. Un análisis detallado de la situación actual
    2. Recomendaciones específicas para mejorar la eficiencia
    3. Identificación de posibles cuellos de botella
    4. Sugerencias de tiempos y optimización
    
    Responde en formato markdown con secciones claras.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Analizar y estructurar la respuesta
    return {
      message: text,
      analysis: extractAnalysisFromResponse(text, projectData),
    };
  } catch (error) {
    console.error('Error en análisis de IA:', error);
    return {
      message: "Lo siento, tuve un problema al procesar tu solicitud. Por favor, intenta de nuevo.",
      analysis: null,
    };
  }
};

export const generateOptimizationSuggestions = async (projectData) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    Como experto en optimización de producción, analiza este layout y flujo de trabajo:
    
    Máquinas: ${JSON.stringify(projectData.machines)}
    Flujos: ${JSON.stringify(projectData.workflows)}
    
    Genera sugerencias específicas para:
    1. Mejorar el layout (posición de máquinas)
    2. Reducir tiempos de transporte
    3. Optimizar secuencias de producción
    4. Balancear cargas de trabajo
    
    Proporciona métricas estimadas de mejora.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generando sugerencias:', error);
    return null;
  }
};

const extractAnalysisFromResponse = (text, projectData) => {
  // Extraer métricas y datos estructurados de la respuesta
  // Esto es un ejemplo básico - se puede mejorar con regex más complejos
  
  const metrics = [];
  const chartData = [];

  // Buscar patrones de tiempo
  const timeMatches = text.match(/\d+\s*(minutos?|horas?|segundos?)/g);
  if (timeMatches) {
    metrics.push({
      label: 'Tiempo estimado',
      value: timeMatches[0],
    });
  }

  // Buscar eficiencia
  const efficiencyMatch = text.match(/\d+%\s*eficiencia/i);
  if (efficiencyMatch) {
    metrics.push({
      label: 'Eficiencia actual',
      value: efficiencyMatch[0],
    });
  }

  // Crear datos de gráfico de ejemplo
  if (projectData.machines) {
    projectData.machines.forEach((machine, index) => {
      chartData.push({
        name: machine.name || `Máquina ${index + 1}`,
        value: machine.utilization || Math.random() * 100,
      });
    });
  }

  return {
    metrics,
    chartData,
  };
};
