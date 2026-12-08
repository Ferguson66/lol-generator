# LOL Generator (React + TypeScript)

Generador de chistes con React, TypeScript y Vite. Usa [JokeAPI](https://v2.jokeapi.dev) con el
filtro seguro activado (`safe-mode` + `blacklistFlags`).

## Estructura

```
src/
├── types/Joke.ts            # Tipos de la respuesta de la API
├── services/jokeApi.ts      # Único sitio donde se hace fetch
└── components/              # Atomic Design
    ├── atoms/               # Title, Text, Button, Image
    ├── molecules/           # Punchline, ErrorMessage
    ├── organisms/           # JokeCard
    ├── templates/           # MainTemplate
    └── pages/               # JokePage (estado y lógica)
```

## Ejecutar en local

```bash
npm install
npm run dev
```

## Despliegue en GitHub Pages

1. En `vite.config.ts`, deja `base` con el nombre exacto de tu repositorio: `'/nombre-del-repo/'`.
2. Sube el proyecto a GitHub (rama `main`).
3. Ejecuta:

```bash
npm run deploy
```

   Esto compila el proyecto (`tsc && vite build`) y publica la carpeta `dist` en la rama `gh-pages`.
4. En GitHub: **Settings → Pages → Source: Deploy from a branch → rama `gh-pages`, carpeta `/ (root)`**.

La web quedará en `https://TU-USUARIO.github.io/nombre-del-repo/`.
