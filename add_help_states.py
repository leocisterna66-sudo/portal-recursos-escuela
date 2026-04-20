#!/usr/bin/env python3
import os

# Read the file
with open(r'C:\Users\Leonardo\portal-recursos-escuela\src\App.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the position after editingId and before handleRoleChange
search_text = 'const [editingId, setEditingId] = useState(null);'
insert_pos = content.find(search_text)

if insert_pos != -1:
    # Find the end of this line
    line_end = content.find('\n', insert_pos)
    
    # Insert new states after this line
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
    
    content = content[:line_end] + new_states + content[line_end:]
    
    # Write back
    with open(r'C:\Users\Leonardo\portal-recursos-escuela\src\App.jsx', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Estados de ayuda agregados exitosamente")
else:
    print("No se encontró la línea")
