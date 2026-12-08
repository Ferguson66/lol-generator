import './Text.css'

type TextProps = {
  children: string
}

export default function Text({ children }: TextProps) {
  return <p className="text">{children}</p>
}
