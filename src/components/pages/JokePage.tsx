import { useState } from 'react'

import MainTemplate from '../templates/MainTemplate'
import Title from '../atoms/Title'
import Button from '../atoms/Button'
import JokeCard from '../organisms/JokeCard'
import ErrorMessage from '../molecules/ErrorMessage'
import { getRandomJoke } from '../../services/jokeApi'
import type { TwoPartJoke } from '../../types/Joke'

const TOTAL_GIFS = 7 // lol0.gif ... lol6.gif

export default function JokePage() {
  const [joke, setJoke] = useState<TwoPartJoke | null>(null)
  const [showPunchline, setShowPunchline] = useState<boolean>(false)
  const [gifNumber, setGifNumber] = useState<number>(0)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const loadJoke = async () => {
    setLoading(true)
    try {
      const newJoke = await getRandomJoke()
      setJoke(newJoke)
      setShowPunchline(false)
      setGifNumber(Math.floor(Math.random() * TOTAL_GIFS))
      setError(null)
    } catch (err) {
      console.error(err)
      setJoke(null)
      setError("Something went wrong with the connection, it's no joke :(")
    } finally {
      setLoading(false)
    }
  }

  const gifSrc = `${import.meta.env.BASE_URL}img/lol${gifNumber}.gif`

  return (
    <MainTemplate
      title={<Title text="LOL Generator" />}
      action={
        <Button onClick={loadJoke} disabled={loading}>
          {loading ? 'Loading...' : 'Get Joke'}
        </Button>
      }
    >
      {error && <ErrorMessage message={error} />}

      {joke && (
        <JokeCard
          joke={joke}
          showPunchline={showPunchline}
          gifSrc={gifSrc}
          onReveal={() => setShowPunchline(true)}
        />
      )}
    </MainTemplate>
  )
}
