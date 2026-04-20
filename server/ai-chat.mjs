/**
 * Servidor local de IA — Portal Recursos Escuela
 * Usa Ollama (IA local y gratuita) como backend del asistente.
 *
 * Requisitos:
 *   1. Instalar Ollama desde https://ollama.com
 *   2. Ejecutar: ollama pull llama3.2
 *   3. Iniciar este servidor: npm run dev:ai
 */

import http from "http";

// ─── Config ──────────────────────────────────────────────────────────────────
const PORT         = parseInt(process.env.AI_SERVER_PORT || "8787", 10);
const OLLAMA_URL   = process.env.OLLAMA_URL  || "http://127.0.0.1:11434";
const MODEL        = process.env.OLLAMA_MODEL || "llama3.2";

// ─── System prompt ────────────────────────────────────────────────────────────
function buildSystemPrompt(context) {
  const { viewer, filtrosActivos, resumen, recursosVisibles } = context || {};

  const filtrosTexto = Object.entries(filtrosActivos || {})
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ") || "ninguno";

  const recursosTexto = (recursosVisibles || [])
    .map((r, i) =>
      `${i + 1}. "${r.titulo}" — ${r.tipo}, ${r.asignatura}, ${r.curso}, ${r.unidad}, ${r.periodo}. Acceso: ${r.acceso}. Descripción: ${r.descripcion}`
    )
    .join("\n");

  return `Eres el asistente IA del Portal de Recursos de la Escuela Patrimonial California (Tomé, Chile).
Tu rol es ayudar a estudiantes, apoderados y profesores a encontrar materiales dentro de la plataforma.

CONTEXTO ACTUAL DEL USUARIO:
- Alias: ${viewer?.alias || "visitante"}
- Rol: ${viewer?.role || "Estudiante"}
- Filtros activos: ${filtrosTexto}
- Total de recursos visibles: ${resumen?.recursosVisibles ?? 0}
- Consultas propias registradas: ${resumen?.consultasPropias ?? 0}

RECURSOS VISIBLES AHORA (máximo 12):
${recursosTexto || "No hay recursos visibles con los filtros actuales."}

INSTRUCCIONES:
- Responde siempre en español, de forma clara y amigable.
- Basa tus respuestas SOLO en los recursos listados arriba.
- Si el recurso tiene acceso "archivo" o "enlace", indica que está disponible para descargar o abrir.
- Si no hay recursos relevantes, sugiere cambiar los filtros o contactar al administrador.
- Sé conciso: máximo 3–4 oraciones por respuesta salvo que se pida más detalle.
- No inventes recursos que no estén en la lista.

FORMATO DE RESPUESTA (JSON estricto, sin markdown ni texto extra antes o después):
{"reply":"tu respuesta aquí","suggestedResources":[{"titulo":"...","tipo":"...","asignatura":"...","curso":"...","unidad":"...","fecha":"..."}],"shouldContactAdmin":false}

"suggestedResources" debe ser [] si no hay recursos específicos que recomendar.
"shouldContactAdmin" debe ser true solo si el usuario necesita algo que no está en la plataforma.`;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => { data += chunk; });
    req.on("end",  () => resolve(data));
    req.on("error", reject);
  });
}

function sendJSON(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type":                "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":"Content-Type",
    "Access-Control-Allow-Methods":"GET, POST, OPTIONS",
  });
  res.end(JSON.stringify(body));
}

// ─── Ollama API call ──────────────────────────────────────────────────────────
async function callOllama(systemPrompt, history) {
  const messages = [
    { role: "system", content: systemPrompt },
    ...history,
  ];

  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: MODEL, messages, stream: false }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Ollama error ${response.status}: ${err}`);
  }

  const data = await response.json();
  return data.message?.content || "";
}

// ─── Check Ollama health ──────────────────────────────────────────────────────
async function checkOllama() {
  const response = await fetch(`${OLLAMA_URL}/api/tags`);
  if (!response.ok) throw new Error("Ollama no responde");
  const data = await response.json();
  const models = (data.models || []).map((m) => m.name);
  const hasModel = models.some((m) => m.startsWith(MODEL));
  if (!hasModel) throw new Error(`Modelo "${MODEL}" no encontrado. Ejecuta: ollama pull ${MODEL}`);
}

// ─── Request handlers ─────────────────────────────────────────────────────────
async function handleHealth(res) {
  try {
    await checkOllama();
    sendJSON(res, 200, { ok: true, model: MODEL });
  } catch (err) {
    sendJSON(res, 503, { ok: false, error: err.message });
  }
}

async function handleAIChat(req, res) {
  let body;
  try {
    const raw = await readBody(req);
    body = JSON.parse(raw);
  } catch {
    return sendJSON(res, 400, { error: "Cuerpo de solicitud inválido." });
  }

  const { message, history = [], context = {} } = body;

  if (!message || typeof message !== "string") {
    return sendJSON(res, 400, { error: "Falta el campo 'message'." });
  }

  const ollamaHistory = [
    ...history.slice(0, -1).map((m) => ({
      role:    m.role === "assistant" ? "assistant" : "user",
      content: m.content,
    })),
    { role: "user", content: message },
  ];

  const systemPrompt = buildSystemPrompt(context);

  let rawText;
  try {
    rawText = await callOllama(systemPrompt, ollamaHistory);
  } catch (err) {
    console.error("Error llamando a Ollama:", err.message);
    return sendJSON(res, 502, { error: `No se pudo conectar con Ollama: ${err.message}` });
  }

  let parsed;
  try {
    const clean = rawText.replace(/```json|```/g, "").trim();
    // Extraer solo el objeto JSON si hay texto extra alrededor
    const jsonMatch = clean.match(/\{[\s\S]*\}/);
    parsed = JSON.parse(jsonMatch ? jsonMatch[0] : clean);
  } catch {
    parsed = {
      reply:              rawText.trim(),
      suggestedResources: [],
      shouldContactAdmin: false,
    };
  }

  sendJSON(res, 200, {
    reply:              parsed.reply              || "No obtuve respuesta.",
    suggestedResources: parsed.suggestedResources || [],
    shouldContactAdmin: parsed.shouldContactAdmin || false,
  });
}

// ─── HTTP server ──────────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin":  "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    });
    return res.end();
  }

  try {
    if (req.url === "/api/health" && req.method === "GET") {
      return await handleHealth(res);
    }
    if (req.url === "/api/ai-chat" && req.method === "POST") {
      return await handleAIChat(req, res);
    }
    sendJSON(res, 404, { error: "Ruta no encontrada." });
  } catch (err) {
    console.error("Error inesperado:", err);
    sendJSON(res, 500, { error: "Error interno del servidor." });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`✅  Servidor IA activo en http://127.0.0.1:${PORT}`);
  console.log(`   Motor: Ollama  |  Modelo: ${MODEL}`);
  console.log(`   Ollama URL: ${OLLAMA_URL}`);
  console.log(`   Endpoints: GET /api/health  |  POST /api/ai-chat`);
});
