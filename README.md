# Nutricion GET App

Proyecto React (Vite) con una función serverless en /api para generar planes mediante proveedores de IA (OpenAI, Gemini, Anthropic).

## Uso local

1. Instala dependencias:
   npm install

2. Crea un archivo .env con tus claves:
   OPENAI_KEY=sk-...
   GEMINI_KEY=...
   ANTHROPIC_KEY=...

3. Ejecuta en desarrollo:
   npm run dev

## Deploy en Vercel

1. Subir repo a GitHub.
2. Importar proyecto en Vercel.
3. Configurar variables de entorno en Vercel (OPENAI_KEY, GEMINI_KEY, ANTHROPIC_KEY).
4. Deploy.
