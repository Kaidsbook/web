import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaFacebook, FaInstagram } from 'react-icons/fa'
import { useInViewport } from 'react-in-viewport'

import { CheckIcon, EmailIcon, LockIcon } from '@chakra-ui/icons'
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Box,
  Button,
  Divider,
  Fade,
  Flex,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Link,
  SimpleGrid,
  Text,
} from '@chakra-ui/react'

import Subscribe from '../infrastructure/Subscribe'
import footerBG from '../static/footer.jpg'
import logo1 from '../static/img/logos/dmakers.png'
import logo2 from '../static/img/logos/gravity_labs.png'
import logo from '../static/logo.svg'

const defaultMargin = window.innerWidth > 1024 ? '-300px' : '0px'

function FooterSection(): JSX.Element {
  // const [emailLink, setEmailLink] = useState('')
  const ref = useRef(null)
  const { inViewport } = useInViewport(ref, { rootMargin: defaultMargin }, { disconnectOnLeave: false })
  const [t] = useTranslation()
  const [email, setEmail] = useState('')

  const [isSuscribing, setIsSuscribing] = useState(false)
  const [isSubscribed, setIsSuscribed] = useState(false)
  const [subscribedError, setSubscribedError] = useState('')

  return (
    <Box
      backgroundImage={`url(${footerBG})`}
      backgroundSize="cover"
      backgroundPosition="center"
      w="100%"
      h="100vh"
      padding={{ base: 4, sm: 10, md: 100 }}
      paddingTop={{ base: 120, sm: 120, md: 200, lg: 220, '2xl': 300 }}
    >
      <SimpleGrid columns={{ sm: 1, md: 3, lg: 3 }} spacing={5} height="100%">
        <Box ref={ref}>
          <Fade in={inViewport} transition={{ enter: { duration: 1 } }}>
            <Image src={logo} alt="" h="90" marginLeft="-10px" mb={{ base: 0, sm: 10 }} />
          </Fade>
          <Flex direction="column" align="left">
            <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.2 } }}>
              <Divider width="20%" />
              <Text fontSize="xs" fontFamily="Roboto" variant="primary" mt={5} as="div">
                <p>{t('footer_p1')}</p>
                <p>{t('footer_p2')}</p>
              </Text>
              <Box mt={5} mb={5}>
                <Link href="https://www.facebook.com/profile.php?id=100095183237262" isExternal>
                  <Button variant="headersocial" mr={4}>
                    <FaFacebook />
                  </Button>
                </Link>
                <Link href="https://www.instagram.com/kaidsbook/" isExternal>
                  <Button variant="headersocial">
                    <FaInstagram />
                  </Button>
                </Link>
              </Box>
              <Text variant="primary" fontSize="xs" fontFamily="Roboto" display={{ base: 'none', sm: 'block' }}>
                <strong>{t('footer_invite_1')}</strong>
              </Text>

              <Text variant="primary" fontSize="xs" fontFamily="Roboto" display={{ base: 'none', sm: 'block' }}>
                <strong>{t('footer_invite_2')}</strong>
              </Text>
            </Fade>
          </Flex>
        </Box>
        <Box display={{ base: 'none', md: 'block' }}>&nbsp;</Box>
        <Box mt={{ base: '-40px', md: '140px' }}>
          <Fade in={inViewport} transition={{ enter: { duration: 1, delay: 0.3 } }}>
            <Text fontSize="2xl" fontWeight="bold" variant="primary" fontFamily="Roboto" mb={2} pt={5} lineHeight="6">
              <strong>{t('footer_subscribe_title_l1')}</strong>
              <br />
              {t('footer_subscribe_title_l2')}
            </Text>
            <Text variant="primary" mb="6">
              {t('footer_subscribe_description')}
            </Text>
            {isSubscribed && (
              <Alert status="success" width="90%">
                <AlertIcon />
                <AlertTitle>{t('subscription_thanks')}</AlertTitle>
              </Alert>
            )}
            {subscribedError !== '' && (
              <Alert status="error" width="90%">
                <AlertIcon />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{subscribedError}</AlertDescription>
              </Alert>
            )}
            {!isSubscribed && (
              <InputGroup width="90%">
                <InputLeftElement pointerEvents="none">
                  <EmailIcon color="gray.300" />
                </InputLeftElement>
                <Input
                  type="email"
                  placeholder={t('footer_email_placeholder')}
                  borderRadius="full"
                  backgroundColor="rgba(255,255,255, 0.1)"
                  border="none"
                  color="white"
                  fontSize="xs"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={isSuscribing}
                />
                <InputRightElement>
                  <IconButton
                    borderRadius="full"
                    aria-label="Enviar"
                    icon={isSuscribing ? <LockIcon /> : <CheckIcon />}
                    variant="footerInput"
                    disabled={isSuscribing}
                    onClick={async () => {
                      setEmail('...subscribing')
                      setSubscribedError('')
                      setIsSuscribing(true)
                      const res = await Subscribe({ email })
                      // console.log(res)
                      if ((res as { status: string }).status === 'subscribed') {
                        setEmail('')
                        setIsSuscribed(true)
                      } else {
                        setEmail('')
                        setIsSuscribing(false)
                        setSubscribedError((res as any).title)
                      }
                    }}
                  />
                </InputRightElement>
              </InputGroup>
            )}
            <Text variant="primary" mt="6" mb="7" fontFamily="Roboto">
              {t('footer_creadopor')}
            </Text>
            <Box display="flex" alignItems="center" mr={20} mt={-2}>
              <Link href="https://dmakers.io/" isExternal>
                <Image src={logo1} maxHeight={5} mr="5" />
              </Link>
              <Link href="https://gravitylabs.tech/" isExternal>
                <Image src={logo2} maxHeight={7} />
              </Link>
            </Box>
          </Fade>
        </Box>
      </SimpleGrid>
    </Box>
  )
}

export default FooterSection
