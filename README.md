# PDF Summarizer

Resume un PDF con IA, pregúntale lo que quieras y **comprueba cada respuesta en su página de origen**.

![Pantalla de inicio de PDF Summarizer](docs/landing.png)

[![CI](https://github.com/maurolores92/ai-pdf-summarizer/actions/workflows/ci.yml/badge.svg)](https://github.com/maurolores92/ai-pdf-summarizer/actions/workflows/ci.yml)

## Qué hace

- **Tres formatos de resumen:** breve, puntos clave o detallado por secciones.
- **Citas verificables:** cada afirmación enlaza a su página, que se abre junto al texto.
- **Preguntas sobre el documento:** busca los fragmentos relevantes en todo el PDF y responde con citas.
- **Respuestas en streaming**, que puedes detener en cualquier momento.
- **Exportación:** copia el resumen o descárgalo en Markdown.
- **Documento de ejemplo** para probar la aplicación sin subir nada.
- Diseño adaptable, modo oscuro según el sistema y navegación por teclado.

## Stack

| Área           | Tecnología                                      |
| -------------- | ----------------------------------------------- |
| Framework      | Next.js 16 (App Router), React 19, TypeScript 6 |
| Estilos        | Tailwind CSS 4                                  |
| IA             | AI SDK 7 con Groq (`openai/gpt-oss-120b`)       |
| Lectura de PDF | PDF.js 6, en el navegador                       |
| Validación     | Zod 4                                           |
| Calidad        | Vitest 5, ESLint 10, Prettier, GitHub Actions   |

## Empezar

Necesitas Node.js 22.13 o superior y una [clave gratuita de Groq](https://console.groq.com/keys).

```bash
git clone https://github.com/maurolores92/ai-pdf-summarizer.git
cd ai-pdf-summarizer
npm install
cp .env.example .env.local
```

Añade tu clave a `.env.local` y arranca la aplicación:

```bash
npm run dev
```

Estará disponible en <http://localhost:3000>.

| Variable       | Obligatoria | Descripción                                              |
| -------------- | ----------- | -------------------------------------------------------- |
| `GROQ_API_KEY` | Sí          | Clave de la API de Groq. Solo se usa en el servidor.     |
| `GROQ_MODEL`   | No          | Modelo que se usará. Por defecto, `openai/gpt-oss-120b`. |

## Cómo funciona

```mermaid
flowchart LR
  PDF -->|PDF.js en el navegador| Texto[Texto por página]
  Texto -->|Extracto de todas las páginas| Resumen["/api/summary"]
  Texto -->|Fragmentos relevantes, BM25| Chat["/api/chat"]
  Resumen --> Groq
  Chat --> Groq
  Groq -->|Streaming con citas| UI[Resumen y respuestas]
  UI -->|Clic en una cita| Visor[Página del PDF]
```

### Decisiones técnicas

- **El archivo no sale del navegador.** PDF.js extrae el texto en el cliente y al servidor solo viaja el texto necesario, que se envía a Groq.
- **Los documentos largos no se cortan por el final.** El límite de texto se reparte entre todas las páginas, y la interfaz avisa cuando el resumen es parcial.
- **Las preguntas no dependen de ese límite.** Un índice BM25 en memoria elige los fragmentos relevantes de todo el documento, sin base de datos vectorial ni _embeddings_.
- **La salida del modelo no es de confianza.** Solo las citas a páginas existentes son interactivas; se descartan los demás enlaces y las imágenes.

### Estructura

```text
src/
├── app/          Rutas, estilos globales y endpoints de la API
├── components/   Componentes compartidos
├── features/     Funcionalidades: document, summary, chat, workspace y landing
├── lib/          Lógica pura y esquemas compartidos entre cliente y servidor
└── server/       Prompts, streaming y errores del proveedor
```

## Scripts

| Comando             | Acción                            |
| ------------------- | --------------------------------- |
| `npm run dev`       | Inicia el servidor de desarrollo  |
| `npm run build`     | Genera la versión de producción   |
| `npm test`          | Ejecuta los tests                 |
| `npm run lint`      | Analiza el código con ESLint      |
| `npm run typecheck` | Comprueba los tipos               |
| `npm run format`    | Da formato al código con Prettier |

## Limitaciones

- Los PDF escaneados necesitan pasar antes por un OCR.
- El tamaño máximo es de 30 MB por archivo.
- El límite de uso por visitante se guarda en la memoria de cada instancia del servidor: frena el abuso ocasional, pero no es una cuota estricta.
- Las citas las genera el modelo: ayudan a verificar, pero no garantizan que la respuesta sea correcta.

## Autor

**Mauricio Lores** · [GitHub](https://github.com/maurolores92) · [LinkedIn](https://www.linkedin.com/in/mauriciolores/)

## Licencia

[MIT](LICENSE)
