import { ChevronDownIcon, ChevronUpIcon } from '@chakra-ui/icons'
import { Box, Button, HStack, Image, Text, VStack } from '@chakra-ui/react'

interface CharacterCounterProps {
  icon: string
  count: number
  addCount: () => void
  removeCount: () => void
  maxCount: number
}

function CharacterCounter({ icon, count, addCount, removeCount, maxCount }: CharacterCounterProps): JSX.Element {
  return (
    <Box w="110px" h="70px">
      <HStack spacing={0} width="80%">
        <Image src={icon} alt="Escoge un número" h="40px" mr="0px" />
        <VStack>
          <Button
            variant="ghost"
            padding="0px"
            h="15px"
            fontSize="3xl"
            _hover={{ bg: 'transparent' }}
            onClick={() => addCount()}
          >
            <ChevronUpIcon color="primary" />
          </Button>
          <Text color="primary" fontSize="xl" fontWeight="bold">
            {count}
          </Text>
          <Button
            variant="ghost"
            padding="0px"
            h="15px"
            fontSize="3xl"
            marginTop="25px"
            _hover={{ bg: 'transparent' }}
            onClick={() => removeCount()}
          >
            <ChevronDownIcon color="primary" />
          </Button>
        </VStack>
      </HStack>
    </Box>
  )
}

export default CharacterCounter
