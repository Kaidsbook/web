// ============================================================
// Kaidsbook - Book Preview Node
// Nodo de Maquetación del libro final (Prueba)
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position, NodeResizer } from '@xyflow/react'
import { Box, Text, Button, Center, VStack, HStack, Icon, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, Image as ChakraImage, useDisclosure } from '@chakra-ui/react'
import { BookOpen, RefreshCw, Maximize2 } from 'lucide-react'

import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase'
import {
    BookPreviewNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

const { bookPreview: THEME } = NODE_COLORS
const { collapsed, expanded } = NODE_DIMENSIONS

const TOTAL_SPREADS = 12
const SPREAD_DELAY_MS = 2000

function BookPreviewNode({ data }: { data: BookPreviewNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(false)
    const [isGenerating, setIsGenerating] = useState(false)
    const { isOpen, onOpen, onClose } = useDisclosure()
    const [selectedImage, setSelectedImage] = useState<string | null>(null)

    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'BookOpen',
        title: data.title || 'MAQUETA DEL LIBRO',
        model: data.model || 'DALL·E 3',
        prompt: data.prompt || '',
        detail: data.detail || 'Generará tapa, contratapa y 12 páginas dobles',
    })

    const handleRegenerate = () => {
        setIsGenerating(true)
        setTimeout(() => {
            setIsGenerating(false)
            // Lógica placeholder
        }, SPREAD_DELAY_MS)
    }

    const handleChange = (newConfig: EditableNodeConfig) => {
        setConfig(newConfig)
        data.onConfigChange?.(newConfig)
    }

    useEffect(() => {
        data.onConfigChange?.(config)
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const handleStyle = {
        width: HANDLE_STYLE.size,
        height: HANDLE_STYLE.size,
        border: `${HANDLE_STYLE.borderWidth}px solid ${THEME.handleBorder}`,
    }

    const pages = Array.from({ length: TOTAL_SPREADS }, (_, i) => i + 1)

    // Configuración estática/mock del libro actual
    const bookTitle = "El Bosque de Cristal"
    const characterName = "Mateo"

    return (
        <Box
            bg={THEME.bg}
            border={`1px solid ${THEME.border}`}
            borderRadius={isCollapsed ? collapsed.borderRadius : expanded.borderRadius}
            p={isCollapsed ? collapsed.padding : expanded.padding}
            w="100%"
            h="100%"
            display="flex"
            flexDirection="column"
            boxShadow={`0 0 40px ${THEME.glow}`}
            backdropFilter="blur(20px)"
            transition={NODE_TRANSITION}
        >
            {/* Carga de fuentes inyectada dinámicamente para el previo */}
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@400;600;800&display=swap');
                    .bk-brother {
                        font-family: 'Montserrat', sans-serif; /* Fallback comercial similar a Brother */
                        font-weight: 600;
                    }
                    .bk-caslon {
                        font-family: 'Libre Caslon Text', serif; /* Google Font equivalente a Caslon */
                    }
                `}
            </style>

            <NodeResizer
                color={THEME.accent}
                isVisible={!isCollapsed}
                minWidth={400}
                minHeight={500}
            />
            <Handle
                type="target"
                position={Position.Top}
                id="in-top"
                style={{ ...handleStyle, background: THEME.handleIn }}
            />
            <Handle
                type="target"
                position={Position.Left}
                id="in"
                style={{ ...handleStyle, background: THEME.handleIn }}
            />

            <EditableNodeBase
                config={config}
                onChange={handleChange}
                accentColor={THEME.accent}
                bgColor={THEME.bg}
                borderColor={THEME.border}
                onCollapsedChange={setIsCollapsed}
            >
                <Box
                    className="nodrag"
                    flex={1}
                    minH={0}
                    w="100%"
                    mt={4}
                    mb={4}
                    overflowY="auto"
                    borderRadius="12px"
                    p={4}
                    bg="rgba(0,0,0,0.4)"
                    border="1px solid rgba(255,255,255,0.05)"
                    onWheelCapture={(e) => {
                        e.stopPropagation(); // Evita que el zoom/pan de React Flow intercepte el scroll
                    }}
                    onPointerDownCapture={(e) => {
                        e.stopPropagation(); // Evita que React Flow inicie drag actions
                    }}
                    css={{
                        '&::-webkit-scrollbar': { width: '6px' },
                        '&::-webkit-scrollbar-track': { background: 'transparent' },
                        '&::-webkit-scrollbar-thumb': { background: THEME.accent, borderRadius: '4px' },
                    }}
                >
                    <VStack spacing={6} w="100%">
                        {/* Tapa */}
                        <VStack spacing={2} w="100%">
                            <Text fontSize="12px" color="rgba(255,255,255,0.4)" fontWeight="bold">TAPA</Text>
                            <Box
                                w="400px" h="400px"
                                bg="rgba(255,255,255,0.05)"
                                border={`1px dashed ${THEME.accent}`}
                                borderRadius="4px"
                                position="relative"
                                cursor="pointer"
                                role="group"
                                overflow="hidden"
                                onClick={() => {
                                    setSelectedImage('/cuento_ejemplo/1.png')
                                    onOpen()
                                }}
                            >
                                <ChakraImage
                                    src="/cuento_ejemplo/1.png"
                                    fallbackSrc="https://via.placeholder.com/600x600/39ff14/000000?text=Tapa"
                                    position="absolute" top={0} left={0} w="100%" h="100%" objectFit="cover" opacity={1}
                                />
                                <Center position="absolute" inset={0} bg="rgba(0,0,0,0.5)" opacity={0} _groupHover={{ opacity: 1 }} transition="all 0.2s">
                                    <Maximize2 color="#fff" size={24} />
                                </Center>
                                <Text position="absolute" top={2} left={2} fontSize="xs" bg="rgba(0,0,0,0.6)" px={2} borderRadius="4px" color="rgba(255,255,255,0.8)">Portada</Text>
                            </Box>
                        </VStack>

                        {/* Páginas dobles (1 al 12) */}
                        <VStack spacing={8} w="100%" mt={4}>
                            <Text fontSize="12px" color="rgba(255,255,255,0.4)" fontWeight="bold">CUERPO (12 PÁGINAS x2)</Text>
                            {pages.map((pageNum) => {
                                const leftPageNum = (pageNum * 2) - 1;
                                const rightPageNum = pageNum * 2;

                                return (
                                    <Box key={pageNum} w="100%">
                                        <HStack spacing={0} justify="center" w="100%" maxW="800px" mx="auto" borderRadius="4px" overflow="hidden" boxShadow="0 10px 30px rgba(0,0,0,0.8)">
                                            {/* Izquierda (IMAGEN DE FONDO o NEGRO) */}
                                            <Box
                                                flex={1}
                                                w="50%"
                                                aspectRatio={1}
                                                bg="#111"
                                                position="relative"
                                                cursor={pageNum === 1 ? "default" : "pointer"}
                                                role={pageNum === 1 ? undefined : "group"}
                                                onClick={() => {
                                                    if (pageNum !== 1) {
                                                        setSelectedImage(`/cuento_ejemplo/${leftPageNum}.png`)
                                                        onOpen()
                                                    }
                                                }}
                                            >
                                                {pageNum !== 1 && (
                                                    <ChakraImage
                                                        src={`/cuento_ejemplo/${leftPageNum}.png`}
                                                        fallbackSrc={`https://via.placeholder.com/600x600/222222/555555?text=Imagen+${leftPageNum}`}
                                                        position="absolute" top={0} left={0} w="100%" h="100%" objectFit="cover"
                                                    />
                                                )}

                                                {/* Gradiente súper sutil al filo del lomo/borde */}
                                                <Box position="absolute" top={0} right={0} w="30px" h="100%" bg="linear-gradient(to left, rgba(0,0,0,0.3) 0%, transparent 100%)" pointerEvents="none" />

                                                {/* Número de página (izquierda - par) */}
                                                {pageNum !== 1 && (
                                                    <Text className="bk-brother" position="absolute" bottom={4} left={4} fontSize="10px" color="rgba(255,255,255,0.7)" zIndex={2}>
                                                        {leftPageNum}
                                                    </Text>
                                                )}
                                                {pageNum !== 1 && (
                                                    <Center position="absolute" inset={0} bg="rgba(0,0,0,0.5)" opacity={0} _groupHover={{ opacity: 1 }} transition="all 0.2s" zIndex={3}>
                                                        <Maximize2 color="#fff" size={24} />
                                                    </Center>
                                                )}
                                                {pageNum === 1 && (
                                                    <Center position="absolute" inset={0} flexDir="column" opacity={0.3}>
                                                        <Text fontSize="sm" color="white" fontWeight="bold">Página en Blanco</Text>
                                                        <Text fontSize="xs" color="white">(Guarda interior del libro)</Text>
                                                    </Center>
                                                )}
                                            </Box>

                                            {/* Sombra lomo central ultra fina - Solo un filete sutil que simula dobles de papel */}
                                            <Box w="1px" bg="rgba(0,0,0,0.6)" h="100%" zIndex={4} />

                                            {/* Derecha (IMAGEN COMPLETA) */}
                                            <Box
                                                flex={1} w="50%" aspectRatio={1} bg="#111" position="relative"
                                                cursor="pointer" role="group"
                                                onClick={() => {
                                                    setSelectedImage(`/cuento_ejemplo/${rightPageNum}.png`)
                                                    onOpen()
                                                }}
                                            >
                                                {/* Imagen clara tal como viene */}
                                                <ChakraImage
                                                    src={`/cuento_ejemplo/${rightPageNum}.png`}
                                                    fallbackSrc={`https://via.placeholder.com/600x600/111111/444444?text=Img+Der+${rightPageNum}`}
                                                    position="absolute" top={0} left={0} w="100%" h="100%" objectFit="cover"
                                                />
                                                {/* Gradiente minúsculo interior lomo izquierdo */}
                                                <Box position="absolute" top={0} left={0} w="30px" h="100%" bg="linear-gradient(to right, rgba(0,0,0,0.3) 0%, transparent 100%)" pointerEvents="none" zIndex={1} />

                                                {/* El texto ya viene incluido en las imágenes del cuento de ejemplo, así que no superponemos texto extra en este modo preview */}

                                                {/* Número de página (derecha - impar) */}
                                                <Text className="bk-brother" position="absolute" bottom={4} right={4} fontSize="10px" color="rgba(255,255,255,0.7)" zIndex={2}>
                                                    {rightPageNum}
                                                </Text>

                                                <Center position="absolute" inset={0} bg="rgba(0,0,0,0.5)" opacity={0} _groupHover={{ opacity: 1 }} transition="all 0.2s" zIndex={3}>
                                                    <Maximize2 color="#fff" size={24} />
                                                </Center>
                                            </Box>
                                        </HStack>
                                    </Box>
                                )
                            })}
                        </VStack>

                        {/* Contratapa */}
                        <VStack spacing={2} w="100%" mt={4}>
                            <Text fontSize="12px" color="rgba(255,255,255,0.4)" fontWeight="bold">CONTRATAPA</Text>
                            <Box
                                w="400px" h="400px"
                                bg="rgba(255,255,255,0.05)"
                                border={`1px dashed ${THEME.accent}`}
                                borderRadius="4px"
                                position="relative"
                                cursor="pointer"
                                role="group"
                                overflow="hidden"
                                onClick={() => {
                                    setSelectedImage('/cuento_ejemplo/28.png')
                                    onOpen()
                                }}
                            >
                                <ChakraImage
                                    src="/cuento_ejemplo/28.png"
                                    fallbackSrc="https://via.placeholder.com/600x600/39ff14/000000?text=Contra"
                                    position="absolute" top={0} left={0} w="100%" h="100%" objectFit="cover" opacity={1}
                                />
                                <Center position="absolute" inset={0} bg="rgba(0,0,0,0.5)" opacity={0} _groupHover={{ opacity: 1 }} transition="all 0.2s">
                                    <Maximize2 color="#fff" size={24} />
                                </Center>
                                <Text position="absolute" top={2} left={2} fontSize="xs" bg="rgba(0,0,0,0.6)" px={2} borderRadius="4px" color="rgba(255,255,255,0.8)">Contra</Text>
                            </Box>
                        </VStack>
                    </VStack>
                </Box>

                {/* Botones de acción */}
                <HStack w="100%" spacing={2} pt={2}>
                    <Button
                        flex={1}
                        size="sm"
                        variant="solid"
                        bg={THEME.accent}
                        color="white"
                        leftIcon={<RefreshCw size={14} />}
                        isLoading={data.executionStatus === 'running' || isGenerating}
                        onClick={data.onExecute || handleRegenerate}
                        _hover={{ filter: 'brightness(1.2)', transform: 'translateY(-2px)' }}
                        borderRadius="12px"
                    >
                        {data.executionStatus === 'running' ? 'MAQUETANDO...' : 'MAQUETAR LIBRO COMPLETO'}
                    </Button>

                    {data.pdfBase64 && (
                        <Button
                            as="a"
                            href={data.pdfBase64}
                            download="Kaidsbook_Cuento.pdf"
                            size="sm"
                            variant="outline"
                            color={THEME.accent}
                            borderColor={THEME.accent}
                            _hover={{ bg: 'rgba(255, 50, 150, 0.15)' }}
                            borderRadius="12px"
                        >
                            DESCARGAR PDF
                        </Button>
                    )}
                </HStack>
            </EditableNodeBase>

            <Handle
                type="source"
                position={Position.Bottom}
                id="out-bottom"
                style={{ ...handleStyle, background: THEME.handleOut }}
            />
            <Handle
                type="source"
                position={Position.Right}
                id="out"
                style={{ ...handleStyle, background: THEME.handleOut }}
            />

            {/* Modal de Visor de Imágenes */}
            <Modal isOpen={isOpen} onClose={onClose} size="4xl" isCentered>
                <ModalOverlay backdropFilter="blur(10px)" bg="rgba(0,0,0,0.8)" />
                <ModalContent bg="transparent" boxShadow="none">
                    <ModalCloseButton color="#fff" bg="rgba(0,0,0,0.5)" _hover={{ bg: "rgba(255,50,150,0.8)" }} zIndex={10} rounded="full" />
                    <ModalBody p={0} display="flex" justifyContent="center">
                        {selectedImage && (
                            <ChakraImage
                                src={selectedImage}
                                maxH="90vh"
                                objectFit="contain"
                                borderRadius="12px"
                                boxShadow={`0 0 60px ${THEME.glow}`}
                            />
                        )}
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>

    )
}

export default BookPreviewNode
