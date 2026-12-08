# Bigotes de Villagatos · Habla con los gatos de la protectora

Web para una protectora de gatos con un chatbot en el que el visitante **charla con cada gato en adopción**, que responde con su propia personalidad e historia.

> La protectora, los gatos, las historias y los datos de contacto y donación son **ficticios**. Las imágenes son ilustraciones generadas para el repositorio.

Fue mi primer proyecto con modelos de lenguaje (2025). La integración con la API de OpenAI está hecha a mano, con `HttpClient` y sin SDK.

## Cómo funciona el chat

1. Las fichas de los gatos (nombre, edad, personalidad e historia) están en `BigotesVillagatos.Backend/Data/cats.json`.
2. `PromptBuilder` rellena la plantilla `Prompts/base_prompt.txt` con la ficha y crea el *system prompt* del personaje, con normas para no salir del papel.
3. `POST /api/chat` recibe el gato elegido y el mensaje, llama a `/v1/chat/completions` de OpenAI y devuelve la respuesta.
4. `GET /api/cats` da la lista de gatos al frontend.

Cada mensaje se envía solo, sin el historial: el gato no recuerda lo anterior de la conversación. Está hecho con `gpt-3.5-turbo`, el modelo que usé en 2025.

## Tecnologías

- **Backend:** ASP.NET Core 8 (Web API), C#, Swagger, Docker
- **Frontend:** React 19 + TypeScript (Create React App), React Router
- **IA:** API de OpenAI (chat completions) con un prompt por personaje

## Cómo probarlo

1. Crea `BigotesVillagatos.Backend/.env` con tu clave: `OPENAI_API_KEY=...`. El archivo está en `.gitignore`.
2. Backend: `cd BigotesVillagatos.Backend` y `dotnet run`. Arranca en `http://localhost:5181`.
3. Frontend: `cd frontend`, `npm install` y `npm start`. Se abre en `http://localhost:3000` y redirige `/api` al backend.

Para servirlo todo desde el backend, ejecuta `npm run build` y copia el contenido de `frontend/build` en `BigotesVillagatos.Backend/wwwroot`.
