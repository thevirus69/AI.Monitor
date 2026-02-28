import React, { useEffect, useState } from 'react';
import { Activity, AlertCircle, RefreshCw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { API_PROVIDERS, fetchUsageStats } from '../services/apiUsage';

function DashboardCard({ provider, usageData, loading }) {
    if (loading) {
        return (
            <div className="glass-panel" style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <RefreshCw className="brand-icon" style={{ animation: 'spin 1s linear infinite' }} />
            </div>
        );
    }

    if (!usageData) {
        return (
            <div className="glass-panel" style={{ borderLeft: `4px solid ${provider.color}` }}>
                <h3 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: 12, height: 12, borderRadius: '50%', background: provider.color }}></span>
                    {provider.name}
                </h3>
                <p className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                    <AlertCircle size={16} /> No data available. Configure your key in settings.
                </p>
            </div>
        );
    }

    const percentage = (usageData.currentUsage / usageData.limit) * 100;
    const isHigh = percentage > 85;
    const isMedium = percentage > 60;

    const barColor = isHigh ? 'var(--danger)' : isMedium ? 'var(--warning)' : provider.color;

    return (
        <div className="glass-panel fade-in" style={{ borderLeft: `4px solid ${provider.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem' }}>
                    <span style={{
                        width: 32, height: 32, borderRadius: '8px',
                        background: `rgba(${parseInt(provider.color.slice(1, 3), 16)}, ${parseInt(provider.color.slice(3, 5), 16)}, ${parseInt(provider.color.slice(5, 7), 16)}, 0.15)`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: provider.color
                    }}>
                        <Activity size={18} />
                    </span>
                    {provider.name}
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.2)', padding: '0.2rem 0.6rem', borderRadius: '12px' }}>
                    Resets in {new Date(usageData.resetTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
            </div>

            <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
                    <span>Usage</span>
                    <span>{usageData.currentUsage} / {usageData.limit} msgs</span>
                </div>

                {/* Progress Bar Background */}
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    {/* Progress fill */}
                    <div style={{
                        height: '100%',
                        width: `${percentage}%`,
                        background: barColor,
                        borderRadius: '4px',
                        transition: 'width 1s cubic-bezier(0.1, 0.7, 0.1, 1)',
                        boxShadow: `0 0 8px ${barColor}80`
                    }}></div>
                </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: isHigh ? 'var(--danger)' : 'var(--text-muted)' }}>
                {usageData.remaining} messages remaining before reset.
            </p>
        </div>
    );
}

export default function Dashboard() {
    const [keys] = useLocalStorage('ai_api_keys', {});
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const results = {};

            for (const provider of API_PROVIDERS) {
                if (keys[provider.id]) {
                    const stats = await fetchUsageStats(provider.id, keys[provider.id]);
                    results[provider.id] = stats;
                }
            }

            setData(results);
            setLoading(false);
        };

        fetchData();
    }, [keys]);

    const configuredProviders = API_PROVIDERS.filter(p => keys[p.id]);
    const unconfiguredProviders = API_PROVIDERS.filter(p => !keys[p.id]);

    return (
        <div className="fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Usage Overview</h2>
                <p className="text-muted">Monitor your API usages and limits across all providers in one place.</p>
            </div>

            {configuredProviders.length === 0 && !loading && (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <Activity size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem', opacity: 0.5 }} />
                    <h3>No Providers Configured</h3>
                    <p className="text-muted" style={{ marginTop: '0.5rem' }}>Head over to the Settings page to add your API keys.</p>
                </div>
            )}

            {configuredProviders.length > 0 && (
                <div className="dashboard-grid" style={{ marginBottom: '3rem' }}>
                    {configuredProviders.map(p => (
                        <DashboardCard
                            key={p.id}
                            provider={p}
                            usageData={data[p.id]}
                            loading={loading}
                        />
                    ))}
                </div>
            )}

            {unconfiguredProviders.length > 0 && (
                <>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', opacity: 0.8 }}>Available to Configure</h3>
                    <div className="dashboard-grid" style={{ opacity: 0.7 }}>
                        {unconfiguredProviders.map(p => (
                            <DashboardCard
                                key={p.id}
                                provider={p}
                                usageData={null}
                                loading={false}
                            />
                        ))}
                    </div>
                </>
            )}

            <style>{`
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
