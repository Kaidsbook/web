// ============================================================
// Kaidsbook - Editable Node Base
// Componente base para todos los nodos editables del editor
// ============================================================

import React, { useState, useRef, useEffect } from 'react'
import {
    Box,
    Text,
    VStack,
    Textarea,
    Input,
    Select,
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverBody,
    SimpleGrid,
    IconButton,
} from '@chakra-ui/react';
import {
    BookOpen, User, Image as ImageIcon, Sparkles, Send, Database,
    LayoutGrid, Palette, Wand2, Brain, Zap, Heart, Star, Globe,
    Camera, Music, Film, Gamepad2, Pen, Rocket, Code, Shield,
    Brush, Cpu, Eye, Flame, Gem, Key, Lightbulb, Map,
    ChevronDown, ChevronRight,
} from 'lucide-react'

/** Iconos disponibles para el selector de iconos del nodo */
const ICON_OPTIONS = [
    { name: 'BookOpen', icon: BookOpen },
    { name: 'User', icon: User },
    { name: 'Image', icon: ImageIcon },
    { name: 'Sparkles', icon: Sparkles },
    { name: 'Send', icon: Send },
    { name: 'Database', icon: Database },
    { name: 'LayoutGrid', icon: LayoutGrid },
    { name: 'Palette', icon: Palette },
    { name: 'Wand2', icon: Wand2 },
    { name: 'Brain', icon: Brain },
    { name: 'Zap', icon: Zap },
    { name: 'Heart', icon: Heart },
    { name: 'Star', icon: Star },
    { name: 'Globe', icon: Globe },
    { name: 'Camera', icon: Camera },
    { name: 'Music', icon: Music },
    { name: 'Film', icon: Film },
    { name: 'Gamepad2', icon: Gamepad2 },
    { name: 'Pen', icon: Pen },
    { name: 'Rocket', icon: Rocket },
    { name: 'Code', icon: Code },
    { name: 'Shield', icon: Shield },
    { name: 'Brush', icon: Brush },
    { name: 'Cpu', icon: Cpu },
    { name: 'Eye', icon: Eye },
    { name: 'Flame', icon: Flame },
    { name: 'Gem', icon: Gem },
    { name: 'Key', icon: Key },
    { name: 'Lightbulb', icon: Lightbulb },
    { name: 'Map', icon: Map },
];

/** Modelos LLM disponibles para seleccionar en cada nodo */
const LLM_MODELS = [
    'GPT-4o',
    'GPT-4 Turbo',
    'GPT-3.5 Turbo',
    'Gemini 2.0 Flash',
    'Gemini 1.5 Pro',
    'Claude 3.5 Sonnet',
    'Claude 3 Opus',
    'DALL·E 3',
    'Midjourney v6',
    'Stable Diffusion XL',
    'Flux Pro 1.1',
    'Imagen 3',
    'Custom / Local',
];

/** Configuración editable de un nodo (icono, título, modelo, prompt, detalle) */
export interface EditableNodeConfig {
    icon: string
    title: string
    model: string
    prompt: string
    detail: string
}

interface EditableNodeBaseProps {
    config: EditableNodeConfig
    onChange: (config: EditableNodeConfig) => void
    accentColor: string
    bgColor: string
    borderColor: string
    children?: React.ReactNode
    /** Si el nodo inicia colapsado. Default: true */
    defaultCollapsed?: boolean
    /** Callback cuando cambia el estado de colapso */
    onCollapsedChange?: (collapsed: boolean) => void
}

/**
 * Componente base editable para nodos del graph editor.
 * Maneja el estado colapsado/expandido, edición inline de título,
 * selector de icono, selector de modelo LLM, y prompt editable.
 */
