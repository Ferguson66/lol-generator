// src/services/jokeApi.ts
// Toda la lógica de acceso a la API vive aquí. Los componentes no usan fetch.
import type { JokeApiResponse, TwoPartJoke } from '../types/Joke'

const BASE_URL = 'https://v2.jokeapi.dev/joke/Any'

// safe-mode: excluye la categoría Dark y cualquier chiste con banderas.
// blacklistFlags: refuerzo explícito con todas las banderas.
const QUERY =
  'safe-mode&blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=twopart'

export async function getRandomJoke(): Promise<TwoPartJoke> {
  let response: Response

  try {
    response = await fetch(`${BASE_URL}?${QUERY}`)
  } catch {
    throw new Error('Could not reach the server. Check your connection.')
  }

  // La API devuelve un JSON con "error: true" incluso en respuestas 4xx
  const data: JokeApiResponse = await response.json()

  if (data.error) {
    throw new Error(data.message)
  }

  return data
}
