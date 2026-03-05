import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useInViewport } from 'react-in-viewport'
import { useNavigate } from 'react-router-dom'

import { Box, Button, Fade, Image, Text } from '@chakra-ui/react'

import background from '../static/fondo_nena.jpg'
import nena from '../static/img/nena.png'
import logo from '../static/logo.svg'

const defaultMargin = window.innerWidth > 768 ? '-300px' : '0px'

function NenaSection(): JSX.Element {
  const navigate = useNavigate()
  const ref = useRef(null)
  const { inViewport } = useInViewport(ref, { rootMargin: defaultMargin }, { disconnectOnLeave: false })

  const [scrollLevel, setIScrollLevel] = useState(0)
  const [t] = useTranslation()

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      setIScrollLevel(scrollTop)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function calculateScrollLogo(level: number) {
    let offset = 400 - level * 0.3
    if (offset < 150) offset = 150
    return offset
  }
  function calculateScrollStyleLogo(level: number) {
    return `${calculateScrollLogo(level)}px `
  }

  function calculateScrollNena(level: number) {
    let baseOffset = 1000
    let maxOffset = 200

    if (window.innerWidth < 1400) {
      baseOffset = 900
      maxOffset = 200
    }

    if (window.innerWidth < 500) {
      baseOffset = 1250
      maxOffset = 520
    }
    let offset = baseOffset - level * 0.5

    // if (window.innerWidth < 768) baseOffset = 1250
    // console.log('offset', offset, window.innerWidth)

    if (offset < maxOffset) offset = maxOffset
    return offset
  }
  function calculateScrollStyleNena(level: number) {
    return `center ${calculateScrollNena(level)}px `
  }

  const containerHeight = { md: '160vh', sm: '140vh', '2xl': '200vh' }
  return (
    <Box
      h={containerHeight}
      backgroundColor="primaryText"
      display="flex"
      justifyContent="center"
      ref={ref}
      backgroundImage={background}
      backgroundPosition="center"
      backgroundRepeat="no-repeat"
      position="relative"
      overflow="hidden"
    >
      <Box
        textAlign="center"
        backgroundImage={`url(${nena})`}
        backgroundSize="contain"
        backgroundPosition={calculateScrollStyleNena(scrollLevel)}
        backgroundRepeat="no-repeat"
        width="100%"
        h={containerHeight}
        position="absolute"
        zIndex={0}
        opacity={0.95}
      />

      {/* Cajas difuminadas a los lados, ahora MÁS FINAS y con transición SUAVE (sin bloques sólidos del 40%) para no tapar el libro original iluminado ni su logo propio */}
      {/* zIndex={0} asegura que tapen los bordes de la niña pero NO el texto (que tiene zIndex={1}) */}
      <Box position="absolute" top={0} left={0} w={{ base: '0', lg: '15vw', '2xl': '20vw' }} h="100%" bg="linear-gradient(to right, var(--chakra-colors-primaryText) 0%, transparent 100%)" zIndex={0} pointerEvents="none" />
      <Box position="absolute" top={0} right={0} w={{ base: '0', lg: '15vw', '2xl': '20vw' }} h="100%" bg="linear-gradient(to left, var(--chakra-colors-primaryText) 0%, transparent 100%)" zIndex={0} pointerEvents="none" />
      <Box position="absolute" bottom={0} left={0} w="100%" h="15vh" bg="linear-gradient(to top, var(--chakra-colors-primaryText) 0%, transparent 100%)" zIndex={0} pointerEvents="none" />

      <Box zIndex={1} position="absolute">
        <Fade in={inViewport} transition={{ enter: { duration: 1 } }}>
          <Box mt={calculateScrollStyleLogo(scrollLevel)}>
            <a id="primerospasos-sm" />
            <a id="primerospasos-md" />
            <Image src={logo} alt="" h="138px" margin="0 auto 100px" />
          </Box>
        </Fade>
        <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.2 } }}>
          <Text
            variant="subtitle"
            textAlign="center"
            margin="auto"
            mt="40px"
            width={{ base: '50%' }}
            className="hero-text"
            padding={{ base: '0', sm: '10' }}
          >
            {t('section1_intro')}
          </Text>
        </Fade>
        <a id="primerospasos" />
        <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.4 } }}>
          <Text
            fontSize={{ base: '4xl', md: '5xl', lg: '100px', '2xl': '140px' }}
            variant="primary"
            textAlign="center"
            textTransform="lowercase"
            fontFamily="BrotherBold"
            className="hero-text"
            mt={{ base: '200px', sm: '100px', md: '110px', '2xl': '250px' }}
          >
            {t('section1_title')}
          </Text>
        </Fade>
        <Text
          variant="subtitle"
          textAlign="center"
          mt={{ base: '0px', '2xl': '40px' }}
          width={{ base: '60%' }}
          margin="auto"
          className="hero-text"
          padding={{ base: '0', sm: '10' }}
        >
          {t('section1_description')}
        </Text>
        <Box textAlign="center">
          <Button
            variant="hero"
            size="lg"
            mt={{ base: '10px', '2xl': '50px' }}
            h={{ base: '75px', sm: '71px' }}
            w="211px"
            className="hero-action"
            as="a"
            href="#comenzar"
            onClick={(event) => {
              event.preventDefault()

              navigate('/crear')

              // const element = document.querySelector('#comenzar')
              // element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {t('section1_button')}
          </Button>
        </Box>
      </Box>
    </Box >
  )
}

export default NenaSection
