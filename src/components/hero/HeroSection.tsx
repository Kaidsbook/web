/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { uid } from 'uid'

import { Box } from '@chakra-ui/react'

import videosample from '../../static/hero.mp4'
import hero2 from '../../static/img/hero/home02.jpg'
import hero3 from '../../static/img/hero/home03.jpg'
import hero4 from '../../static/img/hero/home04.jpg'
import videopreview from '../../static/img/homemobile/videopreview.jpg'

import { HeroSlide, HeroSlideProps } from './HeroSlide'

const isIOS = navigator.userAgent.match(/(iPad|iPhone|iPod)/g)

function HeroSection(): JSX.Element {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [prevImage, setPrevImage] = useState('')
  const [t] = useTranslation()

  const touchStart = useRef<number | null>(null)
  const touchEnd = useRef<number | null>(null)

  // the required distance between touchStart and touchEnd to be detected as a swipe
  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null
    touchStart.current = e.targetTouches[0].clientX
  }

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX
  }

  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return
    const distance = touchStart.current - touchEnd.current
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance
    if (isLeftSwipe) handleNextSlide()
    if (isRightSwipe) handlePrevSlide()

    // add your conditional logic here
  }

  useEffect(() => {
    const interval = setInterval(() => {
      handleNextSlide()
    }, 8000)
    return () => clearInterval(interval)
  }, [currentSlide])

  const setSlide = (slide: HeroSlideProps) => (
    <Box onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      <HeroSlide
        key={slide.key}
        title={slide.title}
        subtitle={slide.subtitle}
        image={slide.image}
        prevImage={prevImage}
        slideIndex={currentSlide}
        currentSlide={currentSlide}
        totalSlides={slides.length}
        nextFunction={slide.nextFunction}
        previousFunction={slide.previousFunction}
      />
    </Box>
  )

  const handleNextSlide = () => {
    setPrevImage(slides[currentSlide].image)
    const newSlide = (currentSlide + 1) % slides.length
    setCurrentSlide(newSlide)
    setSlide(slides[newSlide])
  }

  const handlePrevSlide = () => {
    setPrevImage(slides[currentSlide].image)
    const newSlide = (currentSlide - 1 + slides.length) % slides.length
    setCurrentSlide(newSlide)
    setSlide(slides[newSlide])
  }

  const slides: HeroSlideProps[] = [
    {
      key: uid(),
      title: t('hero1_title'),
      subtitle: t('hero1_subtitle'),
      image: hero2,
      prevImage: 'aa',
      nextFunction: handleNextSlide,
      previousFunction: handlePrevSlide,
    },
    {
      key: uid(),
      title: t('hero2_title'),
      subtitle: t('hero2_subtitle'),
      image: isIOS ? videopreview : videosample,
      prevImage: 'ee',
      nextFunction: handleNextSlide,
      previousFunction: handlePrevSlide,
    },
    {
      key: uid(),
      title: t('hero3_title'),
      subtitle: t('hero3_subtitle'),
      image: hero3,
      prevImage: 'oo',
      nextFunction: handleNextSlide,
      previousFunction: handlePrevSlide,
    },
    {
      key: uid(),
      title: t('hero4_title'),
      subtitle: t('hero4_subtitle'),
      image: hero4,
      prevImage: 'oo',
      nextFunction: handleNextSlide,
      previousFunction: handlePrevSlide,
    },
  ]

  return setSlide(slides[currentSlide])
}

export default HeroSection
