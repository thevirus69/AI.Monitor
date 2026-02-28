import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, Settings as SettingsIcon } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';

function NavLink({ to, children }) {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={`nav-link ${isActive ? 'active' : ''}`}
            style={isActive ? { background: 'var(--glass-highlight)', color: '#fff' } : {}}
        >
            {children}
        </Link>
    );
}

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <nav className="glass-nav">
                    <div className="nav-brand">
                        <Activity className="brand-icon" />
                        <h1>AI.Monitor</h1>
                    </div>
                    <div className="nav-links">
                        <NavLink to="/">
                            Dashboard
                        </NavLink>
                        <NavLink to="/settings">
                            <SettingsIcon size={18} /> Settings
                        </NavLink>
                    </div>
                </nav>

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
