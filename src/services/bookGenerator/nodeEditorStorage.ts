// ============================================================
// Kaidsbook - Node Editor Persistence Service
// Guarda y carga el estado del editor de nodos en localStorage
// ============================================================

import React from 'react'
import { Node, Edge } from '@xyflow/react'
import { BookInput } from './types'

const STORAGE_KEY = 'kaidsbook_node_editor_state'

export interface SavedNodeConfig {
    icon: string;
    title: string;
    model: string;
    prompt: string;
    detail: string;
}

export interface SavedNode {
    id: string
    type: string | undefined
    position: { x: number; y: number }
    data: Record<string, unknown>
    config?: SavedNodeConfig
}

export interface SavedEdge {
    id: string
    source: string
    sourceHandle?: string | null
    target: string
    targetHandle?: string | null
    animated?: boolean
    style?: React.CSSProperties
    markerEnd?: unknown
}

export interface NodeEditorState {
    nodes: SavedNode[];
    edges: SavedEdge[];
    nodeIdCounter: number;
    savedAt: string;
    inputHash: string; // To detect if the BookInput changed
}

/** Genera un hash simple del BookInput para detectar cambios */
function hashInput(input: BookInput): string {
    const str = JSON.stringify({
        nombre: input?.protagonista?.nombre,
        mascotas: input?.mascotas?.map((m) => m.nombre),
    })
    let hash = 0
    for (let i = 0; i < str.length; i++) {
        const chr = str.charCodeAt(i)
        hash = ((hash << 5) - hash) + chr
        hash |= 0
    }
    return hash.toString(36)
}

/** Guarda el estado completo del editor en localStorage */
export function saveEditorState(
    nodes: Node[],
    edges: Edge[],
    nodeIdCounter: number,
    input: BookInput,
    nodeConfigs: Record<string, SavedNodeConfig>
): void {
    try {
        // Merge configs into node data for saving
        const savedNodes: SavedNode[] = nodes.map((node) => ({
            id: node.id,
            type: node.type,
            position: node.position,
            data: {
                ...node.data,
                // Strip out callback functions (non-serializable)
                onChange: undefined,
                onRegenerate: undefined,
                onConfigChange: undefined,
            },
            config: nodeConfigs[node.id] || undefined,
        }));

        const savedEdges: SavedEdge[] = edges.map((edge) => ({
            id: edge.id,
            source: edge.source,
            sourceHandle: edge.sourceHandle,
            target: edge.target,
            targetHandle: edge.targetHandle,
            animated: edge.animated,
            style: edge.style,
            markerEnd: edge.markerEnd,
        }));

        const state: NodeEditorState = {
            nodes: savedNodes,
            edges: savedEdges,
            nodeIdCounter,
            savedAt: new Date().toISOString(),
            inputHash: hashInput(input),
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        console.log('💾 Node Editor state saved', { nodes: savedNodes.length, edges: savedEdges.length });
    } catch (err) {
        console.error('❌ Error saving Node Editor state:', err);
    }
}

/** Carga el estado guardado del editor desde localStorage */
export function loadEditorState(input: BookInput): NodeEditorState | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;

        const state: NodeEditorState = JSON.parse(raw);

        // If the input changed (different characters/pets), discard saved state
        if (state.inputHash !== hashInput(input)) {
            console.log('🔄 Input changed, discarding saved node editor state');
            localStorage.removeItem(STORAGE_KEY);
            return null;
        }

        console.log('📂 Node Editor state loaded', {
            nodes: state.nodes.length,
            edges: state.edges.length,
            savedAt: state.savedAt,
        });

        return state;
    } catch (err) {
        console.error('❌ Error loading Node Editor state:', err);
        localStorage.removeItem(STORAGE_KEY);
        return null;
    }
}

/** Elimina el estado guardado */
export function clearEditorState(): void {
    localStorage.removeItem(STORAGE_KEY)
    console.log('🗑️ Node Editor state cleared')
}

/** Helper de debounce para auto-guardado */
export function debounce<T extends (...args: Parameters<T>) => void>(fn: T, ms: number): T {
    let timer: ReturnType<typeof setTimeout>
    return ((...args: Parameters<T>) => {
        clearTimeout(timer)
        timer = setTimeout(() => fn(...args), ms)
    }) as T
}
