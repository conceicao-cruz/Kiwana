import React, { useState, useRef, useEffect } from 'react';
import type { Message, ChatMessage as AIChatMessage } from './types';
import { sendMessage } from './wanaaiService';
import { speak, startListening, stopListening, stopSpeaking } from './wanavoiceService';
import ReactMarkdown from 'react-markdown';

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

const QUICK_PROMPTS = [
  'Quero aprender programação do zero',
  'Que bolsas posso concorrer?',
  'Ajuda-me a escolher uma carreira',
  'Plano de estudo para certificação AWS',
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'wana',
      content: `Olá! Eu sou a **Wana** ✦ — a tua assistente inteligente da Kiwana.\n\nEstou aqui para ajudar-te com cursos, bolsas de estudo, planos de carreira e muito mais. Com que posso ajudar-te hoje? 🚀`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeakingState, setIsSpeakingState] = useState(false);
  const [chatHistory, setChatHistory] = useState<AIChatMessage[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const stopListenRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  async function handleSend(text?: string) {
    const content = (text || input).trim();
    if (!content || isLoading) return;

    const userMsg: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await sendMessage(chatHistory, content);

      const wanaMsg: Message = {
        id: generateId(),
        role: 'wana',
        content: reply,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, wanaMsg]);
      setChatHistory(prev => [
        ...prev,
        { role: 'user', content },
        { role: 'assistant', content: reply },
      ]);
    } catch (err) {
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'wana',
        content: 'Desculpa, ocorreu um erro. Verifica a tua ligação e tenta novamente.',
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function toggleListening() {
    if (isListening) {
      stopListenRef.current?.();
      stopListenRef.current = null;
      setIsListening(false);
    } else {
      setIsListening(true);
      const stop = startListening(
        (text) => {
          setIsListening(false);
          stopListenRef.current = null;
          handleSend(text);
        },
        (err) => {
          console.error(err);
          setIsListening(false);
        }
      );
      stopListenRef.current = stop;
    }
  }

  async function handleSpeak(text: string) {
    if (isSpeakingState) {
      stopSpeaking();
      setIsSpeakingState(false);
      return;
    }
    setIsSpeakingState(true);
    await speak(text);
    setIsSpeakingState(false);
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 wana-orb rounded-xl flex items-center justify-center animate-float">
            <span className="text-white text-lg">✦</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-surface-800 animate-pulse" />
        </div>
        <div>
          <h2 className="font-display font-bold text-white">Wana AI</h2>
          <p className="text-xs text-emerald-400">Assistente inteligente da Kiwana</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="glass-light text-xs px-2.5 py-1 rounded-full text-indigo-300 border border-indigo-500/20">
            🇦🇴 Angola
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold ${
              msg.role === 'wana'
                ? 'wana-orb text-white'
                : 'bg-indigo-500/30 border border-indigo-500/40 text-indigo-300'
            }`}>
              {msg.role === 'wana' ? '✦' : '👤'}
            </div>

            {/* Bubble */}
            <div className={`max-w-[78%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'user' ? 'message-user rounded-tr-sm' : 'message-wana rounded-tl-sm'
              }`}>
                <ReactMarkdown
                  components={{
                    p: ({children}) => <p className="mb-1 last:mb-0">{children}</p>,
                    strong: ({children}) => <strong className="text-indigo-300 font-semibold">{children}</strong>,
                    ul: ({children}) => <ul className="mt-1 space-y-0.5 pl-3">{children}</ul>,
                    li: ({children}) => <li className="flex gap-2 text-slate-300"><span className="text-indigo-400 mt-0.5">•</span><span>{children}</span></li>,
                    code: ({children}) => <code className="bg-black/30 px-1 py-0.5 rounded text-emerald-300 text-xs font-mono">{children}</code>,
                  }}
                >
                  {msg.content}
                </ReactMarkdown>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 px-1">
                <span className="text-xs text-slate-600">
                  {msg.timestamp.toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.role === 'wana' && (
                  <button
                    onClick={() => handleSpeak(msg.content)}
                    className="text-xs text-slate-500 hover:text-indigo-400 transition-colors px-1.5 py-0.5 rounded hover:bg-white/5"
                    title="Ouvir resposta"
                  >
                    {isSpeakingState ? '⏹ Parar' : '🔊 Ouvir'}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 wana-orb rounded-xl flex items-center justify-center text-white shrink-0">✦</div>
            <div className="message-wana rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              <div className="typing-dot w-2 h-2 bg-indigo-400 rounded-full" />
              <div className="typing-dot w-2 h-2 bg-indigo-400 rounded-full" />
              <div className="typing-dot w-2 h-2 bg-indigo-400 rounded-full" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length === 1 && (
        <div className="px-4 pb-2 flex gap-2 flex-wrap">
          {QUICK_PROMPTS.map(p => (
            <button
              key={p}
              onClick={() => handleSend(p)}
              className="glass-light text-xs px-3 py-1.5 rounded-full text-slate-300 hover:text-white hover:border-indigo-500/40 transition-all border border-white/5"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Input bar */}
      <div className="px-4 pb-4 pt-2">
        <div className="glass-light rounded-2xl p-2 flex items-end gap-2 border border-white/10 focus-within:border-indigo-500/40 transition-colors">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Fala com a Wana... (Enter para enviar)"
            rows={1}
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 resize-none focus:outline-none px-2 py-1.5 max-h-32 leading-relaxed"
            style={{ minHeight: '40px' }}
          />

          {/* Voice button */}
          <button
            onClick={toggleListening}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all shrink-0 ${
              isListening
                ? 'bg-red-500/30 border border-red-500/50 text-red-400 pulse-ring'
                : 'glass-light border border-white/10 text-slate-400 hover:text-white hover:border-indigo-500/30'
            }`}
            title={isListening ? 'Parar de ouvir' : 'Falar'}
          >
            {isListening ? '🔴' : '🎤'}
          </button>

          {/* Send button */}
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="glow-btn w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            ↑
          </button>
        </div>
        <p className="text-center text-xs text-slate-600 mt-2">
          Powered by Groq AI · Kiwana Platform 🇦🇴
        </p>
      </div>
    </div>
  );
}