import { useState } from 'react'

import {
  Button,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
} from '@chakra-ui/react'

import logo from '../static/logo.svg'

import Rating from './Rating'

export interface ModalProps {
  showModal: boolean
  modalHook: (value: boolean) => void
}

function SurveyModal({ showModal, modalHook }: ModalProps): JSX.Element {
  const [emailResult, setEmailResult] = useState('')
  // const [show, setShow] = useState(showModal)
  const [expText, setExpText] = useState('')
  const [feedbackText, setFeedbackText] = useState('')
  const [ratingAmount, setRatingamoun] = useState(0)
  const handleExpChange = (event: React.ChangeEvent<HTMLInputElement>) => setExpText(event.target.value)
  const handleFeedbackChange = (event: React.ChangeEvent<HTMLInputElement>) => setFeedbackText(event.target.value)

  const submitForm = async () => {
    if (!expText || !feedbackText || !ratingAmount) return

    setEmailResult('Enviando...')
    const contents = {
      text: 'Nuevo contacto desde sitio web',
      email: 'noreply@kaidsbook.com',
      message: `Cuentanos tu experiencia: ${expText}\n\n¿Alguna recomendación?: ${feedbackText}\n\nRating: ${ratingAmount} Estrellas`,
      access_key: '78d9fa87-4a7f-4009-ad5e-aacb20b447ef',
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(contents),
    }).then((res) => res.json())

    if (response.success) {
      setEmailResult('Mensaje Enviado!')

      setTimeout(() => {
        setEmailResult('')
        modalHook(false)
      }, 1000)
    } else {
      setEmailResult('ERROR')
    }
  }

  return (
    <Modal
      isOpen={showModal}
      onClose={() => {
        setExpText('')
        setFeedbackText('')
        setRatingamoun(0)
        modalHook(false)
      }}
      isCentered
    >
      <ModalOverlay bg="blackAlpha.200" />
      <ModalContent
        minW={{ base: 0, sm: 600 }}
        minH={{ base: 500, sm: 400 }}
        backdropFilter="blur(8px)"
        background="rgba(121, 57, 126, 0.6)"
        borderRadius={30}
      >
        <ModalHeader textAlign="center" justifyContent="center" color="primary">
          <Image src={logo} alt="" h="70" margin="auto" />
        </ModalHeader>
        <ModalCloseButton color={'primary'} />
        <ModalBody textAlign="center" color="primary" fontFamily="Poppins" pt="5">
          <p>CUENTANOS TU EXPERIENCIA</p>
          <p>
            <Input
              type="text"
              width="80%"
              border="none"
              borderBottom="1px"
              borderRadius="0"
              mb="10"
              value={expText}
              onChange={handleExpChange}
            />
          </p>
          <Rating size={48} icon="star" scale={5} fillColor="white" strokeColor="white" ratingHook={setRatingamoun} />
          <p>¿ALGUNA RECOMENDACIÓN?</p>
          <Input
            type="text"
            width="80%"
            border="none"
            borderBottom="1px"
            borderRadius="0"
            value={feedbackText}
            onChange={handleFeedbackChange}
          />
        </ModalBody>

        <ModalFooter textAlign="center">
          <Button
            backgroundColor="#C256CB"
            borderRadius={'full'}
            w={137}
            h={51}
            color="white"
            margin="auto"
            onClick={() => submitForm()}
          >
            {emailResult ? emailResult : 'ENVIAR'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
export default SurveyModal
