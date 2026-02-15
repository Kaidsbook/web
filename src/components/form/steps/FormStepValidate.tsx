import { useTranslation } from 'react-i18next'

import { Box, Text } from '@chakra-ui/react'

import { useFormContext } from '../../../context/FormContext'

function FormStepValidate(): JSX.Element {
  const [t] = useTranslation()
  const {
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
  } = useFormContext()
  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
      >
        {t('form_validate_description')}
      </Text>
      <Text
        maxW={{ base: '90%', sm: '80%' }}
        maxH={{ base: '300px', sm: '100%' }}
        borderRadius={20}
        background={{ base: 'rgb(255,255,255,0.0)', sm: 'rgb(255,255,255,0.2)' }}
        border={0}
        height={{ base: '350px', sm: '200px' }}
        color="white"
        ml={{ base: '5%', sm: '0%' }}
        padding="20px"
        mt="10"
        overflowY="auto"
        textAlign={{ base: 'center', sm: 'left' }}
      >
        <strong>{title}</strong>
        <br />
        {description}
        <br />
        <br />
        {personas > 0 && (
          <>
            <strong>{t('form_chars_person1_title')}:</strong>
            <br />
            {person1.name}, {t('form_validate_hair')} {person1.longHair} y {person1.hair}. {t('form_validate_eyes')}{' '}
            {person1.eyesColor}. {person1.etnia}
            <br />
          </>
        )}
        {personas > 1 && (
          <>
            <strong>{t('form_chars_person2_title')}:</strong> <br />
            {person2.name}, {t('form_validate_hair')} {person2.longHair} y {person2.hair}. {t('form_validate_eyes')}{' '}
            {person2.eyesColor}. {person2.etnia}
            <br />
          </>
        )}
        {personas > 2 && (
          <>
            <strong>{t('form_chars_person3_title')}:</strong> <br />
            {person3.name}, {t('form_validate_hair')} {person3.longHair}, {person3.hair}. {t('form_validate_eyes')}{' '}
            {person3.eyesColor}. {person3.etnia}
            <br />
          </>
        )}
        {dogs > 0 && (
          <>
            <strong>{t('form_chars_dog1_title')}:</strong> <br />
            {dog1.name}. {dog1.race} {t('form_validate_ofcolor')} {dog1.color}. {t('form_validate_size')} {dog1.size}.
            <br />
          </>
        )}
        {dogs > 1 && (
          <>
            <strong>{t('form_chars_dog2_title')}:</strong> <br /> {dog2.name}. {dog2.race} {t('form_validate_ofcolor')}{' '}
            {dog2.color}. {t('form_validate_size')} {dog2.size}.
            <br />
          </>
        )}
        {cats > 0 && (
          <>
            <strong>{t('form_chars_cat1_title')}:</strong> <br /> {cat1.name}. {cat1.race} {t('form_validate_ofcolor')}{' '}
            {cat1.color}.
            <br />
          </>
        )}
        {cats > 1 && (
          <>
            <strong>{t('form_chars_cat2_title')}:</strong> <br /> {cat2.name}. {cat2.race} {t('form_validate_ofcolor')}{' '}
            {cat2.color}.
            <br />
          </>
        )}
        {birds > 0 && (
          <>
            <strong>{t('form_chars_bird1_title')}:</strong> <br /> {bird1.name}. {bird1.race}{' '}
            {t('form_validate_ofcolor')} {bird1.color}.
            <br />
          </>
        )}
        {birds > 1 && (
          <>
            <strong>{t('form_chars_bird2_title')}:</strong> <br /> {bird2.name}. {bird2.race}{' '}
            {t('form_validate_ofcolor')} {bird2.color}.
            <br />
          </>
        )}
        {others > 0 && (
          <>
            <strong>{otherName}:</strong> <br /> {otherDescription}
            <br />
          </>
        )}
        <br />
        <strong>{t('form_dedicatory_title')}:</strong> <br /> {dedicatory}
      </Text>
    </Box>
  )
}

export default FormStepValidate
