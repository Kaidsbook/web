// ============================================================
// Kaidsbook - Character Node
// Nodo de personaje con estado colapsable y configuración editable
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box, Badge } from '@chakra-ui/react'

import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase'
import {
    CharacterNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

const { character: THEME } = NODE_COLORS
const { collapsed, expanded } = NODE_DIMENSIONS

/**
 * Nodo de personaje (protagonista o mascota).
 * Muestra nombre, edad, etnia y permite editar prompt/modelo.
 */
function CharacterNode({ data }: { data: CharacterNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(true)
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'User',
        title: data.title || data.name || 'Personaje',
        model: data.model || 'DALL·E 3',
        prompt: data.prompt || '',
        detail: data.detail || `${data.type || 'PERSONAJE'} — ${data.age || '?'} años`,
    })

    const handleChange = (newConfig: EditableNodeConfig) => {
        setConfig(newConfig)
        data.onChange?.(newConfig.prompt)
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
            minW={isCollapsed ? collapsed.minWidth : expanded.minWidth}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow="0 10px 30px rgba(0,0,0,0.5)"
            backdropFilter="blur(15px)"
            className="character-node"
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
                <Box display="flex" gap={2} mt={1}>
                    <Badge colorScheme="purple" fontSize="10px">{data.age} años</Badge>
                    <Badge colorScheme="blue" fontSize="10px">{data.ethnicity || 'Universal'}</Badge>
                </Box>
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

export default CharacterNode
