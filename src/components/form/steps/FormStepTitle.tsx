import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Center, Text } from '@chakra-ui/react'

import { useFormContext } from '../../../context/FormContext'
import FormGrowInput from '../FormGrowInput'

const isMobile = window.innerWidth < 768

function FormStepTitle(): JSX.Element {
  const [t] = useTranslation()
  const [defaultPlaceholder] = useState('form_title_title')
  const [placeholder] = useState(defaultPlaceholder)
  const { title, setTitle } = useFormContext()

  return (
    <>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
        mb="5"
      >
        {t('form_title_description')}
      </Text>
      {isMobile && (
        <Center>
          <FormGrowInput
            placeholder={t(placeholder)}
            defaultPlaceholder={t(defaultPlaceholder)}
            hoverPlaceholder={t('form_title_hover')}
            text={title}
            setText={setTitle}
            enabled
            expandedWidth="85%"
          />
        </Center>
      )}
      {!isMobile && (
        <FormGrowInput
          placeholder={t(placeholder)}
          defaultPlaceholder={t(defaultPlaceholder)}
          hoverPlaceholder={t('form_title_hover')}
          text={title}
          setText={setTitle}
          enabled
          expandedWidth="70%"
        />
      )}
    </>
  )
}

export default FormStepTitle
