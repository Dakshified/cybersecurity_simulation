import React from 'react';
import { Phone, ExternalLink, Mail, ShieldAlert, Siren, Building, Users, AlertTriangle, Lock, FileWarning, ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HELPLINES } from '../data/Helplines';
import './HelpCenter.css';

const HelpCenter = () => {
    const { t } = useLanguage();

    const getSectionIcon = (iconName) => {
        switch (iconName) {
            case 'landmark': return <Siren size={24} />;
            case 'building': return <Building size={24} />;
            case 'share': return <Users size={24} />;
            default: return <ShieldAlert size={24} />;
        }
    };

    return (
        <div className="help-center-container">
            {/* 1. CRITICAL ALERT BANNER */}
            <div className="emergency-banner">
                <div className="banner-icon">
                    <AlertTriangle size={20} />
                </div>
                <div className="banner-text">
                    <strong>EMERGENCY:</strong> {t('banner_alert')}
                </div>
            </div>

            <div className="help-header">
                <h2>{t('rescue_title')}</h2>
                <p>{t('rescue_subtitle')}</p>
            </div>

            {/* 2. THREE-STEP TRIAGE FLOW */}
            <div className="triage-steps">
                <div className="step-card">
                    <div className="step-number">01</div>
                    <div className="step-header">
                        <Building size={20} className="step-icon" />
                        <h3>{t('step_1_title')}</h3>
                    </div>
                    <p>{t('step_1_desc')}</p>
                </div>

                <div className="step-connector"><ArrowRight size={20} /></div>

                <div className="step-card">
                    <div className="step-number">02</div>
                    <div className="step-header">
                        <FileWarning size={20} className="step-icon" />
                        <h3>{t('step_2_title')}</h3>
                    </div>
                    <p>{t('step_2_desc')}</p>
                </div>

                <div className="step-connector"><ArrowRight size={20} /></div>

                <div className="step-card">
                    <div className="step-number">03</div>
                    <div className="step-header">
                        <Lock size={20} className="step-icon" />
                        <h3>{t('step_3_title')}</h3>
                    </div>
                    <p>{t('step_3_desc')}</p>
                </div>
            </div>

            {/* 3. ACTION-ORIENTED HELPLINES */}
            <div className="help-section-title">
                <ShieldCheck size={20} />
                <h3>{t('section_direct_action')}</h3>
            </div>

            <div className="help-grid">
                {HELPLINES.map((section) => (
                    <div className="help-card" key={section.id}>
                        <div className="card-top">
                            <div className="card-icon-box">
                                {getSectionIcon(section.icon)}
                            </div>
                            <div className="card-info">
                                <h3>{section.title}</h3>
                                <p>{section.description}</p>
                            </div>
                        </div>

                        {/* Special Layout for Banks - Grid of Sub-cards */}
                        {section.id === 'banks' ? (
                            <div className="bank-actions-grid">
                                {section.subcategories.map((bank, idx) => (
                                    <div className="bank-action-row" key={idx}>
                                        <h4>{bank.name}</h4>
                                        <div className="action-buttons">
                                            {bank.contacts.map((contact, cIdx) => (
                                                <a key={cIdx} href={contact.action} className={`action-btn ${contact.type}`} target="_blank" rel="noopener noreferrer">
                                                    {contact.type === 'phone' ? <Phone size={14} /> : <Mail size={14} />}
                                                    {contact.label}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            /* Standard Layout for Government / Social */
                            <div className="standard-actions">
                                {section.contacts.map((contact, idx) => (
                                    <a key={idx} href={contact.action} className={`action-btn ${contact.type === 'phone' ? 'phone' : 'link'}`} target="_blank" rel="noopener noreferrer">
                                        {contact.type === 'link' && <ExternalLink size={14} />}
                                        {contact.type === 'phone' && <Phone size={14} />}
                                        {contact.label}: <strong>{contact.value}</strong>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HelpCenter;
