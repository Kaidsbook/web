// ============================================================
// Kaidsbook - Image Generation Node
// Nodo de generación de variaciones visuales con galería
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box, Text, Button, Image, SimpleGrid, Center } from '@chakra-ui/react'
import { RefreshCw, Maximize2 } from 'lucide-react'

import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase'
import {
    ImageGenNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

const { imageGen: THEME } = NODE_COLORS
const { collapsed, expanded } = NODE_DIMENSIONS

/** Número de placeholders cuando no hay imágenes */
const PLACEHOLDER_COUNT = 4

/** Tiempo simulado de regeneración (ms) */
const REGEN_DELAY_MS = 2000

/**
 * Nodo de generación de imágenes (variaciones).
 * Muestra una cuadrícula de imágenes generadas y permite regenerarlas.
 */
function ImageGenNode({ data }: { data: ImageGenNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(true)
    const [isGenerating, setIsGenerating] = useState(false)
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'LayoutGrid',
        title: data.title || 'VARIACIONES',
        model: data.model || 'DALL·E 3',
        prompt: data.prompt || '',
        detail: data.detail || 'Genera 4 variaciones por escena',
    })

    const handleRegenerate = () => {
        setIsGenerating(true)
        setTimeout(() => {
            setIsGenerating(false)
            data.onRegenerate?.()
        }, REGEN_DELAY_MS)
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

    const hasImages = data.images && data.images.length > 0

    return (
        <Box
            bg={THEME.bg}
            border={`1px solid ${THEME.border}`}
            borderRadius={isCollapsed ? collapsed.borderRadius : expanded.borderRadius}
            p={isCollapsed ? collapsed.padding : expanded.padding}
            minW={isCollapsed ? collapsed.minWidth : '340px'}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow={`0 0 40px ${THEME.glow}`}
            backdropFilter="blur(20px)"
            transition={NODE_TRANSITION}
        >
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
                {/* Galería de imágenes */}
                <SimpleGrid columns={2} spacing={3} mt={2}>
                    {hasImages && data.images!.map((img, i) => (
                        <Box
                            key={`img-${i}`}
                            borderRadius="12px"
                            overflow="hidden"
                            position="relative"
                            border="1px solid rgba(255,255,255,0.05)"
                            _hover={{ transform: 'scale(1.05)', zIndex: 10 }}
                            transition="all 0.3s ease"
                            cursor="pointer"
                        >
                            <Image
                                src={img}
                                alt={`Variación ${i + 1}`}
                                objectFit="cover"
                                w="100%"
                                h="120px"
                                fallbackSrc="https://via.placeholder.com/150?text=Gen..."
                            />
                            <Box
                                position="absolute"
                                top={1}
                                right={1}
                                bg="rgba(0,0,0,0.6)"
                                p={1}
                                borderRadius="full"
                                opacity={0}
                                _groupHover={{ opacity: 1 }}
                            >
                                <Maximize2 size={10} color="#fff" />
                            </Box>
                        </Box>
                    ))}

                    {!hasImages && Array(PLACEHOLDER_COUNT).fill(null).map((_, i) => (
                        <Center key={`ph-${i}`} h="120px" bg="rgba(255,255,255,0.05)" borderRadius="12px">
                            <Text fontSize="10px" color="rgba(255,255,255,0.2)">Waiting...</Text>
                        </Center>
                    ))}
                </SimpleGrid>

                {/* Botón de regeneración */}
                <Button
                    w="100%"
                    size="sm"
                    variant="solid"
                    bg={NODE_COLORS.regenerate.gradient}
                    color="white"
                    leftIcon={<RefreshCw size={14} />}
                    isLoading={isGenerating}
                    onClick={handleRegenerate}
                    _hover={{ bg: NODE_COLORS.regenerate.hover, transform: 'translateY(-2px)' }}
                    borderRadius="12px"
                    mt={2}
                >
                    REGENERAR TODAS
                </Button>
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
        </Box>
    )
}

export default ImageGenNode
