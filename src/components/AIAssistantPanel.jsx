import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

function buildContextSummary({
  materials, role, curso, periodo, tipo, asignatura, unidad, viewerAlias, myQueries,
}) {
  const topMaterials = materials.slice(0, 12).map((item) => ({
    titulo: item.titulo, tipo: item.tipo, curso: item.curso,
    asignatura: item.asignatura, unidad: item.unidad,
    periodo: item.periodo, fecha: item.fecha, descripcion: item.descripcion,
    acceso: item.archivoData ? "archivo" : item.enlace ? "enlace" : "sin acceso",
  }));
  return {
    viewer: { alias: viewerAlias, role },
    filtrosActivos: {
      curso: curso || null, periodo: periodo || null,
      tipo: tipo || null, asignatura: asignatura || null, unidad: unidad || null,
    },
    resumen: { recursosVisibles: materials.length, consultasPropias: myQueries.length },
    recursosVisibles: topMaterials,
  };
}

const initialMessages = [
  {
    id: "welcome",
    role: "assistant",
    content: "¡Hola! Soy tu asistente IA. Puedo ayudarte a encontrar recursos, explicarte cómo usar los filtros y orientarte dentro del portal. ¿En qué te puedo ayudar hoy?",
  },
];

const quickPrompts = [
  { icon: "🔍", text: "¿Qué recurso me recomiendas?" },
  { icon: "🎯", text: "¿Qué filtros debo usar?" },
  { icon: "❓", text: "No encuentro lo que busco" },
];

function TypingDots() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", padding: "2px 0" }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{
          width: "6px", height: "6px", borderRadius: "50%",
          background: "#94a3b8",
          animation: `aiDot 1.2s ease-in-out ${i * 0.2}s infinite`,
          display: "inline-block",
        }} />
      ))}
    </span>
  );
}

function MessageBubble({ message, isNew }) {
  const isAssistant = message.role === "assistant";
  return (
    <div style={{
      display: "flex",
      justifyContent: isAssistant ? "flex-start" : "flex-end",
      animation: isNew ? "aiBubbleIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both" : "none",
    }}>
      {isAssistant && (
        <div style={{
          width: "28px", height: "28px", borderRadius: "50%",
          background: "linear-gradient(135deg, #0f1638, #1e3a8a)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "10px", fontWeight: "800", color: "#e9db8f",
          flexShrink: 0, marginRight: "8px", marginTop: "2px",
        }}>
          IA
        </div>
      )}
      <div style={{
        maxWidth: "82%",
        background: isAssistant
          ? "#ffffff"
          : "linear-gradient(135deg, #1d4ed8, #2563eb)",
        color: isAssistant ? "#1e293b" : "#ffffff",
        borderRadius: isAssistant ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
        padding: "10px 14px",
        fontSize: "13px",
        lineHeight: 1.65,
        border: isAssistant ? "1px solid #e2e8f0" : "none",
        boxShadow: isAssistant
          ? "0 1px 4px rgba(0,0,0,0.06)"
          : "0 2px 8px rgba(29,78,216,0.3)",
      }}>
        {message.content}
      </div>
    </div>
  );
}

