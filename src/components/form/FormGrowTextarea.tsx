import { useState } from 'react'

import { Textarea } from '@chakra-ui/react'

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

function FormGrowTextarea({
  placeholder,
  defaultPlaceholder,
  hoverPlaceholder,
  text,
  setText,
  expandedWidth,
  enabled,
}: CustomInputProps): JSX.Element {
  const [localPlaceholder, setLocalPlaceholder] = useState(hoverPlaceholder)

  return (
    <Textarea
      placeholder={localPlaceholder}
      borderRadius={0}
      _placeholder={{ opacity: 0.7, color: 'primary' }}
      _hover={{
        borderBottom: '1px solid yellow',
        transition: 'all 0.5s ease',
      }}
      _focus={{
        outline: 'none',
        color: 'white',
        border: 'none',
        borderBottom: '1px solid yellow',
        height: '200px',
        textAlign: 'left',
      }}
      onFocus={() => setLocalPlaceholder(defaultPlaceholder)}
      onMouseOut={() => setLocalPlaceholder(hoverPlaceholder)}
      width={{ base: text === '' ? expandedWidth : expandedWidth, sm: text === '' ? defaultWidth : expandedWidth }}
      height={{ base: text === '' ? '40px' : '200px' }}
      textAlign={{ base: text === '' ? 'center' : 'left' }}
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

export default FormGrowTextarea
