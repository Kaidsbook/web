/* eslint-disable react/jsx-no-bind */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaFacebook, FaInstagram, FaLanguage } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

import { Box, Button, Fade, Link, Select, SlideFade, Text, VStack } from '@chakra-ui/react'

import home03 from '../../static/img/hero/home03.jpg'

type BurgerMenuProps = {
  show: boolean
  isHome: boolean
  toggle: (value: boolean) => void
}

function BurgerMenu({ show, isHome, toggle }: BurgerMenuProps): JSX.Element {
  const [t, i18n] = useTranslation()
  const navigate = useNavigate()

  const toggleMenu = () => {
    toggle(!show)
  }

  function smoothTo(selector: string) {
    const element = document.querySelector(selector)
    element?.scrollIntoView({ behavior: 'smooth' })
    toggleMenu()
  }

  function changeLanguage(event: React.ChangeEvent<HTMLSelectElement>) {
    i18n.changeLanguage(event.target.value)
  }

  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = '15px'
    }
    return () => {
      document.body.style.overflow = 'unset'
      document.body.style.paddingRight = '0px'
    }
  }, [show])

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>
      {show && (
        <Box
          position="absolute"
          w="100%"
          h="100vh"
          mt="80vh"
          backgroundImage={home03}
          backgroundSize="cover"
          backgroundPosition="center"
        >
          <SlideFade in={show}>
            <VStack mt="20vh" spacing={2}>
              {!isHome && (
                <Fade in={show}>
                  <Box pt="10vh" pb="10vh">
                    <Link
                      variant="burgerLink"
                      fontFamily="Raleway-SemiBold"
                      href="#contacto"
                      onClick={(event) => {
                        event.preventDefault()
                        toggle(false)
                        navigate('/')
                      }}
                    >
                      {t('nav_home')}
                    </Link>
                  </Box>
                </Fade>
              )}
              {isHome && (
                <Fade in={show}>
                  <Link
                    variant="burgerLink"
                    fontFamily="Raleway-SemiBold"
                    href="#contacto"
                    onClick={(event) => {
                      event.preventDefault()
                      smoothTo('#home')
                    }}
                  >
                    {t('nav_home')}
                  </Link>
                </Fade>
              )}
              {isHome && (
                <Fade in={show}>
                  <Link
                    variant="burgerLink"
                    href="#contacto"
                    onClick={(event) => {
                      event.preventDefault()
                    }}
                  >
                    {t('nav_us')}
                  </Link>
                </Fade>
              )}
              {isHome && (
                <Fade in={show}>
                  <Link
                    variant="burgerLink"
                    href="#contacto"
                    onClick={(event) => {
                      event.preventDefault()
                      navigate('/crear')
                    }}
                  >
                    {t('nav_create')}
                  </Link>
                </Fade>
              )}
              {isHome && (
                <Fade in={show}>
                  <Link
                    variant="burgerLink"
                    href="#contacto"
                    onClick={(event) => {
                      event.preventDefault()
                      smoothTo('#contacto')
                    }}
                  >
                    {t('nav_contact')}
                  </Link>
                </Fade>
              )}
              <Box pt="20px">
                <Select
                  background="primary"
                  color="#995429"
                  height="40px"
                  width="120px"
                  borderRadius="full"
                  icon={<FaLanguage />}
                  onChange={changeLanguage}
                >
                  <option value="es" selected={i18n.language === 'es'}>
                    Español
                  </option>
                  <option value="en" selected={i18n.language === 'en'}>
                    English
                  </option>
                </Select>
              </Box>
              <Box pt="50" textAlign="center" w="70%">
                <Text
                  padding="0"
                  color="primary"
                  margin="0"
                  fontWeight="bold"
                  fontFamily="Raleway-SemiBold"
                  fontSize="xl"
                >
                  {t('footer_invite_1')}
                </Text>
                <br />
                <Text
                  padding="0"
                  margin="0"
                  mt="-20px"
                  fontWeight="thin"
                  fontFamily="Raleway-SemiBold"
                  textTransform="capitalize"
                  color="primary"
                >
                  {t('footer_invite_2')}
                </Text>
              </Box>
              <Box pt="30" textTransform="uppercase" color="primary">
                {t('follow_us')}
              </Box>
              <Box>
                <Link href="https://www.facebook.com/profile.php?id=100095183237262" isExternal>
                  <Button variant="headersocial" mr={4}>
                    <FaFacebook />
                  </Button>
                </Link>
                <Link href="https://www.instagram.com/kaidsbook/" isExternal>
                  <Button variant="headersocial">
                    <FaInstagram />
                  </Button>
                </Link>
              </Box>
            </VStack>
          </SlideFade>
        </Box>
      )}
    </>
  )
}

export default BurgerMenu