function ResourceChip({ resource }) {
  const typeColors = {
    Guía:         { bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe" },
    Prueba:       { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" },
    Video:        { bg: "#fffbeb", color: "#92400e", border: "#fde68a" },
    Presentación: { bg: "#f0fdf4", color: "#065f46", border: "#bbf7d0" },
  };
  const tc = typeColors[resource.tipo] || { bg: "#f8fafc", color: "#475569", border: "#e2e8f0" };

  return (
    <div style={{
      borderRadius: "14px",
      border: `1px solid ${tc.border}`,
      background: tc.bg,
      padding: "10px 12px",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
        <span style={{
          fontSize: "10px", fontWeight: "700",
          background: tc.bg, color: tc.color,
          border: `1px solid ${tc.border}`,
          borderRadius: "6px", padding: "1px 6px",
          textTransform: "uppercase", letterSpacing: "0.08em",
        }}>
          {resource.tipo}
        </span>
        <span style={{ fontSize: "12px", fontWeight: "700", color: "#0f172a" }}>{resource.titulo}</span>
      </div>
      <div style={{ fontSize: "11px", color: "#64748b" }}>
        {resource.asignatura} · {resource.curso} · {resource.unidad}
      </div>
    </div>
  );
}

export default function AIAssistantPanel({
  materials, role, curso, periodo, tipo, asignatura, unidad,
  viewerAlias, myQueries, onOpenHelp,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [newMessageIds, setNewMessageIds] = useState(new Set(["welcome"]));
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [suggestedResources, setSuggestedResources] = useState([]);
  const [shouldContactAdmin, setShouldContactAdmin] = useState(false);
  const [healthStatus, setHealthStatus] = useState("checking");
  const [healthMessage, setHealthMessage] = useState("Verificando conexión...");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const contextSummary = useMemo(
    () => buildContextSummary({ materials, role, curso, periodo, tipo, asignatura, unidad, viewerAlias, myQueries }),
    [materials, role, curso, periodo, tipo, asignatura, unidad, viewerAlias, myQueries]
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => { scrollToBottom(); }, [messages, isLoading, suggestedResources]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => textareaRef.current?.focus(), 120);
    }
  }, [isOpen]);

  const checkHealth = async () => {
    setHealthStatus("checking");
    setHealthMessage("Verificando conexión...");
    try {
      const response = await fetch("/api/health");
      const text = await response.text();
      const data = text ? JSON.parse(text) : null;
      if (!response.ok) throw new Error(data?.error || "No fue posible verificar el asistente.");
      setHealthStatus("online");
      setHealthMessage(`Conectado · ${data?.model || "modelo activo"}`);
    } catch {
      setHealthStatus("offline");
      setHealthMessage("Desconectado — inicia Ollama y ejecuta npm run dev:ai");
    }
  };

  useEffect(() => { void checkHealth(); }, []);

  const handleSubmit = async (event) => {
    event?.preventDefault?.();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    if (healthStatus !== "online") {
      setErrorMsg("El asistente no está conectado. Revisa el estado.");
      return;
    }

    const userMessage = { id: `user-${Date.now()}`, role: "user", content: trimmed };
    const historyForRequest = [...messages, userMessage]
      .slice(-8)
      .map((item) => ({ role: item.role, content: item.content }));

    setMessages((prev) => [...prev, userMessage]);
    setNewMessageIds((prev) => new Set([...prev, userMessage.id]));
    setInput("");
    setErrorMsg("");
    setSuggestedResources([]);
    setShouldContactAdmin(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: historyForRequest, context: contextSummary }),
      });

      const responseText = await response.text();
      let data = null;
      try { data = responseText ? JSON.parse(responseText) : null; }
      catch {
        if (!response.ok) throw new Error("El asistente IA no respondió correctamente. Verifica que `npm run dev:ai` esté activo.");
        throw new Error("Respuesta no válida del servidor.");
      }
      if (!response.ok) throw new Error(data?.error || "No se pudo obtener respuesta del asistente.");

      const assistantId = `assistant-${Date.now()}`;
      setMessages((prev) => [...prev, { id: assistantId, role: "assistant", content: data?.reply || "No obtuve una respuesta útil todavía." }]);
      setNewMessageIds((prev) => new Set([...prev, assistantId]));
      setSuggestedResources(Array.isArray(data?.suggestedResources) ? data.suggestedResources : []);
      setShouldContactAdmin(Boolean(data?.shouldContactAdmin));
    } catch (error) {
      setErrorMsg(error.message || "Ocurrió un problema al consultar el asistente.");
      setHealthStatus("offline");
      setHealthMessage("La conexión falló durante la consulta.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSubmit();
    }
  };

  const statusDot = {
    online:   { color: "#22c55e", pulse: true },
    offline:  { color: "#ef4444", pulse: false },
    checking: { color: "#f59e0b", pulse: true },
  }[healthStatus] || { color: "#94a3b8", pulse: false };

  return (
    <>
      <style>{`
        @keyframes aiDot {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        @keyframes aiBubbleIn {
          from { opacity: 0; transform: scale(0.92) translateY(6px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes aiPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes aiPanelIn {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes aiFabPop {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.14); }
          100% { transform: scale(1); }
        }
        .ai-textarea:focus { outline: none; box-shadow: 0 0 0 2px #3b82f6; }
        .ai-quick-btn:hover { background: #f1f5f9 !important; transform: translateY(-1px); }
        .ai-send-btn:not(:disabled):hover { background: #1d4ed8 !important; }
        .ai-send-btn:disabled { opacity: 0.45; cursor: not-allowed; }
      `}</style>

      {/* FAB */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          position: "fixed", bottom: "24px", left: "24px", zIndex: 40,
          width: "56px", height: "56px",
          borderRadius: "50%",
          background: isOpen
            ? "linear-gradient(135deg, #1e293b, #334155)"
            : "linear-gradient(135deg, #0f1638, #1e3a8a)",
          border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 24px rgba(15,22,56,0.35)",
          transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
          animation: !isOpen ? "aiFabPop 0.4s ease" : "none",
        }}
        title="Abrir asistente IA"
      >
        {isOpen ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5l10 10M15 5L5 15" stroke="#e9db8f" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        ) : (
          <span style={{ fontSize: "12px", fontWeight: "800", color: "#e9db8f", letterSpacing: "0.02em" }}>IA</span>
        )}
        {/* Status dot */}
        <span style={{
          position: "absolute", top: "3px", right: "3px",
          width: "10px", height: "10px", borderRadius: "50%",
          background: statusDot.color,
          border: "2px solid #fff",
          animation: statusDot.pulse ? "aiPulse 1.6s ease-in-out infinite" : "none",
        }} />
      </button>

      {/* Panel */}
      {isOpen && (
        <div style={{
          position: "fixed",
          bottom: "96px",
          left: "24px",
          zIndex: 50,
          width: "min(420px, calc(100vw - 2rem))",
          borderRadius: "24px",
          overflow: "hidden",
          border: "1px solid #e2e8f0",
          background: "#ffffff",
          boxShadow: "0 24px 64px rgba(0,0,0,0.16), 0 4px 16px rgba(0,0,0,0.08)",
          animation: "aiPanelIn 0.28s cubic-bezier(0.34,1.56,0.64,1) both",
        }}>

          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, #0f1638 0%, #1e3a8a 100%)",
            padding: "16px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "12px",
                  background: "rgba(233,219,143,0.15)",
                  border: "1px solid rgba(233,219,143,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "12px", fontWeight: "800", color: "#e9db8f",
                }}>
                  IA
                </div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: "700", color: "#ffffff" }}>
                    Asistente IA
                  </div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", marginTop: "1px" }}>
                    {materials.length} recursos en contexto
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                style={{
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "10px", width: "32px", height: "32px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", color: "rgba(255,255,255,0.7)", fontSize: "18px", lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>

            {/* Health status */}
            <div style={{
              marginTop: "12px",
              background: "rgba(0,0,0,0.2)",
              borderRadius: "10px",
              padding: "7px 12px",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                <span style={{
                  width: "7px", height: "7px", borderRadius: "50%",
                  background: statusDot.color, flexShrink: 0,
                  animation: statusDot.pulse ? "aiPulse 1.6s ease-in-out infinite" : "none",
                }} />
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.65)" }}>{healthMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => { void checkHealth(); }}
                style={{
                  background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "6px", padding: "2px 8px",
                  fontSize: "10px", fontWeight: "600", color: "rgba(255,255,255,0.7)",
                  cursor: "pointer", letterSpacing: "0.04em",
                }}
              >
                ↺
              </button>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            maxHeight: "360px",
            overflowY: "auto",
            background: "#f8fafc",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}>
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                isNew={newMessageIds.has(message.id)}
              />
            ))}

            {isLoading && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <div style={{
                  width: "28px", height: "28px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #0f1638, #1e3a8a)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "10px", fontWeight: "800", color: "#e9db8f",
                  flexShrink: 0,
                }}>
                  IA
                </div>
                <div style={{
                  background: "#ffffff", border: "1px solid #e2e8f0",
                  borderRadius: "4px 18px 18px 18px",
                  padding: "10px 14px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                }}>
                  <TypingDots />
                </div>
              </div>
            )}

            {errorMsg && (
              <div style={{
                background: "#fef2f2", border: "1px solid #fecaca",
                borderRadius: "12px", padding: "10px 14px",
                fontSize: "12px", color: "#991b1b",
              }}>
                {errorMsg}
              </div>
            )}

            {suggestedResources.length > 0 && (
              <div>
                <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.18em", color: "#94a3b8", marginBottom: "8px", paddingLeft: "2px" }}>
                  Recursos sugeridos
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {suggestedResources.map((resource) => (
                    <ResourceChip key={`${resource.titulo}-${resource.fecha}`} resource={resource} />
                  ))}
                </div>
              </div>
            )}

            {shouldContactAdmin && (
              <div style={{
                background: "#fffbeb", border: "1px solid #fde68a",
                borderRadius: "14px", padding: "12px 14px",
              }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#92400e", marginBottom: "4px" }}>
                  ¿Necesitas más ayuda?
                </div>
                <p style={{ fontSize: "12px", color: "#b45309", lineHeight: 1.5, marginBottom: "10px" }}>
                  No encontré suficiente contexto. El administrador puede ayudarte directamente.
                </p>
                <button
                  type="button"
                  onClick={onOpenHelp}
                  style={{
                    background: "#f59e0b", border: "none",
                    borderRadius: "10px", padding: "7px 14px",
                    fontSize: "12px", fontWeight: "600", color: "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  Contactar administrador →
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div style={{
            borderTop: "1px solid #e2e8f0",
            background: "#ffffff",
            padding: "14px 16px",
          }}>
            {/* Quick prompts */}
            <div style={{ display: "flex", gap: "6px", marginBottom: "10px", flexWrap: "wrap" }}>
              {quickPrompts.map(({ icon, text }) => (
                <button
                  key={text}
                  type="button"
                  className="ai-quick-btn"
                  onClick={() => { setInput(text); textareaRef.current?.focus(); }}
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "20px",
                    padding: "4px 10px",
                    fontSize: "11px", fontWeight: "500",
                    color: "#475569",
                    cursor: "pointer",
                    display: "flex", alignItems: "center", gap: "4px",
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span style={{ fontSize: "12px" }}>{icon}</span>
                  {text}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ position: "relative" }}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="ai-textarea"
                  placeholder="Escribe tu pregunta… (Enter para enviar)"
                  rows={3}
                  style={{
                    width: "100%",
                    borderRadius: "14px",
                    border: "1.5px solid #e2e8f0",
                    padding: "10px 48px 10px 12px",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    resize: "none",
                    background: "#f8fafc",
                    color: "#1e293b",
                    boxSizing: "border-box",
                    transition: "border-color 0.15s",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  type="submit"
                  className="ai-send-btn"
                  disabled={isLoading || !input.trim() || healthStatus !== "online"}
                  style={{
                    position: "absolute", right: "8px", bottom: "8px",
                    width: "32px", height: "32px",
                    borderRadius: "10px",
                    background: "#2563eb",
                    border: "none",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M7.5 1.5L13 7l-5.5 5.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              <div style={{ marginTop: "6px", fontSize: "10px", color: "#94a3b8", textAlign: "right" }}>
                {materials.length} recursos · Shift+Enter para nueva línea
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
