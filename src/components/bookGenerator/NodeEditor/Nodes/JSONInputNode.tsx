// ============================================================
// Kaidsbook - JSON Input Node
// Nodo de entrada de datos maestros (BookInput JSON)
// ============================================================

import { useState } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box, Text, Code } from '@chakra-ui/react'
import { Database, ChevronDown, ChevronRight } from 'lucide-react'

import {
    JSONInputNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

const { jsonInput: THEME } = NODE_COLORS
const { collapsed, expanded } = NODE_DIMENSIONS

/**
 * Nodo de entrada JSON.
 * Muestra los datos maestros del cuento (protagonista, mascotas, etc.)
 * con handles dinámicos para cada entidad.
 */
function JSONInputNode({ data }: { data: JSONInputNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(true)

    const handleStyle = {
        width: HANDLE_STYLE.size,
        height: HANDLE_STYLE.size,
        border: `${HANDLE_STYLE.borderWidth}px solid ${THEME.handleBorder}`,
    }

    return (
        <Box
            bg={THEME.bg}
            border={`1px solid ${THEME.border}`}
            borderRadius={isCollapsed ? collapsed.borderRadius : '16px'}
            p={isCollapsed ? collapsed.padding : 4}
            minW={isCollapsed ? '180px' : '280px'}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow={`0 0 20px ${THEME.border}`}
            backdropFilter="blur(10px)"
            className="custom-node"
            transition={NODE_TRANSITION}
        >
            {/* Header — siempre visible, click para expandir/colapsar */}
            <Box
                display="flex"
                alignItems="center"
                gap={2}
                borderBottom={isCollapsed ? 'none' : '1px solid rgba(255,255,255,0.1)'}
                pb={isCollapsed ? 0 : 2}
                mb={isCollapsed ? 0 : 3}
                cursor="pointer"
                onClick={() => setIsCollapsed(!isCollapsed)}
                role="button"
                title={isCollapsed ? 'Expandir' : 'Minimizar'}
            >
                <Database size={16} color={THEME.label} />
                <Text
                    fontSize="xs"
                    fontWeight="bold"
                    color={THEME.label}
                    letterSpacing="1px"
                    textTransform="uppercase"
                    flex={1}
                    noOfLines={1}
                >
                    Input JSON
                </Text>
                {isCollapsed
                    ? <ChevronRight size={14} color="rgba(255,255,255,0.3)" />
                    : <ChevronDown size={14} color="rgba(255,255,255,0.3)" />
                }
            </Box>

            {/* Cuerpo — solo cuando está expandido */}
            {!isCollapsed && (
                <>
                    <Box bg="rgba(0,0,0,0.3)" p={3} borderRadius="8px" maxHeight="200px" overflowY="auto">
                        <Code colorScheme="purple" fontSize="10px" bg="transparent" whiteSpace="pre">
                            {JSON.stringify(data.json, null, 2)}
                        </Code>
                    </Box>

                    <Text fontSize="10px" color="rgba(255,255,255,0.4)" mt={3}>
                        {data.label || 'Datos maestros del cuento'}
                    </Text>
                </>
            )}

            {/* Handles dinámicos para cada entidad */}
            <Handle
                type="source"
                position={Position.Right}
                id="protagonista"
                style={{ ...handleStyle, top: '30%', background: THEME.accent }}
            />

            {data.json.mascotas?.map((pet, index) => (
                <Handle
                    key={pet.nombre}
                    type="source"
                    position={Position.Right}
                    id={`pet-${index}`}
                    style={{
                        ...handleStyle,
                        top: `${50 + index * 15}%`,
                        background: NODE_COLORS.character.accent,
                    }}
                />
            ))}

            <Handle
                type="source"
                position={Position.Right}
                id="story"
                style={{ ...handleStyle, top: '85%', background: NODE_COLORS.story.accent }}
            />
            <Handle
                type="source"
                position={Position.Top}
                id="out-top"
                style={{ ...handleStyle, background: THEME.accent }}
            />
            <Handle
                type="source"
                position={Position.Bottom}
                id="out-bottom"
                style={{ ...handleStyle, background: THEME.accent }}
            />
            <Handle
                type="source"
                position={Position.Left}
                id="out-left"
                style={{ ...handleStyle, background: THEME.accent }}
            />
        </Box>
    )
}

export default JSONInputNode
