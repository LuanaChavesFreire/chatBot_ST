import { useState, useEffect, useRef } from "react";
import "./Chat.css";

const API_URL = "http://localhost:3001";

function Chat({ user, onLogout }) {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  useEffect(() => {
    const id = `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setConversationId(id);

    // Carregar histórico
    const loadHistory = async () => {
      try {
        const res = await fetch(`${API_URL}/history/${user.id}`);
        const data = await res.json();

        if (data.success && data.messages.length > 0) {
          const formattedMessages = data.messages.map((msg) => ({
            role: msg.role === "model" ? "agent" : "user",
            text: msg.content,
          }));
          setChat(formattedMessages);
        }
      } catch (error) {
        console.error("Erro ao carregar histórico:", error);
      }
    };

    loadHistory();
  }, [user.id]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    const userMessage = message;
    setMessage("");
    setChat((prev) => [...prev, { role: "user", text: userMessage }]);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          conversationId,
          userId: user.id,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setChat((prev) => [...prev, { role: "agent", text: data.reply }]);
      } else {
        setChat((prev) => [
          ...prev,
          { role: "agent", text: "Erro ao processar mensagem" },
        ]);
      }
    } catch (error) {
      setChat((prev) => [
        ...prev,
        { role: "agent", text: "Erro ao conectar com o servidor" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>AgentBot</h1>
        <div className="header-info">
          <span className="user-name">{user?.username}</span>
          <button className="logout-btn" onClick={onLogout}>
            Sair
          </button>
        </div>
      </div>

      <div className="chat-box">
        {chat.length === 0 ? (
          <div className="empty-state">
            <h2>Bem-vindo ao AgentBot!</h2>
            <p>Comece uma conversa digando "Olá"</p>
          </div>
        ) : (
          chat.map((msg, i) => (
            <div
              key={i}
              className={`msg ${msg.role === "user" ? "user" : "agent"}`}
            >
              <p>{msg.text}</p>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Digite sua mensagem..."
          disabled={loading}
          rows={3}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !message.trim()}
          className="send-btn"
        >
          {loading ? "⏳" : "📤"}
        </button>
      </div>
    </div>
  );
}

export default Chat;
