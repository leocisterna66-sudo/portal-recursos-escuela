import React, { useEffect, useMemo, useState, useCallback } from "react";
import AIAssistantPanel from "./components/AIAssistantPanel.jsx";

const SCHOOL_NAME = "Escuela Patrimonial California";
const SCHOOL_LOGO = "/logo-escuela.png";

const STORAGE_KEYS = {
  adminCredentials: "adminCredentials",
  helpRequests: "solicitudesAyuda",
  materials: "recursos",
  unitsBySubject: "unidadesPorAsignatura",
  viewerProfile: "viewerProfile",
  favorites: "favoritos",
  gamification: "gamificacion",
};

const adminProfiles = [
  { usuario: "mate", asignatura: "Matemática" },
  { usuario: "lenguaje", asignatura: "Lenguaje y Comunicación" },
  { usuario: "historia", asignatura: "Historia, Geografía y Ciencias Sociales" },
  { usuario: "ciencias", asignatura: "Ciencias Naturales" },
  { usuario: "ingles", asignatura: "Inglés" },
  { usuario: "artes", asignatura: "Artes Visuales" },
  { usuario: "musica", asignatura: "Música" },
  { usuario: "edfisica", asignatura: "Educación Física y Salud" },
  { usuario: "tecnologia", asignatura: "Tecnología" },
  { usuario: "orientacion", asignatura: "Orientación" },
  { usuario: "religion", asignatura: "Religión" },
  { usuario: "pacma", asignatura: "PACMA" },
];

