# Portal de Recursos Escuela

Aplicación React + Vite para organizar recursos escolares por asignatura, curso, unidad, período y tipo.

## Chat IA integrado

La app incluye un asistente IA que responde usando el contexto visible de la plataforma:

- recursos filtrados actualmente
- rol del usuario
- curso, asignatura, unidad, período y tipo seleccionados
- cantidad de consultas propias registradas

## Configuración

1. Crea un archivo `.env.local` en la raíz del proyecto.
2. Copia el contenido de `.env.example`.
3. Completa `OPENAI_API_KEY` con tu clave.

Variables disponibles:

- `OPENAI_API_KEY`: clave privada de OpenAI para el servidor local
- `OPENAI_MODEL`: modelo a utilizar, por defecto `gpt-5-mini`
- `AI_SERVER_PORT`: puerto del proxy local, por defecto `8787`

## Desarrollo

Abre dos terminales en la raíz del proyecto.

Terminal 1:

```bash
npm run dev:ai
```

Terminal 2:

```bash
npm run dev:web
```

Vite reenviará las llamadas de `/api/ai-chat` al servidor local en `http://127.0.0.1:8787`.

## Notas de seguridad

- La API key no se expone al navegador.
- El frontend conversa solo con el endpoint local `/api/ai-chat`.
- El servidor local usa la Responses API de OpenAI desde Node.
