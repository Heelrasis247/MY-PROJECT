import { useState } from "react";

export default function ArchitectChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);

  // <-- Replace old handleSend with this one
  async function handleSend() {
    if (!input.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input })
      });

      const data = await res.json();
      setMessages([...messages, { role: "assistant", content: data.answer }]);
      setInput("");
    } catch (err) {
      console.error("Error calling backend:", err);
    }
  }

  return (
    <div className="p-4 bg-midnight rounded-lg shadow-lg">
      <div className="mb-4 space-y-2 max-h-64 overflow-y-auto">
        {messages.map((m, i) => (
          <p key={i} className={m.role === "assistant" ? "text-glow" : "text-cloud/80"}>
            <strong>{m.role}:</strong> {m.content}
          </p>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Ask about sharding, latency, or Rust..."
          className="flex-1 px-4 py-2 rounded border border-steel/30 bg-midnight text-sm focus:outline-none focus:border-glow"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-steel hover:bg-glow text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}