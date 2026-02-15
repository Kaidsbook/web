/* eslint-disable max-len */
import { useTranslation } from 'react-i18next'

import { Box, Input, Text } from '@chakra-ui/react'

import { useFormContext } from '../../../context/FormContext'

const textColor = { base: 'primaryText', sm: 'primary' }

function FormStepCharacterOther(): JSX.Element {
  const [t] = useTranslation()
  const { otherDescription, setOtherDescription } = useFormContext()
  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
        mb={10}
        display={{ base: 'none', sm: 'block' }}
      >
        {t('form_other_description')}
      </Text>
      <Text color={textColor}>{t('form_other_detail')}</Text>
      <Input
        type="text"
        borderRadius="0"
        border="0"
        borderBottom="1px solid"
        borderColor={{ base: 'primaryText', sm: 'primary' }}
        color={textColor}
        maxLength={200}
        width={{ base: '100%', sm: '50%' }}
        value={otherDescription}
        onChange={(e) => setOtherDescription(e.target.value)}
      />
    </Box>
  )
}

export default FormStepCharacterOther
