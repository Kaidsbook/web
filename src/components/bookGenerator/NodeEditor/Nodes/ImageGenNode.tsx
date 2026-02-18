import React, { useState, useEffect } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Box, Text, Button, Image, SimpleGrid, IconButton, Center } from '@chakra-ui/react';
import { RefreshCw, Maximize2 } from 'lucide-react';
import EditableNodeBase, { EditableNodeConfig } from './EditableNodeBase';

const ImageGenNode = ({ data }: { data: any }) => {
    const [isCollapsed, setIsCollapsed] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [config, setConfig] = useState<EditableNodeConfig>({
        icon: data.icon || 'LayoutGrid',
        title: data.title || 'VARIACIONES',
        model: data.model || 'DALL·E 3',
        prompt: data.prompt || '',
        detail: data.detail || 'Genera 4 variaciones por escena',
    });

    const handleRegenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            data.onRegenerate?.();
        }, 2000);
    };

    const handleChange = (newConfig: EditableNodeConfig) => {
        setConfig(newConfig);
        data.onConfigChange?.(newConfig);
    };

    useEffect(() => {
        data.onConfigChange?.(config);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <Box
            bg="rgba(20, 30, 20, 0.95)"
            border="1px solid rgba(57, 255, 20, 0.4)"
            borderRadius={isCollapsed ? '14px' : '24px'}
            p={isCollapsed ? 3 : 5}
            minW={isCollapsed ? '200px' : '340px'}
            maxW={isCollapsed ? '220px' : undefined}
            boxShadow="0 0 40px rgba(57, 255, 20, 0.15)"
            backdropFilter="blur(20px)"
            transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        >
            <Handle
                type="target"
                position={Position.Left}
                id="in"
                style={{ background: '#57ff14', width: 16, height: 16, border: '3px solid #141e14' }}
            />

            <EditableNodeBase
                config={config}
                onChange={handleChange}
                accentColor="#39ff14"
                bgColor="rgba(20, 30, 20, 0.95)"
                borderColor="rgba(57, 255, 20, 0.4)"
                onCollapsedChange={setIsCollapsed}
            >
                {/* Image Grid */}
                <SimpleGrid columns={2} spacing={3} mt={2}>
                    {data.images?.map((img: string, i: number) => (
                        <Box
                            key={i}
                            borderRadius="12px"
                            overflow="hidden"
                            position="relative"
                            border="1px solid rgba(255,255,255,0.05)"
                            _hover={{ transform: 'scale(1.05)', zIndex: 10 }}
                            transition="all 0.3s ease"
                            cursor="pointer"
                        >
                            <Image src={img} alt="variant" objectFit="cover" w="100%" h="120px" fallbackSrc="https://via.placeholder.com/150?text=Gen..." />
                            <Box
                                position="absolute"
                                top={1}
                                right={1}
                                bg="rgba(0,0,0,0.6)"
                                p={1}
                                borderRadius="full"
                                opacity={0}
                                _groupHover={{ opacity: 1 }}
                            >
                                <Maximize2 size={10} color="#fff" />
                            </Box>
                        </Box>
                    ))}
                    {(!data.images || data.images.length === 0) && Array(4).fill(0).map((_, i) => (
                        <Center key={i} h="120px" bg="rgba(255,255,255,0.05)" borderRadius="12px">
                            <Text fontSize="10px" color="rgba(255,255,255,0.2)">Waiting...</Text>
                        </Center>
                    ))}
                </SimpleGrid>

                <Button
                    w="100%"
                    size="sm"
                    variant="solid"
                    bg="linear-gradient(135deg, #10b981 0%, #059669 100%)"
                    color="white"
                    leftIcon={<RefreshCw size={14} />}
                    isLoading={isGenerating}
                    onClick={handleRegenerate}
                    _hover={{ bg: '#10b981', transform: 'translateY(-2px)' }}
                    borderRadius="12px"
                    mt={2}
                >
                    REGENERAR TODAS
                </Button>
            </EditableNodeBase>

            <style>{`
                @keyframes spinNode { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .spin-anim { animation: spinNode 1s linear infinite; }
            `}
            </style>

            <Handle
                type="source"
                position={Position.Right}
                id="out"
                style={{ background: '#c4a0ff', width: 16, height: 16, border: '3px solid #141e14' }}
            />
        </Box>
    );
};

export default ImageGenNode;
