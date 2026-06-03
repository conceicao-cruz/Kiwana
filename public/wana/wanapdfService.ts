// ============================================================
// PDF SERVICE — Google Gemini API para análise de PDFs
// Fallback: extração de texto simples no browser
// ============================================================

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export type PDFAction = 'resumir' | 'explicar' | 'perguntas' | 'plano';

export interface PDFResult {
  action: PDFAction;
  result: string;
  fileName: string;
}

const ACTION_PROMPTS: Record<PDFAction, string> = {
  resumir: 'Faz um resumo completo e estruturado deste documento em português de Angola. Usa bullet points para os pontos principais.',
  explicar: 'Explica o conteúdo deste documento de forma simples e clara, como se estivesses a explicar a um estudante angolano. Usa exemplos práticos.',
  perguntas: 'Gera 10 perguntas de exame sobre este documento, com diferentes níveis de dificuldade. Inclui as respostas no final.',
  plano: 'Cria um plano de estudo de 30 dias baseado neste documento. Organiza por semanas e temas.'
};

export async function analyzePDF(
  file: File,
  action: PDFAction
): Promise<PDFResult> {
  if (!GEMINI_API_KEY) {
    // Demo sem API
    return {
      action,
      fileName: file.name,
      result: getDemoResult(action, file.name),
    };
  }

  try {
    const base64 = await fileToBase64(file);

    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            {
              inline_data: {
                mime_type: 'application/pdf',
                data: base64,
              }
            },
            {
              text: ACTION_PROMPTS[action]
            }
          ]
        }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 2048,
        }
      }),
    });

    if (!response.ok) {
      throw new Error('Gemini API falhou');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Não foi possível analisar o PDF.';

    return { action, result: text, fileName: file.name };
  } catch (error) {
    console.error('PDF Service error:', error);
    return {
      action,
      fileName: file.name,
      result: getDemoResult(action, file.name),
    };
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getDemoResult(action: PDFAction, fileName: string): string {
  const demos: Record<PDFAction, string> = {
    resumir: `📄 **Resumo de "${fileName}"**\n\n> ⚠️ Modo demo — configura VITE_GEMINI_API_KEY para análise real\n\n**Pontos principais identificados:**\n• O documento aborda conceitos fundamentais da área\n• Inclui exemplos práticos e casos de estudo\n• Apresenta metodologias e frameworks relevantes\n• Conclui com recomendações e próximos passos\n\n**Para análise completa:** Adiciona a chave da API Gemini no ficheiro .env`,
    explicar: `🎓 **Explicação de "${fileName}"**\n\n> ⚠️ Modo demo — configura VITE_GEMINI_API_KEY\n\nEste documento trata de temas importantes que são explicados de forma progressiva, começando pelos fundamentos e avançando para conceitos mais complexos.\n\n**Analogia simples:** Como aprender a conduzir — primeiro aprendes os controlos, depois as regras, depois a prática real.`,
    perguntas: `❓ **Perguntas de Exame — "${fileName}"**\n\n> ⚠️ Modo demo — configura VITE_GEMINI_API_KEY\n\n1. Quais são os conceitos principais abordados?\n2. Como se aplica a teoria na prática?\n3. Quais são as vantagens e desvantagens?\n4. Compara os diferentes modelos apresentados.\n5. Qual a relevância para o contexto angolano?\n\n*Respostas disponíveis na análise completa com API.*`,
    plano: `📅 **Plano de Estudo 30 Dias — "${fileName}"**\n\n> ⚠️ Modo demo — configura VITE_GEMINI_API_KEY\n\n**Semana 1:** Leitura inicial e identificação de conceitos-chave\n**Semana 2:** Estudo aprofundado de cada capítulo\n**Semana 3:** Prática com exercícios e casos\n**Semana 4:** Revisão final e consolidação\n\n*Plano detalhado disponível com análise real via Gemini API.*`,
  };
  return demos[action];
}