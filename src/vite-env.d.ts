interface ImportMetaEnv {
  readonly VITE_GROQ_API_KEY?: string;
  readonly VITE_ELEVENLABS_API_KEY?: string;
  readonly VITE_ELEVENLABS_VOICE_ID?: string;
  readonly VITE_GEMINI_API_KEY?: string;
  // add other `VITE_` keys here as needed
  [key: string]: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Module declarations for CSS imports
declare module '*.css' {
  const content: string;
  export default content;
}
