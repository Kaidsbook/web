// ============================================================
// Kaidsbook - Print API Node
// Nodo para envío a imprenta y tracking de producción
// ============================================================

import { useState, useEffect } from 'react'
import { Handle, Position } from '@xyflow/react'
import { Box, Text, Button, VStack, Spinner } from '@chakra-ui/react'

import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase'
import {
    PrintNodeData,
    NODE_COLORS,
    NODE_DIMENSIONS,
    NODE_TRANSITION,
    HANDLE_STYLE,
} from '../types/nodeTypes'

// Use bookPreview colors with a twist for Print
const THEME = {
    bg: 'rgba(20, 15, 35, 0.95)',
    border: 'rgba(16, 185, 129, 0.4)',
    accent: '#10b981',
    handleIn: '#ff3296',
    handleOut: '#10b981',
    handleBorder: '#141523',
    glow: 'rgba(16, 185, 129, 0.15)',
}

const { collapsed, expanded } = NODE_DIMENSIONS

/**
 * Nodo de Print API.
 * Envía el PDF final a la imprenta y muestra estado de producción.
 */
function PrintNode({ data }: { data: PrintNodeData }): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(true)
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'Send',
        title: data.title || 'Imprenta',
        model: 'API Externa',
        prompt: '',
        detail: data.detail || 'Envío a producción y seguimiento',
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

    // Execution status indicator
    const statusIcon = data.executionStatus === 'running' ? '⏳'
        : data.executionStatus === 'done' ? '✅'
            : data.executionStatus === 'error' ? '❌'
                : '🖨️'

    const statusColor = data.executionStatus === 'running' ? 'rgba(255, 200, 50, 0.8)'
        : data.executionStatus === 'done' ? 'rgba(16, 185, 129, 0.8)'
            : data.executionStatus === 'error' ? 'rgba(255, 80, 80, 0.8)'
                : 'rgba(255,255,255,0.4)'

    return (
        <Box
            bg={THEME.bg}
            border={`1px solid ${THEME.border}`}
            borderRadius={isCollapsed ? collapsed.borderRadius : expanded.borderRadius}
            p={isCollapsed ? collapsed.padding : expanded.padding}
            minW={isCollapsed ? collapsed.minWidth : '320px'}
            maxW={isCollapsed ? collapsed.maxWidth : undefined}
            boxShadow={data.executionStatus === 'running'
                ? `0 0 30px ${THEME.glow}, 0 15px 40px rgba(0,0,0,0.6)`
                : '0 15px 40px rgba(0,0,0,0.6)'}
            backdropFilter="blur(20px)"
            transition={NODE_TRANSITION}
        >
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
                {/* Execution status */}
                {data.executionStatus && data.executionStatus !== 'idle' && (
                    <Box
                        display="flex"
                        alignItems="center"
                        gap={2}
                        p={2}
                        bg="rgba(16, 185, 129, 0.08)"
                        borderRadius="8px"
                        mt={1}
                    >
                        {data.executionStatus === 'running' && (
                            <Spinner size="xs" color={THEME.accent} />
                        )}
                        <Text fontSize="10px" color={statusColor} fontWeight="bold">
                            {statusIcon} {data.executionProgress || 'Pendiente'}
                        </Text>
                    </Box>
                )}

                {/* Print status */}
                {data.printStatus && data.printStatus !== 'idle' && (
                    <Box
                        p={2}
                        bg="rgba(16, 185, 129, 0.05)"
                        borderRadius="8px"
                        border="1px solid rgba(16, 185, 129, 0.2)"
                        mt={1}
                    >
                        <Text fontSize="10px" color="rgba(255,255,255,0.6)">
                            Estado: <strong style={{ color: THEME.accent }}>
                                {data.printStatus.toUpperCase()}
                            </strong>
                        </Text>
                        {data.trackingInfo && (
                            <Text fontSize="9px" color="rgba(255,255,255,0.4)" mt={1}>
                                Tracking: {data.trackingInfo}
                            </Text>
                        )}
                    </Box>
                )}

                {/* Execute button */}
                {!isCollapsed && (
                    <Button
                        size="sm"
                        mt={2}
                        bg="rgba(16, 185, 129, 0.15)"
                        color={THEME.accent}
                        border={`1px solid rgba(16, 185, 129, 0.3)`}
                        borderRadius="10px"
                        fontSize="11px"
                        fontWeight="bold"
                        _hover={{ bg: 'rgba(16, 185, 129, 0.3)', transform: 'scale(1.02)' }}
                        onClick={() => data.onExecute?.()}
                        isDisabled={data.executionStatus === 'running' || !data.pdfReady}
                        leftIcon={data.executionStatus === 'running' ? <Spinner size="xs" /> : undefined}
                    >
                        {data.pdfReady ? '🖨️ ENVIAR A IMPRENTA' : '⏳ ESPERANDO PDF'}
                    </Button>
                )}
            </EditableNodeBase>

            <Handle
                type="source"
                position={Position.Right}
                id="out"
                style={{ ...handleStyle, background: THEME.handleOut }}
            />
        </Box>
    )
}

export default PrintNode
