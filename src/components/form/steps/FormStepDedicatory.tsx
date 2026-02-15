/* eslint-disable max-len */
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Box, Center, HStack, Text, Textarea } from '@chakra-ui/react'

import { useFormContext } from '../../../context/FormContext'
import FormGrowTextarea from '../FormGrowTextarea'

const maxCharacters = 300
const isMobile = window.innerWidth < 768

function FormStepDedicatory(): JSX.Element {
  const [t] = useTranslation()
  const [defaultPlaceholder] = useState(
    `${t('form_dedicatory_placeholder1')}
${t('form_dedicatory_placeholder2')}
${t('form_dedicatory_placeholder3')}`
  )
  const { dedicatory, setDedicatory } = useFormContext()

  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
      >
        {t('form_dedicatory_description')}
      </Text>
      {isMobile && (
        <Center mt="10">
          <FormGrowTextarea
            placeholder={defaultPlaceholder}
            defaultPlaceholder={defaultPlaceholder}
            hoverPlaceholder={t('form_title_hover')}
            text={dedicatory}
            setText={setDedicatory}
            enabled
            expandedWidth="85%"
          />
        </Center>
      )}
      {!isMobile && (
        <Textarea
          placeholder={defaultPlaceholder}
          maxW={{ base: '90%', sm: '80%' }}
          borderRadius={20}
          background="rgb(255,255,255,0.2)"
          border={0}
          height="150px"
          resize="none"
          color="white"
          ml={{ base: '5%', sm: '0%' }}
          _placeholder={{ opacity: 0.7, color: 'primary' }}
          mt="10"
          value={dedicatory}
          onChange={(e) => {
            if (e.target.value.length > maxCharacters) return
            setDedicatory(e.target.value)
          }}
        />
      )}
      <HStack spacing={5} width="80%" visibility={{ base: 'hidden', sm: 'visible' }}>
        <Text variant="textareaFooter" width="80%" pl={2}>
          {t('form_maxchars1')} {maxCharacters} {t('form_maxchars2')}
        </Text>
        <Text variant="textareaFooter" width="20%" textAlign="right" pr={2}>
          {dedicatory.length}/{maxCharacters}
        </Text>
      </HStack>
    </Box>
  )
}

export default FormStepDedicatory
