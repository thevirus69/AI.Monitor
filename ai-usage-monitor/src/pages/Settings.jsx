import React from 'react';
import { Settings as SettingsIcon, Save, Key } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { API_PROVIDERS } from '../services/apiUsage';

export default function Settings() {
    const [keys, setKeys] = useLocalStorage('ai_api_keys', {});
    const [saved, setSaved] = React.useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleChange = (id, value) => {
        setKeys(prev => ({ ...prev, [id]: value }));
    };

    return (
        <div className="fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.15)', borderRadius: '12px', color: 'var(--accent)' }}>
                        <SettingsIcon size={24} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>API Configuration</h2>
                        <p className="text-muted">Keys are stored securely in your browser's local storage.</p>
                    </div>
                </div>

                <form onSubmit={handleSave}>
                    {API_PROVIDERS.map((provider) => (
                        <div key={provider.id} className="form-group">
                            <label className="form-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Key size={14} style={{ color: provider.color }} />
                                    {provider.name} API Key
                                </span>
                                <a
                                    href={provider.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                                >
                                    Get Key <span style={{ fontSize: '10px' }}>↗</span>
                                </a>
                            </label>
                            <input
                                type="password"
                                className="form-input"
                                placeholder={`Enter your ${provider.name} key...`}
                                value={keys[provider.id] || ''}
                                onChange={(e) => handleChange(provider.id, e.target.value)}
                            />
                        </div>
                    ))}

                    <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button type="submit" className="btn">
                            <Save size={18} />
                            Save Configuration
                        </button>
                        {saved && <span style={{ color: 'var(--success)', fontWeight: '500', animation: 'fadeIn 0.3s ease' }}>Saved successfully!</span>}
                    </div>
                </form>
            </div>

            <div className="glass-panel text-muted" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                <strong>Privacy Note:</strong> This application runs entirely locally. Your API keys never leave this device and are not sent to any central server—they are only used to make direct requests to the respective AI providers from your browser or a local proxy.
            </div>
        </div>
    );
}
