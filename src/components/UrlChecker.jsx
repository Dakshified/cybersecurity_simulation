import { useState } from 'react';
import { ShieldCheck, ShieldAlert, Search, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import './UrlChecker.css';

const SUSPICIOUS_TLDS = ['.xyz', '.top', '.info', '.club', '.live', '.online', '.site', '.net', '.free'];
const SUSPICIOUS_KEYWORDS = ['verify', 'secure', 'bank', 'login', 'account', 'update', 'free', 'win', 'confirm', 'wallet'];
const TARGET_DOMAINS = ['google.com', 'facebook.com', 'amazon.com', 'apple.com', 'microsoft.com', 'netflix.com', 'paypal.com', 'instagram.com', 'whatsapp.com', 'twitter.com', 'linkedin.com', 'hdfcbank.com', 'icicibank.com', 'sbi.co.in'];

const levenshteinDistance = (a, b) => {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) { matrix[i] = [i]; }
    for (let j = 0; j <= a.length; j++) { matrix[0][j] = j; }
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
                );
            }
        }
    }
    return matrix[b.length][a.length];
};

const UrlChecker = () => {
    const [url, setUrl] = useState('');
    const [result, setResult] = useState(null);

    const checkUrl = () => {
        if (!url) return;
        let reasons = [];
        let cleanUrl = url.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
        const lowerUrl = url.toLowerCase();
        let isSuspicious = false;

        // Check 1: Typosquatting (Levenshtein)
        TARGET_DOMAINS.forEach(target => {
            const dist = levenshteinDistance(cleanUrl, target);
            if (dist > 0 && dist <= 2) {
                isSuspicious = true;
                reasons.push(`Typosquatting detected! Mimics official domain: ${target}`);
            }
        });

        // Check 2: IP Address
        if (/^http(s)?:\/\/(\d{1,3}\.){3}\d{1,3}/.test(lowerUrl)) {
            isSuspicious = true;
            reasons.push("Uses IP address instead of domain name");
        }

        // Check 3: Suspicious TLDs
        if (SUSPICIOUS_TLDS.some(tld => cleanUrl.endsWith(tld))) {
            isSuspicious = true;
            reasons.push(`Uses a high-risk Top Level Domain (${cleanUrl.match(/\.[a-z]+$/)?.[0] || 'Unknown'})`);
        }

        // Check 4: Suspicious keywords
        if (SUSPICIOUS_KEYWORDS.some(kw => lowerUrl.includes(kw))) {
            isSuspicious = true;
            reasons.push(`Contains phishing keyword: "${SUSPICIOUS_KEYWORDS.find(kw => lowerUrl.includes(kw))}"`);
        }

        // Check 5: Length & Structure
        if (url.length > 75) {
            isSuspicious = true;
            reasons.push("URL is suspiciously long (>75 chars)");
        }
        if ((url.match(/-/g) || []).length > 3) {
            isSuspicious = true;
            reasons.push("Excessive use of hyphens (-)");
        }

        setResult({
            status: isSuspicious ? 'danger' : 'safe', // Reuse 'danger' for suspicious to keep CSS simple
            reasons
        });
    };

    return (
        <div className="url-checker-container">
            <h3><ShieldCheck size={24} color="var(--accent-cyan)" /> Live Link Analyzer</h3>
            <div className="input-group">
                <input
                    type="text"
                    placeholder="Paste suspicious link (e.g., www.gooogle.com)..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && checkUrl()}
                />
                <button className="analyze-btn" onClick={checkUrl}>
                    <Search size={18} /> Analyze
                </button>
            </div>

            {result && (
                <div className={`result-card ${result.status}`}>
                    <div className="result-header">
                        {result.status === 'safe' ? (
                            <>
                                <CheckCircle size={32} color="var(--status-safe)" />
                                <div>
                                    <h4 style={{ color: 'var(--status-safe)' }}>SAFE</h4>
                                    <p className="tips-hint">No obvious threats detected.</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <ShieldAlert size={32} color="var(--status-danger)" />
                                <div>
                                    <h4 style={{ color: 'var(--status-danger)' }}>SUSPICIOUS</h4>
                                    <p className="tips-hint">Potential threats found.</p>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="analysis-body">
                        {result.reasons.length > 0 && (
                            <ul className="reasons-list">
                                {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
                            </ul>
                        )}
                        {result.status === 'safe' && (
                            <p className="safe-msg" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                Always verify the source manually even if no flags are raised.
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default UrlChecker;
