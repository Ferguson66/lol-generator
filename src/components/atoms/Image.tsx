import './Image.css'

type ImageProps = {
  src: string
  alt: string
}

export default function Image({ src, alt }: ImageProps) {
  return <img className="image" src={src} alt={alt} />
}
