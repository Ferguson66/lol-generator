import Text from '../atoms/Text'
import Image from '../atoms/Image'

type PunchlineProps = {
  text: string
  gifSrc: string
}

export default function Punchline({ text, gifSrc }: PunchlineProps) {
  return (
    <div>
      <Text>{text}</Text>
      <Image src={gifSrc} alt="LOL GIF" />
    </div>
  )
}
