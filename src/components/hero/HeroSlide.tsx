/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Box, Button, Flex, Grid, GridItem, HStack, Link, Text } from '@chakra-ui/react'

import videosample from '../../static/img/homemobile/videopreview.jpg'

import '../../styles/css/fonts.css'
import './HeroSection.css'

export interface HeroSlideProps {
  key: string
  title: string
  subtitle: string
  image: string
  prevImage?: string
  slideIndex?: number
  currentSlide?: number
  totalSlides?: number
  nextFunction: () => void
  previousFunction: () => void
}

const arrowTopMargin = { base: 195, md: 230, '2xl': 300 }

export function HeroSlide({
  title,
  subtitle,
  image,
  prevImage,
  slideIndex,
  currentSlide,
  totalSlides,
  nextFunction,
  previousFunction,
}: HeroSlideProps): JSX.Element {
  const [t] = useTranslation()
  const [callToAction, setCallToAction] = useState(t('hero_action'))

  return (
    <Box as="main" scrollSnapAlign="start">
      {image.indexOf('mp4') > -1 && (
        <Box
          as="video"
          controls={false}
          autoPlay
          loop
          muted
          src={`${image}`}
          poster={`${videosample}`}
          objectFit="cover"
          position="absolute"
          zIndex="-1"
          w="100%"
          h="100vh"
          sx={{
            aspectRatio: '16/9',
          }}
        />
      )}
      {image.indexOf('mp4') === -1 && (
        <Box
          key={image}
          backgroundImage={`url(${prevImage})`}
          backgroundColor="black"
          backgroundSize="cover"
          backgroundPosition="center"
          position="absolute"
          w="100%"
          h="100vh"
          zIndex="-2"
        />
      )}
      <Box
        backgroundImage={`url(${image})`}
        backgroundColor="black"
        backgroundSize="cover"
        backgroundPosition="center"
        position="absolute"
        w="100%"
        h="100vh"
        zIndex="-2"
        className="hero-bg-fadein"

        // style={{ animationDelay: '1.2s', animationFillMode: 'backwards' }}
      />
      {/* background={{ base: 'red', sm: 'blue', md: 'green', lg: 'black', xl: 'grey' }} */}
      <Box flexGrow={1}>
        <Grid templateColumns="repeat(5, 1fr)" height="100vh">
          <GridItem>
            <Flex
              direction="column"
              align="center"
              justify="right"
              mt={arrowTopMargin}
              display={{ base: 'none', sm: 'flex' }}
            >
              <Link
                textAlign="right"
                color="primary"
                fontWeight="black"
                fontSize="60px"
                mt={16}
                fontFamily="ConcertOne"
                _hover={{ textDecor: 'none', color: '#C256CB' }}
                onClick={previousFunction}
                className="hero-arrow"
                style={{ animationDelay: '1.2s', animationFillMode: 'backwards' }}
              >
                &rsaquo;
              </Link>
            </Flex>
          </GridItem>
          <GridItem colSpan={3} minWidth={{ base: 'default', '2xl': '920px' }}>
            <Flex
              direction="column"
              align="center"
              justify="center"
              mt={{ base: 300, md: 330, '2xl': 400 }}
              background="red.300"
            >
              <Box width={{ base: '70%', sm: 800 }} mt={{ base: '40px', md: '-70px', xl: '40px' }} position="absolute">
                <Text
                  fontSize={{ base: '4xl', md: '5xl', lg: '70px' }}
                  variant="primary"
                  textAlign="center"
                  textTransform="lowercase"
                  fontFamily="BrotherBold"
                  lineHeight="1"
                  className="hero-text"
                  style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}
                >
                  {title}
                </Text>
              </Box>
              <Box width={{ base: '90%', sm: 800 }} mt={{ base: '40vh', md: '80px', lg: '220px' }} position="absolute">
                <Text
                  variant="subtitle"
                  textAlign="center"
                  padding={{ base: '0px', sm: '10px 100px' }}
                  className="hero-text"
                  style={{ animationDelay: '0.5s', animationFillMode: 'backwards' }}
                >
                  {/* {image} <br />
                  {prevImage} <br />
                  {image.indexOf('mp4')} <br /> */}
                  {subtitle}
                </Text>
              </Box>
              <Box
                width={{ base: '90%', sm: 800 }}
                mt={{ base: '80vh', md: '400px', lg: '450px', xl: '430px', '2xl': '550px' }}
                position="absolute"
                textAlign="center"
              >
                <Button
                  variant="hero"
                  onMouseOver={() => setCallToAction(t('hero_action_hover'))}
                  onMouseOut={() => setCallToAction(t('hero_action'))}
                  size="lg"
                  // mt={{ base: 8, md: 10, '2xl': 16 }}
                  h={{ base: '75px', sm: '71px' }}
                  w={{ base: '170px', sm: '211px' }}
                  className="hero-action"
                  style={{ animationDelay: '1.2s', animationFillMode: 'backwards' }}
                  as="a"
                  href="#comenzar"
                  onClick={(event) => {
                    event.preventDefault()
                    let querySelector = '#comenzar'
                    if (window.innerWidth < 1400) {
                      // console.log('ahoolallalaal')
                      querySelector = '#comenzar'
                    }
                    if (window.innerWidth < 500) {
                      querySelector = '#comenzar'
                    }
                    // console.log(window.innerWidth, querySelector)
                    const element = document.querySelector(querySelector)
                    element?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  {callToAction}
                </Button>
              </Box>
            </Flex>
            <Box
              width="100%"
              pt="48vh"
              textAlign="center"
              display={{ base: 'flex', sm: 'none' }}
              justifyContent="center"
            >
              <HStack>
                {[...Array(totalSlides)].map((_, idx) => (
                  <div
                    key={slideIndex}
                    style={{
                      height: '10px',
                      width: '10px',
                      margin: '5px',
                      borderRadius: '50%',
                      background: currentSlide === idx ? 'white' : 'gray',
                    }}
                  />
                ))}
              </HStack>
            </Box>
          </GridItem>
          <GridItem>
            <Flex
              direction="column"
              align="center"
              justify="right"
              mt={arrowTopMargin}
              display={{ base: 'none', sm: 'flex' }}
            >
              <Link
                textAlign="left"
                color="primary"
                fontWeight="black"
                fontSize="60px"
                mt={16}
                fontFamily="ConcertOne"
                _hover={{ textDecor: 'none', color: '#C256CB' }}
                onClick={nextFunction}
                className="hero-arrow"
                style={{ animationDelay: '1.2s', animationFillMode: 'backwards' }}
              >
                &lsaquo;
              </Link>
            </Flex>
          </GridItem>
        </Grid>
      </Box>
    </Box>
  )
}

HeroSlide.defaultProps = {
  prevImage: '',
}
