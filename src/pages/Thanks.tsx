/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable @typescript-eslint/no-empty-function */
// import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import ReactPixel from 'react-facebook-pixel'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { Box, Button, Fade, Flex, Image, Link, SimpleGrid, Text } from '@chakra-ui/react'

import Header from '../components/Header'
import background from '../static/img/thanks/thanks.jpg'
import book from '../static/img/thanks/thanks_book.png'
import backgroundm from '../static/img/thanks/thanksm.jpg'
import SurveyModal from '../components/SurveyModal'

const isMobile = window.innerWidth < 768
const titleFontsize = { base: '6xl', md: '6xl', lg: '7xl' }
const titleMT = { base: '0' }
// const titleMT = { base: '45vh', '2xl': 400 }
const subtitleMT = { base: '2vh', md: 6, lg: 3 }
const buttonMT = { base: '6vh', md: 10, '2xl': 16 }

const defaultMargin = window.innerWidth > 768 ? '-300px' : '0px'

function Thanks(): JSX.Element {
  const [t] = useTranslation()
  const navigate = useNavigate()
  const [showFeedbackModal, setShowFeedbackModal] = useState(true)
  const ref = useRef(null)

  const [toggleMenu, setToggleMenu] = useState(false)

  useEffect(() => {
    ReactPixel.pageView()
    ReactPixel.track('PurchaseCompleted')
  })

  return (
    <Flex direction="column" minHeight="100vh">
      <SurveyModal showModal={showFeedbackModal} modalHook={setShowFeedbackModal} />
      <Header toggleMenu={toggleMenu} setToggleMenu={setToggleMenu} isHome={false} />
      {!toggleMenu && (
        <Box
          backgroundImage={`url(${isMobile ? background : backgroundm})`}
          backgroundColor="black"
          backgroundSize="cover"
          backgroundPosition="center"
          w="100%"
          h="100vh"
        >
          <SimpleGrid columns={{ base: 1, md: 2 }} w="100%" h="100vh">
            {isMobile && (
              <Flex direction="column" align="center" justify="center" mt={titleMT} pt="70px" height="40vh">
                <Image src={book} height="100%" mt="120px" />
              </Flex>
            )}
            <Flex direction="column" align="center" justify="center" mt={{ base: -280, sm: 150 }}>
              <Text
                fontSize={titleFontsize}
                variant="primary"
                textAlign="center"
                textTransform="lowercase"
                fontFamily="BrotherBold"
                lineHeight="1"
                ml={{ base: '0%', md: '0%' }}
                width={{ base: '95%', md: '50%', sm: 1200 }}
              >
                {t('thanks_title')}
              </Text>
              <Link
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/')
                  // smoothTo('#comenzar')
                }}
              >
                <Button
                  variant="heroinvert"
                  size="lg"
                  mt={{ base: 5, md: 10 }}
                  h={{ base: '75px', sm: '91px' }}
                  w="211px"
                  // onClick={() => buttonAction(false)}
                >
                  {t('thanks_button')}
                </Button>
              </Link>
              {/* <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.2 } }}> */}
              <Text
                variant="subtitle"
                textAlign="center"
                width={{ base: '95%', md: '600px', sm: 1200 }}
                ml={{ base: '5%', md: 0 }}
                mt={subtitleMT}
                padding={{ base: '0px', sm: '10px 100px' }}
              >
                {t('thanks_description')}
              </Text>
              {/* </Fade> */}
              {/* <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.4 } }}> */}

              {/* </Fade> */}
            </Flex>
            {!isMobile && (
              <Flex direction="column" align="center" justify="center" mt={titleMT} pr="100" pt="100" pl="100">
                <Image src={book} />
              </Flex>
            )}
          </SimpleGrid>
        </Box>
      )}
    </Flex>
  )
}

export default Thanks
