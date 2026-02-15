/* eslint-disable max-len */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Box, HStack, Input, SimpleGrid, Text } from '@chakra-ui/react'

import { Pet } from '../../../context/FormContext'

interface FormStepCharacterPetProps {
  hasSize?: boolean
  pet: Pet
  setPet: React.Dispatch<React.SetStateAction<Pet>>
}

const displayRadio = { base: 'none', sm: 'flex' }
const displaySelect = { base: 'flex', sm: 'none' }
const textColor = { base: 'primaryText', sm: 'primary' }

function FormStepCharacterDog({ hasSize, pet, setPet }: FormStepCharacterPetProps): JSX.Element {
  const [t] = useTranslation()
  const [name, setName] = useState('')
  const [raza, setRaza] = useState('')
  const [color, setColor] = useState('')
  const [size, setSize] = useState('')

  useEffect(() => {
    const p = { ...pet }
    p.name = name
    p.race = raza
    p.color = color
    p.size = size
    setPet({ ...p })
  }, [name, raza, color, size, setPet, pet])

  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '100%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
        display={{ base: 'none', sm: 'block' }}
      >
        {t('form_pet_description')}
      </Text>

      <HStack
        spacing={2}
        width={{ base: '100%', sm: '80%' }}
        mt={{ base: '0px', sm: '20px' }}
        mb={{ base: '0px', '2xl': '50px' }}
      >
        <SimpleGrid columns={{ base: 1, sm: 4 }} spacing={2}>
          <Box width={{ base: '100%', sm: '150px' }} pr={{ base: 0, sm: '10' }}>
            <SimpleGrid columns={{ base: 2, sm: 1 }}>
              <Text color={textColor} pt={{ base: 2, sm: 0 }}>
                {t('form_pet_name')}
              </Text>
              <Input
                type="text"
                borderRadius="0"
                border="0"
                p="0px"
                borderBottom="1px solid"
                borderColor={{ base: 'primaryText', sm: 'primary' }}
                color={{ base: 'primaryText', sm: 'primary' }}
                maxLength={30}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </SimpleGrid>
          </Box>
          <Box pr={{ base: 0, sm: '10' }}>
            <SimpleGrid columns={{ base: 2, sm: 1 }}>
              <Text color={textColor} pt={{ base: 2, sm: 0 }}>
                {t('form_pet_race')}
              </Text>
              <Input
                type="text"
                borderRadius="0"
                border="0"
                p="0px"
                borderBottom="1px solid"
                borderColor={{ base: 'primaryText', sm: 'primary' }}
                color={textColor}
                maxLength={30}
                value={raza}
                onChange={(e) => setRaza(e.target.value)}
              />
            </SimpleGrid>
          </Box>
          <Box pr={{ base: 0, sm: '10' }}>
            <SimpleGrid columns={{ base: 2, sm: 1 }}>
              <Text color={textColor} pt={{ base: 2, sm: 0 }}>
                {t('form_pet_color')}
              </Text>
              <Input
                type="text"
                borderRadius="0"
                border="0"
                borderBottom="1px solid"
                p="0px"
                borderColor={{ base: 'primaryText', sm: 'primary' }}
                color={{ base: 'primaryText', sm: 'primary' }}
                maxLength={30}
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </SimpleGrid>
          </Box>
          {hasSize && (
            <Box pr={{ base: 0, sm: '10' }}>
              <SimpleGrid columns={{ base: 2, sm: 1 }}>
                <Text color={textColor} pt={{ base: 2, sm: 0 }}>
                  {t('form_pet_size')}
                </Text>
                <Input
                  type="text"
                  borderRadius="0"
                  border="0"
                  borderBottom="1px solid"
                  p="0px"
                  borderColor={{ base: 'primaryText', sm: 'primary' }}
                  color={textColor}
                  maxLength={30}
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                />
              </SimpleGrid>
            </Box>
          )}
        </SimpleGrid>
      </HStack>
    </Box>
  )
}

export default FormStepCharacterDog
