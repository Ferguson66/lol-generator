// src/types/Joke.ts
// Tipos de lo que devuelve JokeAPI (https://v2.jokeapi.dev)

export interface JokeFlags {
  nsfw: boolean
  religious: boolean
  political: boolean
  racist: boolean
  sexist: boolean
  explicit: boolean
}

// Chiste de dos partes (setup + delivery). Es el único tipo que pedimos a la API.
export interface TwoPartJoke {
  error: false
  category: string
  type: 'twopart'
  setup: string
  delivery: string
  flags: JokeFlags
  id: number
  safe: boolean
  lang: string
}

// Respuesta cuando la API falla (por ejemplo, 404 o 429)
export interface JokeApiError {
  error: true
  internalError: boolean
  code: number
  message: string
  causedBy: string[]
  additionalInfo: string
  timestamp: number
}

// La API devuelve una de las dos cosas
export type JokeApiResponse = TwoPartJoke | JokeApiError
