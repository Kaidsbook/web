/* eslint-disable max-len */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Box, SimpleGrid, Text } from '@chakra-ui/react'

import { useFormContext } from '../../../context/FormContext'
import IconBird from '../../../static/img/icons/bird.svg'
import IconDog from '../../../static/img/icons/dog.svg'
import IconPersona from '../../../static/img/icons/persona.svg'
import IconPet from '../../../static/img/icons/pet.svg'
import FormGrowInput from '../FormGrowInput'

import CharacterCounter from './CharacterCounter'

const MAX_CHARACTERS = 3

function FormStepCharacters(): JSX.Element {
  const [t] = useTranslation()
  const {
    personas,
    setPersonas,
    dogs,
    setDogs,
    cats,
    setCats,
    birds,
    setBirds,
    others,
    setOthers,
    otherName,
    setOtherName,
  } = useFormContext()
  const [currentCharacters, setCurrentCharacters] = useState(0)

  useEffect(() => {
    if (otherName !== '') setOthers(1)
    else setOthers(0)

    setCurrentCharacters(personas + dogs + cats + birds + others)
  }, [personas, dogs, cats, birds, others, otherName, setOthers])

  function addCharacter(type: string) {
    setCurrentCharacters(personas + dogs + cats + birds + others)

    if (currentCharacters >= MAX_CHARACTERS) return

    switch (type) {
      case 'persona':
        if (personas < MAX_CHARACTERS) setPersonas(personas + 1)
        break
      case 'dog':
        if (dogs < MAX_CHARACTERS) setDogs(dogs + 1)
        break
      case 'cat':
        if (cats < MAX_CHARACTERS) setCats(cats + 1)
        break
      case 'bird':
        if (birds < MAX_CHARACTERS) setBirds(birds + 1)
        break
      default:
        break
    }
  }

  function removeCharacter(type: string) {
    switch (type) {
      case 'persona':
        if (personas > 0) setPersonas(personas - 1)
        break
      case 'dog':
        if (dogs > 0) setDogs(dogs - 1)
        break
      case 'cat':
        if (cats > 0) setCats(cats - 1)
        break
      case 'bird':
        if (birds > 0) setBirds(birds - 1)
        break
      default:
        break
    }
  }
  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
      >
        <Box display={{ base: 'none', sm: 'block' }}>{t('form_chars_description')}</Box>
        <Box display={{ base: 'block', sm: 'none' }}>{t('form_chars_description_mobile')}</Box>
      </Text>

      <Text
        variant="formCharacterCount"
        mt={{ base: 2, sm: 6 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
        display={{ base: 'none', sm: 'block' }}
      >
        {t('form_chars_maxchars')} ({currentCharacters}/{MAX_CHARACTERS}).
      </Text>

      <SimpleGrid
        columns={{ base: 2, sm: 4 }}
        gap={10}
        width={{ base: '80%', sm: '60%' }}
        mt="20px"
        pl={{ base: '10', sm: '0' }}
        ml={{ base: '5', sm: '0' }}
        mb={{ base: '5', sm: '0' }}
      >
        {/* <HStack spacing={16} width="80%" mt="20px" background="tomato"> */}
        <CharacterCounter
          icon={IconPersona}
          count={personas}
          addCount={() => addCharacter('persona')}
          removeCount={() => removeCharacter('persona')}
          maxCount={3}
        />
        <CharacterCounter
          icon={IconDog}
          count={dogs}
          addCount={() => addCharacter('dog')}
          removeCount={() => removeCharacter('dog')}
          maxCount={2}
        />
        <CharacterCounter
          icon={IconPet}
          count={cats}
          addCount={() => addCharacter('cat')}
          removeCount={() => removeCharacter('cat')}
          maxCount={2}
        />
        <CharacterCounter
          icon={IconBird}
          count={birds}
          addCount={() => addCharacter('bird')}
          removeCount={() => removeCharacter('bird')}
          maxCount={2}
        />
        {/* </HStack> */}
      </SimpleGrid>
      <Box ml={{ base: '14', sm: '0' }}>
        <Text
          variant="formCharacterOther"
          mt={{ base: 4, sm: 10 }}
          ml={{ base: 4, sm: 0 }}
          width={{ base: '90%', sm: 'default' }}
          textAlign="left"
        >
          {t('form_chars_other')}
        </Text>
        <FormGrowInput
          placeholder={otherName}
          defaultPlaceholder={otherName}
          text={otherName}
          setText={setOtherName}
          enabled={otherName !== '' || currentCharacters < MAX_CHARACTERS}
          expandedWidth="90%"
        />
      </Box>
    </Box>
  )
}

export default FormStepCharacters
