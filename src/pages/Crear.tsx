/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable @typescript-eslint/no-empty-function */
// import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import ReactPixel from 'react-facebook-pixel'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'

import { Box, HStack, Image, Link } from '@chakra-ui/react'

import FormContainer from '../components/form/FormContainer'
import BurgerMenu from '../components/mobile/BurgerMenu'
import { FormContext } from '../context/FormContext'
import logo from '../static/logo.svg'

function Crear(): JSX.Element {
  const navigate = useNavigate()
  // const location = useLocation()
  // const [t, i18n] = useTranslation()
  const [toggleMenu, setToggleMenu] = useState(true)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [personas, setPersonas] = useState(0)
  const [person1, setPerson1] = useState({
    name: '',
    age: 0,
    hair: '',
    longHair: '',
    eyesColor: '',
    gender: '',
    etnia: '',
  })
  const [person2, setPerson2] = useState({
    name: '',
    age: 0,
    hair: '',
    longHair: '',
    eyesColor: '',
    gender: '',
    etnia: '',
  })
  const [person3, setPerson3] = useState({
    name: '',
    age: 0,
    hair: '',
    longHair: '',
    eyesColor: '',
    gender: '',
    etnia: '',
  })
  const [dogs, setDogs] = useState(0)
  const [dog1, setDog1] = useState({
    name: '',
    race: '',
    color: '',
    size: '',
  })
  const [dog2, setDog2] = useState({
    name: '',
    race: '',
    color: '',
    size: '',
  })
  const [cats, setCats] = useState(0)
  const [cat1, setCat1] = useState({
    name: '',
    race: '',
    color: '',
    size: '',
  })
  const [cat2, setCat2] = useState({
    name: '',
    race: '',
    color: '',
    size: '',
  })
  const [birds, setBirds] = useState(0)
  const [bird1, setBird1] = useState({
    name: '',
    race: '',
    color: '',
    size: '',
  })
  const [bird2, setBird2] = useState({
    name: '',
    race: '',
    color: '',
    size: '',
  })
  const [others, setOthers] = useState(0)
  const [otherName, setOtherName] = useState('')
  const [otherDescription, setOtherDescription] = useState('')
  const [dedicatory, setDedicatory] = useState('')

  const formValues = useMemo(
    () => ({
      title,
      setTitle,
      description,
      setDescription,
      personas,
      setPersonas,
      person1,
      setPerson1,
      person2,
      setPerson2,
      person3,
      setPerson3,
      dogs,
      dog1,
      setDog1,
      dog2,
      setDog2,
      setDogs,
      cats,
      setCats,
      cat1,
      setCat1,
      cat2,
      setCat2,
      birds,
      setBirds,
      bird1,
      setBird1,
      bird2,
      setBird2,
      others,
      setOthers,
      otherName,
      setOtherName,
      otherDescription,
      setOtherDescription,
      dedicatory,
      setDedicatory,
    }),
    [
      title,
      description,
      personas,
      person1,
      person2,
      person3,
      dogs,
      dog1,
      dog2,
      cats,
      cat1,
      cat2,
      birds,
      bird1,
      bird2,
      others,
      otherName,
      otherDescription,
      dedicatory,
    ]
  )

  useEffect(() => {
    ReactPixel.pageView()
    ReactPixel.track('FormStarted')
    // ReactPixel.trackCustom('TestEventDos', { test: 'test' })
    // ReactPixel.trackSingle('327878550184618', 'TestEventTres', { test: 'test' })
    setToggleMenu(false)
  }, [])

  return (
    <FormContext.Provider value={formValues}>
      {/* {toggleMenu && ( */}
      <Box>
        <Box position="absolute" zIndex="21" padding="5" width="100%">
          <HStack>
            <Box float="right" width="90%">
              <Link
                href="/"
                onClick={(event) => {
                  event.preventDefault()
                  // smoothTo('#home')
                  navigate('/')
                }}
              >
                <Image src={logo} alt="" h="56px" ml="0" />
              </Link>
            </Box>
            <Box width="24px" onClick={() => setToggleMenu(!toggleMenu)}>
              <svg fill="#fff" width="24px" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <title>Menu</title>
                <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
              </svg>
            </Box>
          </HStack>
        </Box>
        <Box mt="-80vh" zIndex="20" position="absolute" background="red" width="100%">
          <BurgerMenu show={toggleMenu} isHome={false} toggle={setToggleMenu} />
        </Box>
        <FormContainer />
      </Box>
      {/* )} */}
    </FormContext.Provider>
  )
}

export default Crear
