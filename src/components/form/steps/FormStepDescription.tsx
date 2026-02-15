/* eslint-disable max-len */
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Box, Center, HStack, Text, Textarea } from '@chakra-ui/react'

import { useFormContext } from '../../../context/FormContext'
import FormGrowTextarea from '../FormGrowTextarea'

const isMobile = window.innerWidth < 768
const maxCharacters = 200

function FormStepDescription(): JSX.Element {
  const [t] = useTranslation()
  const [defaultPlaceholder] = useState(`${t('form_plot_placeholder1')} \n${t('form_plot_placeholder2')}`)
  const { description, setDescription } = useFormContext()

  return (
    <Box>
      <Text
        variant="formsubtitle"
        pl={{ base: 6, sm: 0 }}
        width={{ base: '90%', sm: 'default' }}
        textAlign={{ base: 'center', sm: 'left' }}
      >
        <Box display={{ base: 'none', sm: 'block' }}>
          {t('form_plot_description1')}
          <br />
          {t('form_plot_description2')}
        </Box>
        <Box display={{ base: 'block', sm: 'none' }}>{t('form_plot_description1')}</Box>
      </Text>
      {isMobile && (
        <Center mt="10">
          <FormGrowTextarea
            placeholder={defaultPlaceholder}
            defaultPlaceholder={defaultPlaceholder}
            hoverPlaceholder={t('form_title_hover')}
            text={description}
            setText={setDescription}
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
          value={description}
          onChange={(e) => {
            if (e.target.value.length > maxCharacters) return
            setDescription(e.target.value)
          }}
        />
      )}
      <HStack spacing={5} width="80%" visibility={{ base: 'hidden', sm: 'visible' }}>
        <Text variant="textareaFooter" width="80%" pl={2}>
          {t('form_maxchars1')} {maxCharacters} {t('form_maxchars2')}
        </Text>
        <Text variant="textareaFooter" width="20%" textAlign="right" pr={2}>
          {description.length}/{maxCharacters}
        </Text>
      </HStack>
    </Box>
  )
}

export default FormStepDescription
