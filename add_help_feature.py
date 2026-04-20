#!/usr/bin/env python3
# Agregar funcionalidad de ayuda a App.jsx

with open(r'C:\Users\Leonardo\portal-recursos-escuela\src\App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Agregar los estados después de editingId
search = 'const [editingId, setEditingId] = useState(null);'
if search in content:
    new_states = '''
  const [showHelpDialog, setShowHelpDialog] = useState(false);
  const [helpMessage, setHelpMessage] = useState("");
  const [helpRequests, setHelpRequests] = useState(() => {
    try {
      const saved = localStorage.getItem("solicitudesAyuda");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });'''
    content = content.replace(search, search + new_states)

# 2. Agregar la función handleHelpSubmit después de iconoTipo
search2 = 'return "📁";\n  };'
if search2 in content:
    new_func = '''

  const handleHelpSubmit = (e) => {
    e.preventDefault();
    if (!helpMessage.trim()) return;
    
    const newRequest = {
      id: Date.now(),
      mensaje: helpMessage,
      fecha: new Date().toLocaleString("es-ES"),
      usuario: rol,
      curso: curso,
    };

    const updated = [newRequest, ...helpRequests];
    setHelpRequests(updated);
    localStorage.setItem("solicitudesAyuda", JSON.stringify(updated));
    setHelpMessage("");
    alert("Solicitud enviada. Gracias por usar nuestro sistema de ayuda.");
  };'''
    content = content.replace(search2, search2 + new_func)

# 3. Agregar el botón flotante y modal antes del cierre final
# Buscar el último </div> y agregar antes
last_div = content.rfind('</div>\n  );\n}')
if last_div != -1:
    floating_button_and_modal = '''

      {/* Botón flotante de ayuda */}
      <button
        onClick={() => setShowHelpDialog(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-2xl hover:shadow-xl hover:scale-110 transition-all font-bold text-2xl flex items-center justify-center z-40"
        title="¿Necesitas ayuda?"
      >
        ❓
      </button>

      {/* Modal de ayuda */}
      {showHelpDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-800">Solicitar ayuda</h3>
              <button
                onClick={() => setShowHelpDialog(false)}
                className="text-slate-500 hover:text-slate-700 text-2xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleHelpSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700">
                  ¿En qué podemos ayudarte?
                </label>
                <textarea
                  value={helpMessage}
                  onChange={(e) => setHelpMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Cuéntanos si necesitas ayuda con un documento o sobre una materia específica..."
                />
              </div>

              <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200">
                <p className="text-xs text-slate-600">
                  <strong>Usuario:</strong> {rol} | <strong>Curso:</strong> {curso}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-2xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
                >
                  Enviar solicitud
                </button>
                <button
                  type="button"
                  onClick={() => setShowHelpDialog(false)}
                  className="flex-1 px-4 py-2 rounded-2xl bg-slate-200 text-slate-700 font-medium hover:bg-slate-300 transition"
                >
                  Cerrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
'''
    content = content[:last_div] + floating_button_and_modal + '\n' + content[last_div:]

# Guardar el archivo
with open(r'C:\Users\Leonardo\portal-recursos-escuela\src\App.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Funcionalidad de ayuda agregada exitosamente a App.jsx")
