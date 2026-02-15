import { useState } from 'react'

import { Input } from '@chakra-ui/react'

const isMobile = window.innerWidth < 768
const defaultWidth = !isMobile ? '20%' : '50%'

interface CustomInputProps {
  placeholder: string
  defaultPlaceholder: string
  hoverPlaceholder?: string
  text: string
  setText: (text: string) => void
  expandedWidth: string
  enabled: boolean
}

function FormGrowInput({
  placeholder,
  defaultPlaceholder,
  hoverPlaceholder,
  text,
  setText,
  expandedWidth,
  enabled,
}: CustomInputProps): JSX.Element {
  const [localPlaceholder, setLocalPlaceholder] = useState(placeholder)

  return (
    <Input
      type="text"
      placeholder={localPlaceholder}
      borderRadius={0}
      _placeholder={{ opacity: 0.7, color: 'primary' }}
      _hover={{
        width: { base: expandedWidth, sm: '60%' },
        borderBottom: '1px solid yellow',
        transition: 'all 0.5s ease',
      }}
      _focus={{
        outline: 'none',
        color: 'white',
        border: 'none',
        borderBottom: '1px solid yellow',
      }}
      onMouseOver={() => setLocalPlaceholder(hoverPlaceholder || defaultPlaceholder)}
      onMouseOut={() => setLocalPlaceholder(defaultPlaceholder)}
      width={{ base: text === '' ? defaultWidth : expandedWidth, sm: text === '' ? defaultWidth : expandedWidth }}
      textAlign={{ base: 'center', sm: 'left' }}
      color="primary"
      padding="0"
      ml={{ base: '4%', sm: '0' }}
      border="none"
      borderBottom="1px solid #FEF2D2"
      value={text}
      onChange={(e) => (enabled ? setText(e.target.value) : null)}
    />
  )
}

export default FormGrowInput
