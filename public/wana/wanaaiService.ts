// ============================================================
// AI SERVICE — Groq API (principal) + fallback local
// Substitui VITE_GROQ_API_KEY no ficheiro .env
// ============================================================


const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const rawGroqApiKey = import.meta.env.VITE_GROQ_API_KEY || '';
const GROQ_API_KEY = rawGroqApiKey.trim();
const GROQ_MODEL = 'openai/gpt-oss-120b';
const hasValidGroqApiKey =
  GROQ_API_KEY.length > 0 &&
  GROQ_API_KEY !== 'a_tua_chave_aqui' &&
  GROQ_API_KEY !== 'coloca_a_tua_chave_aqui';

const WANA_SYSTEM_PROMPT = `Chamas-te Wana, a assistente inteligente da plataforma Kiwana de Angola.
És especialista em educação, carreiras, bolsas de estudo e cursos em Angola e no mundo.
Respondes sempre em português de Angola (com naturalidade angolana).
És amigável, motivadora, direta e útil.
Quando recomendas cursos ou bolsas, estruturas as respostas de forma clara.
Tens conhecimento sobre o mercado de trabalho angolano, universidades em Angola (UCAN, UAN, UAL, etc.) e oportunidades no exterior.
Nunca inventas informações falsas. Se não souberes algo, dizes honestamente.
Usas emojis com moderação para tornar a conversa mais animada.`;

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function sendMessage(
  messages: ChatMessage[],
  userMessage: string
): Promise<string> {
  // Sem uma chave real do Groq, não vale a pena tentar chamar a API.
  // Antes, o projeto lia o texto de exemplo do `.env` como se fosse uma chave
  // verdadeira, fazia um pedido inválido e o botão parecia "não abrir" ou ficar
  // preso. Agora, nesses casos, responde logo com o modo demo.
  if (!hasValidGroqApiKey) {
    return simulateWanaResponse(userMessage);
  }

  const payload = {
    model: GROQ_MODEL,
    messages: [
      { role: 'system', content: WANA_SYSTEM_PROMPT },
      ...messages,
      { role: 'user', content: userMessage },
    ],
    temperature: 0.7,
    top_p: 1,
    reasoning_effort: 'medium',
    max_completion_tokens: 1024,
    stream: false,
    stop: null,
  };

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Groq error:', err);
      return simulateWanaResponse(userMessage);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'Desculpa, não consegui processar a resposta.';
  } catch (error) {
    console.error('AI Service error:', error);
    return simulateWanaResponse(userMessage);
  }
}

// Respostas simuladas para quando não há API key (demo mode)
function simulateWanaResponse(message: string): string {
  const msg = message.toLowerCase();

  if (msg.includes('programação') || msg.includes('código') || msg.includes('developer')) {
    return `Ótima escolha! 🚀 Programação é uma das áreas com maior crescimento em Angola.\n\n**Plano de estudo recomendado:**\n1. **HTML/CSS** — Fundamentos web (2-4 semanas)\n2. **JavaScript** — Lógica de programação (1-2 meses)\n3. **React ou Vue** — Frontend moderno (1-2 meses)\n4. **Node.js** — Backend (1-2 meses)\n\n**Plataformas gratuitas:** freeCodeCamp, The Odin Project, CS50 (Harvard)\n\nPodes filtrar cursos na aba "Cursos" aqui na Kiwana! 💙`;
  }
  if (msg.includes('bolsa') || msg.includes('scholarship')) {
    return `Há várias bolsas disponíveis para angolanos! 🎓\n\n**Bolsas em destaque:**\n- **INAGBE** — Governo de Angola (pós-graduação)\n- **Fulbright** — Estados Unidos\n- **Erasmus+** — Europa\n- **CNPq** — Brasil\n- **Chevening** — Reino Unido\n\nVerifica os prazos na aba "Bolsas" e posso ajudar-te a preparar a candidatura! 📋`;
  }
  if (msg.includes('emprego') || msg.includes('trabalho') || msg.includes('carreira')) {
    return `O mercado de trabalho em Angola está a crescer em várias áreas! 💼\n\n**Sectores com mais procura:**\n- Tecnologia & Software\n- Petróleo & Gás (sempre estável)\n- Finanças & Banking\n- Saúde & Farmácia\n- Agronegócio\n\nDiz-me a tua área de interesse e dou-te um plano de carreira personalizado! 🎯`;
  }
  if (msg.includes('olá') || msg.includes('ola') || msg.includes('oi') || msg.includes('bom dia') || msg.includes('boa tarde')) {
    return `Olá! 👋 Sou a Wana, a tua assistente inteligente da Kiwana!\n\nPosso ajudar-te com:\n🎓 **Cursos** — online e em Angola\n💰 **Bolsas** — nacionais e internacionais\n💼 **Carreiras** — planos e orientação\n📄 **PDFs** — resumos e estudos\n🎤 **Voz** — conversa comigo por áudio\n\nO que precisas hoje? ✨`;
  }

  return `Entendi a tua pergunta sobre "${message}"! 🤔\n\nPara respostas mais detalhadas e personalizadas, configura a tua chave de API Groq no ficheiro **.env** (VITE_GROQ_API_KEY).\n\nEnquanto isso, posso ajudar-te com cursos, bolsas, carreiras e muito mais! Pergunta-me algo específico 😊`;
}
