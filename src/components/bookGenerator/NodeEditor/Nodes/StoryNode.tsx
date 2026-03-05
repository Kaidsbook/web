// ============================================================
// Kaidsbook - Story Node
// Nodo del motor de generación de historia
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box } from '@chakra-ui/react'

import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase'
import {
    StoryNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

const { story: THEME } = NODE_COLORS
const { collapsed, expanded } = NODE_DIMENSIONS

/**
 * Nodo del motor de historia.
 * Genera los párrafos narrativos del cuento a partir de los personajes.
 */
function StoryNode({ data }: { data: StoryNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(true)
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'BookOpen',
        title: data.title || 'Motor de Historia',
        model: data.model || 'GPT-4o',
        prompt: data.prompt || '',
        detail: data.detail || 'Generará 12 párrafos autoconclusivos',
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
            minW={isCollapsed ? collapsed.minWidth : '320px'}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow="0 15px 40px rgba(0,0,0,0.6)"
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
            />

            <Handle
                type="source"
                position={Position.Right}
                id="out-right"
                style={{ ...handleStyle, background: THEME.handleOut }}
            />
            <Handle
                type="source"
                position={Position.Bottom}
                id="out"
                style={{ ...handleStyle, background: THEME.handleOut }}
            />
        </Box>
    )
}

export default StoryNode
