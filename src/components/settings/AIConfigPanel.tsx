import React, { useState, useEffect } from 'react'
import {
    getAIConfig,
    saveAIConfig,
    AIProviderConfig,
} from '../../services/bookGenerator/aiConfig'

interface AIConfigPanelProps {
    onSave: () => void
}

const AIConfigPanel: React.FC<AIConfigPanelProps> = ({ onSave }) => {
    const [localConfig, setLocalConfig] = useState<AIProviderConfig>({
        provider: 'gemini',
        geminiApiKey: '',
        nanobananaApiKey: ''
    })

    useEffect(() => {
        setLocalConfig(getAIConfig())
    }, [])

    const handleSave = () => {
        saveAIConfig(localConfig)
        onSave()
    }

    return (
        <div className="bg-config-panel">
            <div className="bg-provider-tabs">
                <button
                    className={`bg-provider-tab ${localConfig.provider === 'gemini' ? 'active' : ''}`}
                    onClick={() => setLocalConfig({ ...localConfig, provider: 'gemini' })}
                >
                    🔮 Gemini AI
                </button>
                <button
                    className={`bg-provider-tab ${localConfig.provider === 'nanobanana' ? 'active' : ''}`}
                    onClick={() => setLocalConfig({ ...localConfig, provider: 'nanobanana' })}
                >
                    🍌 NanoBanana
                </button>
            </div>

            <div className="bg-config-body">
                {localConfig.provider === 'gemini' && (
                    <div className="bg-form-group">
                        <label className="bg-label">API Key de Google Gemini</label>
                        <input
                            type="password"
                            className="bg-input"
                            placeholder="AIzaSy..."
                            value={localConfig.geminiApiKey || ''}
                            onChange={(e) => setLocalConfig({ ...localConfig, geminiApiKey: e.target.value })}
                        />
                        <div
                            className={`bg-api-status ${localConfig.geminiApiKey && localConfig.geminiApiKey.length > 10
                                ? 'connected'
                                : 'disconnected'
                                }`}
                        >
                            {localConfig.geminiApiKey && localConfig.geminiApiKey.length > 10
                                ? '✓ API Key configurada'
                                : '✗ Introduce tu API Key'}
                        </div>
                    </div>
                )}

                {localConfig.provider === 'nanobanana' && (
                    <div className="bg-form-group">
                        <label className="bg-label">API Key de NanoBanana</label>
                        <input
                            type="password"
                            className="bg-input"
                            placeholder="nb_..."
                            value={localConfig.nanobananaApiKey || ''}
                            onChange={(e) =>
                                setLocalConfig({ ...localConfig, nanobananaApiKey: e.target.value })
                            }
                        />
                        <div
                            className={`bg-api-status ${localConfig.nanobananaApiKey && localConfig.nanobananaApiKey.length > 5
                                ? 'connected'
                                : 'disconnected'
                                }`}
                        >
                            {localConfig.nanobananaApiKey && localConfig.nanobananaApiKey.length > 5
                                ? '✓ API Key configurada'
                                : '✗ Introduce tu API Key'}
                        </div>
                    </div>
                )}
            </div>

            <button
                className="bg-modal-save-btn"
                onClick={handleSave}
            >
                💾 Guardar configuración
            </button>
        </div>
    )
}

export default AIConfigPanel
