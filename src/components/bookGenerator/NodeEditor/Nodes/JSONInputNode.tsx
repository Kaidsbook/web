import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Box, Text, Code } from '@chakra-ui/react';
import { Database } from 'lucide-react';

const JSONInputNode = ({ data }: { data: any }) => {
    return (
        <Box
            bg="rgba(15, 5, 32, 0.9)"
            border="1px solid rgba(139, 94, 249, 0.5)"
            borderRadius="16px"
            p={4}
            minW="280px"
            boxShadow="0 0 20px rgba(139, 94, 249, 0.2)"
            backdropFilter="blur(10px)"
            className="custom-node"
        >
            <Box display="flex" alignItems="center" gap={2} mb={3} borderBottom="1px solid rgba(255,255,255,0.1)" pb={2}>
                <Database size={16} color="#c4a0ff" />
                <Text fontSize="xs" fontWeight="bold" color="#c4a0ff" letterSpacing="1px" textTransform="uppercase">
                    Input JSON
                </Text>
            </Box>

            <Box bg="rgba(0,0,0,0.3)" p={3} borderRadius="8px" maxHeight="200px" overflowY="auto">
                <Code colorScheme="purple" fontSize="10px" bg="transparent" whiteSpace="pre">
                    {JSON.stringify(data.json, null, 2)}
                </Code>
            </Box>

            <Text fontSize="10px" color="rgba(255,255,255,0.4)" mt={3}>
                {data.label || 'Datos maestros del cuento'}
            </Text>

            {/* Dynamic output handles for characters and pets */}
            <Handle
                type="source"
                position={Position.Right}
                id="protagonista"
                style={{ top: '30%', background: '#8B5EF9', width: 16, height: 16, border: '3px solid #0f0520' }}
            />

            {data.json.mascotas?.map((pet: any, index: number) => (
                <Handle
                    key={pet.nombre}
                    type="source"
                    position={Position.Right}
                    id={`pet-${index}`}
                    style={{ top: `${50 + index * 15}%`, background: '#d4a843', width: 16, height: 16, border: '3px solid #0f0520' }}
                />
            ))}

            <Handle
                type="source"
                position={Position.Right}
                id="story"
                style={{ top: '85%', background: '#e67e22', width: 16, height: 16, border: '3px solid #0f0520' }}
            />
        </Box>
    );
};

export default JSONInputNode;
