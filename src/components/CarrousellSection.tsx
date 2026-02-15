import { useEffect, useRef, useState } from 'react'

import { Box, HStack, Image } from '@chakra-ui/react'

import background from '../static/img/carousell/background-carrusel.jpg'
import foreground1 from '../static/img/carousell/carrusel01.png'
import foreground2 from '../static/img/carousell/carrusel02.png'

const imageStyle = {}
const marginTop = {}

const isMobile = window.innerWidth > 768

function CarrousellSection(): JSX.Element {
  const initialPosition = -window.innerWidth * 1.5
  const boxRef = useRef<HTMLDivElement>(null)
  const [moveLeft, setMoveLeft] = useState(initialPosition)
  const [downPosition, setDownPosition] = useState(0)
  const [isMouseDown, setIsMouseDown] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const multiplier = isMobile ? 6 : 24
      if (isMouseDown) return
      if (moveLeft > window.innerWidth * multiplier) {
        setMoveLeft(initialPosition)
      } else setMoveLeft(moveLeft + 2)
    }, 10)
    return () => clearInterval(interval)
  }, [initialPosition, isMouseDown, moveLeft])

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsMouseDown(true)
    const { clientX } = event
    setDownPosition(clientX)
  }

  const handleTouchDown = (event: React.TouchEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsMouseDown(true)
    const touch = event.touches[0]
    const clientX = touch.pageX
    setDownPosition(clientX)
  }

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!isMouseDown) return
    const { clientX } = event
    const delta = clientX - downPosition
    // console.log(clientX)
    setMoveLeft(moveLeft - delta)
    setDownPosition(clientX)
  }

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!isMouseDown) return

    const touch = event.touches[0]
    const clientX = touch.pageX
    const delta = clientX - downPosition
    // console.log(clientX)
    setMoveLeft(moveLeft - delta)
    setDownPosition(clientX)
  }

  const handleMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsMouseDown(false)
  }

  const handleTouchUp = (event: React.TouchEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsMouseDown(false)
  }

  return (
    <Box
      ref={boxRef}
      position="relative"
      backgroundImage={`url(${background})`}
      backgroundColor="black"
      backgroundSize="cover"
      backgroundPosition="center"
      w="100%"
      h="100vh"
      overflow="hidden"
    >
      <Box
        position="absolute"
        // left="-50%"
        right={`${Math.round(moveLeft)}px`}
        top="0"
        bottom={{ base: '-90%', sm: '-70%' }}
        margin="auto"
        width="160%"
        height="160%"
        background="rgba(0,0,0,0.01)"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchDown}
        onTouchEnd={handleTouchUp}
        onTouchMove={handleTouchMove}
      >
        <HStack spacing="24px" mt={marginTop} minW={{ base: '300%', sm: '100%' }}>
          <Image src={foreground1} height={imageStyle} />
          <Image src={foreground2} height={imageStyle} />
          <Image src={foreground1} height={imageStyle} />
          <Image src={foreground2} height={imageStyle} />
        </HStack>
      </Box>
    </Box>
  )
}

export default CarrousellSection
