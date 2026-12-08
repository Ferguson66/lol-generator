import Text from '../atoms/Text'
import Button from '../atoms/Button'
import Punchline from '../molecules/Punchline'
import type { TwoPartJoke } from '../../types/Joke'

type JokeCardProps = {
  joke: TwoPartJoke
  showPunchline: boolean
  gifSrc: string
  onReveal: () => void
}

export default function JokeCard({ joke, showPunchline, gifSrc, onReveal }: JokeCardProps) {
  return (
    <div>
      <Text>{joke.setup}</Text>

      {showPunchline ? (
        <Punchline text={joke.delivery} gifSrc={gifSrc} />
      ) : (
        <Button onClick={onReveal}>Reveal Punchline</Button>
      )}
    </div>
  )
}
