import { useState, useEffect } from 'react';
import './index.css';
import './App.css';
import {
    Monitor, ShieldCheck, Play, ArrowRight, LayoutDashboard, Siren, BarChart2, LogOut,
    Mail, MessageSquare, CreditCard, Gift, Building, Users, Shield, Search, Bell, Menu,
    ChevronRight, AlertTriangle, CheckCircle, Clock, Trophy
} from 'lucide-react';
import UrlChecker from './components/UrlChecker';
import CyberSimulator from './components/CyberSimulator';
import PhishingQuiz from './components/PhishingQuiz';
import PhishingAwareness from './components/PhishingAwareness';
import NewsTicker from './components/NewsTicker';
import HelpCenter from './components/HelpCenter';
import Login from './components/Login';
import ManipulationHeatmap from './components/ManipulationHeatmap';
import { SCENARIOS } from './data/ScenarioData';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

// Icon mapping helper
const getScenarioIcon = (iconType) => {
    switch (iconType) {
        case 'mail': return <Mail size={24} />;
        case 'message': return <MessageSquare size={24} />;
        case 'credit-card': return <CreditCard size={24} />;
        case 'gift': return <Gift size={24} />;
        case 'building': return <Building size={24} />;
        case 'users': return <Users size={24} />;
        case 'shield': return <Shield size={24} />;
        default: return <Monitor size={24} />;
    }
};

// Sidebar Navigation Component
const Sidebar = ({ view, setView, logout }) => {
    const { t } = useLanguage();
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <ShieldCheck size={28} color="var(--accent-blue)" />
                <span className="brand-name">CyberAware</span>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-group">
                    <span className="nav-label">{t('nav_dashboard')}</span>
                    <button className={`nav-item ${view === 'simulator' ? 'active' : ''}`} onClick={() => setView('simulator')}>
                        <Play size={20} /> {t('nav_simulator')}
                    </button>
                    <button className={`nav-item ${view === 'learning' ? 'active' : ''}`} onClick={() => setView('learning')}>
                        <LayoutDashboard size={20} /> Academy
                    </button>
                </div>

                <div className="nav-group">
                    <span className="nav-label">{t('nav_tools')}</span>
                    <button className={`nav-item ${view === 'quiz' ? 'active' : ''}`} onClick={() => setView('quiz')}>
                        <Trophy size={20} /> PhishCraft Quiz
                    </button>
                    <button className={`nav-item ${view === 'checker' ? 'active' : ''}`} onClick={() => setView('checker')}>
                        <ShieldCheck size={20} /> {t('nav_url_verifier')}
                    </button>
                    <button className={`nav-item ${view === 'rescue' ? 'active' : ''}`} onClick={() => setView('rescue')}>
                        <Siren size={20} /> {t('nav_rescue_station')}
                    </button>
                </div>

                <div className="nav-group">
                    <span className="nav-label">{t('nav_insights')}</span>
                    <button className={`nav-item ${view === 'profile' ? 'active' : ''}`} onClick={() => setView('profile')}>
                        <BarChart2 size={20} /> {t('nav_risk_profile')}
                    </button>
                </div>
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item logout" onClick={logout}>
                    <LogOut size={20} /> {t('nav_sign_out')}
                </button>
            </div>
        </aside>
    );
};

