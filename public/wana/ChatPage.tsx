import { useState } from "react";
import "./chat.css";
import { sendMessage, type ChatMessage } from "./wanaaiService";

type ChatEntry = {
  role: "user" | "assistant";
  content: string;
};

const FALLBACK_REPLY =
  "Estou com uma pequena dificuldade técnica de momento, mas continuo aqui contigo. Tenta reformular a tua pergunta ou configura uma chave válida no ficheiro .env para respostas mais completas.";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [conversation, setConversation] = useState<ChatEntry[]>([]);

  const handleSendMessage = async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isLoading) return;

    // O problema aqui era que o botão estava a chamar um backend local
    // (`http://localhost:3000/chat`) que não existe neste projeto.
    // Resultado: o clique acontecia, mas a mensagem nunca chegava ao modelo.
    // A solução foi ligar este ecrã ao `wanaaiService`, que já trata da
    // chamada à API do modelo e do fallback quando a chave ainda não existe.
    setIsLoading(true);
    setConversation((prev) => [
      ...prev,
      { role: "user", content: trimmedMessage },
    ]);

    try {
      console.info("[WanaChatPage] A enviar mensagem para o servico WanaAI.", {
        historyCount: chatHistory.length,
        messageLength: trimmedMessage.length,
      });
      const reply = await sendMessage(chatHistory, trimmedMessage);
      const safeReply =
        typeof reply === "string" && reply.trim() ? reply : FALLBACK_REPLY;

      setChatHistory((prev) => [
        ...prev,
        { role: "user", content: trimmedMessage },
        { role: "assistant", content: safeReply },
      ]);
      setConversation((prev) => [
        ...prev,
        { role: "assistant", content: safeReply },
      ]);
      setMessage("");
    } catch (error) {
      console.error("[WanaChatPage] Erro inesperado ao enviar mensagem.", error);
      // Se acontecer algum erro inesperado no ecrã, mostramos uma resposta
      // de apoio em vez de dar a sensação de que o botão deixou de funcionar.
      setConversation((prev) => [
        ...prev,
        {
          role: "assistant",
          content: FALLBACK_REPLY,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <h1>Teste da Wana</h1>

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Digite uma mensagem..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            void handleSendMessage();
          }
        }}
      />

      <button onClick={() => void handleSendMessage()} disabled={isLoading}>
        {isLoading ? "A pensar..." : "Enviar"}
      </button>

      <div>
        <strong>Histórico:</strong>
        {conversation.length === 0 ? (
          <p>A conversa vai aparecer aqui.</p>
        ) : (
          conversation.map((entry, index) => (
            <p key={`${entry.role}-${index}`}>
              <strong>{entry.role === "user" ? "Tu" : "Wana"}:</strong>{" "}
              {entry.content}
            </p>
          ))
        )}
      </div>
    </div>
  );
}



/*
FICO MUITO FELIZ AO VER O TEU CRESCIMENTO
HOJE JÁ CRIAS IDEIAS
IDENTIFICAS PROBLEMAS E TRABALHAS PARA DESENVOLVER A SOLUÇÃO
ESTÁS A FORTIFICAR A TUA BASE COM UM PROJECTO INCRÍVEL QUE 
COM CERTEZA ESTÁ A TE AJUDAR E VAI AJUDAR MUITA GENTE

NÃO DESISTAS
ESTÁS NO BOM CAMINHO

PROGRAMAR É DIFÍCIL
DÁ DOR DE CABEÇA, É SRESSANTE.

MAS VER O PROJECTO A AJUDAR MILHÕES DE PESSOAS VALE CADA LÁGRIMA DERRAMADA

CONTINUA, MANA SÃO, SEMPRE QUE PUDER ESTAREI AQUI PARA TE DAR UM SUPORT... SEMPRE QUE PUDER.

JÁ ESTÁS MUITO LONGE DESDE O PRIMEIRO ANO. HÁ QUEM NEM UM PASSO DEU. 

SEGUE ESSE CAMINHO E VAI SER MUITO BOM NOS LEMBRARMOS DESSES MOMENTOS QUANDO AS NOSSAS STARTUPS
ESTIVEREM BEM POSICIONADAS NO MERCADO E A AJUDAR MILHÕES DE ANGOLANOS.

COM CARINHO, DÓRIA. PAI DA VANESSA
*/
