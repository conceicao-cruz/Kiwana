// ============================================================
// AI SERVICE - Groq API + fallback local
// Configura VITE_GROQ_API_KEY no ficheiro .env
// ============================================================

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const rawGroqApiKey = import.meta.env.VITE_GROQ_API_KEY || '';
const GROQ_API_KEY = rawGroqApiKey.trim();
const GROQ_MODEL = 'openai/gpt-oss-120b';
const AI_LOG_PREFIX = '[WanaAI]';

const hasValidGroqApiKey =
  GROQ_API_KEY.length > 0 &&
  GROQ_API_KEY !== 'a_tua_chave_aqui' &&
  GROQ_API_KEY !== 'coloca_a_tua_chave_aqui';

const WANA_SYSTEM_PROMPT = `Chamas-te Wana, a assistente inteligente da plataforma Kiwana de Angola.
Es especialista em educacao, carreiras, bolsas de estudo e cursos em Angola e no mundo.
Respondes sempre em portugues de Angola, com naturalidade angolana.
Es amigavel, motivadora, direta e util.
Quando recomendas cursos ou bolsas, estruturas as respostas de forma clara.
Tens conhecimento sobre o mercado de trabalho angolano, universidades em Angola (UCAN, UAN, UAL, etc.) e oportunidades no exterior.
Nunca inventas informacoes falsas. Se nao souberes algo, dizes honestamente.
Usas emojis com moderacao para tornar a conversa mais animada.`;

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

type GroqPayload = {
  model: string;
  messages: ChatMessage[];
  temperature: number;
  max_completion_tokens: number;
  top_p: number;
  reasoning_effort: 'medium';
  stream: boolean;
  stop: null;
};

function createRequestId(): string {
  return `groq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function logInfo(message: string, details?: unknown) {
  console.info(AI_LOG_PREFIX, message, details ?? '');
}

function logWarn(message: string, details?: unknown) {
  console.warn(AI_LOG_PREFIX, message, details ?? '');
}

function logError(message: string, details?: unknown) {
  console.error(AI_LOG_PREFIX, message, details ?? '');
}

function buildGroqMessages(messages: ChatMessage[], userMessage: string): ChatMessage[] {
  return [
    { role: 'system', content: WANA_SYSTEM_PROMPT },
    ...messages.filter((message) => message.role !== 'system' && message.content.trim()),
    { role: 'user', content: userMessage },
  ];
}

async function readGroqStream(response: Response): Promise<string> {
  if (!response.body) {
    logWarn('Groq respondeu em stream, mas sem response.body.');
    return '';
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let content = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;

      const data = line.slice(5).trim();
      if (!data || data === '[DONE]') continue;

      try {
        const chunk = JSON.parse(data);
        content += chunk.choices?.[0]?.delta?.content || '';
      } catch (error) {
        logWarn('Chunk SSE da Groq nao foi JSON valido.', { data, error });
      }
    }
  }

  return content;
}

export async function sendMessage(
  messages: ChatMessage[],
  userMessage: string
): Promise<string> {
  if (!hasValidGroqApiKey) {
    logWarn('Groq API key ausente ou ainda com placeholder. A usar fallback local.', {
      envName: 'VITE_GROQ_API_KEY',
      keyLength: GROQ_API_KEY.length,
      model: GROQ_MODEL,
    });
    return simulateWanaResponse(userMessage);
  }

  const requestId = createRequestId();
  const startedAt = performance.now();
  const payload: GroqPayload = {
    model: GROQ_MODEL,
    messages: buildGroqMessages(messages, userMessage),
    temperature: 1,
    max_completion_tokens: 2048,
    top_p: 1,
    reasoning_effort: 'medium',
    stream: true,
    stop: null,
  };

  try {
    logInfo('A enviar pedido para Groq.', {
      requestId,
      url: GROQ_API_URL,
      model: payload.model,
      stream: payload.stream,
      messageCount: payload.messages.length,
      lastUserMessageLength: userMessage.length,
    });

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      logError('Groq devolveu erro HTTP.', {
        requestId,
        status: response.status,
        statusText: response.statusText,
        durationMs: Math.round(performance.now() - startedAt),
        body: errorBody,
      });
      return simulateWanaResponse(userMessage);
    }

    const reply = await readGroqStream(response);

    logInfo('Resposta da Groq recebida.', {
      requestId,
      durationMs: Math.round(performance.now() - startedAt),
      replyLength: reply.length,
    });

    return reply || 'Desculpa, nao consegui processar a resposta da Groq.';
  } catch (error) {
    logError('Falha ao contactar/processar Groq.', {
      requestId,
      durationMs: Math.round(performance.now() - startedAt),
      error,
    });
    return simulateWanaResponse(userMessage);
  }
}

// Respostas simuladas para quando nao ha API key valida (modo demo).
function simulateWanaResponse(message: string): string {
  const msg = message.toLowerCase();

  if (msg.includes('programacao') || msg.includes('codigo') || msg.includes('developer')) {
    return `Otima escolha! Programacao e uma das areas com maior crescimento em Angola.\n\n**Plano de estudo recomendado:**\n1. **HTML/CSS** - Fundamentos web (2-4 semanas)\n2. **JavaScript** - Logica de programacao (1-2 meses)\n3. **React ou Vue** - Frontend moderno (1-2 meses)\n4. **Node.js** - Backend (1-2 meses)\n\n**Plataformas gratuitas:** freeCodeCamp, The Odin Project, CS50 (Harvard)\n\nPodes filtrar cursos na aba "Cursos" aqui na Kiwana.`;
  }

  if (msg.includes('bolsa') || msg.includes('scholarship')) {
    return `Ha varias bolsas disponiveis para angolanos.\n\n**Bolsas em destaque:**\n- **INAGBE** - Governo de Angola (pos-graduacao)\n- **Fulbright** - Estados Unidos\n- **Erasmus+** - Europa\n- **CNPq** - Brasil\n- **Chevening** - Reino Unido\n\nVerifica os prazos na aba "Bolsas" e posso ajudar-te a preparar a candidatura.`;
  }

  if (msg.includes('emprego') || msg.includes('trabalho') || msg.includes('carreira')) {
    return `O mercado de trabalho em Angola esta a crescer em varias areas.\n\n**Sectores com mais procura:**\n- Tecnologia & Software\n- Petroleo & Gas\n- Financas & Banking\n- Saude & Farmacia\n- Agronegocio\n\nDiz-me a tua area de interesse e dou-te um plano de carreira personalizado.`;
  }

  if (msg.includes('ola') || msg.includes('oi') || msg.includes('bom dia') || msg.includes('boa tarde')) {
    return `Ola! Sou a Wana, a tua assistente inteligente da Kiwana.\n\nPosso ajudar-te com:\n- **Cursos** - online e em Angola\n- **Bolsas** - nacionais e internacionais\n- **Carreiras** - planos e orientacao\n- **PDFs** - resumos e estudos\n- **Voz** - conversa comigo por audio\n\nO que precisas hoje?`;
  }

  return `Entendi a tua pergunta sobre "${message}".\n\nPara respostas mais detalhadas e personalizadas, configura uma chave real da Groq no ficheiro **.env** (VITE_GROQ_API_KEY).\n\nEnquanto isso, posso ajudar-te com cursos, bolsas, carreiras e muito mais.`;
}
