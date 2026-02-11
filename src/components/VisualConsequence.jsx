import './VisualConsequence.css';
import { ShieldCheck, Skull, RefreshCcw } from 'lucide-react';

const VisualConsequence = ({ outcome, scenario, onReset }) => {
    const isSafe = outcome === 'safe';

    return (
        <div className={`consequence-overlay ${isSafe ? 'safe' : 'hacked'}`}>
            <div className="consequence-content">
                {isSafe ? (
                    <div className="safe-feedback">
                        <ShieldCheck size={80} className="icon-pulse-safe" />
                        <h2>Threat Avoided!</h2>
                        <p className="feedback-text">Good job! You correctly identified the threat.</p>

                        <div className="learning-grid">
                            <div className="learning-column">
                                <h4>Why it was suspicious:</h4>
                                <ul>
                                    {scenario.clues.map((clue, idx) => <li key={idx}><span className="bullet success">✓</span> {clue}</li>)}
                                </ul>
                            </div>
                            <div className="learning-column">
                                <h4>Prevention Mastery:</h4>
                                <ul>
                                    {scenario.preventionTips?.map((tip, idx) => <li key={idx}><span className="bullet info">ℹ</span> {tip}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="hacked-feedback">
                        <div className="feedback-header">
                            <Skull size={48} className="icon-shake" />
                            <div>
                                <h2>Attack Successful</h2>
                                <p>You fell for the <strong>{scenario.psychology}</strong> trap.</p>
                            </div>
                        </div>

                        {/* Attack Progression Timeline */}
                        <div className="attack-analysis">
                            <h3>🚨 Attack Chain: How it happened</h3>
                            <div className="timeline">
                                {scenario.attackChain?.map((step, idx) => (
                                    <div key={idx} className="timeline-item" style={{ animationDelay: `${idx * 0.2}s` }}>
                                        <div className="timeline-dot"></div>
                                        <div className="timeline-content">
                                            <span>Step {step.step}</span>
                                            <p>{step.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Impact Box */}
                        <div className="impact-box">
                            <h4 style={{ color: '#ff4d4d', marginBottom: '8px' }}>💥 The Consequences:</h4>
                            <p>
                                {scenario.type === 'upi' && "₹4,850 deducted instantly from your bank account."}
                                {scenario.type === 'lottery' && "Processing fee paid. Identity stolen via fake form."}
                                {scenario.type === 'kyc' && "Sim Swap initiated. Scammer now controls your OTPs."}
                                {scenario.type === 'social' && "Account hijacked. 50 friends just received this scam from 'You'."}
                                {scenario.type === 'browser' && "Login credentials harvested. Dark web sale imminent."}
                                {scenario.type === 'email' && "Device encrypted. Ransom demand: $500 in Bitcoin."}
                                {scenario.type === 'sms' && "Malware installed. It is silently reading your SMS OTPs."}
                            </p>
                        </div>

                        {/* Prevention Path */}
                        <div className="prevention-path">
                            <h3>🛡️ Prevention Path: What to do next time</h3>
                            <div className="tips-list">
                                {scenario.preventionTips?.map((tip, idx) => (
                                    <div key={idx} className="tip-card">
                                        <ShieldCheck size={16} />
                                        <span>{tip}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                <button className="restart-btn" onClick={onReset}>
                    <RefreshCcw size={18} /> Try Another Scenario
                </button>
            </div>
        </div>
    );
};

export default VisualConsequence;
