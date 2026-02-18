import React, { useState, useEffect } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Box } from '@chakra-ui/react';
import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase';

const StoryNode = ({ data }: { data: any }) => {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'BookOpen',
        title: data.title || 'Motor de Historia',
        model: data.model || 'GPT-4o',
        prompt: data.prompt || '',
        detail: data.detail || 'Generará 12 párrafos autoconclusivos',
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
            bg="rgba(45, 27, 78, 0.95)"
            border="1px solid rgba(230, 126, 34, 0.4)"
            borderRadius={isCollapsed ? '14px' : '24px'}
            p={isCollapsed ? 3 : 5}
            minW={isCollapsed ? '200px' : '320px'}
            maxW={isCollapsed ? '220px' : undefined}
            boxShadow="0 15px 40px rgba(0,0,0,0.6)"
            backdropFilter="blur(20px)"
            transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        >
            <Handle
                type="target"
                position={Position.Left}
                id="in"
                style={{ background: '#e67e22', width: 16, height: 16, border: '3px solid #2d1b4e' }}
            />

            <EditableNodeBase
                config={config}
                onChange={handleChange}
                accentColor="#e67e22"
                bgColor="rgba(45, 27, 78, 0.95)"
                borderColor="rgba(230, 126, 34, 0.4)"
                onCollapsedChange={setIsCollapsed}
            />

            <Handle
                type="source"
                position={Position.Bottom}
                id="out"
                style={{ background: '#57ff14', width: 16, height: 16, border: '3px solid #2d1b4e' }}
            />
        </Box>
    );
};

export default StoryNode;
