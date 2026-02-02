interface InstagramLogoProps {
  className?: string
}

export default function InstagramLogo({ className = '' }: InstagramLogoProps) {
  return (
    <h1 className={`instagram-wordmark ${className}`} aria-label="Instagram">
      Instagram
    </h1>
  )
}
