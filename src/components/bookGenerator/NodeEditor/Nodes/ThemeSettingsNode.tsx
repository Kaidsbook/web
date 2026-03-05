// ============================================================
// Kaidsbook - Theme Settings Node
// Nodo de configuración visual, branding y tipografías
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box, Text, VStack, HStack, Image as ChakraImage, Center, Badge, Input, IconButton } from '@chakra-ui/react'
import { Upload, Type, Palette, LayoutTemplate } from 'lucide-react'

import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase'
import {
    ThemeSettingsNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

const { themeSettings: THEME } = NODE_COLORS
const { collapsed, expanded } = NODE_DIMENSIONS

function ThemeSettingsNode({ data }: { data: ThemeSettingsNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(false)
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'Palette',
        title: data.title || 'ESTILOS DEL LIBRO',
        model: data.model || 'Static',
        prompt: data.prompt || '',
        detail: data.detail || 'Fuentes, Logos y Branding',
    })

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

    return (
        <Box
            bg={THEME.bg}
            border={`1px solid ${THEME.border}`}
            borderRadius={isCollapsed ? collapsed.borderRadius : expanded.borderRadius}
            p={isCollapsed ? collapsed.padding : expanded.padding}
            minW={isCollapsed ? collapsed.minWidth : '300px'}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow={`0 10px 30px ${THEME.glow}`}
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
                <VStack align="stretch" spacing={4} mt={3}>
                    {/* Logo Upload */}
                    <Box p={3} bg="rgba(0,0,0,0.3)" borderRadius="12px" border="1px solid rgba(255,255,255,0.05)">
                        <HStack justify="space-between" mb={2}>
                            <HStack>
                                <LayoutTemplate size={14} color={THEME.accent} />
                                <Text fontSize="xs" color="rgba(255,255,255,0.8)" fontWeight="bold">Logo / Sello</Text>
                            </HStack>
                            <Badge colorScheme="cyan" fontSize="9px" variant="subtle">OPCIONAL</Badge>
                        </HStack>
                        <Center
                            w="100%"
                            h="80px"
                            border={`1px dashed rgba(0, 255, 255, 0.3)`}
                            borderRadius="8px"
                            cursor="pointer"
                            transition="all 0.2s"
                            _hover={{ bg: 'rgba(0,255,255,0.05)', borderColor: THEME.accent }}
                        >
                            <VStack spacing={1}>
                                <Upload size={16} color="rgba(255,255,255,0.4)" />
                                <Text fontSize="10px" color="rgba(255,255,255,0.4)">Subir Logo (PNG/SVG)</Text>
                            </VStack>
                        </Center>
                    </Box>

                    {/* Typography */}
                    <Box p={3} bg="rgba(0,0,0,0.3)" borderRadius="12px" border="1px solid rgba(255,255,255,0.05)">
                        <HStack mb={2}>
                            <Type size={14} color={THEME.accent} />
                            <Text fontSize="xs" color="rgba(255,255,255,0.8)" fontWeight="bold">Tipografías</Text>
                        </HStack>
                        <VStack spacing={2}>
                            <Box w="100%">
                                <Text fontSize="9px" color="rgba(255,255,255,0.4)" textTransform="uppercase" mb={1}>Títulos (H1, H2)</Text>
                                <Input size="xs" variant="filled" placeholder="Ej: 'Brother', sans-serif" bg="rgba(255,255,255,0.05)" border="none" _focus={{ bg: "rgba(0,255,255,0.1)" }} color="#fff" />
                            </Box>
                            <Box w="100%">
                                <Text fontSize="9px" color="rgba(255,255,255,0.4)" textTransform="uppercase" mb={1}>Cuerpo de texto</Text>
                                <Input size="xs" variant="filled" placeholder="Ej: 'Caslon #3', serif" bg="rgba(255,255,255,0.05)" border="none" _focus={{ bg: "rgba(0,255,255,0.1)" }} color="#fff" />
                            </Box>
                        </VStack>
                    </Box>

                    {/* Color Palette */}
                    <Box p={3} bg="rgba(0,0,0,0.3)" borderRadius="12px" border="1px solid rgba(255,255,255,0.05)">
                        <HStack mb={2}>
                            <Palette size={14} color={THEME.accent} />
                            <Text fontSize="xs" color="rgba(255,255,255,0.8)" fontWeight="bold">Color de Acento</Text>
                        </HStack>
                        <HStack spacing={2}>
                            <Box w="24px" h="24px" borderRadius="full" bg="#8B5EF9" border="2px solid rgba(255,255,255,0.8)" cursor="pointer" />
                            <Box w="24px" h="24px" borderRadius="full" bg="#e67e22" opacity={0.5} cursor="pointer" _hover={{ opacity: 1 }} />
                            <Box w="24px" h="24px" borderRadius="full" bg="#39ff14" opacity={0.5} cursor="pointer" _hover={{ opacity: 1 }} />
                            <Box w="24px" h="24px" borderRadius="full" bg="#ff3296" opacity={0.5} cursor="pointer" _hover={{ opacity: 1 }} />
                            <Input type="color" w="24px" h="24px" p={0} border="none" cursor="pointer" ml="auto" />
                        </HStack>
                    </Box>
                </VStack>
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

export default ThemeSettingsNode
