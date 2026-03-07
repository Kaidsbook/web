// ============================================================
// Kaidsbook - Story Node
// Nodo del motor de generación de historia
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box, Text, Button, Spinner } from '@chakra-ui/react'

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
        model: data.model || 'Gemini 2.0 Flash',
        prompt: data.prompt || '',
        detail: data.detail || 'Generará 12 párrafos × ~50 palabras, estilo Bernasconi',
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

    // Execution status
    const isRunning = data.executionStatus === 'running'
    const isDone = data.executionStatus === 'done'
    const isError = data.executionStatus === 'error'

    return (
        <Box
            bg={THEME.bg}
            border={`1px solid ${isRunning ? THEME.accent : isDone ? 'rgba(57, 255, 20, 0.5)' : THEME.border}`}
            borderRadius={isCollapsed ? collapsed.borderRadius : expanded.borderRadius}
            p={isCollapsed ? collapsed.padding : expanded.padding}
            minW={isCollapsed ? collapsed.minWidth : '320px'}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow={isRunning
                ? `0 0 25px rgba(230, 126, 34, 0.3), 0 15px 40px rgba(0,0,0,0.6)`
                : isDone
                    ? `0 0 20px rgba(57, 255, 20, 0.2), 0 15px 40px rgba(0,0,0,0.6)`
                    : '0 15px 40px rgba(0,0,0,0.6)'}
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
                {/* Execution status indicator */}
                {data.executionStatus && data.executionStatus !== 'idle' && (
                    <Box
                        display="flex"
                        alignItems="center"
                        gap={2}
                        p={2}
                        bg={isRunning ? 'rgba(230, 126, 34, 0.08)' : isDone ? 'rgba(57, 255, 20, 0.08)' : 'rgba(255, 80, 80, 0.08)'}
                        borderRadius="8px"
                        mt={1}
                    >
                        {isRunning && <Spinner size="xs" color={THEME.accent} />}
                        <Text
                            fontSize="10px"
                            fontWeight="bold"
                            color={isRunning ? 'rgba(230, 126, 34, 0.9)' : isDone ? 'rgba(57, 255, 20, 0.9)' : 'rgba(255, 80, 80, 0.9)'}
                        >
                            {isRunning ? '⏳' : isDone ? '✅' : '❌'} {data.executionProgress || ''}
                        </Text>
                    </Box>
                )}

                {/* Generated text preview */}
                {isDone && data.generatedText && !isCollapsed && (
                    <Box
                        mt={2}
                        p={2}
                        bg="rgba(0,0,0,0.3)"
                        borderRadius="8px"
                        maxH="120px"
                        overflowY="auto"
                        border="1px solid rgba(230, 126, 34, 0.15)"
                    >
                        <Text fontSize="9px" color="rgba(255,255,255,0.6)" lineHeight="1.5">
                            {data.generatedText.slice(0, 300)}...
                        </Text>
                    </Box>
                )}

                {/* Execute button */}
                {!isCollapsed && (
                    <Button
                        size="sm"
                        mt={2}
                        bg="rgba(230, 126, 34, 0.15)"
                        color={THEME.accent}
                        border={`1px solid rgba(230, 126, 34, 0.3)`}
                        borderRadius="10px"
                        fontSize="11px"
                        fontWeight="bold"
                        _hover={{ bg: 'rgba(230, 126, 34, 0.3)', transform: 'scale(1.02)' }}
                        onClick={() => data.onExecute?.()}
                        isDisabled={isRunning}
                        leftIcon={isRunning ? <Spinner size="xs" /> : undefined}
                        w="100%"
                    >
                        {isRunning ? 'GENERANDO...' : isDone ? '🔄 REGENERAR HISTORIA' : '▶ GENERAR HISTORIA'}
                    </Button>
                )}
            </EditableNodeBase>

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

