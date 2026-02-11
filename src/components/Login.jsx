import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Shield, Lock, User, ArrowRight, Phone, HelpCircle } from 'lucide-react';
import './Login.css';

const Login = () => {
    const { t } = useLanguage();
    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        phone: '',
        securityQuestion: 'mother_maiden',
        securityAnswer: ''
    });
    const [error, setError] = useState('');
    const { login, register } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(''); // Clear error on typing
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (isRegister) {
            // Validation
            if (!formData.username || !formData.password || !formData.phone || !formData.securityAnswer) {
                setError('All fields are required for clearance.');
                return;
            }
            const result = register(formData);
            if (!result.success) setError(result.message);
        } else {
            if (!formData.username || !formData.password) {
                setError('Credentials missing.');
                return;
            }
            const result = login(formData.username, formData.password);
            if (!result.success) setError(result.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-logo">
                    <Shield size={64} className="neon-shield" />
                    <h1>CyberAware <span className="highlight">ID</span></h1>
                </div>

                <h2>{isRegister ? t('register_title') : t('login_title')}</h2>
                <p className="auth-subtitle">
                    {isRegister ? t('register_subtitle') : t('login_subtitle')}
                </p>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <User className="input-icon" size={20} />
                        <input
                            type="text"
                            name="username"
                            placeholder={t('username_placeholder')}
                            value={formData.username}
                            onChange={handleChange}
                            autoFocus
                        />
                    </div>

                    <div className="input-group">
                        <Lock className="input-icon" size={20} />
                        <input
                            type="password"
                            name="password"
                            placeholder={t('password_placeholder')}
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    {isRegister && (
                        <>
                            <div className="input-group">
                                <Phone className="input-icon" size={20} />
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder={t('phone_placeholder')}
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="input-group">
                                <HelpCircle className="input-icon" size={20} />
                                <select
                                    name="securityQuestion"
                                    value={formData.securityQuestion}
                                    onChange={handleChange}
                                    className="auth-select"
                                >
                                    <option value="mother_maiden">Mother's Maiden Name?</option>
                                    <option value="first_pet">First Pet's Name?</option>
                                    <option value="birth_city">City of Birth?</option>
                                    <option value="favorite_hero">Favorite Childhood Hero?</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <Lock className="input-icon" size={20} />
                                <input
                                    type="text"
                                    name="securityAnswer"
                                    placeholder={t('security_answer_placeholder')}
                                    value={formData.securityAnswer}
                                    onChange={handleChange}
                                />
                            </div>
                        </>
                    )}

                    <button type="submit" className="auth-btn">
                        {isRegister ? t('btn_register') : t('btn_login')} <ArrowRight size={18} />
                    </button>
                </form>

                <div className="auth-switch">
                    <p>
                        {isRegister ? t('switch_to_login') : t('switch_to_register')}
                        <span onClick={() => { setIsRegister(!isRegister); setError(''); }}>
                            {isRegister ? ` ${t('link_login')}` : ` ${t('link_register')}`}
                        </span>
                    </p>
                </div>
            </div>

            <style jsx>{`
                /* Inline styles for new elements specific to Login */
                .auth-select {
                    background: transparent;
                    border: none;
                    color: var(--text-primary);
                    width: 100%;
                    outline: none;
                    font-family: inherit;
                    cursor: pointer;
                }
                .auth-select option {
                    background: var(--bg-deep);
                    color: var(--text-primary);
                }
                .auth-error {
                    background: rgba(239, 68, 68, 0.1);
                    color: var(--status-danger);
                    padding: 0.75rem;
                    border-radius: var(--radius-sm);
                    margin-bottom: 1rem;
                    font-size: 0.9rem;
                    border: 1px solid rgba(239, 68, 68, 0.2);
                }
                .auth-form {
                    display: flex;
                    flex-direction: column;
                }
            `}</style>

            <div className="grid-overlay"></div>
        </div>
    );
};

export default Login;
