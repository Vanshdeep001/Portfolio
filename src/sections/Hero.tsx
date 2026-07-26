import PixelNamePong from '../components/PixelNamePong'

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative w-full h-screen h-[100dvh] overflow-hidden bg-black"
    >
      {/* Pixel-text Pong background (renders the name VANSHDEEP SRIVASTAVA) */}
      <PixelNamePong />
    </section>
  )
}

export default Hero
