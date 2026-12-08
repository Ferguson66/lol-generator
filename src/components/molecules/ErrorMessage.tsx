import Text from '../atoms/Text'
import Image from '../atoms/Image'

type ErrorMessageProps = {
  message: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div>
      <Text>{message}</Text>
      <Image src={`${import.meta.env.BASE_URL}img/sad-pikachu.gif`} alt="no joke :(" />
    </div>
  )
}
