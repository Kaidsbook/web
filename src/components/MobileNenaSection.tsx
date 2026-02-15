import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useInViewport } from 'react-in-viewport'

import { Box, Button, Fade, Flex, Text } from '@chakra-ui/react'

import nena from '../static/img/homemobile/01.jpg'

function MobileNenaSection(): JSX.Element {
  const ref = useRef(null)
  const [t] = useTranslation()
  const { inViewport } = useInViewport(ref, { rootMargin: '0px' }, { disconnectOnLeave: false })

  return (
    <Box
      backgroundImage={`url(${nena})`}
      backgroundColor="black"
      backgroundSize="cover"
      backgroundPosition="center"
      w="100%"
      h="100vh"
      ref={ref}
    >
      <Flex direction="column" align="center" justify="center" mt="12vh">
        <Fade in={inViewport} transition={{ enter: { duration: 1 } }}>
          <Text
            fontSize={{ base: '6xl', sm: '5xl' }}
            variant="primary"
            textAlign="center"
            textTransform="lowercase"
            fontFamily="BrotherBold"
            lineHeight="1"
            width={{ base: '70%', sm: '100%' }}
            ml={{ base: '15%', sm: '0%' }}
          >
            {t('section1_title')}
          </Text>
        </Fade>
        <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.2 } }}>
          <Text
            variant="subtitle"
            textAlign="center"
            width={{ base: '100%', md: 900 }}
            mt="3"
            padding={{ base: '0px 20px', sm: '10px 100px' }}
          >
            {t('section1_intro')}
          </Text>
        </Fade>
      </Flex>
    </Box>
  )
}

export default MobileNenaSection
