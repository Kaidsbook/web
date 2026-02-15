/* eslint-disable max-len */
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Box, HStack, Input, Radio, RadioGroup, Select, Text } from '@chakra-ui/react'

import { Person } from '../../../context/FormContext'

interface FormCharacterHumanProps {
  person: Person
  setPerson: React.Dispatch<React.SetStateAction<Person>>
}
const displayRadio = { base: 'none', sm: 'flex' }
const displaySelect = { base: 'flex', sm: 'none' }
const textColor = { base: 'primaryText', sm: 'primary' }

// eslint-disable-next-line spaced-comment
//function FormStepCharacterHuman({ name, age, hair, longHair, eyesColor, gender, etnia }: Person): JSX.Element {
function FormStepCharacterHuman({ person, setPerson }: FormCharacterHumanProps): JSX.Element {
  const [t] = useTranslation()
  const [opPelo] = useState([
    t('form_person_hairc_blond'),
    t('form_person_hairc_brown'),
    t('form_person_hairc_black'),
    t('form_person_hairc_white'),
    t('form_person_hairc_nohair'),
  ])
  const [opLargoPelo] = useState([
    t('form_person_hairl_short'),
    t('form_person_hairl_middle'),
    t('form_person_hairl_long'),
  ])
  const [opOjos] = useState([t('form_person_eye_blue'), t('form_person_eye_green'), t('form_person_eye_brown')])
  const [opEtnia] = useState([
    t('form_person_etnia_white'),
    t('form_person_etnia_black'),
    t('form_person_etnia_indian'),
    t('form_person_etnia_asian'),
    t('form_person_etnia_latino'),
  ])
  const [name, setName] = useState('')
  const [edad, setEdad] = useState<number>()
  const [genero, setGenero] = useState('')
  const [pelo, setPelo] = useState('')
  const [largo, setLargo] = useState('')
  const [ojos, setOjos] = useState('')
  const [etnia, setEtnia] = useState('')

  useEffect(() => {
    const p = { ...person }
    p.name = name
    p.age = Number(edad)
    p.gender = genero
    p.hair = pelo
    p.longHair = largo
    p.eyesColor = ojos
    p.etnia = etnia
    setPerson({ ...p })
  }, [name, edad, genero, pelo, largo, ojos, etnia, person, setPerson])

  const lineMT = { base: '0px', sm: '20px' }
  const lineMB = { base: '0px', '2xl': '20px' }

  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '100%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
        display={{ base: 'none', sm: 'block' }}
      >
        {t('form_person_description')}
      </Text>

      <HStack spacing={2} width={{ base: '100%', sm: '80%' }} mt={lineMT} mb={lineMB}>
        <Box width="150px" pr="10">
          <Text color={textColor}>{t('form_person_name')}</Text>
          <Input
            type="text"
            borderRadius="0"
            border="0"
            borderBottom="1px solid"
            borderColor={{ base: 'primaryText', sm: 'primary' }}
            color={{ base: 'primaryText', sm: 'primary' }}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </Box>
        <Box width="110px" pr="60px">
          <Text color={textColor}>{t('form_person_age')}</Text>
          <Input
            type="number"
            borderRadius="0"
            border="0"
            borderBottom="1px solid"
            borderColor={{ base: 'primaryText', sm: 'primary' }}
            color={{ base: 'primaryText', sm: 'primary' }}
            maxLength={2}
            value={edad?.toString()}
            onChange={(e) => setEdad(Number(e.target.value))}
          />
        </Box>
        <Box width={{ sm: '350px' }} height="60px" alignItems="flex-start">
          <HStack spacing={10} display={displayRadio}>
            <RadioGroup onChange={setGenero} value={genero}>
              <Radio value="masculino" w="120px">
                <Text color={textColor}>{t('form_person_male')}</Text>
              </Radio>
              <Radio value="femenino">
                <Text color={textColor}>{t('form_person_female')}</Text>
              </Radio>
            </RadioGroup>
          </HStack>
        </Box>
      </HStack>

      <HStack spacing={2} width={{ base: '100%', sm: '80%' }} mt={lineMT} mb={lineMB}>
        <Box alignItems="flex-start">
          <HStack ml="180px">
            <HStack spacing={10} display={displaySelect} pt="16px" pb="10px">
              <RadioGroup onChange={setGenero} value={genero}>
                <Radio value="masculino" w="60px" background="grey">
                  <Text color="primaryText">M</Text>
                </Radio>
                <Radio value="femenino" w="30px" background="grey">
                  <Text color="primaryText">F</Text>
                </Radio>
              </RadioGroup>
            </HStack>
          </HStack>
        </Box>
      </HStack>

      <HStack spacing={2} width={{ base: '100%', sm: '80%' }} mt={lineMT} mb={lineMB}>
        <Box width="150px" pr="10">
          <Text color={textColor}>{t('form_person_hairc_label')}</Text>
        </Box>
        <Box alignItems="flex-start">
          <HStack width="130px">
            <RadioGroup onChange={setPelo} value={pelo} display={displayRadio}>
              {opPelo.map((p) => (
                <Radio value={p} w="120px">
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </Radio>
              ))}
            </RadioGroup>
            <Select
              placeholder=""
              value={pelo}
              onChange={(ev) => setPelo(ev.target.value)}
              display={displaySelect}
              border="none"
              color={textColor}
            >
              <option value=" ">
                <Text color={textColor} textTransform="capitalize">
                  {' '}
                </Text>
              </option>
              {opPelo.map((p) => (
                <option value={p}>
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </option>
              ))}
            </Select>
          </HStack>
        </Box>
      </HStack>

      <HStack spacing={2} width={{ base: '100%', sm: '80%' }} mt={lineMT} mb={lineMB}>
        <Box width="150px" pr="10">
          <Text color={textColor}>{t('form_person_hairl_label')}</Text>
        </Box>
        <Box alignItems="flex-start">
          <HStack width="130px">
            <RadioGroup onChange={setLargo} value={largo} display={displayRadio}>
              {opLargoPelo.map((p) => (
                <Radio value={p} w="120px">
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </Radio>
              ))}
            </RadioGroup>
            <Select
              placeholder=""
              value={largo}
              onChange={(ev) => setLargo(ev.target.value)}
              display={displaySelect}
              border="none"
              color={textColor}
            >
              <option value=" ">
                <Text color={textColor} textTransform="capitalize">
                  {' '}
                </Text>
              </option>
              {opLargoPelo.map((p) => (
                <option value={p}>
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </option>
              ))}
            </Select>
          </HStack>
        </Box>
      </HStack>

      <HStack spacing={2} width={{ base: '100%', sm: '80%' }} mt={lineMT} mb={lineMB}>
        <Box width="150px" pr="10">
          <Text color={textColor}>{t('form_person_eye_label')}</Text>
        </Box>
        <Box alignItems="flex-start">
          <HStack width="130px">
            <RadioGroup onChange={setOjos} value={ojos} display={displayRadio}>
              {opOjos.map((p) => (
                <Radio value={p} w="120px">
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </Radio>
              ))}
            </RadioGroup>
            <Select
              placeholder=""
              value={ojos}
              onChange={(ev) => setOjos(ev.target.value)}
              display={displaySelect}
              border="none"
              color={textColor}
              width="100%"
            >
              <option value=" ">
                <Text color={textColor} textTransform="capitalize">
                  {' '}
                </Text>
              </option>
              {opOjos.map((p) => (
                <option value={p}>
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </option>
              ))}
            </Select>
          </HStack>
        </Box>
      </HStack>

      <HStack spacing={2} width={{ base: '100%', sm: '80%' }} mt={lineMT} mb={lineMB}>
        <Box width="150px" pr="10">
          <Text color={textColor}>{t('form_person_etnia_label')}</Text>
        </Box>
        <Box alignItems="flex-start">
          <HStack width="130px">
            <RadioGroup onChange={setEtnia} value={etnia} display={displayRadio}>
              {opEtnia.map((p) => (
                <Radio value={p} w="120px">
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </Radio>
              ))}
            </RadioGroup>
            <Select
              placeholder=""
              value={etnia}
              onChange={(ev) => setEtnia(ev.target.value)}
              display={displaySelect}
              border="none"
              color={textColor}
            >
              <option value=" ">
                <Text color={textColor} textTransform="capitalize">
                  {' '}
                </Text>
              </option>
              {opEtnia.map((p) => (
                <option value={p}>
                  <Text color={textColor} textTransform="capitalize">
                    {p}
                  </Text>
                </option>
              ))}
            </Select>
          </HStack>
        </Box>
      </HStack>
    </Box>
  )
}

export default FormStepCharacterHuman
