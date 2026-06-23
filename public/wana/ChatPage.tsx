import { useState } from "react";
import "./chat.css";
import { sendMessage, type ChatMessage } from "./wanaaiService";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const handleSendMessage = async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isLoading) return;

    // O problema aqui era que o botão estava a chamar um backend local
    // (`http://localhost:3000/chat`) que não existe neste projeto.
    // Resultado: o clique acontecia, mas a mensagem nunca chegava ao modelo.
    // A solução foi ligar este ecrã ao `wanaaiService`, que já trata da
    // chamada à API do modelo e do fallback quando a chave ainda não existe.
    setIsLoading(true);

    try {
      const reply = await sendMessage(chatHistory, trimmedMessage);
      setResponse(reply);
      setChatHistory((prev) => [
        ...prev,
        { role: "user", content: trimmedMessage },
        { role: "assistant", content: reply },
      ]);
      setMessage("");
    } catch (error) {
      console.error("Erro:", error);
      setResponse("Desculpa, ocorreu um erro ao tentar falar com a Wana.");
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
        <strong>Resposta:</strong>
        <p>{response}</p>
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