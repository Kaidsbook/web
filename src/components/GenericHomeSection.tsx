import { useEffect, useRef } from 'react'
import { useInViewport } from 'react-in-viewport'

import { Box, Button, Fade, Flex, Text } from '@chakra-ui/react'

export interface GenericHomeProps {
  title: string
  subtitle: string
  buttonText: string
  image: string
  buttonAction: (value: boolean) => void
  titleFontsize?: any
  titleMT?: any
  subtitleMT?: any
  buttonMT?: any
  buttonExtraWidth?: number
}

const defaultMargin = window.innerWidth > 768 ? '-300px' : '0px'

function GenericHomeSection({
  title,
  subtitle,
  buttonText,
  image,
  buttonAction,
  titleFontsize,
  titleMT,
  subtitleMT,
  buttonMT,
  buttonExtraWidth = 0,
}: GenericHomeProps): JSX.Element {
  const ref = useRef(null)
  const { inViewport } = useInViewport(ref, { rootMargin: defaultMargin }, { disconnectOnLeave: false })

  return (
    <Box
      backgroundImage={`url(${image})`}
      backgroundColor="black"
      backgroundSize="cover"
      backgroundPosition="center"
      w="100%"
      h="100vh"
      ref={ref}
    >
      <Flex direction="column" align="center" justify="center" mt={titleMT}>
        <Fade in={inViewport} transition={{ enter: { duration: 1 } }}>
          <Text
            fontSize={titleFontsize}
            variant="primary"
            textAlign="center"
            textTransform="lowercase"
            fontFamily="BrotherBold"
            lineHeight="1"
            pl={{ base: '5%', md: 10 }}
            width={{ base: '95%', md: 600, sm: 1200 }}
          >
            {title}
          </Text>
        </Fade>
        <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.2 } }}>
          {subtitle && (
            <Text
              variant="subtitle"
              textAlign="center"
              width={{ base: '90%', md: 900 }}
              ml={{ base: '5%', md: 0 }}
              mt={subtitleMT}
              padding={{ base: '0px', sm: '10px 100px' }}
            >
              {subtitle}
            </Text>
          )}
        </Fade>
        {buttonText && (
          <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.4 } }}>
            <Button
              variant="hero"
              size="lg"
              mt={buttonMT}
              h={{ base: '75px', sm: '71px' }}
              w={`${buttonExtraWidth + 211}px`}
              onClick={() => buttonAction(false)}
            >
              {buttonText}
            </Button>
          </Fade>
        )}
      </Flex>
    </Box>
  )
}

export default GenericHomeSection
