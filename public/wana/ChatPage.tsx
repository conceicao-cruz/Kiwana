import { useState } from "react";
import "./chat.css";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    try {
      const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await res.json();
      setResponse(data.reply);
    } catch (error) {
      console.error("Erro:", error);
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
      />

      <button onClick={sendMessage}>
        Enviar
      </button>

      <div>
        <strong>Resposta:</strong>
        <p>{response}</p>
      </div>
    </div>
  );
}