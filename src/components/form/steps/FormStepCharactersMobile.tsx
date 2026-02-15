/* eslint-disable max-len */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box } from '@chakra-ui/react'

import { Person, Pet, useFormContext } from '../../../context/FormContext'

import FormStepCharacterDog from './FormStepCharacterDog'
import FormStepCharacterHuman from './FormStepCharacterHuman'
import FormStepCharacterOther from './FormStepCharacterOther'

interface FormCharactersMobileProps {
  person1: Person
  setPerson1: React.Dispatch<React.SetStateAction<Person>>
  person2: Person
  setPerson2: React.Dispatch<React.SetStateAction<Person>>
  person3: Person
  setPerson3: React.Dispatch<React.SetStateAction<Person>>
  perro1: Pet
  setPerro1: React.Dispatch<React.SetStateAction<Pet>>
  perro2: Pet
  setPerro2: React.Dispatch<React.SetStateAction<Pet>>
  gato1: Pet
  setGato1: React.Dispatch<React.SetStateAction<Pet>>
  gato2: Pet
  setGato2: React.Dispatch<React.SetStateAction<Pet>>
  bird1: Pet
  setBird1: React.Dispatch<React.SetStateAction<Pet>>
  bird2: Pet
  setBird2: React.Dispatch<React.SetStateAction<Pet>>
}

interface CharacterComponent {
  key: number
  title: string
  component: JSX.Element
}

// eslint-disable-next-line spaced-comment
function FormStepCharactersMobile({
  person1,
  setPerson1,
  person2,
  setPerson2,
  person3,
  setPerson3,
  perro1,
  setPerro1,
  perro2,
  setPerro2,
  gato1,
  setGato1,
  gato2,
  setGato2,
  bird1,
  setBird1,
  bird2,
  setBird2,
}: FormCharactersMobileProps): JSX.Element {
  const [t] = useTranslation()
  const { personas, dogs, cats, birds, others } = useFormContext()
  const [components] = useState([
    {
      key: 1,
      title: t('form_chars_person1_title'),
      component: <FormStepCharacterHuman person={person1} setPerson={setPerson1} />,
    },
    {
      key: 2,
      title: t('form_chars_person2_title'),
      component: <FormStepCharacterHuman person={person2} setPerson={setPerson2} />,
    },
    {
      key: 3,
      title: t('form_chars_person3_title'),
      component: <FormStepCharacterHuman person={person3} setPerson={setPerson3} />,
    },
    {
      key: 4,
      title: t('form_chars_dog1_title'),
      component: <FormStepCharacterDog pet={perro1} setPet={setPerro1} hasSize />,
    },
    {
      key: 5,
      title: t('form_chars_dog1_title'),
      component: <FormStepCharacterDog pet={perro2} setPet={setPerro2} hasSize />,
    },
    {
      key: 6,
      title: t('form_chars_cat1_title'),
      component: <FormStepCharacterDog pet={gato1} setPet={setGato1} hasSize={false} />,
    },
    {
      key: 7,
      title: t('form_chars_cat2_title'),
      component: <FormStepCharacterDog pet={gato2} setPet={setGato2} hasSize={false} />,
    },
    {
      key: 8,
      title: t('form_chars_bird1_title'),
      component: <FormStepCharacterDog pet={bird1} setPet={setBird1} hasSize={false} />,
    },
    {
      key: 9,
      title: t('form_chars_bird2_title'),
      component: <FormStepCharacterDog pet={bird2} setPet={setBird2} hasSize={false} />,
    },
    {
      key: 10,
      title: t('form_chars_other_title'),
      component: <FormStepCharacterOther />,
    },
  ])
  const [availableComponents, setAvailableComponents] = useState<CharacterComponent[]>([])

  useEffect(() => {
    const available: CharacterComponent[] = []
    if (personas > 0) available.push(components[0])
    if (personas > 1) available.push(components[1])
    if (personas > 2) available.push(components[2])
    if (dogs > 0) available.push(components[3])
    if (dogs > 1) available.push(components[4])
    if (cats > 0) available.push(components[5])
    if (cats > 1) available.push(components[6])
    if (birds > 0) available.push(components[7])
    if (birds > 1) available.push(components[8])
    if (others > 0) available.push(components[9])
    setAvailableComponents(available)
  }, [birds, cats, components, dogs, others, personas])

  return (
    <Accordion allowToggle ml="10%" width="80%" mt="5">
      {availableComponents.map((c) => (
        <AccordionItem background="primary" mb="2" key={c.key}>
          <h2>
            <AccordionButton>
              <Box as="span" flex="1" textAlign="left" color="black">
                {c.title}
              </Box>
              <AccordionIcon color="black" />
            </AccordionButton>
          </h2>
          <AccordionPanel>{c.component}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export default FormStepCharactersMobile
