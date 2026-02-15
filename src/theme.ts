import { extendTheme, ThemeConfig } from '@chakra-ui/react'

import { ButtonStyles } from './styles/components/buttonStyles'
import { InputStyles } from './styles/components/inputStyles'
import { LinkStyles } from './styles/components/linkStyles'
import { SelectStyles } from './styles/components/selectStyles'
import { TextStyles } from './styles/components/textStyles'

const config: ThemeConfig = {
  initialColorMode: 'system',
  useSystemColorMode: false,
}

const theme = extendTheme({
  config,
  colors: {
    primary: '#FEF2D2',
    secondary: '#8B5EF97D',
    primaryText: '#2E0935',
  },
  components: {
    Button: ButtonStyles,
    Text: TextStyles,
    Link: LinkStyles,
    Select: SelectStyles,
    Input: InputStyles,
  },
})

export default theme
