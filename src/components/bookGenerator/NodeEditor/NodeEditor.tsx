import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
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
import { Box, Button, useToast, Menu, MenuButton, MenuList, MenuItem, IconButton, Tooltip, Spinner } from '@chakra-ui/react';
import { Play, Plus, ImageIcon, Type, Trash2, RotateCcw, Save, BookOpen, Brush, Send } from 'lucide-react';

import '@xyflow/react/dist/style.css';
import './NodeEditor.css';

import { BookInput, CharacterPrompts, PipelineContext, NodeExecutionStatus } from '../../../services/bookGenerator/types';
import { generateCharacterPrompts } from '../../../services/bookGenerator/characterEngine';
import { getDemoBook, DEMO_IMAGES } from '../../../services/bookGenerator/demoService';
import { createPipeline, PipelineEngine, PipelineEvent } from '../../../services/bookGenerator/pipelineEngine';
import {
    saveEditorState,
    loadEditorState,
    clearEditorState,
    debounce,
    SavedNodeConfig,
} from '../../../services/bookGenerator/nodeEditorStorage';

// Custom Nodes
import JSONInputNode from './Nodes/JSONInputNode';
import CharacterNode from './Nodes/CharacterNode';
import ImageGenNode from './Nodes/ImageGenNode';
import StoryNode from './Nodes/StoryNode';
import BookPreviewNode from './Nodes/BookPreviewNode';
import ThemeSettingsNode from './Nodes/ThemeSettingsNode';
import PrintNode from './Nodes/PrintNode';

interface NodeEditorProps {
    input: BookInput;
    onPromptsChange: (charPrompts: CharacterPrompts, storyPrompt: string) => void;
    onNext: () => void;
    onPipelineComplete?: (context: PipelineContext) => void;
}

