/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable @typescript-eslint/no-empty-function */
// import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { Flex } from '@chakra-ui/react'

import CarrousellSection from '../components/CarrousellSection'
import FooterSection from '../components/FooterSection'
import GenericHomeSection from '../components/GenericHomeSection'
import Header from '../components/Header'
import HeroSection from '../components/hero/HeroSection'
import MobileNenaSection from '../components/MobileNenaSection'
import NenaSection from '../components/NenaSection'
import SurveyModal from '../components/SurveyModal'
import home4 from '../static/home05.jpg'
// import home5 from '../static/home06.jpg'
import home6 from '../static/home07.jpg'
import home4m from '../static/img/homemobile/02.jpg'
import home6m from '../static/img/homemobile/03.jpg'
import home7m from '../static/img/homemobile/04.jpg'
import home7 from '../static/nenaconlibro.jpg'

const isMobile = window.innerWidth > 768

function Home(): JSX.Element {
  const [t] = useTranslation()
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const navigate = useNavigate()
  const [toggleMenu, setToggleMenu] = useState(false)

  return (
    <>
      <SurveyModal showModal={showFeedbackModal} modalHook={setShowFeedbackModal} />
      <Flex direction="column" minHeight="100vh">
        <Header toggleMenu={toggleMenu} setToggleMenu={setToggleMenu} isHome />
        <a id="home" />
        {!toggleMenu && <HeroSection />}
        {isMobile && <NenaSection />}
        {!isMobile && !toggleMenu && <MobileNenaSection />}
        <a id="comenzar" />
        {!toggleMenu && (
          <GenericHomeSection
            image={isMobile ? home4 : home4m}
            title={t('section2_title')}
            subtitle={t('section2_subtitle')}
            buttonText={t('section2_button')}
            titleFontsize={{ base: '6xl', md: '6xl', lg: '7xl' }}
            titleMT={{ base: '25vh', '2xl': 400 }}
            subtitleMT={{ base: '25vh', md: 6, lg: 3 }}
            buttonMT={{ base: '6vh', md: 10, '2xl': 16 }}
            buttonAction={() => {
              navigate('/crear')
            }}
          />
        )}
        {!toggleMenu && (
          <GenericHomeSection
            image={isMobile ? home6 : home6m}
            title={t('section3_title')}
            subtitle={t('section3_subtitle')}
            buttonText={t('section3_button')}
            titleFontsize={{ base: '6xl', md: '6xl', lg: '7xl' }}
            titleMT={{ base: '45vh', '2xl': 400 }}
            subtitleMT={{ base: '2vh', md: 6, lg: 3 }}
            buttonMT={{ base: '6vh', md: 10, '2xl': 16 }}
            buttonAction={() => {
              navigate('/crear')
            }}
          />
        )}
        {!toggleMenu && <CarrousellSection />}
        {!toggleMenu && (
          <GenericHomeSection
            image={isMobile ? home7 : home7m}
            title={t('section4_title')}
            subtitle=""
            buttonText={t('section4_button')}
            titleFontsize={{ base: '4xl', md: '5xl', lg: '5xl' }}
            titleMT={{ base: '60vh', md: '50vh', '2xl': 400 }}
            subtitleMT={{ base: '2vh', md: 6, lg: 3 }}
            buttonMT={{ base: '4vh', md: 10, '2xl': 16 }}
            buttonExtraWidth={50}
            buttonAction={() => setShowFeedbackModal(true)}
          />
        )}
        <a id="contacto" />
        {!toggleMenu && <FooterSection />}


      </Flex>
    </>
  )
}

export default Home
