/* eslint-disable react/no-array-index-key */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { uid } from 'uid'

import {
  Box,
  Button,
  Grid,
  GridItem,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  SlideFade,
  Text,
} from '@chakra-ui/react'

import { useFormContext } from '../../context/FormContext'
import SendFinishEmail from '../../infrastructure/FormEmail'
import StripePayment from '../../infrastructure/StripePayment'
import form1 from '../../static/img/form/form1.jpg'
import form1m from '../../static/img/form/form1m.jpg'
import form2 from '../../static/img/form/form2.jpg'
import form2m from '../../static/img/form/form2m.jpg'
import form3 from '../../static/img/form/form3.jpg'
import form3m from '../../static/img/form/form3m.jpg'
import form4b1 from '../../static/img/form/form4b1.jpg'
import form4b2 from '../../static/img/form/form4b2.jpg'
import form4d1 from '../../static/img/form/form4d1.jpg'
import form4d2 from '../../static/img/form/form4d2.jpg'
import form4g1 from '../../static/img/form/form4g1.jpg'
import form4g2 from '../../static/img/form/form4g2.jpg'
import form4m1 from '../../static/img/form/form4m1.jpg'
import form4p1 from '../../static/img/form/form4p1.jpg'
import form4p2 from '../../static/img/form/form4p2.jpg'
import form4p3 from '../../static/img/form/form4p3.jpg'
import form5 from '../../static/img/form/form5.jpg'
import form5m from '../../static/img/form/form5m.jpg'
import form6 from '../../static/img/form/form6.jpg'
import form6m from '../../static/img/form/form6m.jpg'
import form7m from '../../static/img/form/form7m.jpg'

import FormStepCharacterDog from './steps/FormStepCharacterDog'
import FormStepCharacterHuman from './steps/FormStepCharacterHuman'
import FormStepCharacterOther from './steps/FormStepCharacterOther'
import FormStepCharacters from './steps/FormStepCharacters'
import FormStepCharactersMobile from './steps/FormStepCharactersMobile'
import FormStepDedicatory from './steps/FormStepDedicatory'
import FormStepDescription from './steps/FormStepDescription'
import FormStepTitle from './steps/FormStepTitle'
import FormStepValidate from './steps/FormStepValidate'
import FormStepBackground from './FormStepBackground'

