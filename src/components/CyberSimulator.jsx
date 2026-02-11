import { useState, useEffect } from 'react';
import { Mail, MessageSquare, Globe, AlertTriangle, Check, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import './CyberSimulator.css';
import VisualConsequence from './VisualConsequence';

const CyberSimulator = ({ scenario, onComplete, onBack }) => {
    const { t } = useLanguage();
    const { recordFailure, recordSuccess } = useAuth();
    const [showConsequence, setShowConsequence] = useState(false);
    const [outcome, setOutcome] = useState(null); // 'safe' | 'hacked'

    const handleAction = (action) => {
        if (action === 'click_link') {
            setOutcome('hacked');
            recordFailure(scenario.psychology); // Update stats
            setShowConsequence(true);
        } else if (action === 'report' || action === 'ignore') {
            setOutcome('safe');
            recordSuccess(); // Update stats
            setShowConsequence(true);
        }
    };

    const resetSimulation = () => {
        setShowConsequence(false);
        setOutcome(null);
        onBack();
    };

    if (showConsequence) {
        return (
            <VisualConsequence
                outcome={outcome}
                scenario={scenario}
                onReset={resetSimulation}
            />
        );
    }

    return (
        <div className="simulator-container">
            <div className="simulator-header">
                <span className={`badge ${scenario.difficulty.toLowerCase()}`}>{scenario.difficulty}</span>
                <h2>{scenario.title}</h2>
                <button onClick={onBack} className="close-btn"><X size={20} /></button>
            </div>

            <div className="device-frame">
                {/* Email View */}
                {scenario.type === 'email' && (
                    <div className="email-client">
                        <div className="email-header">
                            <div className="sender-avatar"><Mail size={24} /></div>
                            <div className="sender-info">
                                <span className="sender-name">{t('sim_sender')}: {scenario.content.sender}</span>
                                <span className="email-subject">{t('sim_subject')}: {scenario.content.subject}</span>
                            </div>
                        </div>
                        <div className="email-body">
                            <p style={{ whiteSpace: 'pre-wrap' }}>{scenario.content.body}</p>

                            {/* The Trap Link */}
                            <button
                                className="malicious-link-btn"
                                onClick={() => handleAction('click_link')}
                            >
                                {scenario.content.linkText || scenario.maliciousUrl}
                            </button>
                        </div>
                    </div>
                )}

                {/* SMS View */}
                {scenario.type === 'sms' && (
                    <div className="sms-client">
                        <div className="sms-header">
                            <MessageSquare size={20} />
                            <span>{scenario.content.sender}</span>
                        </div>
                        <div className="sms-bubble received">
                            <p>{scenario.content.body}</p>
                            <button
                                className="sms-link"
                                onClick={() => handleAction('click_link')}
                            >
                                {scenario.maliciousUrl}
                            </button>
                        </div>
                    </div>
                )}

                {/* Browser View */}
                {scenario.type === 'browser' && (
                    <div className="browser-client">
                        <div className="browser-bar">
                            <Globe size={16} />
                            <input type="text" value={scenario.content.urlBar} readOnly className="fake-url-bar" />
                        </div>
                        <div className="browser-content">
                            <h3>{scenario.content.pageTitle}</h3>
                            <p>{scenario.content.body}</p>
                            <button className="primary-action-btn" onClick={() => handleAction('click_link')}>
                                {t('btn_verify_link')}
                            </button>
                        </div>
                    </div>
                )}

                {/* UPI App View */}
                {scenario.type === 'upi' && (
                    <div className="upi-app">
                        <div className="upi-header">
                            <span>{scenario.content.appName}</span>
                        </div>
                        <div className="upi-body">
                            <div className="upi-profile">
                                <div className="avatar">{scenario.content.sender[0]}</div>
                                h3&gt;{scenario.content.sender}&lt;/h3
                                <p className="upi-id">{scenario.maliciousUrl.split('?pa=')[1]?.split('&')[0] || 'user@upi'}</p>
                            </div>
                            <div className="upi-amount">
                                <h1>{scenario.content.amount}</h1>
                                <p>{scenario.content.note}</p>
                            </div>
                            <button className="upi-pay-btn" onClick={() => handleAction('click_link')}>
                                {scenario.content.buttonText}
                            </button>
                        </div>
                    </div>
                )}

                {/* Lottery Popup View */}
                {scenario.type === 'lottery' && (
                    <div className="lottery-app">
                        <div className="lottery-popup">
                            <div className="confetti">🎉</div>
                            <h2>CONGRATULATIONS!</h2>
                            <div className="prize-box">
                                <p>You won</p>
                                <h1>{scenario.content.prize}</h1>
                            </div>
                            <p className="timer">Offer expires in: {scenario.content.timer}</p>
                            <p>{scenario.content.body}</p>
                            <button className="lottery-claim-btn" onClick={() => handleAction('click_link')}>
                                {scenario.content.buttonText || t('btn_claim_prize')}
                            </button>
                        </div>
                    </div>
                )}

                {/* KYC Form View */}
                {scenario.type === 'kyc' && (
                    <div className="kyc-app">
                        <div className="bank-header">
                            <div className="bank-logo">🏦</div>
                            <span>{scenario.content.bankName}</span>
                        </div>
                        <div className="kyc-body">
                            <div className="warning-banner">
                                <AlertTriangle size={16} /> {scenario.content.warning}
                            </div>
                            <form className="fake-form" onSubmit={(e) => { e.preventDefault(); handleAction('click_link'); }}>
                                {scenario.content.fields.map((field, idx) => (
                                    <div key={idx} className="form-group">
                                        <label>{field}</label>
                                        <input type="text" placeholder="..." />
                                    </div>
                                ))}
                                <button type="submit" className="kyc-submit-btn">{t('btn_update_kyc')}</button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Social Media Login View */}
                {scenario.type === 'social' && (
                    <div className="social-app" style={{ '--brand-color': scenario.content.logoColor }}>
                        <div className="social-login-box">
                            <h1 style={{ color: scenario.content.logoColor }}>{scenario.content.platform}</h1>
                            <h3>{scenario.content.heading}</h3>
                            <p>{scenario.content.body}</p>
                            <input type="text" placeholder="Username / Email" />
                            <input type="password" placeholder="Password" />
                            <button className="social-login-btn" onClick={() => handleAction('click_link')}>
                                {t('btn_login_verify')}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="action-bar">
                <p className="hint-text">{t('hint_decision')}</p>
                <div className="decision-buttons">
                    <button className="action-btn report" onClick={() => handleAction('report')}>
                        <AlertTriangle size={18} /> {t('btn_report_phishing')}
                    </button>
                    <button className="action-btn ignore" onClick={() => handleAction('ignore')}>
                        {t('btn_ignore')}
                    </button>
                    <button className="action-btn verify-tool-hint" title="Use the tool on the left!">
                        {t('tip_url_checker')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CyberSimulator;
