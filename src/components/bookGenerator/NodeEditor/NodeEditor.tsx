import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    Panel,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    Edge,
    Node,
    MarkerType,
    useReactFlow,
    ReactFlowProvider,
} from '@xyflow/react';
import { Box, Button, useToast, Menu, MenuButton, MenuList, MenuItem, IconButton } from '@chakra-ui/react';
import { Play, Plus, ImageIcon, Type, Trash2 } from 'lucide-react';

import '@xyflow/react/dist/style.css';
import './NodeEditor.css';

import { BookInput, CharacterPrompts } from '../../../services/bookGenerator/types';
import { generateCharacterPrompts } from '../../../services/bookGenerator/characterEngine';
import { getDemoBook } from '../../../services/bookGenerator/demoService';

// Custom Nodes
import JSONInputNode from './Nodes/JSONInputNode';
import CharacterNode from './Nodes/CharacterNode';
import ImageGenNode from './Nodes/ImageGenNode';
import StoryNode from './Nodes/StoryNode';

interface NodeEditorProps {
    input: BookInput;
    onPromptsChange: (charPrompts: CharacterPrompts, storyPrompt: string) => void;
    onNext: () => void;
}

const nodeTypes = {
    jsonInput: JSONInputNode,
    character: CharacterNode,
    imageGen: ImageGenNode,
    story: StoryNode,
};

// ---- CONNECTION LINE STYLE (visible while dragging) ----
const connectionLineStyle = {
    strokeWidth: 4,
    stroke: '#39ff14',
    strokeDasharray: '8 4',
};

// ---- DEFAULT EDGE OPTIONS ----
const defaultEdgeOptions = {
    animated: true,
    style: { strokeWidth: 4, stroke: '#c4a0ff' },
    markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#c4a0ff',
        width: 20,
        height: 20,
    },
};

// ---- Inner component (needs ReactFlowProvider) ----
let nodeIdCounter = 100;