const nodeTypes = {
    jsonInput: JSONInputNode,
    character: CharacterNode,
    imageGen: ImageGenNode,
    story: StoryNode,
    bookPreview: BookPreviewNode,
    themeSettings: ThemeSettingsNode,
    printApi: PrintNode,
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

const NodeEditorInner: React.FC<NodeEditorProps> = ({ input, onPromptsChange, onNext, onPipelineComplete }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState<any>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<any>([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const [hasSavedState, setHasSavedState] = useState(false);
    const [isPipelineRunning, setIsPipelineRunning] = useState(false);
    const [pipelineProgress, setPipelineProgress] = useState('');
    const toast = useToast();
    const reactFlowInstance = useReactFlow();
    const pipelineRef = useRef<PipelineEngine | null>(null);

    // Store node configs centrally for persistence
    const nodeConfigsRef = useRef<Record<string, SavedNodeConfig>>({});

    // ---- DEBOUNCED SAVE ----
    const debouncedSave = useMemo(
        () =>
            debounce((currentNodes: any[], currentEdges: any[]) => {
                saveEditorState(currentNodes, currentEdges, nodeIdCounter, input, nodeConfigsRef.current);
            }, 500),
        [input]
    );

    // ---- AUTO-SAVE on every nodes/edges change ----
    useEffect(() => {
        if (!isInitialized) return;
        debouncedSave(nodes, edges);
    }, [nodes, edges, isInitialized, debouncedSave]);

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

    // ---- Config change handler (called by nodes to report config updates) ----
    const handleNodeConfigChange = useCallback((nodeId: string, config: SavedNodeConfig) => {
        nodeConfigsRef.current[nodeId] = config;
    }, []);

    // ---- ADD NEW NODE ----
    const addNode = useCallback((type: 'imageGen' | 'story' | 'bookPreview' | 'themeSettings' | 'printApi') => {
        const id = `node-new-${++nodeIdCounter}`;
        const position = reactFlowInstance.screenToFlowPosition({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
        });

        const newNode: any = {
            id,
            type,
            position,
            style: type === 'bookPreview' ? { width: 600, height: 800 } : undefined,
            data: type === 'imageGen'
                ? {
                    images: [],
                    onRegenerate: () => {
                        toast({ title: 'Regenerando...', status: 'info', duration: 1500 });
                    },
                    onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(id, config),
                }
                : type === 'bookPreview'
                    ? {
                        title: 'Maqueta del Libro',
                        detail: 'Tapa, contratapa y 12 spreads',
                        onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(id, config),
                    }
                    : type === 'themeSettings'
                        ? {
                            title: 'Estilos del Libro',
                            detail: 'Fuentes, Logos y Branding',
                            onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(id, config),
                        }
                        : {
                            prompt: 'Escribe tu prompt aquí...',
                            onChange: () => { },
                            onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(id, config),
                        },
        };

        setNodes((prevNodes: any) => [...prevNodes, newNode]);
        toast({
            title: type === 'imageGen' ? '🖼️ Nodo de Imagen añadido' : type === 'bookPreview' ? '📖 Maqueta añadida' : type === 'themeSettings' ? '🎨 Ajustes de Tema' : type === 'printApi' ? '🖨️ Nodo de Imprenta' : '📝 Nodo de Texto añadido',
            status: 'success',
            duration: 1500,
        });
    }, [setNodes, reactFlowInstance, toast, handleNodeConfigChange]);

    // ---- UPDATE NODE EXECUTION STATUS ----
    const updateNodeExecutionStatus = useCallback((nodeId: string, status: NodeExecutionStatus, progress?: string, context?: PipelineContext) => {
        setNodes((prevNodes: any[]) =>
            prevNodes.map((node: any) => {
                if (node.id === nodeId || node.type === nodeId) {
                    const extraData: any = {};
                    if (node.type === 'bookPreview' && context?.assembledPdfBase64) {
                        extraData.pdfBase64 = context.assembledPdfBase64;
                    }
                    return { ...node, data: { ...node.data, executionStatus: status, executionProgress: progress || '', ...extraData } };
                }
                return node;
            })
        );
    }, [setNodes]);

    // ---- EXECUTE SINGLE NODE ----
    const executeNodeById = useCallback(async (nodeId: string, nodeType: string) => {
        if (!pipelineRef.current) {
            pipelineRef.current = createPipeline(input);
        }
        try {
            updateNodeExecutionStatus(nodeId, 'running', 'Iniciando...');
            await pipelineRef.current.executeNode(nodeId, nodeType);
            updateNodeExecutionStatus(nodeId, 'done', '✅ Completado');
            toast({ title: `✅ Nodo ejecutado`, status: 'success', duration: 2000 });
        } catch (error) {
            const msg = error instanceof Error ? error.message : 'Error desconocido';
            updateNodeExecutionStatus(nodeId, 'error', msg);
            toast({ title: '❌ Error', description: msg, status: 'error', duration: 4000 });
        }
    }, [input, updateNodeExecutionStatus, toast]);

    // ---- EXECUTE FULL PIPELINE ----
    const executeFullPipeline = useCallback(async () => {
        setIsPipelineRunning(true);
        setPipelineProgress('Iniciando pipeline...');
        const pipeline = createPipeline(input);
        pipelineRef.current = pipeline;

        // Subscribe to pipeline events
        pipeline.on((event: PipelineEvent) => {
            if (event.type === 'node-start' && event.nodeId) {
                updateNodeExecutionStatus(event.nodeId, 'running', 'Ejecutando...');
                setPipelineProgress(`Ejecutando: ${event.nodeId}`);
            }
            if (event.type === 'node-progress' && event.nodeId) {
                updateNodeExecutionStatus(event.nodeId, 'running', event.progress);
                setPipelineProgress(event.progress || '');
            }
            if (event.type === 'node-done' && event.nodeId) {
                updateNodeExecutionStatus(event.nodeId, 'done', '✅ Completado', event.data as PipelineContext);
            }
            if (event.type === 'node-error' && event.nodeId) {
                updateNodeExecutionStatus(event.nodeId, 'error', event.error);
            }
        });

        try {
            const ctx = await pipeline.executeFullPipeline(nodes, edges);
            setIsPipelineRunning(false);
            setPipelineProgress('✅ Pipeline completado');

            // Notify parent with results
            if (ctx.characterPrompts) {
                onPromptsChange(ctx.characterPrompts, '');
            }
            if (onPipelineComplete) {
                onPipelineComplete(ctx);
            }

            toast({
                title: '🎉 ¡Pipeline completado!',
                description: 'Todos los agentes han terminado. Listo para generar el cuento.',
                status: 'success',
                duration: 4000,
            });

            // Auto-advance to next step
            onNext();
        } catch (error) {
            setIsPipelineRunning(false);
            const msg = error instanceof Error ? error.message : 'Error desconocido';
            setPipelineProgress(`❌ Error: ${msg}`);
            toast({
                title: '❌ Error en el pipeline',
                description: msg,
                status: 'error',
                duration: 5000,
            });
        }
    }, [input, nodes, edges, updateNodeExecutionStatus, onPromptsChange, onPipelineComplete, onNext, toast]);

    // ---- RESET: Clear saved state and reinitialize ----
    const handleReset = useCallback(() => {
        clearEditorState();
        nodeConfigsRef.current = {};
        setIsInitialized(false);
        setHasSavedState(false);
        toast({
            title: '🔄 Editor reiniciado',
            description: 'Se han restaurado los nodos originales',
            status: 'info',
            duration: 2000,
        });
    }, [toast]);

    // ---- MANUAL SAVE ----
    const handleManualSave = useCallback(() => {
        saveEditorState(nodes, edges, nodeIdCounter, input, nodeConfigsRef.current);
        toast({
            title: '💾 Guardado',
            description: 'Estado del editor guardado correctamente',
            status: 'success',
            duration: 1500,
        });
    }, [nodes, edges, input, toast]);

    // ---- HELPER: Inject callbacks into node data ----
    const injectCallbacks = useCallback((node: any): any => {
        const baseCallbacks = {
            onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(node.id, config),
        };

        switch (node.type) {
            case 'imageGen':
                return {
                    ...node,
                    data: {
                        ...node.data,
                        onRegenerate: node.data.onRegenerate || (() => {
                            toast({ title: 'Regenerando variantes...', status: 'info', duration: 2000 });
                        }),
                        ...baseCallbacks,
                    },
                };
            case 'character':
            case 'story':
            case 'bookPreview':
            case 'themeSettings':
                return {
                    ...node,
                    data: {
                        ...node.data,
                        onChange: node.data.onChange || (() => { }),
                        ...baseCallbacks,
                    },
                };
            default:
                return node;
        }
    }, [toast, handleNodeConfigChange]);

    // ---- Initialize Layout ----
    useEffect(() => {
        if (isInitialized) return;

        // Try loading saved state first
        const savedState = loadEditorState(input);

        if (savedState) {
            // Restore from saved state
            nodeIdCounter = savedState.nodeIdCounter;

            // Re-inject callbacks (not serializable)
            const restoredNodes = savedState.nodes.map((savedNode) => {
                const node = {
                    id: savedNode.id,
                    type: savedNode.type,
                    position: savedNode.position,
                    data: {
                        ...savedNode.data,
                    },
                };

                // Restore saved config into nodeConfigsRef
                if (savedNode.config) {
                    nodeConfigsRef.current[savedNode.id] = savedNode.config;
                    // Inject saved config fields back into data so nodes pick them up
                    node.data.title = savedNode.config.title;
                    node.data.model = savedNode.config.model;
                    node.data.prompt = savedNode.config.prompt;
                    node.data.detail = savedNode.config.detail;
                    node.data.icon = savedNode.config.icon;
                }

                return injectCallbacks(node);
            });

            setNodes(restoredNodes);
            setEdges(savedState.edges);
            setIsInitialized(true);
            setHasSavedState(true);

            toast({
                title: '📂 Sesión restaurada',
                description: 'Se cargó tu último trabajo guardado',
                status: 'info',
                duration: 2000,
                position: 'bottom-right',
            });
            return;
        }

        // --- No saved state: build default layout ---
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
        const protagonistNode = {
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
                onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange('node-protagonist', config),
            },
        };
        newNodes.push(protagonistNode);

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
                onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange('node-protagonist-images', config),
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

        // Demo images for pets (keyed by lowercase name)
        const petDemoImages: Record<string, string[]> = {
            pipo: [
                DEMO_IMAGES.pipo,
                '/demo-images/pipo_1.png',
                '/demo-images/pipo_2.png',
                '/demo-images/pipo_3.png',
            ],
            vladi: [
                DEMO_IMAGES.vladi,
                '/demo-images/vladi_1.png',
                '/demo-images/vladi_2.png',
                '/demo-images/vladi_3.png',
            ],
        };

        // 4. Pet Nodes (Dynamic)
        input.mascotas.forEach((pet, index) => {
            const yPos = 350 + index * 300;
            const nodeId = `node-pet-${index}`;
            const imgNodeId = `node-pet-images-${index}`;
            const petName = pet.nombre.toLowerCase();

            newNodes.push({
                id: nodeId,
                type: 'character',
                position: { x: 500, y: yPos },
                data: {
                    name: pet.nombre,
                    type: pet.tipo.toUpperCase(),
                    prompt: `A cute ${pet.raza || pet.tipo} named ${pet.nombre}, Pixar style.`,
                    onChange: () => { },
                    onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(nodeId, config),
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
                    images: petDemoImages[petName] || [],
                    onRegenerate: () => { },
                    onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange(imgNodeId, config),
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
                onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange('node-story', config),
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

        // 6. Book Assembler / Maqueta Node
        newNodes.push({
            id: 'node-book-assembler',
            type: 'bookPreview',
            position: { x: 1450, y: 250 },
            style: { width: 600, height: 800 },
            data: {
                title: 'MAQUETA DEL LIBRO',
                detail: 'Genera el PDF de 28 páginas con portada wrap, dedicatoria, historia e imágenes.',
                onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange('node-book-assembler', config),
            },
        });

        // Connect Story → Book Assembler
        newEdges.push({
            id: 'e-story-book',
            source: 'node-story',
            sourceHandle: 'out',
            target: 'node-book-assembler',
            targetHandle: 'in-top',
            animated: true,
            style: { stroke: '#ff3296', strokeWidth: 4 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#ff3296', width: 20, height: 20 },
        });

        // Connect Protagonist Images → Book Assembler
        newEdges.push({
            id: 'e-protimg-book',
            source: 'node-protagonist-images',
            sourceHandle: 'out',
            target: 'node-book-assembler',
            targetHandle: 'in',
            animated: true,
            style: { stroke: '#ff3296', strokeWidth: 4 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#ff3296', width: 20, height: 20 },
        });

        // 7. Print API Node
        newNodes.push({
            id: 'node-print',
            type: 'printApi',
            position: { x: 2150, y: 350 },
            data: {
                title: 'ENVÍO A IMPRENTA',
                detail: 'API de la imprenta (pendiente de configuración)',
                pdfReady: false,
                printStatus: 'idle' as const,
                onConfigChange: (config: SavedNodeConfig) => handleNodeConfigChange('node-print', config),
            },
        });

        // Connect Book Assembler → Print API
        newEdges.push({
            id: 'e-book-print',
            source: 'node-book-assembler',
            sourceHandle: 'out',
            target: 'node-print',
            targetHandle: 'in',
            animated: true,
            style: { stroke: '#10b981', strokeWidth: 4 },
            markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981', width: 20, height: 20 },
        });

        setNodes(newNodes);
        setEdges(newEdges);
        setIsInitialized(true);
    }, [input, isInitialized, setNodes, setEdges, toast, injectCallbacks, handleNodeConfigChange]);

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
                minZoom={0.04} // Permitir alejamiento x5 menor al usual de 0.2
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
                                <MenuItem
                                    icon={<BookOpen size={16} color="#ff3296" />}
                                    onClick={() => addNode('bookPreview')}
                                    bg="transparent"
                                    color="#fff"
                                    borderRadius="8px"
                                    _hover={{ bg: 'rgba(255, 50, 150, 0.15)' }}
                                    fontSize="sm"
                                    fontWeight="bold"
                                >
                                    📖 Maqueta (Prueba)
                                </MenuItem>
                                <MenuItem
                                    icon={<Brush size={16} color="#00ffff" />}
                                    onClick={() => addNode('themeSettings')}
                                    bg="transparent"
                                    color="#fff"
                                    borderRadius="8px"
                                    _hover={{ bg: 'rgba(0, 255, 255, 0.15)' }}
                                    fontSize="sm"
                                    fontWeight="bold"
                                >
                                    🎨 Tema y Materiales
                                </MenuItem>
                                <MenuItem
                                    icon={<Send size={16} color="#10b981" />}
                                    onClick={() => addNode('printApi')}
                                    bg="transparent"
                                    color="#fff"
                                    borderRadius="8px"
                                    _hover={{ bg: 'rgba(16, 185, 129, 0.15)' }}
                                    fontSize="sm"
                                    fontWeight="bold"
                                >
                                    🖨️ Envío a Imprenta
                                </MenuItem>
                            </MenuList>
                        </Menu>

                        {/* Save Button */}
                        <Tooltip label="Guardar" placement="bottom">
                            <IconButton
                                aria-label="Guardar estado"
                                icon={<Save size={18} />}
                                size="md"
                                bg="rgba(139, 94, 249, 0.15)"
                                color="#c4a0ff"
                                border="1px solid rgba(139, 94, 249, 0.4)"
                                borderRadius="12px"
                                _hover={{ bg: 'rgba(139, 94, 249, 0.3)', transform: 'scale(1.1)' }}
                                _active={{ bg: 'rgba(139, 94, 249, 0.4)' }}
                                transition="all 0.2s ease"
                                onClick={handleManualSave}
                            />
                        </Tooltip>

                        {/* Reset Button */}
                        <Tooltip label="Reiniciar editor" placement="bottom">
                            <IconButton
                                aria-label="Reiniciar editor"
                                icon={<RotateCcw size={18} />}
                                size="md"
                                bg="rgba(255, 80, 80, 0.1)"
                                color="rgba(255, 100, 100, 0.8)"
                                border="1px solid rgba(255, 80, 80, 0.3)"
                                borderRadius="12px"
                                _hover={{ bg: 'rgba(255, 80, 80, 0.25)', transform: 'scale(1.1)' }}
                                _active={{ bg: 'rgba(255, 80, 80, 0.4)' }}
                                transition="all 0.2s ease"
                                onClick={handleReset}
                            />
                        </Tooltip>
                    </Box>
                </Panel>

                {/* ---- SAVE INDICATOR ---- */}
                {hasSavedState && (
                    <Panel position="top-right">
                        <Box
                            bg="rgba(57, 255, 20, 0.1)"
                            border="1px solid rgba(57, 255, 20, 0.3)"
                            borderRadius="12px"
                            px={3}
                            py={1.5}
                            display="flex"
                            alignItems="center"
                            gap={2}
                        >
                            <Box
                                w="8px"
                                h="8px"
                                borderRadius="full"
                                bg="#39ff14"
                                boxShadow="0 0 8px rgba(57, 255, 20, 0.6)"
                                animation="pulse 2s infinite"
                            />
                            <span style={{ color: 'rgba(57, 255, 20, 0.8)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px' }}>
                                AUTO-SAVE ACTIVO
                            </span>
                        </Box>
                    </Panel>
                )}
            </ReactFlow>

            {/* ---- GENERAR CUENTO / PIPELINE PROGRESS ---- */}
            <Box className="node-editor-overlay">
                {isPipelineRunning ? (
                    <Box
                        display="flex"
                        alignItems="center"
                        gap={4}
                        bg="rgba(139, 94, 249, 0.15)"
                        border="1px solid rgba(139, 94, 249, 0.4)"
                        borderRadius="20px"
                        px={8}
                        py={4}
                        backdropFilter="blur(20px)"
                        boxShadow="0 0 40px rgba(139, 94, 249, 0.3)"
                    >
                        <Spinner size="md" color="#c4a0ff" />
                        <Box>
                            <span style={{ color: '#fff', fontSize: '16px', fontWeight: 700 }}>
                                EJECUTANDO PIPELINE
                            </span>
                            <br />
                            <span style={{ color: 'rgba(196, 160, 255, 0.8)', fontSize: '12px' }}>
                                {pipelineProgress}
                            </span>
                        </Box>
                    </Box>
                ) : (
                    <Button
                        variant="hero"
                        size="lg"
                        onClick={executeFullPipeline}
                        h="65px"
                        px={10}
                        fontSize="xl"
                        rightIcon={<Play fill="currentColor" size={18} />}
                        boxShadow="0 0 30px rgba(139, 94, 249, 0.5)"
                    >
                        GENERAR CUENTO
                    </Button>
                )}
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
