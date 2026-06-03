// ============================================================
// VOICE SERVICE — Browser Speech API (grátis, nativo)
// + ElevenLabs para TTS premium (opcional via .env)
// ============================================================

const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY || '';
const ELEVENLABS_VOICE_ID = import.meta.env.VITE_ELEVENLABS_VOICE_ID || 'EXAVITQu4vr4xnSDxMaL'; // Sarah

// ── Speech to Text ──────────────────────────────────────────
let recognition: SpeechRecognition | null = null;

export function startListening(
  onResult: (text: string) => void,
  onError?: (error: string) => void
): () => void {
  const SpeechRecognitionClass =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognitionClass) {
    onError?.('O teu browser não suporta reconhecimento de voz. Usa o Chrome!');
    return () => {};
  }

  recognition = new SpeechRecognitionClass();
  recognition.lang = 'pt-PT';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onresult = (event: SpeechRecognitionEvent) => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };

  recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
    onError?.(`Erro: ${event.error}`);
  };

  recognition.start();

  return () => {
    recognition?.stop();
    recognition = null;
  };
}

export function stopListening() {
  recognition?.stop();
  recognition = null;
}

// ── Text to Speech ───────────────────────────────────────────
let currentUtterance: SpeechSynthesisUtterance | null = null;

export async function speak(text: string): Promise<void> {
  // Tenta ElevenLabs premium se tiver API key
  if (ELEVENLABS_API_KEY) {
    try {
      await speakWithElevenLabs(text);
      return;
    } catch (e) {
      console.warn('ElevenLabs falhou, usando voz do browser:', e);
    }
  }

  // Fallback: Web Speech Synthesis
  return speakWithBrowser(text);
}

function speakWithBrowser(text: string): Promise<void> {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      resolve();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    currentUtterance = utterance;

    // Tenta encontrar voz em português
    const voices = window.speechSynthesis.getVoices();
    const ptVoice =
      voices.find(v => v.lang.startsWith('pt-AO')) ||
      voices.find(v => v.lang.startsWith('pt-BR')) ||
      voices.find(v => v.lang.startsWith('pt'));

    if (ptVoice) utterance.voice = ptVoice;

    utterance.lang = 'pt-PT';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    utterance.volume = 1;

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    window.speechSynthesis.speak(utterance);
  });
}

async function speakWithElevenLabs(text: string): Promise<void> {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
    }
  );

  if (!response.ok) throw new Error('ElevenLabs request failed');

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const audio = new Audio(url);

  return new Promise((resolve) => {
    audio.onended = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    audio.onerror = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    audio.play();
  });
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();
  currentUtterance = null;
}

export function isSpeaking(): boolean {
  return window.speechSynthesis?.speaking || false;
}