import React, { useState } from 'react'
import { StoryParagraph } from '../../services/bookGenerator/types'

interface StoryPreviewProps {
    story: StoryParagraph[]
    onStoryChange: (newStory: StoryParagraph[]) => void
    onNext: () => void
    onBack: () => void
}

const StoryPreview: React.FC<StoryPreviewProps> = ({ story, onStoryChange, onNext, onBack }) => {

    const handleTextChange = (index: number, newText: string) => {
        const newStory = [...story]
        newStory[index].text = newText
        onStoryChange(newStory)
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h2 style={{ color: '#d4a843', marginBottom: '20px', textAlign: 'center' }}>Revisión del Cuento</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {story.map((paragraph, i) => (
                    <div key={i} style={{
                        background: 'rgba(255,255,255,0.05)',
                        padding: '20px',
                        borderRadius: '12px',
                        border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '10px',
                            color: '#888',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                        }}>
                            <span>PÁRRAFO {i + 1}</span>
                            <span>{paragraph.text.split(' ').length} palabras</span>
                        </div>
                        <textarea
                            value={paragraph.text}
                            onChange={(e) => handleTextChange(i, e.target.value)}
                            style={{
                                width: '100%',
                                background: 'transparent',
                                border: 'none',
                                color: '#eee',
                                fontSize: '1.1rem',
                                lineHeight: '1.6',
                                resize: 'vertical',
                                minHeight: '100px',
                                outline: 'none'
                            }}
                        />
                        <div style={{
                            marginTop: '10px',
                            padding: '10px',
                            background: 'rgba(0,0,0,0.2)',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            color: '#aaa',
                            fontFamily: 'monospace'
                        }}>
                            PROMPT ESCENA: {paragraph.scenePrompt || '(Auto-generado)'}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                <button
                    onClick={onBack}
                    style={{
                        padding: '15px 30px',
                        background: 'transparent',
                        border: '1px solid #666',
                        color: '#aaa',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}
                >
                    ◀ VOLVER A NODOS
                </button>
                <button
                    onClick={onNext}
                    style={{
                        padding: '15px 30px',
                        background: 'linear-gradient(135deg, #d4a843, #e8c547)',
                        border: 'none',
                        color: '#1a0a2e',
                        fontWeight: 'bold',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        boxShadow: '0 5px 15px rgba(212, 168, 67, 0.3)'
                    }}
                >
                    GENERAR LIBRO FINAL ▶
                </button>
            </div>
        </div>
    )
}

export default StoryPreview