function FormContainer(): JSX.Element {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [t] = useTranslation()
  const [paymentID] = useState(uid(8).toUpperCase())
  const {
    title,
    description,
    dedicatory,
    personas,
    dogs,
    cats,
    birds,
    others,
    otherName,
    otherDescription,
    person1,
    setPerson1,
    person2,
    setPerson2,
    person3,
    setPerson3,
    dog1,
    setDog1,
    dog2,
    setDog2,
    cat1,
    setCat1,
    cat2,
    setCat2,
    bird1,
    setBird1,
    bird2,
    setBird2,
  } = useFormContext()
  const [defaultSteps] = useState([
    {
      title: 'form_title_title',
      description: 'form_title_next',
      bg: form1,
      bgm: form1m,
      center: <FormStepTitle />,
    },
    {
      title: 'form_plot_title',
      description: 'form_plot_next',
      bg: form2,
      bgm: form2m,
      center: <FormStepDescription />,
    },
    {
      title: 'form_chars_title',
      description: 'form_chars_next',
      bg: form3,
      bgm: form3m,
      center: <FormStepCharacters />,
    },
    {
      title: 'form_chars_person1_title',
      description: 'form_chars_person1_next',
      bg: form4p1,
      bgm: form3m,
      center: <FormStepCharacterHuman person={person1} setPerson={setPerson1} />,
    },
    {
      title: 'form_chars_person2_title',
      description: 'form_chars_person2_next',
      bg: form4p2,
      bgm: form3m,
      center: <FormStepCharacterHuman person={person2} setPerson={setPerson2} />,
    },
    {
      title: 'form_chars_person3_title',
      description: 'form_chars_person3_next',
      bg: form4p3,
      bgm: form3m,
      center: <FormStepCharacterHuman person={person3} setPerson={setPerson3} />,
    },
    {
      title: 'form_chars_dog1_title',
      description: 'form_chars_dog1_next',
      bg: form4d1,
      bgm: form3m,
      center: <FormStepCharacterDog hasSize pet={dog1} setPet={setDog1} />,
    },
    {
      title: 'form_chars_dog1_title',
      description: 'form_chars_dog1_next',
      bg: form4d2,
      bgm: form3m,
      center: <FormStepCharacterDog hasSize pet={dog2} setPet={setDog2} />,
    },
    {
      title: 'form_chars_cat1_title',
      description: 'form_chars_cat1_next',
      bg: form4g1,
      bgm: form3m,
      center: <FormStepCharacterDog pet={cat1} setPet={setCat1} />,
    },
    {
      title: 'form_chars_cat2_title',
      description: 'form_chars_cat2_next',
      bg: form4g2,
      bgm: form3m,
      center: <FormStepCharacterDog pet={cat2} setPet={setCat2} />,
    },
    {
      title: 'form_chars_bird1_title',
      description: 'form_chars_bird1_next',
      bg: form4b1,
      bgm: form3m,
      center: <FormStepCharacterDog pet={bird1} setPet={setBird1} />,
    },
    {
      title: 'form_chars_bird2_title',
      description: 'form_chars_bird2_next',
      bg: form4b2,
      bgm: form3m,
      center: <FormStepCharacterDog pet={bird2} setPet={setBird2} />,
    },
    {
      title: 'form_chars_other_title',
      description: 'form_chars_other_next',
      bg: form4m1,
      bgm: form3m,
      center: <FormStepCharacterOther />,
    },
    {
      title: 'form_dedicatory_title',
      description: 'form_dedicatory_title',
      bg: form5,
      bgm: form6m,
      center: <FormStepDedicatory />,
    },
    { title: 'form_validate_title', description: '', bg: form6, bgm: form7m, center: <FormStepValidate /> },
    {
      title: 'Apariencia',
      description: 'form_chars_person1_next',
      bg: form4p1,
      bgm: form5m,
      center: (
        <FormStepCharactersMobile
          person1={person1}
          setPerson1={setPerson1}
          person2={person2}
          setPerson2={setPerson2}
          person3={person3}
          setPerson3={setPerson3}
          perro1={dog1}
          setPerro1={setDog1}
          perro2={dog2}
          setPerro2={setDog2}
          gato1={cat1}
          setGato1={setCat1}
          gato2={cat2}
          setGato2={setCat2}
          bird1={bird1}
          setBird1={setBird1}
          bird2={bird2}
          setBird2={setBird2}
        />
      ),
    },
  ])

  const [stepContents] = useState(defaultSteps)
  const [step, setStep] = useState(0)
  const [availableSteps, setAvailableSteps] = useState([0, 1, 2])
  const [stepIndex, setStepIndex] = useState(0)

  useEffect(() => {
    const available = [0, 1, 2]
    if (window.innerWidth > 768) {
      if (personas > 0) available.push(3)
      if (personas > 1) available.push(4)
      if (personas > 2) available.push(5)
      if (dogs > 0) available.push(6)
      if (dogs > 1) available.push(7)
      if (cats > 0) available.push(8)
      if (cats > 1) available.push(9)
      if (birds > 0) available.push(10)
      if (birds > 1) available.push(11)
      if (otherName !== '') available.push(12)
    } else {
      available.push(15)
    }
    available.push(13)
    available.push(14)
    setAvailableSteps(available)
  }, [personas, dogs, cats, birds, others, otherName])

  useEffect(() => {
    setStep(availableSteps[stepIndex])
  }, [availableSteps, stepIndex])

  return (
    <Box>
      <Box position="absolute" width="100%" height="100%" background="black" zIndex={-2} />
      {stepContents.map((item, i) => (
        <FormStepBackground bg={item.bg} bgm={item.bgm} key={i} showStep={i} step={step} />
      ))}
      <Grid
        templateAreas={`"header"
                  "main"
                  "footer"`}
        gridTemplateRows={{ base: '20vh 60vh 20vh', sm: '30vh 50vh 20vh' }}
        paddingLeft={{ base: '0', md: '30', lg: '45', xl: '60' }}
      >
        <GridItem area="header" alignContent="baseline">
          <Text
            fontSize={{ base: '7xl', sm: '2xl', md: '6xl', lg: '7xl' }}
            variant="primary"
            fontFamily="BrotherBold"
            textAlign={{ base: 'center', md: 'left' }}
            mt={{ base: '100px', sm: '0px', lg: '100px', xl: '130px', '2xl': '180px' }}
          >
            {t(stepContents[step].title)}
          </Text>
        </GridItem>
        <GridItem area="main" pt="10">
          {stepContents.map((item, i) => (
            <SlideFade in={step === i} offsetX={100} offsetY={0}>
              <Box display={step === i ? 'default' : 'none'} key={i} transition="2s linear">
                {item.center}
              </Box>
            </SlideFade>
          ))}
        </GridItem>
        <GridItem area="footer">
          {stepIndex !== availableSteps.length - 1 && (
            <HStack justifyContent={{ base: 'center', md: 'left' }}>
              <Button
                variant="formButton"
                size="lg"
                ml={{ sm: step === 0 ? 0 : '180px', base: '0px' }}
                transition="all 0.5s ease"
                zIndex={10}
                onClick={() => {
                  if (stepIndex < availableSteps.length - 1) {
                    setStepIndex(stepIndex + 1)
                  }
                }}
              >
                {t('form_button_next')}
              </Button>
              <Button
                variant="formButtonDisabled"
                size="lg"
                opacity={step === 0 ? 0 : 1}
                transition="all 1s ease"
                onClick={() => setStepIndex(step > 1 ? stepIndex - 1 : 0)}
                position="absolute"
                float="left"
                zIndex={8}
                visibility={{ base: 'hidden', sm: 'visible' }}
              >
                {t('form_button_previous')}
              </Button>
              {stepContents[step].description && (
                <Text variant="subtitle" display={{ base: 'none', md: 'flex' }}>
                  {t(stepContents[step].description)}
                </Text>
              )}
            </HStack>
          )}
          {stepIndex === availableSteps.length - 1 && (
            <HStack justifyContent={{ base: 'center', md: 'left' }}>
              <Button
                variant="formButtonFinish"
                size="lg"
                ml={{ sm: step === 0 ? 0 : '180px', base: '0px' }}
                transition="all 0.5s ease"
                zIndex={10}
                onClick={() => {
                  setIsModalOpen(true)
                }}
              >
                {t('form_button_confirm')}
              </Button>
              <Button
                variant="formButtonDisabled"
                size="lg"
                opacity={step === 0 ? 0 : 1}
                transition="all 1s ease"
                onClick={() => setStepIndex(0)}
                position="absolute"
                float="left"
                zIndex={8}
                visibility={{ base: 'hidden', sm: 'visible' }}
              >
                {t('form_button_edit')}
              </Button>
            </HStack>
          )}
        </GridItem>
      </Grid>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} isCentered>
        <ModalOverlay />
        <ModalContent background="#3b1c48" minH="250px" borderRadius="25">
          <ModalHeader>
            <Text fontSize="5xl" variant="primary" fontFamily="BrotherBold" textAlign="center" mt="10">
              {t('form_confirm_title')}
            </Text>
          </ModalHeader>
          <ModalCloseButton color="primary" />
          <ModalBody textAlign="center">
            <Text color="primary">{t('form_confirm_description')}</Text>
          </ModalBody>

          <ModalFooter display="flex" justifyContent="center">
            <Button
              variant="formButtonFinish"
              mr={3}
              onClick={() => {
                StripePayment(paymentID)

                SendFinishEmail(
                  {
                    title,
                    description,
                    dedicatory,
                    personas,
                    dogs,
                    cats,
                    birds,
                    others,
                    otherName,
                    otherDescription,
                    person1,
                    person2,
                    person3,
                    dog1,
                    dog2,
                    cat1,
                    cat2,
                    bird1,
                    bird2,
                  },
                  paymentID
                )
                setIsModalOpen(false)
              }}
              mb="5"
            >
              {t('form_confirm_button')}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}

export default FormContainer
