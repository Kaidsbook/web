/* eslint-disable react/jsx-no-bind */
/* eslint-disable no-console */
/* eslint-disable import/no-extraneous-dependencies */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaFacebook, FaInstagram, FaLanguage } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

import { Box, Button, Flex, Image, Link, Select } from '@chakra-ui/react'

import logo from '../static/logo.svg'

import BurgerMenu from './mobile/BurgerMenu'

const isMobile = window.innerWidth < 768

const linkSpace = { base: 0, sm: 0, md: 2, lg: 5, xl: 6 }

interface HeaderProps {
  toggleMenu: boolean
  setToggleMenu: React.Dispatch<React.SetStateAction<boolean>>
  isHome: boolean
}

function Header({ toggleMenu, setToggleMenu, isHome }: HeaderProps): JSX.Element {
  const [isScrolled, setIsScrolled] = useState(false)
  const [t, i18n] = useTranslation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function smoothTo(selector: string) {
    const element = document.querySelector(selector)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  function changeLanguage(event: React.ChangeEvent<HTMLSelectElement>) {
    i18n.changeLanguage(event.target.value)
  }

  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      wrap="wrap"
      color="#fff"
      position="fixed"
      top="0"
      left="0"
      width="100%"
      zIndex="100"
      bg={isScrolled ? 'rgba(69, 26, 82, 0.6)' : 'transparent'}
      transition="background-color 0.2s ease-out"
    // background={{ base: 'red', sm: 'blue', md: 'green', lg: 'black', xl: 'yellow' }}
    >
      <BurgerMenu show={toggleMenu} isHome toggle={setToggleMenu} />

      <Box padding={isScrolled ? '20px' : '40px'} transition="padding 0.2s ease-out" zIndex="3">
        <Link
          href="/"
          onClick={(event) => {
            event.preventDefault()
            if (isHome) {
              smoothTo('#home')
            } else {
              navigate('/')
            }
          }}
        >
          <Image
            src={logo}
            alt=""
            h={isScrolled || isMobile ? '56px' : '92px'}
            transition="height 0.2s ease-out"
            ml={{ base: 0, sm: 0, md: 0, lg: 10, xl: 20 }}
          />
        </Link>
      </Box>

      <Box display={{ base: 'block', md: 'none' }} zIndex="2" onClick={() => setToggleMenu(!toggleMenu)} pr="20px">
        <svg fill="#fff" width="24px" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <title>Menu</title>
          <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
        </svg>
      </Box>
      {!toggleMenu && (
        <Box
          display={{ base: 'none', md: 'flex' }}
          width={{ base: 'full', md: 'auto' }}
          paddingLeft="0%"
          alignItems="center"
          flexGrow={1}
          justifyContent="center"
        >
          <Link
            mr={linkSpace}
            variant="navLink"
            textUnderlineOffset="10px"
            href="/"
            onClick={(event) => {
              event.preventDefault()
              if (isHome) {
                smoothTo('#home')
              } else {
                navigate('/')
              }
            }}
          >
            {t('nav_home')}
          </Link>

          <Link
            href="/nosotros"
            mr={linkSpace}
            variant="navLink"
            textUnderlineOffset="10px"
            onClick={(event) => {
              event.preventDefault()
              navigate('/nosotros')
            }}
          >
            {t('nav_us')}
          </Link>

          <Link
            mr={linkSpace}
            variant="navLink"
            textUnderlineOffset="10px"
            href={isHome ? '#comenzar' : '/crear'}
            onClick={(event) => {
              event.preventDefault()
              if (isHome) {
                smoothTo('#comenzar')
              } else {
                navigate('/crear')
              }
            }}
          >
            {t('nav_create')}
          </Link>

          <Link
            mr={linkSpace}
            variant="navLink"
            textUnderlineOffset="10px"
            href={isHome ? '#contacto' : '/#contacto'}
            onClick={(event) => {
              event.preventDefault()
              if (isHome) {
                smoothTo('#contacto')
              } else {
                navigate('/')
                setTimeout(() => {
                  const element = document.querySelector('#contacto')
                  element?.scrollIntoView({ behavior: 'smooth' })
                }, 500)
              }
            }}
          >
            {t('nav_contact')}
          </Link>
        </Box>
      )}
      {!toggleMenu && (
        <Box
          display={{ base: 'none', sm: 'none', md: 'flex' }}
          alignItems="center"
          mr={{ base: 0, sm: 0, md: 0, xl: 10, '2xl': 20 }}
        >
          <Select
            background="primary"
            color="#995429"
            height="40px"
            width="120px"
            borderRadius="full"
            mr={5}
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
          <Box display={{ base: 'none', md: 'none', xl: 'flex' }}>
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
        </Box>
      )}
    </Flex>
  )
}

export default Header