const initialMaterials = [
  {
    id: 1,
    titulo: "Guía de fracciones equivalentes",
    tipo: "Guía",
    curso: "5° Básico",
    asignatura: "Matemática",
    unidad: "Unidad 1",
    periodo: "Primer semestre",
    descripcion: "Practica fracciones equivalentes con ejercicios de desarrollo y selección múltiple.",
    fecha: "2026-03-10",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 2,
    titulo: "Prueba de números decimales",
    tipo: "Prueba",
    curso: "6° Básico",
    asignatura: "Matemática",
    unidad: "Unidad 2",
    periodo: "Primer semestre",
    descripcion: "Evaluación sobre comparación, orden y resolución de problemas con decimales.",
    fecha: "2026-03-25",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 3,
    titulo: "Video explicativo de patrimonio local",
    tipo: "Video",
    curso: "7° Básico",
    asignatura: "PACMA",
    unidad: "Unidad 1",
    periodo: "Primer semestre",
    descripcion: "Recurso audiovisual sobre patrimonio natural, cultural material e inmaterial de Tomé.",
    fecha: "2026-04-02",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 4,
    titulo: "Presentación de transformaciones isométricas",
    tipo: "Presentación",
    curso: "8° Básico",
    asignatura: "Matemática",
    unidad: "Unidad 1",
    periodo: "Primer semestre",
    descripcion: "Presentación para repasar traslación, rotación y reflexión con ejemplos visuales.",
    fecha: "2026-04-08",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 5,
    titulo: "Guía de porcentajes y descuentos",
    tipo: "Guía",
    curso: "7° Básico",
    asignatura: "Matemática",
    unidad: "Unidad 2",
    periodo: "Segundo semestre",
    descripcion: "Ejercicios contextualizados para calcular descuentos, aumentos y porcentajes.",
    fecha: "2026-08-10",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 6,
    titulo: "Lectura complementaria sobre patrimonio tomecino",
    tipo: "Guía",
    curso: "6° Básico",
    asignatura: "Historia, Geografía y Ciencias Sociales",
    unidad: "Unidad 3",
    periodo: "Segundo semestre",
    descripcion: "Texto de apoyo para reconocer elementos del patrimonio natural y cultural de Tomé.",
    fecha: "2026-09-03",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 7,
    titulo: "Comprensión lectora de textos narrativos",
    tipo: "Guía",
    curso: "5° Básico",
    asignatura: "Lenguaje y Comunicación",
    unidad: "Unidad 1",
    periodo: "Primer semestre",
    descripcion: "Guía para trabajar ideas principales, personajes y secuencia narrativa.",
    fecha: "2026-03-18",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
  {
    id: 8,
    titulo: "Estados de la materia",
    tipo: "Presentación",
    curso: "5° Básico",
    asignatura: "Ciencias Naturales",
    unidad: "Unidad 1",
    periodo: "Primer semestre",
    descripcion: "Presentación de apoyo para comprender sólido, líquido y gaseoso.",
    fecha: "2026-03-22",
    enlace: "",
    archivoData: "",
    archivoNombre: "",
    archivoTipo: "",
  },
];

const cursos = ["5° Básico", "6° Básico", "7° Básico", "8° Básico"];
const periodos = ["Primer semestre", "Segundo semestre"];
const tipos = ["Guía", "Prueba", "Video", "Presentación"];
const asignaturasAdmin = adminProfiles.map((item) => item.asignatura);

const defaultUnitsBySubject = {
  "Lenguaje y Comunicación": ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  Matemática: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  "Historia, Geografía y Ciencias Sociales": ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  "Ciencias Naturales": ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  Inglés: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  "Artes Visuales": ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  Música: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  "Educación Física y Salud": ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  Tecnología: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  Orientación: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  Religión: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
  PACMA: ["Unidad 1", "Unidad 2", "Unidad 3", "Unidad 4"],
};

// ─── Gamification config ──────────────────────────────────────────────────────
const BADGES = [
  { id: "explorador", label: "Explorador", desc: "Abre tu primera asignatura", icon: "🔍", req: (g) => g.asignaturasVistas.length >= 1 },
  { id: "curioso", label: "Curioso", desc: "Explora 3 asignaturas distintas", icon: "📚", req: (g) => g.asignaturasVistas.length >= 3 },
  { id: "dedicado", label: "Dedicado", desc: "Mantén una racha de 3 días", icon: "🔥", req: (g) => g.rachaActual >= 3 },
  { id: "coleccionista", label: "Coleccionista", desc: "Guarda 3 favoritos", icon: "⭐", req: (g) => (g.totalFavoritos || 0) >= 3 },
  { id: "constante", label: "Constante", desc: "Racha de 7 días seguidos", icon: "🏆", req: (g) => g.rachaActual >= 7 },
  { id: "todoterreño", label: "Todoterreno", desc: "Explora 6 asignaturas distintas", icon: "🌟", req: (g) => g.asignaturasVistas.length >= 6 },
];

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function initGamification() {
  return {
    rachaActual: 0,
    mejorRacha: 0,
    ultimaVisita: null,
    asignaturasVistas: [],
    totalFavoritos: 0,
    badgesDesbloqueados: [],
  };
}

function updateStreak(prev) {
  const today = getToday();
  if (prev.ultimaVisita === today) return prev;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const ayer = yesterday.toISOString().slice(0, 10);

  const nuevaRacha = prev.ultimaVisita === ayer ? prev.rachaActual + 1 : 1;
  return {
    ...prev,
    rachaActual: nuevaRacha,
    mejorRacha: Math.max(prev.mejorRacha, nuevaRacha),
    ultimaVisita: today,
  };
}

// ─── Visual helpers ───────────────────────────────────────────────────────────
function tipoConfig(tipo) {
  const map = {
    Guía:         { color: "#1a56db", bg: "#ebf5ff", label: "GUI", accent: "#1e40af" },
    Prueba:       { color: "#c81e1e", bg: "#fef2f2", label: "PRB", accent: "#991b1b" },
    Video:        { color: "#92400e", bg: "#fffbeb", label: "VID", accent: "#b45309" },
    Presentación: { color: "#065f46", bg: "#ecfdf5", label: "PPT", accent: "#047857" },
  };
  return map[tipo] || { color: "#374151", bg: "#f9fafb", label: "ARC", accent: "#4b5563" };
}

function asignaturaConfig(asignatura) {
  const map = {
    Matemática:                                   { border: "#bfdbfe", bg: "#eff6ff", dot: "#3b82f6" },
    "Lenguaje y Comunicación":                    { border: "#fbcfe8", bg: "#fdf2f8", dot: "#ec4899" },
    "Historia, Geografía y Ciencias Sociales":    { border: "#fde68a", bg: "#fffbeb", dot: "#f59e0b" },
    "Ciencias Naturales":                         { border: "#bbf7d0", bg: "#f0fdf4", dot: "#22c55e" },
    PACMA:                                        { border: "#c7d2fe", bg: "#eef2ff", dot: "#6366f1" },
    Inglés:                                       { border: "#a5f3fc", bg: "#ecfeff", dot: "#06b6d4" },
    "Artes Visuales":                             { border: "#f5d0fe", bg: "#fdf4ff", dot: "#d946ef" },
    Música:                                       { border: "#ddd6fe", bg: "#f5f3ff", dot: "#8b5cf6" },
    "Educación Física y Salud":                   { border: "#d9f99d", bg: "#f7fee7", dot: "#84cc16" },
    Tecnología:                                   { border: "#cbd5e1", bg: "#f8fafc", dot: "#64748b" },
    Orientación:                                  { border: "#fed7aa", bg: "#fff7ed", dot: "#f97316" },
    Religión:                                     { border: "#fef08a", bg: "#fefce8", dot: "#eab308" },
  };
  return map[asignatura] || { border: "#e2e8f0", bg: "#f8fafc", dot: "#94a3b8" };
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeUser(value) {
  return value.trim().toLowerCase();
}

function readOrCreateViewerProfile() {
  const saved = readStorage(STORAGE_KEYS.viewerProfile, null);
  if (saved?.id) return saved;
  const fallbackId =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `viewer-${Date.now()}`;
  const profile = { id: fallbackId, alias: `Perfil local ${fallbackId.slice(0, 8)}` };
  writeStorage(STORAGE_KEYS.viewerProfile, profile);
  return profile;
}

function getUnitsForSubject(unitsBySubject, asignatura) {
  if (!asignatura) return [];
  return unitsBySubject[asignatura]?.length > 0 ? unitsBySubject[asignatura] : ["Unidad 1"];
}

function resetForm(asignatura = "Matemática", unitsBySubject = defaultUnitsBySubject) {
  const firstUnit = getUnitsForSubject(unitsBySubject, asignatura)[0] || "Unidad 1";
  return {
    titulo: "", tipo: "Guía", curso: "5° Básico", asignatura,
    unidad: firstUnit, periodo: "Primer semestre", descripcion: "",
    fecha: "", enlace: "", archivoData: "", archivoNombre: "", archivoTipo: "",
  };
}

function formatFecha(fecha) {
  if (!fecha) return "Sin fecha";
  const [anio, mes, dia] = fecha.split("-");
  if (!anio || !mes || !dia) return fecha;
  return `${dia}-${mes}-${anio}`;
}

function getFileBadge(material) {
  if (material.archivoData) return "Archivo";
  if (material.enlace) return "Enlace";
  return "Sin acceso";
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  return new Uint8Array(hex.match(/.{1,2}/g)?.map((b) => parseInt(b, 16)) || []);
}

function createSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

function hasCryptoSupport() {
  return typeof crypto !== "undefined" && !!crypto.subtle && typeof crypto.getRandomValues === "function";
}

async function hashSecret(secret, saltHex) {
  const encoder = new TextEncoder();
  const importedKey = await crypto.subtle.importKey("raw", encoder.encode(secret), "PBKDF2", false, ["deriveBits"]);
  const derivedBits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: hexToBytes(saltHex), iterations: 120000, hash: "SHA-256" },
    importedKey, 256
  );
  return bytesToHex(new Uint8Array(derivedBits));
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function GamificationBar({ gamification, favorites }) {
  const badgesDesbloqueados = BADGES.filter((b) =>
    b.req({ ...gamification, totalFavoritos: favorites.size })
  );
  const [showBadges, setShowBadges] = useState(false);

  return (
    <div style={{
      background: "linear-gradient(135deg, #0f1638 0%, #1e2a5e 100%)",
      borderBottom: "1px solid rgba(255,255,255,0.08)",
      padding: "10px 24px",
      display: "flex",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
    }}>
      {/* Racha */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "20px" }}>🔥</span>
        <div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Racha
          </div>
          <div style={{ fontSize: "16px", fontWeight: "700", color: "#fbbf24", lineHeight: 1 }}>
            {gamification.rachaActual} {gamification.rachaActual === 1 ? "día" : "días"}
          </div>
        </div>
      </div>

      <div style={{ width: "1px", height: "32px", background: "rgba(255,255,255,0.12)" }} />

      {/* Mejor racha */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "18px" }}>🏅</span>
        <div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Récord
          </div>
          <div style={{ fontSize: "15px", fontWeight: "600", color: "#e2e8f0", lineHeight: 1 }}>
            {gamification.mejorRacha} {gamification.mejorRacha === 1 ? "día" : "días"}
          </div>
        </div>
      </div>

      <div style={{ width: "1px", height: "32px", background: "rgba(255,255,255,0.12)" }} />

      {/* Asignaturas exploradas */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "18px" }}>📚</span>
        <div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Asignaturas
          </div>
          <div style={{ fontSize: "15px", fontWeight: "600", color: "#e2e8f0", lineHeight: 1 }}>
            {gamification.asignaturasVistas.length} exploradas
          </div>
        </div>
      </div>

      <div style={{ width: "1px", height: "32px", background: "rgba(255,255,255,0.12)" }} />

      {/* Favoritos */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "18px" }}>⭐</span>
        <div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Favoritos
          </div>
          <div style={{ fontSize: "15px", fontWeight: "600", color: "#e2e8f0", lineHeight: 1 }}>
            {favorites.size} guardados
          </div>
        </div>
      </div>

      <div style={{ marginLeft: "auto" }}>
        <button
          onClick={() => setShowBadges(true)}
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "20px",
            color: "#e2e8f0",
            fontSize: "13px",
            padding: "6px 14px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span>🏆</span>
          <span>{badgesDesbloqueados.length}/{BADGES.length} badges</span>
        </button>
      </div>

      {showBadges && (
        <BadgesModal
          gamification={gamification}
          favorites={favorites}
          onClose={() => setShowBadges(false)}
        />
      )}
    </div>
  );
}

