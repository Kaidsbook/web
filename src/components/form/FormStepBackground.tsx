import { Box } from '@chakra-ui/react'

interface StepBackgroundProps {
  bg: string
  bgm: string
  showStep: number
  step: number
}

function FormStepBackground({ bg, bgm, showStep, step }: StepBackgroundProps): JSX.Element {
  return (
    <Box
      backgroundImage={{ base: `url(${bgm})`, md: `url(${bg})` }}
      backgroundSize="cover"
      backgroundPosition="center"
      position="absolute"
      width="100%"
      height="100%"
      transition="all 1s ease"
      opacity={showStep === step ? 1 : 0}
      zIndex={-1}
    />
  )
}

export default FormStepBackground
