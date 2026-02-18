import React, { useState, useEffect } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Box, Badge } from '@chakra-ui/react';
import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase';

const CharacterNode = ({ data }: { data: any }) => {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'User',
        title: data.title || data.name || 'Personaje',
        model: data.model || 'DALL·E 3',
        prompt: data.prompt || '',
        detail: data.detail || `${data.type || 'PERSONAJE'} — ${data.age || '?'} años`,
    });

    const handleChange = (newConfig: EditableNodeConfig) => {
        setConfig(newConfig);
        data.onChange?.(newConfig.prompt);
        data.onConfigChange?.(newConfig);
    };

    useEffect(() => {
        data.onConfigChange?.(config);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <Box
            bg="rgba(26, 10, 46, 0.95)"
            border="1px solid rgba(212, 168, 67, 0.4)"
            borderRadius={isCollapsed ? '14px' : '20px'}
            p={isCollapsed ? 3 : 5}
            minW={isCollapsed ? '200px' : '300px'}
            maxW={isCollapsed ? '220px' : undefined}
            boxShadow="0 10px 30px rgba(0,0,0,0.5)"
            backdropFilter="blur(15px)"
            className="character-node"
            transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        >
            <Handle
                type="target"
                position={Position.Left}
                id="in"
                style={{ background: '#8B5EF9', width: 16, height: 16, border: '3px solid #1a0a2e' }}
            />

            <EditableNodeBase
                config={config}
                onChange={handleChange}
                accentColor="#d4a843"
                bgColor="rgba(26, 10, 46, 0.95)"
                borderColor="rgba(212, 168, 67, 0.4)"
                onCollapsedChange={setIsCollapsed}
            >
                <Box display="flex" gap={2} mt={1}>
                    <Badge colorScheme="purple" fontSize="10px">{data.age} años</Badge>
                    <Badge colorScheme="blue" fontSize="10px">{data.ethnicity || 'Universal'}</Badge>
                </Box>
            </EditableNodeBase>

            <Handle
                type="source"
                position={Position.Right}
                id="out"
                style={{ background: '#57ff14', width: 16, height: 16, border: '3px solid #1a0a2e' }}
            />
        </Box>
    );
};

export default CharacterNode;
