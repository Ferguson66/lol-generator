# LOL Generator

A joke generator built with **React**, **TypeScript** and **Vite**. It fetches random two-part jokes from [JokeAPI](https://v2.jokeapi.dev) and lets you reveal the punchline with a random funny GIF.

**Live demo:** https://Ferguson66.github.io/lol-generator/

## Project structure

The project follows **Atomic Design** principles, and all API access is isolated in a service file.

```
src/
├── types/
│   └── Joke.ts            # Types for the API response
├── services/
│   └── jokeApi.ts         # The only place where fetch is used
└── components/
    ├── atoms/             # Title, Text, Button, Image
    ├── molecules/         # Punchline, ErrorMessage
    ├── organisms/         # JokeCard
    ├── templates/         # MainTemplate
    └── pages/             # JokePage (state and logic)
```