const EditableNodeBase: React.FC<EditableNodeBaseProps> = ({
    config,
    onChange,
    accentColor,
    bgColor,
    borderColor,
    children,
    defaultCollapsed = true,
    onCollapsedChange,
}) => {
    const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [isEditingDetail, setIsEditingDetail] = useState(false);
    const titleRef = useRef<HTMLInputElement>(null);
    const detailRef = useRef<HTMLInputElement>(null);

    const SelectedIcon = ICON_OPTIONS.find(i => i.name === config.icon)?.icon || BookOpen;

    useEffect(() => {
        if (isEditingTitle && titleRef.current) titleRef.current.focus();
    }, [isEditingTitle]);

    useEffect(() => {
        if (isEditingDetail && detailRef.current) detailRef.current.focus();
    }, [isEditingDetail]);

    const update = (partial: Partial<EditableNodeConfig>) => {
        onChange({ ...config, ...partial });
    };

    const toggleCollapsed = () => {
        const newState = !isCollapsed;
        setIsCollapsed(newState);
        onCollapsedChange?.(newState);
    };

    // ---- COLLAPSED VIEW: Compact single row ----
    if (isCollapsed) {
        return (
            <Box
                display="flex"
                alignItems="center"
                gap={2}
                w="100%"
                cursor="pointer"
                onClick={toggleCollapsed}
                role="button"
                title="Expandir nodo"
            >
                <Box
                    bg={`${accentColor}22`}
                    p={1.5}
                    borderRadius="10px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    flexShrink={0}
                >
                    <SelectedIcon size={16} color={accentColor} />
                </Box>

                <Text
                    fontSize="13px"
                    fontWeight="bold"
                    color="#fff"
                    noOfLines={1}
                    flex={1}
                >
                    {config.title || 'Sin título'}
                </Text>

                <Text
                    fontSize="9px"
                    fontWeight="bold"
                    color={accentColor}
                    opacity={0.7}
                    flexShrink={0}
                    whiteSpace="nowrap"
                >
                    {config.model}
                </Text>

                <ChevronRight size={14} color="rgba(255,255,255,0.3)" />
            </Box>
        );
    }

    // ---- EXPANDED VIEW: Full editable content ----
    return (
        <VStack align="stretch" spacing={3} w="100%" h="100%" flex={1}>
            {/* Row 1: Icon + Title + Model + Collapse Button */}
            <Box display="flex" alignItems="center" gap={3}>
                {/* Collapse toggle */}
                <Box
                    cursor="pointer"
                    onClick={toggleCollapsed}
                    color="rgba(255,255,255,0.3)"
                    _hover={{ color: 'rgba(255,255,255,0.7)' }}
                    transition="all 0.2s"
                    flexShrink={0}
                    title="Minimizar nodo"
                >
                    <ChevronDown size={16} />
                </Box>

                {/* Editable Icon */}
                <Popover placement="bottom-start">
                    <PopoverTrigger>
                        <Box
                            bg={`${accentColor}22`}
                            p={2}
                            borderRadius="12px"
                            cursor="pointer"
                            _hover={{ bg: `${accentColor}44`, transform: 'scale(1.1)' }}
                            transition="all 0.2s ease"
                            title="Cambiar icono"
                        >
                            <SelectedIcon size={20} color={accentColor} />
                        </Box>
                    </PopoverTrigger>
                    <PopoverContent
                        bg="rgba(15, 5, 32, 0.98)"
                        border={`1px solid ${borderColor}`}
                        borderRadius="16px"
                        w="280px"
                        boxShadow="0 10px 40px rgba(0,0,0,0.8)"
                        _focus={{ boxShadow: 'none' }}
                    >
                        <PopoverBody p={3}>
                            <Text fontSize="10px" color="rgba(255,255,255,0.4)" mb={2} textTransform="uppercase" letterSpacing="1px">
                                Seleccionar icono
                            </Text>
                            <SimpleGrid columns={6} spacing={1}>
                                {ICON_OPTIONS.map(({ name, icon: Icon }) => (
                                    <IconButton
                                        key={name}
                                        aria-label={name}
                                        icon={<Icon size={16} />}
                                        size="sm"
                                        variant="ghost"
                                        color={config.icon === name ? accentColor : 'rgba(255,255,255,0.4)'}
                                        bg={config.icon === name ? `${accentColor}22` : 'transparent'}
                                        _hover={{ bg: `${accentColor}33`, color: accentColor }}
                                        onClick={() => update({ icon: name })}
                                        borderRadius="10px"
                                    />
                                ))}
                            </SimpleGrid>
                        </PopoverBody>
                    </PopoverContent>
                </Popover>

                {/* Editable Title + Model */}
                <VStack align="start" spacing={0} flex={1}>
                    {isEditingTitle ? (
                        <Input
                            ref={titleRef}
                            value={config.title}
                            onChange={(e) => update({ title: e.target.value })}
                            onBlur={() => setIsEditingTitle(false)}
                            onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                            size="sm"
                            variant="unstyled"
                            fontSize="md"
                            fontWeight="bold"
                            color="#fff"
                            px={1}
                            bg="rgba(255,255,255,0.08)"
                            borderRadius="6px"
                        />
                    ) : (
                        <Text
                            fontSize="md"
                            fontWeight="bold"
                            color="#fff"
                            cursor="pointer"
                            px={1}
                            borderRadius="6px"
                            _hover={{ bg: 'rgba(255,255,255,0.08)' }}
                            onClick={() => setIsEditingTitle(true)}
                            title="Click para editar título"
                        >
                            {config.title || 'Sin título'}
                        </Text>
                    )}

                    {/* Editable Model */}
                    <Select
                        size="xs"
                        variant="unstyled"
                        value={config.model}
                        onChange={(e) => update({ model: e.target.value })}
                        fontSize="9px"
                        fontWeight="bold"
                        color={accentColor}
                        letterSpacing="0.5px"
                        w="auto"
                        cursor="pointer"
                        opacity={0.8}
                        _hover={{ opacity: 1 }}
                        sx={{
                            option: {
                                bg: '#1a0a2e',
                                color: '#f0e6ff',
                                fontSize: '12px',
                            },
                        }}
                    >
                        {LLM_MODELS.map((m) => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </Select>
                </VStack>
            </Box>

            {/* Row 2: Editable Prompt */}
            <Box>
                <Text fontSize="10px" color="rgba(255,255,255,0.4)" textTransform="uppercase" mb={1}>
                    Prompt
                </Text>
                <Textarea
                    value={config.prompt}
                    onChange={(e) => update({ prompt: e.target.value })}
                    size="sm"
                    bg="rgba(0,0,0,0.4)"
                    border="1px solid rgba(255,255,255,0.1)"
                    borderRadius="12px"
                    fontSize="11px"
                    color="#f0e6ff"
                    _focus={{ borderColor: accentColor }}
                    rows={4}
                    placeholder="Escribe tu prompt aquí..."
                />
            </Box>

            {/* Row 3: Editable Detail */}
            <Box
                display="flex"
                alignItems="center"
                gap={2}
                p={2}
                bg="rgba(255,255,255,0.03)"
                borderRadius="8px"
                cursor="pointer"
                _hover={{ bg: 'rgba(255,255,255,0.06)' }}
                transition="all 0.2s"
                onClick={() => !isEditingDetail && setIsEditingDetail(true)}
            >
                <Send size={12} color="rgba(255,255,255,0.3)" />
                {isEditingDetail ? (
                    <Input
                        ref={detailRef}
                        value={config.detail}
                        onChange={(e) => update({ detail: e.target.value })}
                        onBlur={() => setIsEditingDetail(false)}
                        onKeyDown={(e) => e.key === 'Enter' && setIsEditingDetail(false)}
                        size="xs"
                        variant="unstyled"
                        fontSize="10px"
                        color="rgba(255,255,255,0.7)"
                    />
                ) : (
                    <Text
                        fontSize="10px"
                        color="rgba(255,255,255,0.5)"
                        title="Click para editar detalle"
                    >
                        {config.detail || 'Añadir detalle...'}
                    </Text>
                )}
            </Box>

            {/* Extra children (badges, images, etc.) */}
            {children}
        </VStack>
    );
}

export { ICON_OPTIONS, LLM_MODELS }
export default EditableNodeBase