const NodeEditorInner: React.FC<NodeEditorProps> = ({ input, onPromptsChange, onNext }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const toast = useToast();
    const reactFlowInstance = useReactFlow();

    // ---- ON CONNECT: Create new edge when user drags handle to handle ----
    const onConnect = useCallback(
        (connection: Connection) => {
            console.log('🔗 onConnect fired:', connection);
            const newEdge = {
                ...connection,
                id: `e-manual-${Date.now()}`,
                animated: true,
                style: { strokeWidth: 4, stroke: '#39ff14' },
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: '#39ff14',
                    width: 20,
                    height: 20,
                },
            };
            setEdges((prevEdges: any) => addEdge(newEdge as any, prevEdges));
        },
        [setEdges]
    );

    // ---- ADD NEW NODE ----
    const addNode = useCallback((type: 'imageGen' | 'story') => {
        const id = `node-new-${++nodeIdCounter}`;
        const viewport = reactFlowInstance.getViewport();
        // Place in center of current viewport
        const position = reactFlowInstance.screenToFlowPosition({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        });

        const newNode: any = {
            id,
            type,
            position,
            data: type === 'imageGen'
                ? {
                    images: [],
                    onRegenerate: () => {
                        toast({ title: 'Regenerando...', status: 'info', duration: 1500 });
                    },
                }
                : {
                    prompt: 'Escribe tu prompt aquí...',
                    onChange: () => { },
                },
        };

        setNodes((prevNodes: any) => [...prevNodes, newNode]);
        toast({
            title: type === 'imageGen' ? '🖼️ Nodo de Imagen añadido' : '📝 Nodo de Texto añadido',
            status: 'success',
            duration: 1500,
        });
    }, [setNodes, reactFlowInstance, toast]);

    // Initialize Layout ONLY ONCE
    useEffect(() => {
        if (isInitialized) return;

        const demo = getDemoBook();
        const initialPrompts = generateCharacterPrompts(input);

        const newNodes: any[] = [];
        const newEdges: any[] = [];

        // 1. JSON Master Node
        newNodes.push({
            id: 'node-json',
            type: 'jsonInput',
            position: { x: 50, y: 150 },
            data: { json: input, label: 'Origen Maestro' },
        });

        // 2. Protagonist Node
        newNodes.push({
            id: 'node-protagonist',
            type: 'character',
            position: { x: 500, y: 50 },
            data: {
                name: input.protagonista.nombre,
                age: input.protagonista.edad,
                ethnicity: input.protagonista.etnia,
                type: 'PROTAGONISTA',
                prompt: initialPrompts.masterPrompt,
                onChange: () => { },
            },
        });

        newEdges.push({
            id: 'e-json-protagonist',
            source: 'node-json',
            sourceHandle: 'protagonista',
            target: 'node-protagonist',
            targetHandle: 'in',
            animated: true,
            style: { stroke: '#8B5EF9', strokeWidth: 4 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#8B5EF9', width: 20, height: 20 },
        });

        // 3. Protagonist Images Node
        newNodes.push({
            id: 'node-protagonist-images',
            type: 'imageGen',
            position: { x: 950, y: 50 },
            data: {
                images: [
                    demo.characterPrompts.referencePrompts.frontal,
                    demo.characterPrompts.referencePrompts.perfil,
                    demo.characterPrompts.referencePrompts.accion,
                    demo.characterPrompts.referencePrompts.sorpresa,
                ],
                onRegenerate: () => {
                    toast({ title: 'Regenerando variantes...', status: 'info', duration: 2000 });
                },
            },
        });

        newEdges.push({
            id: 'e-protagonist-images',
            source: 'node-protagonist',
            sourceHandle: 'out',
            target: 'node-protagonist-images',
            targetHandle: 'in',
            animated: true,
            style: { stroke: '#57ff14', strokeWidth: 4 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#57ff14', width: 20, height: 20 },
        });

        // 4. Pet Nodes (Dynamic)
        input.mascotas.forEach((pet, index) => {
            const yPos = 350 + index * 300;
            const nodeId = `node-pet-${index}`;
            const imgNodeId = `node-pet-images-${index}`;

            newNodes.push({
                id: nodeId,
                type: 'character',
                position: { x: 500, y: yPos },
                data: {
                    name: pet.nombre,
                    type: pet.tipo.toUpperCase(),
                    prompt: `A cute ${pet.raza || pet.tipo} named ${pet.nombre}, Pixar style.`,
                    onChange: () => { },
                },
            });

            newEdges.push({
                id: `e-json-pet-${index}`,
                source: 'node-json',
                sourceHandle: `pet-${index}`,
                target: nodeId,
                targetHandle: 'in',
                animated: true,
                style: { stroke: '#d4a843', strokeWidth: 4 },
                markerEnd: { type: MarkerType.ArrowClosed, color: '#d4a843', width: 20, height: 20 },
            });

            newNodes.push({
                id: imgNodeId,
                type: 'imageGen',
                position: { x: 950, y: yPos },
                data: {
                    images: [],
                    onRegenerate: () => { },
                },
            });

            newEdges.push({
                id: `e-pet-images-${index}`,
                source: nodeId,
                sourceHandle: 'out',
                target: imgNodeId,
                targetHandle: 'in',
                animated: true,
                style: { stroke: '#57ff14', strokeWidth: 4 },
                markerEnd: { type: MarkerType.ArrowClosed, color: '#57ff14', width: 20, height: 20 },
            });
        });

        // 5. Story Engine Node
        newNodes.push({
            id: 'node-story',
            type: 'story',
            position: { x: 500, y: -250 },
            data: {
                prompt: `Write a 12-chapter story about ${input.protagonista.nombre} in a magical land.`,
                onChange: () => { },
            },
        });

        newEdges.push({
            id: 'e-json-story',
            source: 'node-json',
            sourceHandle: 'story',
            target: 'node-story',
            targetHandle: 'in',
            animated: true,
            style: { stroke: '#e67e22', strokeWidth: 4 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#e67e22', width: 20, height: 20 },
        });

        setNodes(newNodes);
        setEdges(newEdges);
        setIsInitialized(true);
    }, [input, isInitialized, setNodes, setEdges, toast]);

    return (
        <Box className="node-editor-container">
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                defaultEdgeOptions={defaultEdgeOptions}
                connectionLineStyle={connectionLineStyle}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                colorMode="dark"
                snapToGrid
                snapGrid={[15, 15]}
                deleteKeyCode={['Backspace', 'Delete']}
            >
                <Background color="#444" gap={20} />
                <Controls />

                {/* ---- TOOLBAR: Añadir Nodos ---- */}
                <Panel position="top-left">
                    <Box display="flex" gap={2} alignItems="center">
                        <span className="node-status-badge">MODO EDICIÓN AVANZADA</span>

                        <Menu>
                            <MenuButton
                                as={IconButton}
                                aria-label="Añadir nodo"
                                icon={<Plus size={20} />}
                                size="md"
                                bg="rgba(57, 255, 20, 0.15)"
                                color="#39ff14"
                                border="1px solid rgba(57, 255, 20, 0.4)"
                                borderRadius="12px"
                                _hover={{ bg: 'rgba(57, 255, 20, 0.3)', transform: 'scale(1.1)' }}
                                _active={{ bg: 'rgba(57, 255, 20, 0.4)' }}
                                transition="all 0.2s ease"
                            />
                            <MenuList
                                bg="rgba(15, 5, 32, 0.95)"
                                border="1px solid rgba(139, 94, 249, 0.4)"
                                backdropFilter="blur(20px)"
                                boxShadow="0 10px 40px rgba(0,0,0,0.8)"
                                borderRadius="16px"
                                p={2}
                            >
                                <MenuItem
                                    icon={<ImageIcon size={16} color="#39ff14" />}
                                    onClick={() => addNode('imageGen')}
                                    bg="transparent"
                                    color="#fff"
                                    borderRadius="8px"
                                    _hover={{ bg: 'rgba(57, 255, 20, 0.15)' }}
                                    fontSize="sm"
                                    fontWeight="bold"
                                >
                                    🖼️ Nodo de Imagen
                                </MenuItem>
                                <MenuItem
                                    icon={<Type size={16} color="#e67e22" />}
                                    onClick={() => addNode('story')}
                                    bg="transparent"
                                    color="#fff"
                                    borderRadius="8px"
                                    _hover={{ bg: 'rgba(230, 126, 34, 0.15)' }}
                                    fontSize="sm"
                                    fontWeight="bold"
                                >
                                    📝 Nodo de Texto
                                </MenuItem>
                            </MenuList>
                        </Menu>
                    </Box>
                </Panel>
            </ReactFlow>

            {/* ---- GENERAR CUENTO ---- */}
            <Box className="node-editor-overlay">
                <Button
                    variant="hero"
                    size="lg"
                    onClick={onNext}
                    h="65px"
                    px={10}
                    fontSize="xl"
                    rightIcon={<Play fill="currentColor" size={18} />}
                    boxShadow="0 0 30px rgba(139, 94, 249, 0.5)"
                >
                    GENERAR CUENTO
                </Button>
            </Box>
        </Box>
    );
};

// ---- Wrapper with ReactFlowProvider ----
const NodeEditor: React.FC<NodeEditorProps> = (props) => {
    return (
        <ReactFlowProvider>
            <NodeEditorInner {...props} />
        </ReactFlowProvider>
    );
};

export default NodeEditor;
