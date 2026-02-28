// Service to handle fetching from APIs or returning mock data

export const API_PROVIDERS = [
    { id: 'openai', name: 'OpenAI (ChatGPT)', color: '#10a37f', url: 'https://platform.openai.com/api-keys' },
    { id: 'anthropic', name: 'Anthropic (Claude)', color: '#d97757', url: 'https://console.anthropic.com/settings/keys' },
    { id: 'google', name: 'Google (Gemini)', color: '#4285f4', url: 'https://aistudio.google.com/app/apikey' },
    { id: 'perplexity', name: 'Perplexity API', color: '#22d3ee', url: 'https://www.perplexity.ai/settings/api' },
];

export async function fetchUsageStats(providerId, apiKey) {
    // In a real scenario, this would dynamically fetch from the official billing APIs using the apiKey.
    // For safety and CORS bypass issues in browser, we mock the result initially.

    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate random usage
            const limit = providerId === 'openai' ? 120 : providerId === 'anthropic' ? 50 : 100;
            const current = Math.floor(Math.random() * (limit - 5)) + 5;

            resolve({
                providerId,
                currentUsage: current,
                limit: limit,
                remaining: limit - current,
                resetTime: new Date(Date.now() + 1000 * 60 * 60 * 4).toISOString(), // 4 hours from now
            });
        }, 600);
    });
}