// Top Header Component
const Header = ({ user, view, logout }) => {
    const { language, toggleLanguage } = useLanguage();
    const [showNotifs, setShowNotifs] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);

    return (
        <header className="top-header">
            <div className="breadcrumbs">
                <span className="crumb">Platform</span>
                <ChevronRight size={14} className="crumb-sep" />
                <span className="crumb active">{view.charAt(0).toUpperCase() + view.slice(1)}</span>
            </div>

            <div className="header-actions">
                <button className="lang-toggle-btn" onClick={toggleLanguage}>
                    {language === 'en' ? '🇮🇳 HI' : '🇺🇸 EN'}
                </button>
                <div className="search-bar">
                    <Search size={16} />
                    <input type="text" placeholder="Search..." />
                </div>

                {/* Notification Bell */}
                <div className="relative-container">
                    <button className="icon-btn" onClick={() => { setShowNotifs(!showNotifs); setShowUserMenu(false); }}>
                        <Bell size={20} />
                        <span className="badge-dot"></span>
                    </button>
                    {showNotifs && (
                        <div className="dropdown-menu notif-menu">
                            <div className="dropdown-header">Notifications</div>
                            <div className="dropdown-item unread">
                                <AlertTriangle size={14} color="var(--status-warning)" />
                                <div>
                                    <p>New Phishing Campaign</p>
                                    <span>Just now</span>
                                </div>
                            </div>
                            <div className="dropdown-item">
                                <CheckCircle size={14} color="var(--status-success)" />
                                <div>
                                    <p>Module Completed</p>
                                    <span>2 hours ago</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* User Profile */}
                <div className="relative-container">
                    <div
                        className="user-profile-head"
                        onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifs(false); }}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className="avatar">{user?.name?.charAt(0) || 'A'}</div>
                    </div>
                    {showUserMenu && (
                        <div className="dropdown-menu user-menu">
                            <div className="dropdown-header">Agent {user?.name}</div>
                            <button className="dropdown-item" onClick={() => alert('Profile Settings - Coming Soon')}>
                                <Users size={14} /> Profile
                            </button>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item logout-btn" onClick={logout}>
                                <LogOut size={14} /> Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

// Dashboard Widgets Component
const DashboardWidgets = ({ stats }) => {
    const { t } = useLanguage();
    return (
        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-icon warning">
                    <AlertTriangle size={24} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">{t('stat_risk')}</span>
                    <span className="stat-value">{stats?.totalAttempts > 0 ? 'Medium' : 'Low'}</span>
                    <span className="stat-trend">{t('stat_trend_activity')}</span>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon success">
                    <CheckCircle size={24} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">{t('stat_training')}</span>
                    <span className="stat-value">{stats?.totalAttempts || 0}</span>
                    <span className="stat-trend">{t('stat_trend_passed')}</span>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon info">
                    <Clock size={24} />
                </div>
                <div className="stat-info">
                    <span className="stat-label">{t('stat_scheduled')}</span>
                    <span className="stat-value">Phishing Sim</span>
                    <span className="stat-trend success">{t('stat_trend_due')}</span>
                </div>
            </div>
        </div>
    );
};

// Inner App Component to use the Auth Context
const AppContent = () => {
    const { user, logout, stats } = useAuth();
    const { t } = useLanguage(); // Use translation hook
    const [view, setView] = useState('simulator'); // 'simulator', 'checker', 'rescue', 'profile'
    const [activeScenario, setActiveScenario] = useState(null);

    // If not logged in, show Login Screen within minimal layout or just the component
    if (!user) {
        return <Login />;
    }

    const startScenario = (scenario) => {
        setActiveScenario(scenario);
        setView('simulator');
    };

    const goHome = () => {
        setActiveScenario(null);
        setView('simulator');
    };

    return (
        <div className="app-layout">
            <Sidebar view={view} setView={setView} logout={logout} />

            <div className="main-wrapper">
                <Header user={user} view={view} logout={logout} />

                <main className="content-area">
                    {view === 'simulator' && (
                        <div className="dashboard-container">
                            <div className="dashboard-header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                                <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CyberAware</h1>
                                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Your onestop destination for all Cyber issues</p>
                            </div>



                            {!activeScenario ? (
                                <>
                                    <div className="section-title">
                                        <h3>{t('active_campaigns')}</h3>
                                    </div>
                                    <div className="scenarios-list">
                                        {SCENARIOS.map(scenario => (
                                            <div key={scenario.id} className="scenario-card" onClick={() => startScenario(scenario)}>
                                                <div className={`difficulty-stripe ${scenario.difficulty.toLowerCase()}`}></div>
                                                <div className="card-content">
                                                    <div className="card-header-row">
                                                        <div className="card-icon-wrapper">
                                                            {getScenarioIcon(scenario.icon)}
                                                        </div>
                                                        <div className="tags">
                                                            {scenario.psychology && (
                                                                <span className="psy-tag">{scenario.psychology.toUpperCase()}</span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <span className="scenario-type">{scenario.type.replace('-', ' ').toUpperCase()}</span>
                                                    <h3>{scenario.title}</h3>
                                                    <p>{scenario.description || `Test against ${scenario.title} tactics.`}</p>
                                                </div>
                                                <div className="card-footer-action">
                                                    <span>{t('btn_start_sim')}</span>
                                                    <ArrowRight size={16} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <CyberSimulator
                                    scenario={activeScenario}
                                    onBack={() => setActiveScenario(null)}
                                    onComplete={() => setActiveScenario(null)}
                                />
                            )}
                        </div>
                    )}

                    {view === 'checker' && (
                        <div className="tool-view">
                            <h2>Suspicious Link Analyzer</h2>
                            <UrlChecker />
                        </div>
                    )}

                    {view === 'learning' && <PhishingAwareness />}

                    {view === 'quiz' && <PhishingQuiz />}

                    {view === 'rescue' && <HelpCenter />}

                    {view === 'profile' && (
                        <div className="tool-view">
                            <ManipulationHeatmap />
                        </div>
                    )}
                </main>
            </div>
            <NewsTicker />
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <LanguageProvider>
                <AppContent />
            </LanguageProvider>
        </AuthProvider>
    );
}

export default App;