function BadgesModal({ gamification, favorites, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 60,
      background: "rgba(0,0,0,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "16px",
    }}>
      <div style={{
        background: "#fff",
        borderRadius: "24px",
        padding: "28px",
        maxWidth: "480px",
        width: "100%",
        boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div>
            <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a", margin: 0 }}>Tus logros</h3>
            <p style={{ fontSize: "13px", color: "#64748b", margin: "4px 0 0" }}>
              Desbloquéalos explorando el portal
            </p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "24px", color: "#94a3b8", cursor: "pointer" }}>×</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {BADGES.map((badge) => {
            const unlocked = badge.req({ ...gamification, totalFavoritos: favorites.size });
            return (
              <div key={badge.id} style={{
                borderRadius: "16px",
                padding: "16px",
                border: unlocked ? "2px solid #fbbf24" : "1.5px solid #e2e8f0",
                background: unlocked ? "#fffbeb" : "#f8fafc",
                opacity: unlocked ? 1 : 0.55,
                transition: "all 0.2s",
              }}>
                <div style={{ fontSize: "28px", marginBottom: "6px" }}>{badge.icon}</div>
                <div style={{ fontSize: "14px", fontWeight: "700", color: unlocked ? "#92400e" : "#475569" }}>
                  {badge.label}
                </div>
                <div style={{ fontSize: "12px", color: unlocked ? "#b45309" : "#94a3b8", marginTop: "2px", lineHeight: 1.4 }}>
                  {badge.desc}
                </div>
                {unlocked && (
                  <div style={{ marginTop: "8px", fontSize: "11px", fontWeight: "600", color: "#d97706", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    ✓ Desbloqueado
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ResourceCard({ item, isFavorite, onToggleFavorite, isAdmin, adminAsignatura, onEdit, onDelete }) {
  const tc = tipoConfig(item.tipo);
  const ac = asignaturaConfig(item.asignatura);
  const [hovered, setHovered] = useState(false);

  const hasAccess = item.archivoData || item.enlace;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "24px",
        border: `1.5px solid ${ac.border}`,
        background: ac.bg,
        overflow: "hidden",
        boxShadow: hovered
          ? "0 16px 40px rgba(0,0,0,0.12)"
          : "0 2px 8px rgba(0,0,0,0.05)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div style={{
        background: "rgba(255,255,255,0.75)",
        borderBottom: `1px solid ${ac.border}`,
        padding: "18px 18px 14px",
        backdropFilter: "blur(8px)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
          {/* Tipo badge + título */}
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", flex: 1, minWidth: 0 }}>
            <div style={{
              width: "48px", height: "48px",
              borderRadius: "14px",
              background: tc.bg,
              border: `1.5px solid ${tc.color}22`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: "800",
              color: tc.color,
              flexShrink: 0,
              letterSpacing: "0.04em",
            }}>
              {tc.label}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "11px", fontWeight: "600", color: ac.dot, textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: "3px" }}>
                {item.asignatura}
              </div>
              <div style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", lineHeight: 1.25, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                {item.titulo}
              </div>
            </div>
          </div>

          {/* Estrella favorito */}
          <button
            onClick={() => onToggleFavorite(item.id)}
            title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            style={{
              background: isFavorite ? "#fef3c7" : "rgba(255,255,255,0.7)",
              border: isFavorite ? "1.5px solid #fbbf24" : "1.5px solid #e2e8f0",
              borderRadius: "10px",
              width: "36px", height: "36px",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              fontSize: "16px",
              flexShrink: 0,
              marginLeft: "8px",
              transition: "all 0.18s",
              transform: isFavorite ? "scale(1.1)" : "scale(1)",
            }}
          >
            {isFavorite ? "⭐" : "☆"}
          </button>
        </div>

        {/* Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {[item.curso, item.unidad, item.periodo].map((tag) => (
            <span key={tag} style={{
              fontSize: "11px", fontWeight: "500",
              background: "rgba(255,255,255,0.85)",
              border: "1px solid rgba(0,0,0,0.07)",
              borderRadius: "20px",
              padding: "3px 10px",
              color: "#475569",
            }}>
              {tag}
            </span>
          ))}
          <span style={{
            fontSize: "11px", fontWeight: "600",
            background: tc.bg,
            border: `1px solid ${tc.color}33`,
            borderRadius: "20px",
            padding: "3px 10px",
            color: tc.color,
          }}>
            {item.tipo}
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "16px 18px 18px", flex: 1, display: "flex", flexDirection: "column" }}>
        <p style={{ fontSize: "13px", color: "#4b5563", lineHeight: 1.65, marginBottom: "14px", flex: 1 }}>
          {item.descripcion}
        </p>

        {/* Meta grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "14px" }}>
          {[
            { label: "Fecha", value: formatFecha(item.fecha) },
            { label: "Acceso", value: getFileBadge(item) },
          ].map(({ label, value }) => (
            <div key={label} style={{
              background: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(0,0,0,0.06)",
              borderRadius: "12px",
              padding: "10px 12px",
            }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.14em", color: "#94a3b8", marginBottom: "2px" }}>
                {label}
              </div>
              <div style={{ fontSize: "13px", fontWeight: "600", color: "#1e293b" }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <ProgressBar item={item} />

        {/* Actions */}
        <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
          {item.archivoData ? (
            <a
              href={item.archivoData}
              download={item.archivoNombre || "recurso"}
              style={{
                flex: 1,
                background: `linear-gradient(135deg, ${tc.color}, ${tc.accent})`,
                color: "#fff",
                borderRadius: "12px",
                padding: "10px",
                textAlign: "center",
                fontSize: "13px",
                fontWeight: "600",
                textDecoration: "none",
                transition: "opacity 0.15s",
              }}
            >
              Descargar
            </a>
          ) : item.enlace ? (
            <a
              href={item.enlace}
              target="_blank"
              rel="noreferrer"
              style={{
                flex: 1,
                background: `linear-gradient(135deg, ${tc.color}, ${tc.accent})`,
                color: "#fff",
                borderRadius: "12px",
                padding: "10px",
                textAlign: "center",
                fontSize: "13px",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Abrir enlace
            </a>
          ) : (
            <button
              onClick={() => alert("Este recurso aún no tiene un archivo ni un enlace asignado.")}
              style={{
                flex: 1,
                background: "#e2e8f0",
                color: "#64748b",
                border: "none",
                borderRadius: "12px",
                padding: "10px",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Sin acceso
            </button>
          )}

          {isAdmin && item.asignatura === adminAsignatura && (
            <>
              <button
                onClick={() => onEdit(item)}
                style={{
                  background: "#fef3c7", border: "1px solid #fde68a",
                  borderRadius: "12px", padding: "10px 12px",
                  fontSize: "13px", fontWeight: "600", color: "#92400e", cursor: "pointer",
                }}
              >
                Editar
              </button>
              <button
                onClick={() => onDelete(item.id)}
                style={{
                  background: "#fee2e2", border: "1px solid #fecaca",
                  borderRadius: "12px", padding: "10px 12px",
                  fontSize: "13px", fontWeight: "600", color: "#991b1b", cursor: "pointer",
                }}
              >
                Eliminar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProgressBar({ item }) {
  const [total, setTotal] = useState(0);
  const [viewed, setViewed] = useState(0);

  useEffect(() => {
    const key = `progress_${item.asignatura}_${item.unidad}`;
    const stored = readStorage(key, { total: 0, viewed: 0 });
    setTotal(stored.total);
    setViewed(stored.viewed);
  }, [item.asignatura, item.unidad]);

  if (total === 0) return null;

  const pct = Math.round((viewed / total) * 100);
  const tc = tipoConfig(item.tipo);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
        <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: "500" }}>
          Progreso de la unidad
        </span>
        <span style={{ fontSize: "11px", fontWeight: "700", color: tc.color }}>
          {viewed}/{total} recursos
        </span>
      </div>
      <div style={{ height: "6px", borderRadius: "4px", background: "#e2e8f0", overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: `${pct}%`,
          borderRadius: "4px",
          background: `linear-gradient(90deg, ${tc.color}, ${tc.accent})`,
          transition: "width 0.5s ease",
        }} />
      </div>
    </div>
  );
}

function ActiveFilterChip({ label, onRemove }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      background: "#eff6ff",
      border: "1px solid #bfdbfe",
      borderRadius: "20px",
      padding: "5px 12px",
      fontSize: "13px",
      color: "#1d4ed8",
      fontWeight: "500",
    }}>
      {label}
      <button
        onClick={onRemove}
        style={{
          background: "#bfdbfe",
          border: "none",
          borderRadius: "50%",
          width: "16px", height: "16px",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer",
          color: "#1d4ed8",
          fontSize: "11px",
          fontWeight: "700",
          lineHeight: 1,
          padding: 0,
        }}
      >
        ×
      </button>
    </span>
  );
}

function RecentlyAdded({ materials, onExplore }) {
  const recent = useMemo(() =>
    [...materials].sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).slice(0, 4),
    [materials]
  );

  return (
    <div style={{
      borderRadius: "24px",
      border: "1px solid #e2e8f0",
      background: "#fff",
      padding: "24px",
      marginBottom: "24px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <div style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.2em", color: "#6366f1", marginBottom: "4px" }}>
            Novedades
          </div>
          <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#0f172a", margin: 0 }}>
            Recién agregados
          </h3>
        </div>
        <button
          onClick={onExplore}
          style={{
            background: "#0f1638", color: "#fff",
            border: "none", borderRadius: "20px",
            padding: "8px 18px", fontSize: "13px", fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Ver todos →
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
        {recent.map((item) => {
          const tc = tipoConfig(item.tipo);
          const ac = asignaturaConfig(item.asignatura);
          return (
            <div key={item.id} style={{
              borderRadius: "16px",
              border: `1.5px solid ${ac.border}`,
              background: ac.bg,
              padding: "14px",
              transition: "transform 0.18s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <div style={{
                  width: "32px", height: "32px",
                  borderRadius: "8px",
                  background: tc.bg,
                  border: `1px solid ${tc.color}22`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "9px", fontWeight: "800", color: tc.color,
                }}>
                  {tc.label}
                </div>
                <span style={{ fontSize: "10px", fontWeight: "600", color: ac.dot, textTransform: "uppercase", letterSpacing: "0.15em" }}>
                  {item.asignatura.length > 12 ? item.asignatura.slice(0, 12) + "…" : item.asignatura}
                </span>
              </div>
              <div style={{ fontSize: "13px", fontWeight: "700", color: "#0f172a", lineHeight: 1.3, marginBottom: "6px" }}>
                {item.titulo}
              </div>
              <div style={{ fontSize: "11px", color: "#64748b" }}>
                {item.curso} · {formatFecha(item.fecha)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [materials, setMaterials] = useState(() => readStorage(STORAGE_KEYS.materials, initialMaterials));
  const [unitsBySubject, setUnitsBySubject] = useState(() => readStorage(STORAGE_KEYS.unitsBySubject, defaultUnitsBySubject));
  const [adminCredentials, setAdminCredentials] = useState(() => readStorage(STORAGE_KEYS.adminCredentials, {}));
  const [viewerProfile] = useState(() => readOrCreateViewerProfile());

  // Gamification
  const [gamification, setGamification] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.gamification, initGamification());
    return updateStreak(stored);
  });

  // Favorites: Set of material IDs
  const [favorites, setFavorites] = useState(() => {
    const stored = readStorage(STORAGE_KEYS.favorites, []);
    return new Set(stored);
  });

  const [busqueda, setBusqueda] = useState("");
  const [curso, setCurso] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [tipo, setTipo] = useState("");
  const [asignaturaFiltro, setAsignaturaFiltro] = useState("");
  const [unidadFiltro, setUnidadFiltro] = useState("");
  const [rol, setRol] = useState("Estudiante");
  const [adminUser, setAdminUser] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminData, setAdminData] = useState(null);
  const [form, setForm] = useState(() => resetForm("Matemática", defaultUnitsBySubject));
  const [editingId, setEditingId] = useState(null);
  const [showHelpDialog, setShowHelpDialog] = useState(false);
  const [helpMessage, setHelpMessage] = useState("");
  const [helpRequests, setHelpRequests] = useState(() =>
    readStorage(STORAGE_KEYS.helpRequests, []).map((item) => ({
      ...item,
      requesterId: item.requesterId || `legacy-${item.id}`,
    }))
  );
  const [showMyQueries, setShowMyQueries] = useState(false);
  const [adminReply, setAdminReply] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [showHome, setShowHome] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [newUnitName, setNewUnitName] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const adminAsignatura = adminData?.asignatura || "";
  const selectedAdminProfile = adminProfiles.find((a) => a.usuario === normalizeUser(adminUser));
  const selectedAdminCredential = selectedAdminProfile ? adminCredentials[selectedAdminProfile.usuario] : null;

  // Persist
  useEffect(() => { writeStorage(STORAGE_KEYS.materials, materials); }, [materials]);
  useEffect(() => { writeStorage(STORAGE_KEYS.unitsBySubject, unitsBySubject); }, [unitsBySubject]);
  useEffect(() => { writeStorage(STORAGE_KEYS.helpRequests, helpRequests); }, [helpRequests]);
  useEffect(() => { writeStorage(STORAGE_KEYS.adminCredentials, adminCredentials); }, [adminCredentials]);
  useEffect(() => { writeStorage(STORAGE_KEYS.gamification, gamification); }, [gamification]);
  useEffect(() => { writeStorage(STORAGE_KEYS.favorites, [...favorites]); }, [favorites]);

  // Track asignatura visits for gamification
  useEffect(() => {
    if (!asignaturaFiltro) return;
    setGamification((prev) => {
      if (prev.asignaturasVistas.includes(asignaturaFiltro)) return prev;
      return { ...prev, asignaturasVistas: [...prev.asignaturasVistas, asignaturaFiltro] };
    });
  }, [asignaturaFiltro]);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showTemporaryMessage("Eliminado de favoritos");
      } else {
        next.add(id);
        showTemporaryMessage("⭐ Guardado en favoritos");
      }
      return next;
    });
  }, []);

  const visibleMaterials = useMemo(() => {
    if (rol === "Administrador" && isAdminAuth && adminAsignatura)
      return materials.filter((item) => item.asignatura === adminAsignatura);
    return materials;
  }, [materials, rol, isAdminAuth, adminAsignatura]);

  const unidadesFiltroDisponibles = useMemo(() => {
    if (asignaturaFiltro) return getUnitsForSubject(unitsBySubject, asignaturaFiltro);
    const all = Array.from(new Set(visibleMaterials.map((item) => item.unidad).filter(Boolean)));
    return all.sort((a, b) => a.localeCompare(b, "es"));
  }, [asignaturaFiltro, unitsBySubject, visibleMaterials]);

  const unidadesFormDisponibles = useMemo(
    () => getUnitsForSubject(unitsBySubject, adminAsignatura || form.asignatura),
    [unitsBySubject, adminAsignatura, form.asignatura]
  );

  const filtrados = useMemo(() => {
    return visibleMaterials
      .filter((item) => {
        const texto = `${item.titulo} ${item.descripcion} ${item.asignatura} ${item.unidad}`.toLowerCase();
        return (
          texto.includes(busqueda.toLowerCase()) &&
          (curso ? item.curso === curso : true) &&
          (periodo ? item.periodo === periodo : true) &&
          (tipo ? item.tipo === tipo : true) &&
          (asignaturaFiltro ? item.asignatura === asignaturaFiltro : true) &&
          (unidadFiltro ? item.unidad === unidadFiltro : true) &&
          (showFavoritesOnly ? favorites.has(item.id) : true)
        );
      })
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }, [visibleMaterials, busqueda, curso, periodo, tipo, asignaturaFiltro, unidadFiltro, showFavoritesOnly, favorites]);

  const visibleHelpRequests = useMemo(() => {
    if (rol === "Administrador" && isAdminAuth && adminAsignatura)
      return helpRequests.filter((req) => req.asignatura === adminAsignatura || req.asignatura === "Sin asignatura seleccionada");
    return [];
  }, [helpRequests, rol, isAdminAuth, adminAsignatura]);

  const myQueries = useMemo(
    () => helpRequests.filter((req) => req.requesterId === viewerProfile.id),
    [helpRequests, viewerProfile.id]
  );

  const adminVisibleCount = visibleMaterials.length;
  const adminPendingCount = visibleHelpRequests.filter((q) => q.estado === "Pendiente").length;
  const adminAnsweredCount = visibleHelpRequests.filter((q) => q.estado === "Respondida").length;

  const roleGuide = {
    Estudiante: { title: "Explora recursos por curso y asignatura", text: "Usa los filtros para encontrar materiales concretos y consulta al asistente si no sabes por dónde empezar." },
    Apoderado: { title: "Acompañamiento familiar en el aprendizaje", text: "Revisa guías, presentaciones y apoyos por curso para acompañar tareas y estudio en casa." },
    Profesor: { title: "Encuentra apoyos por unidad y período", text: "Filtra rápidamente por asignatura, unidad y tipo de recurso para ubicar materiales reutilizables." },
    Administrador: {
      title: isAdminAuth ? `Gestión activa en ${adminAsignatura}` : "Accede para publicar y responder consultas",
      text: isAdminAuth
        ? "Puedes administrar recursos, unidades y consultas de tu asignatura desde un solo lugar."
        : "Ingresa con tu usuario para publicar recursos y mantener ordenada la plataforma.",
    },
  };

  // Active filter chips data
  const activeFilters = [
    busqueda         ? { label: `Búsqueda: ${busqueda}`,          clear: () => setBusqueda("") } : null,
    curso            ? { label: `Curso: ${curso}`,                  clear: () => setCurso("") } : null,
    asignaturaFiltro ? { label: `Asignatura: ${asignaturaFiltro}`, clear: () => { setAsignaturaFiltro(""); setUnidadFiltro(""); } } : null,
    unidadFiltro     ? { label: `Unidad: ${unidadFiltro}`,          clear: () => setUnidadFiltro("") } : null,
    periodo          ? { label: `Período: ${periodo}`,              clear: () => setPeriodo("") } : null,
    tipo             ? { label: `Tipo: ${tipo}`,                    clear: () => setTipo("") } : null,
    showFavoritesOnly? { label: "Solo favoritos ⭐",               clear: () => setShowFavoritesOnly(false) } : null,
  ].filter(Boolean);

  const showTemporaryMessage = (message) => {
    setSuccessMsg(message);
    window.setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleLogin = async () => {
    if (!hasCryptoSupport()) { alert("Este navegador no soporta la autenticación segura requerida."); return; }
    const normalizedUser = normalizeUser(adminUser);
    const found = adminProfiles.find((a) => a.usuario === normalizedUser);
    if (!found) { alert("Usuario administrador no válido."); return; }
    const credential = adminCredentials[found.usuario];
    if (!credential) { alert("Este usuario aún no tiene una clave local configurada. Usa 'Configurar clave local'."); return; }
    try {
      const attemptedHash = await hashSecret(passwordInput, credential.salt);
      if (attemptedHash !== credential.hash) { alert("Usuario o contraseña incorrectos."); return; }
    } catch { alert("No fue posible validar la contraseña en este navegador."); return; }
    setIsAdminAuth(true);
    setAdminData(found);
    setForm(resetForm(found.asignatura, unitsBySubject));
    setAsignaturaFiltro(found.asignatura);
    setUnidadFiltro("");
    setShowHome(false);
    showTemporaryMessage(`Sesión iniciada como administrador de ${found.asignatura}`);
  };

  const handleSetupAdminAccess = async () => {
    if (!hasCryptoSupport()) { alert("Este navegador no soporta la configuración segura de claves."); return; }
    const normalizedUser = normalizeUser(adminUser);
    const found = adminProfiles.find((a) => a.usuario === normalizedUser);
    if (!found) { alert("Ingresa un usuario administrador válido para configurar la clave."); return; }
    if (passwordInput.trim().length < 6) { alert("La clave local debe tener al menos 6 caracteres."); return; }
    if (adminCredentials[found.usuario]) { alert("Este usuario ya tiene una clave configurada en este navegador."); return; }
    let salt, hash;
    try { salt = createSalt(); hash = await hashSecret(passwordInput, salt); }
    catch { alert("No fue posible generar una clave segura en este navegador."); return; }
    setAdminCredentials((prev) => ({ ...prev, [found.usuario]: { hash, salt, updatedAt: new Date().toISOString() } }));
    showTemporaryMessage(`Clave local configurada para ${found.asignatura}`);
  };

  const handleLogout = () => {
    setIsAdminAuth(false); setAdminData(null); setAdminUser(""); setPasswordInput("");
    setRol("Estudiante"); setForm(resetForm("Matemática", unitsBySubject));
    setEditingId(null); setAsignaturaFiltro(""); setUnidadFiltro("");
  };

  const handleChangeForm = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "asignatura") next.unidad = getUnitsForSubject(unitsBySubject, value)[0] || "Unidad 1";
      return next;
    });
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      alert("El archivo es demasiado pesado. Usa un archivo más liviano o súbelo como enlace.");
      e.target.value = "";
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setForm((prev) => ({ ...prev, archivoData: dataUrl, archivoNombre: file.name, archivoTipo: file.type || "application/octet-stream" }));
      showTemporaryMessage(`Archivo cargado con éxito: ${file.name}`);
    } catch { alert("No se pudo leer el archivo."); }
  };

  const clearAttachedFile = () => {
    setForm((prev) => ({ ...prev, archivoData: "", archivoNombre: "", archivoTipo: "" }));
    setFileInputKey((prev) => prev + 1);
  };

  const agregarMaterial = (e) => {
    e.preventDefault();
    if (!form.titulo || !form.descripcion || !form.fecha) { alert("Completa al menos título, descripción y fecha."); return; }
    if (!form.enlace && !form.archivoData) { alert("Debes agregar un archivo real o un enlace."); return; }
    const formToSave = {
      ...form,
      asignatura: adminAsignatura || form.asignatura,
      unidad: form.unidad || getUnitsForSubject(unitsBySubject, adminAsignatura || form.asignatura)[0],
    };
    if (editingId !== null) {
      setMaterials(materials.map((item) => item.id === editingId ? { ...item, ...formToSave } : item));
      setEditingId(null);
      setForm(resetForm(adminAsignatura || "Matemática", unitsBySubject));
      setFileInputKey((prev) => prev + 1);
      showTemporaryMessage("Recurso actualizado con éxito");
      return;
    }
    setMaterials([{ id: Date.now(), ...formToSave }, ...materials]);
    setForm(resetForm(adminAsignatura || "Matemática", unitsBySubject));
    setFileInputKey((prev) => prev + 1);
    showTemporaryMessage("Recurso publicado con éxito");
  };

  const editarMaterial = (item) => {
    if (adminAsignatura && item.asignatura !== adminAsignatura) { alert("No puedes editar recursos de otra asignatura."); return; }
    setForm({ titulo: item.titulo, tipo: item.tipo, curso: item.curso, asignatura: item.asignatura, unidad: item.unidad, periodo: item.periodo, descripcion: item.descripcion, fecha: item.fecha, enlace: item.enlace || "", archivoData: item.archivoData || "", archivoNombre: item.archivoNombre || "", archivoTipo: item.archivoTipo || "" });
    setEditingId(item.id);
    setShowHome(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminarMaterial = (id) => {
    const material = materials.find((item) => item.id === id);
    if (adminAsignatura && material && material.asignatura !== adminAsignatura) { alert("No puedes eliminar recursos de otra asignatura."); return; }
    if (!window.confirm("¿Seguro que deseas eliminar este recurso?")) return;
    setMaterials(materials.filter((item) => item.id !== id));
    setFavorites((prev) => { const next = new Set(prev); next.delete(id); return next; });
    showTemporaryMessage("Recurso eliminado con éxito");
  };

  const agregarUnidad = () => {
    const nombre = newUnitName.trim();
    if (!adminAsignatura) return;
    if (!nombre) { alert("Escribe el nombre de la unidad."); return; }
    const existentes = getUnitsForSubject(unitsBySubject, adminAsignatura);
    if (existentes.some((item) => item.toLowerCase() === nombre.toLowerCase())) { alert("Esa unidad ya existe."); return; }
    setUnitsBySubject((prev) => ({ ...prev, [adminAsignatura]: [...existentes, nombre] }));
    setNewUnitName("");
    setForm((prev) => ({ ...prev, unidad: nombre }));
    showTemporaryMessage(`Unidad agregada en ${adminAsignatura}`);
  };

  const eliminarUnidad = (unidadAEliminar) => {
    if (!adminAsignatura) return;
    const unidadesActuales = getUnitsForSubject(unitsBySubject, adminAsignatura);
    if (unidadesActuales.length <= 1) { alert("Debe quedar al menos una unidad registrada."); return; }
    if (materials.some((item) => item.asignatura === adminAsignatura && item.unidad === unidadAEliminar)) { alert("No puedes eliminar esta unidad porque hay recursos asociados."); return; }
    if (!window.confirm(`¿Deseas eliminar ${unidadAEliminar}?`)) return;
    const nuevasUnidades = unidadesActuales.filter((item) => item !== unidadAEliminar);
    setUnitsBySubject((prev) => ({ ...prev, [adminAsignatura]: nuevasUnidades }));
    if (form.unidad === unidadAEliminar) setForm((prev) => ({ ...prev, unidad: nuevasUnidades[0] || "Unidad 1" }));
    if (asignaturaFiltro === adminAsignatura && unidadFiltro === unidadAEliminar) setUnidadFiltro("");
    showTemporaryMessage("Unidad eliminada con éxito");
  };

  const handleHelpSubmit = (e) => {
    e.preventDefault();
    if (!helpMessage.trim()) return;
    const newRequest = {
      id: Date.now(), mensaje: helpMessage.trim(),
      fecha: new Date().toLocaleString("es-CL"), usuario: rol,
      curso: curso || "Sin curso seleccionado",
      asignatura: asignaturaFiltro || "Sin asignatura seleccionada",
      estado: "Pendiente", respuesta: null, fechaRespuesta: null,
      requesterId: viewerProfile.id, requesterLabel: viewerProfile.alias,
    };
    setHelpRequests([newRequest, ...helpRequests]);
    setHelpMessage("");
    setShowHelpDialog(false);
    alert("Solicitud enviada. El administrador revisará tu consulta pronto.");
  };

  const handleAdminReply = (requestId, reply) => {
    setHelpRequests(helpRequests.map((req) =>
      req.id === requestId
        ? { ...req, respuesta: reply, fechaRespuesta: new Date().toLocaleString("es-CL"), estado: "Respondida" }
        : req
    ));
    setAdminReply(""); setReplyingTo(null);
  };

  const eliminarConsulta = (requestId) => {
    const request = helpRequests.find((req) => req.id === requestId);
    const isOwner = request?.requesterId === viewerProfile.id;
    const isAdmin = rol === "Administrador" && isAdminAuth;
    if (!request || (!isOwner && !isAdmin)) { alert("No tienes permisos para eliminar esta consulta."); return; }
    if (!window.confirm("¿Seguro que deseas eliminar esta consulta?")) return;
    setHelpRequests(helpRequests.filter((req) => req.id !== requestId));
    if (replyingTo === requestId) { setReplyingTo(null); setAdminReply(""); }
  };

  const resetFilters = () => {
    setBusqueda(""); setCurso(""); setPeriodo(""); setTipo(""); setUnidadFiltro("");
    setAsignaturaFiltro(rol === "Administrador" && isAdminAuth ? adminAsignatura : "");
    setShowFavoritesOnly(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Toast */}
      {successMsg && (
        <div style={{
          position: "fixed", right: "20px", top: "20px", zIndex: 50,
          background: "#0f1638", color: "#fff",
          borderRadius: "14px", padding: "12px 20px",
          fontSize: "14px", fontWeight: "500",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
          animation: "slideIn 0.3s ease",
        }}>
          {successMsg}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/10 bg-[#0f1638] text-white shadow-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-center gap-4 md:gap-5">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[2rem] bg-white p-3 shadow-[0_18px_40px_rgba(15,22,56,0.28)] ring-1 ring-white/20 md:h-28 md:w-28">
              <img src={SCHOOL_LOGO} className="h-full w-full object-contain" alt="Logo escuela" />
            </div>
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e9db8f]">{SCHOOL_NAME}</p>
              <h1 className="text-2xl font-bold leading-tight md:text-4xl">Portal de Recursos</h1>
              <p className="mt-2 max-w-lg text-sm text-slate-300 md:text-base">
                Recursos organizados por asignatura, curso, período, tipo y unidad.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-end">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-200">Rol</label>
              <select
                value={rol}
                onChange={(e) => {
                  const nuevoRol = e.target.value;
                  setRol(nuevoRol);
                  if (nuevoRol !== "Administrador") {
                    setIsAdminAuth(false); setAdminData(null); setAdminUser(""); setPasswordInput("");
                    setForm(resetForm("Matemática", unitsBySubject));
                    setAsignaturaFiltro(""); setUnidadFiltro("");
                  }
                }}
                className="w-full rounded-xl border border-white/20 bg-white p-3 text-slate-900"
              >
                <option>Estudiante</option>
                <option>Apoderado</option>
                <option>Profesor</option>
                <option>Administrador</option>
              </select>
            </div>

            {rol === "Administrador" && !isAdminAuth && (
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input type="text" value={adminUser} onChange={(e) => setAdminUser(e.target.value)} placeholder="Usuario admin" className="rounded-xl border border-white/20 bg-white p-3 text-slate-900" />
                  <input type="password" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} placeholder="Clave local" className="rounded-xl border border-white/20 bg-white p-3 text-slate-900" />
                  <button onClick={() => { void handleLogin(); }} className="rounded-2xl bg-[#d8c36a] px-4 py-3 font-bold text-[#0f1638] shadow-md">Ingresar</button>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <button type="button" onClick={() => { void handleSetupAdminAccess(); }} className="rounded-xl border border-white/20 px-3 py-2 text-white hover:bg-white/10">
                    Configurar clave local
                  </button>
                  <span>
                    {selectedAdminProfile
                      ? selectedAdminCredential
                        ? `Acceso listo para ${selectedAdminProfile.asignatura}.`
                        : `Primera vez para ${selectedAdminProfile.asignatura}: configura una clave.`
                      : "Las claves se crean localmente por navegador."}
                  </span>
                </div>
              </div>
            )}

            {rol === "Administrador" && isAdminAuth && (
              <button onClick={handleLogout} className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white">
                Cerrar sesión
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Gamification bar (always visible, not admin) */}
      {rol !== "Administrador" && (
        <GamificationBar gamification={gamification} favorites={favorites} />
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        {/* Filters panel */}
        <section className="mb-6 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-lg">
          <div className="mb-5 flex flex-col gap-4 border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.14),_transparent_36%),linear-gradient(135deg,#ffffff_0%,#f8fafc_55%,#eef4ff_100%)] p-5 md:flex-row md:items-start md:justify-between md:p-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">Experiencia guiada</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                {roleGuide[rol].title}
              </h2>
              <p className="mt-3 text-lg leading-8 text-slate-600">{roleGuide[rol].text}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button onClick={() => setShowHome(true)} className={`rounded-full px-5 py-3 text-base font-semibold transition ${showHome ? "bg-slate-900 text-white shadow" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
                Portada
              </button>
              <button onClick={() => setShowHome(false)} className={`rounded-full px-5 py-3 text-base font-semibold transition ${!showHome ? "bg-blue-600 text-white shadow" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>
                Explorar recursos
              </button>
              <button
                onClick={() => { setShowFavoritesOnly(true); setShowHome(false); }}
                className={`rounded-full px-5 py-3 text-base font-semibold transition ${showFavoritesOnly ? "bg-amber-500 text-white shadow" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
              >
                ⭐ Mis favoritos {favorites.size > 0 && `(${favorites.size})`}
              </button>
              <button onClick={resetFilters} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50">
                Limpiar filtros
              </button>
            </div>
          </div>

          {/* Filter selects */}
          <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-3 md:p-6 xl:grid-cols-6">
            <div className="xl:col-span-1">
              <label className="mb-2 block text-base font-semibold text-slate-700">Buscar</label>
              <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Título, asignatura o unidad" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg outline-none transition focus:border-blue-500 focus:bg-white" />
            </div>
            <div>
              <label className="mb-2 block text-base font-semibold text-slate-700">Curso</label>
              <select value={curso} onChange={(e) => setCurso(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg">
                <option value="">Todos los cursos</option>
                {cursos.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-base font-semibold text-slate-700">Asignatura</label>
              <select value={asignaturaFiltro} onChange={(e) => { setAsignaturaFiltro(e.target.value); setUnidadFiltro(""); }} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg">
                <option value="">Todas las asignaturas</option>
                {(rol === "Administrador" && isAdminAuth && adminAsignatura ? [adminAsignatura] : asignaturasAdmin).map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-base font-semibold text-slate-700">Unidad</label>
              <select value={unidadFiltro} onChange={(e) => setUnidadFiltro(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg">
                <option value="">Todas las unidades</option>
                {unidadesFiltroDisponibles.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-base font-semibold text-slate-700">Período</label>
              <select value={periodo} onChange={(e) => setPeriodo(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg">
                <option value="">Todos los períodos</option>
                {periodos.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-base font-semibold text-slate-700">Tipo</label>
              <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-lg">
                <option value="">Todos los tipos</option>
                {tipos.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>

          {/* Active filter chips */}
          <div className="mt-2 flex flex-wrap gap-3 px-5 pb-5 md:px-6 md:pb-6">
            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
              Rol: <strong>{rol}</strong>
            </span>
            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
              Resultados: <strong>{filtrados.length}</strong>
            </span>
            {activeFilters.length > 0
              ? activeFilters.map((f) => (
                  <ActiveFilterChip key={f.label} label={f.label} onRemove={f.clear} />
                ))
              : (
                <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
                  Sin filtros activos
                </span>
              )
            }
          </div>
        </section>

        {/* Home view */}
        {showHome && (
          <>
            <RecentlyAdded materials={visibleMaterials} onExplore={() => setShowHome(false)} />
            <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,#fff7ed_0%,#ffffff_42%,#eff6ff_100%)] p-8 shadow-lg">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-700">Portal escolar</p>
                <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">Bienvenido al portal</h2>
                <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                  Aquí podrás revisar materiales por curso, asignatura, unidad, período y tipo. Cada profesor
                  maneja su asignatura y puede configurar la cantidad de unidades según su necesidad.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setShowHome(false)} className="rounded-full bg-slate-900 px-6 py-4 text-base font-semibold text-white hover:bg-slate-800">
                    Empezar a explorar
                  </button>
                  <button type="button" onClick={() => setShowHelpDialog(true)} className="rounded-full border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-700 hover:bg-slate-50">
                    Necesito orientación
                  </button>
                </div>
              </div>
              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900">Sugerencias para empezar</h3>
                <div className="mt-4 space-y-3 text-base text-slate-700">
                  {[
                    { n: "1", title: "Elige el curso", text: "Así reduces rápido la cantidad de materiales visibles." },
                    { n: "2", title: "Filtra por asignatura y unidad", text: "Es la forma más simple de encontrar recursos realmente útiles para una clase o tarea." },
                    { n: "3", title: "Guarda tus favoritos ⭐", text: "Pulsa la estrella en cualquier tarjeta para acceder rápido a tus recursos preferidos." },
                  ].map(({ n, title, text }) => (
                    <div key={n} className="rounded-2xl bg-slate-50 p-4">
                      <p className="text-lg font-semibold text-slate-800">{n}. {title}</p>
                      <p className="mt-2 leading-7">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Admin: help requests */}
        {!showHome && rol === "Administrador" && isAdminAuth && (
          <section className="mb-6 rounded-[32px] border border-slate-200 bg-white p-5 shadow-lg md:p-6">
            <div className="mb-5 border-b border-slate-200 pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Acompañamiento</p>
              <h2 className="mt-2 text-2xl font-bold">Consultas de ayuda</h2>
              <p className="mt-1 text-sm text-slate-600">Revisa y responde mensajes vinculados a tu asignatura.</p>
            </div>
            {visibleHelpRequests.length === 0 ? (
              <p className="py-8 text-center text-slate-500">No hay consultas registradas.</p>
            ) : (
              <div className="space-y-4">
                {visibleHelpRequests.map((query) => (
                  <div key={query.id} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 bg-slate-50/80 p-4">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className={query.estado === "Pendiente" ? "rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800" : "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800"}>
                          {query.estado}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600 ring-1 ring-slate-200">{query.fecha}</span>
                        <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600 ring-1 ring-slate-200">{query.usuario} · {query.curso}</span>
                        <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600 ring-1 ring-slate-200">{query.asignatura}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">Consulta de {query.requesterLabel}</p>
                    </div>
                    <div className="p-4">
                      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Mensaje</p>
                        <p className="mt-2 text-sm leading-7 text-slate-700">{query.mensaje}</p>
                      </div>
                      {query.respuesta && (
                        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-emerald-800">Respuesta enviada</span>
                            <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-emerald-100">{query.fechaRespuesta}</span>
                          </div>
                          <p className="text-sm leading-7 text-slate-700">{query.respuesta}</p>
                        </div>
                      )}
                      {replyingTo === query.id ? (
                        <form onSubmit={(e) => { e.preventDefault(); if (adminReply.trim()) handleAdminReply(query.id, adminReply); }} className="mt-4 space-y-3">
                          <textarea value={adminReply} onChange={(e) => setAdminReply(e.target.value)} className="min-h-[110px] w-full rounded-2xl border border-slate-300 p-3" placeholder="Escribe tu respuesta..." />
                          <div className="flex flex-wrap gap-2">
                            <button type="submit" className="rounded-2xl bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">Enviar respuesta</button>
                            <button type="button" onClick={() => { setReplyingTo(null); setAdminReply(""); }} className="rounded-2xl bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300">Cancelar</button>
                            <button type="button" onClick={() => eliminarConsulta(query.id)} className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-600">Eliminar consulta</button>
                          </div>
                        </form>
                      ) : (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {query.estado === "Pendiente" && (
                            <button onClick={() => setReplyingTo(query.id)} className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Responder consulta</button>
                          )}
                          <button onClick={() => eliminarConsulta(query.id)} className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-600">Eliminar consulta</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Admin: resource form */}
        {!showHome && rol === "Administrador" && isAdminAuth && (
          <section className="mb-6 rounded-[32px] border border-slate-200 bg-white p-5 shadow-lg md:p-6">
            <div className="mb-5 border-b border-slate-200 pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Gestión académica</p>
              <h2 className="mt-2 text-2xl font-bold">
                {editingId !== null ? `Editar recurso de ${adminAsignatura}` : `Panel administrador · ${adminAsignatura}`}
              </h2>
            </div>
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                <p className="text-sm text-blue-600">Recursos</p>
                <p className="text-2xl font-bold text-blue-800">{adminVisibleCount}</p>
              </div>
              <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-4">
                <p className="text-sm text-yellow-600">Consultas pendientes</p>
                <p className="text-2xl font-bold text-yellow-800">{adminPendingCount}</p>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
                <p className="text-sm text-green-600">Consultas respondidas</p>
                <p className="text-2xl font-bold text-green-800">{adminAnsweredCount}</p>
              </div>
            </div>

            <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900">Administrar unidades</h3>
                  <p className="text-sm text-slate-600">Agrega o elimina unidades para {adminAsignatura}.</p>
                </div>
                <div className="flex w-full flex-col gap-3 md:w-auto md:min-w-[360px] md:flex-row">
                  <input value={newUnitName} onChange={(e) => setNewUnitName(e.target.value)} placeholder="Ej: Unidad 5 o Geometría y medición" className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3" />
                  <button type="button" onClick={agregarUnidad} className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">Agregar unidad</button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {getUnitsForSubject(unitsBySubject, adminAsignatura).map((unidad) => (
                  <div key={unidad} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm">
                    <span>{unidad}</span>
                    <button type="button" onClick={() => eliminarUnidad(unidad)} className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-700 hover:bg-rose-200">Quitar</button>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={agregarMaterial} className="grid grid-cols-1 gap-5 rounded-[32px] border border-slate-200 bg-white/90 p-5 md:grid-cols-2 md:p-6">
              <div className="md:col-span-2 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                <h3 className="text-sm font-semibold text-blue-900">Completa los datos del recurso</h3>
                <p className="mt-1 text-sm text-blue-700">El recurso quedará asignado a <strong>{adminAsignatura}</strong>.</p>
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Título</label>
                <input value={form.titulo} onChange={(e) => handleChangeForm("titulo", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3" placeholder="Ej: Guía de fracciones" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Tipo</label>
                <select value={form.tipo} onChange={(e) => handleChangeForm("tipo", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3">
                  {tipos.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Curso</label>
                <select value={form.curso} onChange={(e) => handleChangeForm("curso", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3">
                  {cursos.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Asignatura</label>
                <input value={adminAsignatura} readOnly className="w-full rounded-xl border border-slate-300 bg-slate-100 p-3 text-slate-700" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Unidad</label>
                <select value={form.unidad} onChange={(e) => handleChangeForm("unidad", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3">
                  {unidadesFormDisponibles.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Período</label>
                <select value={form.periodo} onChange={(e) => handleChangeForm("periodo", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3">
                  {periodos.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Fecha</label>
                <input type="date" value={form.fecha} onChange={(e) => handleChangeForm("fecha", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3" />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Enlace</label>
                <input value={form.enlace} onChange={(e) => handleChangeForm("enlace", e.target.value)} className="w-full rounded-xl border border-slate-300 p-3" placeholder="https://..." />
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Archivo</label>
                <div className="flex flex-wrap gap-3">
                  <input key={fileInputKey} type="file" onChange={handleFileSelected} className="flex-1 rounded-xl border border-slate-300 bg-white p-3" />
                  {(form.archivoData || form.archivoNombre) && (
                    <button type="button" onClick={clearAttachedFile} className="rounded-2xl bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-300">Quitar archivo</button>
                  )}
                </div>
                {form.archivoNombre && <p className="mt-2 text-sm text-slate-500">Archivo cargado: {form.archivoNombre}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">Descripción</label>
                <textarea value={form.descripcion} onChange={(e) => handleChangeForm("descripcion", e.target.value)} className="min-h-[110px] w-full rounded-xl border border-slate-300 p-3" placeholder="Describe brevemente el material" />
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-3 border-t border-slate-200 pt-4">
                <button type="submit" className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-medium text-white shadow transition hover:opacity-90">
                  {editingId !== null ? "Guardar cambios" : "Publicar recurso"}
                </button>
                {editingId !== null && (
                  <button type="button" onClick={() => { setEditingId(null); setForm(resetForm(adminAsignatura, unitsBySubject)); setFileInputKey((prev) => prev + 1); }} className="rounded-2xl bg-amber-100 px-5 py-3 font-medium text-amber-800 shadow transition hover:bg-amber-200">
                    Cancelar edición
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        {/* Resources grid */}
        {!showHome && (
          <section>
            <div className="mb-5 flex flex-col gap-3 rounded-[28px] border border-slate-200 bg-white p-5 shadow-lg md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {showFavoritesOnly ? "⭐ Mis favoritos" : "Recursos disponibles"}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Total encontrados: <span className="font-semibold">{filtrados.length}</span>
                </p>
              </div>
              <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-600">
                Ordenados desde el más reciente
              </div>
            </div>

            {filtrados.length === 0 ? (
              <div className="rounded-[28px] border border-slate-200 bg-white p-10 text-center shadow-lg">
                <p className="text-lg font-medium">
                  {showFavoritesOnly ? "Aún no tienes favoritos guardados" : "No hay resultados"}
                </p>
                <p className="mt-2 text-slate-500">
                  {showFavoritesOnly
                    ? "Pulsa la estrella ☆ en cualquier tarjeta para guardar recursos."
                    : "Prueba cambiando los filtros o la búsqueda."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filtrados.map((item) => (
                  <ResourceCard
                    key={item.id}
                    item={item}
                    isFavorite={favorites.has(item.id)}
                    onToggleFavorite={toggleFavorite}
                    isAdmin={rol === "Administrador" && isAdminAuth}
                    adminAsignatura={adminAsignatura}
                    onEdit={editarMaterial}
                    onDelete={eliminarMaterial}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* FAB help */}
      <button
        onClick={() => setShowHelpDialog(true)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-2xl font-bold text-white shadow-2xl transition hover:scale-105"
        title="¿Necesitas ayuda?"
      >
        ?
      </button>

      {myQueries.length > 0 && (
        <button
          onClick={() => setShowMyQueries(true)}
          className="fixed bottom-6 right-24 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 text-lg font-bold text-white shadow-2xl transition hover:scale-105"
          title="Ver mis consultas"
        >
          💬
        </button>
      )}

      {/* Help dialog */}
      {showHelpDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">Contactar administrador</h3>
              <button onClick={() => setShowHelpDialog(false)} className="text-2xl text-slate-500 hover:text-slate-700">×</button>
            </div>
            <form onSubmit={handleHelpSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">¿En qué podemos ayudarte?</label>
                <textarea value={helpMessage} onChange={(e) => setHelpMessage(e.target.value)} className="min-h-[100px] w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Describe tu consulta sobre los recursos disponibles..." />
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-xs text-slate-600">
                  <strong>Usuario:</strong> {rol} | <strong>Curso:</strong> {curso || "-"} | <strong>Asignatura:</strong> {asignaturaFiltro || "-"}
                </p>
                <p className="mt-1 text-xs text-slate-500">Perfil local: {viewerProfile.alias}.</p>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 rounded-2xl bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">Enviar consulta</button>
                <button type="button" onClick={() => setShowHelpDialog(false)} className="flex-1 rounded-2xl bg-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-300">Cerrar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* My queries modal */}
      {showMyQueries && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[80vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <h3 className="text-xl font-bold text-slate-800">Mis consultas de ayuda</h3>
              <button onClick={() => setShowMyQueries(false)} className="text-2xl text-slate-500 hover:text-slate-700">×</button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-6">
              {myQueries.length === 0 ? (
                <p className="py-8 text-center text-slate-500">No has realizado consultas aún.</p>
              ) : (
                <div className="space-y-4">
                  {myQueries.map((query) => (
                    <div key={query.id} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
                      <div className="border-b border-slate-200 bg-slate-50/80 p-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={query.estado === "Pendiente" ? "rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800" : "rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800"}>
                            {query.estado}
                          </span>
                          <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600 ring-1 ring-slate-200">{query.fecha}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Tu mensaje</p>
                          <p className="mt-2 text-sm leading-7 text-slate-700">{query.mensaje}</p>
                        </div>
                        {query.respuesta && (
                          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-emerald-800">Respuesta del administrador</span>
                              <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-500 ring-1 ring-emerald-100">{query.fechaRespuesta}</span>
                            </div>
                            <p className="text-sm leading-7 text-slate-700">{query.respuesta}</p>
                          </div>
                        )}
                        <button onClick={() => eliminarConsulta(query.id)} className="mt-4 rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-600">
                          Eliminar consulta
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <AIAssistantPanel
        materials={filtrados}
        role={rol}
        curso={curso}
        periodo={periodo}
        tipo={tipo}
        asignatura={asignaturaFiltro}
        unidad={unidadFiltro}
        viewerAlias={viewerProfile.alias}
        myQueries={myQueries}
        onOpenHelp={() => setShowHelpDialog(true)}
      />
    </div>
  );
}
