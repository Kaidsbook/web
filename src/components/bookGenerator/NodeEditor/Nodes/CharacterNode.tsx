import React, { useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Box, Badge } from '@chakra-ui/react';
import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase';

const CharacterNode = ({ data }: { data: any }) => {
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: 'User',
        title: data.name || 'Personaje',
        model: data.model || 'DALL·E 3',
        prompt: data.prompt || '',
        detail: data.detail || `${data.type || 'PERSONAJE'} — ${data.age || '?'} años`,
    });

    const handleChange = (newConfig: EditableNodeConfig) => {
        setConfig(newConfig);
        data.onChange?.(newConfig.prompt);
        data.onConfigChange?.(newConfig);
    };

    return (
        <Box
            bg="rgba(26, 10, 46, 0.95)"
            border="1px solid rgba(212, 168, 67, 0.4)"
            borderRadius="20px"
            p={5}
            minW="300px"
            boxShadow="0 10px 30px rgba(0,0,0,0.5)"
            backdropFilter="blur(15px)"
            className="character-node"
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
