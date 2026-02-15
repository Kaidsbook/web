import i18next from 'i18next'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { I18nextProvider } from 'react-i18next'

import { ChakraProvider, ColorModeScript } from '@chakra-ui/react'

import dataEn from './static/i18n/en.json'
import dataEs from './static/i18n/es.json'
import App from './App'
import theme from './theme'

const defaultLang = navigator.language.indexOf('es') !== -1 ? 'es' : 'en'

i18next.init({
  interpolation: { escapeValue: false },
  lng: defaultLang,
  resources: {
    en: {
      translation: dataEn,
    },
    es: {
      translation: dataEs,
    },
  },
})

const container = document.getElementById('root')
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(container!)
root.render(
  <React.StrictMode>
    <ChakraProvider theme={theme}>
      <I18nextProvider i18n={i18next}>
        <ColorModeScript initialColorMode={theme.config.initialColorMode} />
        <App />
      </I18nextProvider>
    </ChakraProvider>
  </React.StrictMode>
)
