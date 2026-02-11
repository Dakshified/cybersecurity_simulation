import React from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart2, AlertTriangle, Zap, DollarSign, Shield } from 'lucide-react';
import './ManipulationHeatmap.css';

const ManipulationHeatmap = () => {
    const { stats } = useAuth();

    // Calculate percentages
    const maxVal = Math.max(stats.totalAttempts || 1, 10); // Scale based on activity

    const getPercentage = (val) => Math.min((val / maxVal) * 100, 100);

    const traits = [
        { id: 'urgency', label: 'Urgency', val: stats.urgency, icon: <Zap />, color: '#ffcc00' },
        { id: 'fear', label: 'Fear / Panic', val: stats.fear, icon: <AlertTriangle />, color: '#ff003c' },
        { id: 'greed', label: 'Greed / Reward', val: stats.greed, icon: <DollarSign />, color: '#00ff9d' },
        { id: 'authority', label: 'Authority', val: stats.authority, icon: <Shield />, color: '#00ccff' }
    ];

    // Determine primary vulnerability
    const mostVulnerable = traits.reduce((prev, current) => (prev.val > current.val) ? prev : current);

    return (
        <div className="heatmap-container">
            <div className="heatmap-header">
                <h2><BarChart2 className="inline-icon" /> Psychology Profile</h2>
                <p>Analyzing your susceptibility to manipulation techniques.</p>
            </div>

            <div className="heatmap-grid">
                {traits.map(trait => (
                    <div key={trait.id} className="trait-card">
                        <div className="trait-icon" style={{ borderColor: trait.color, color: trait.color }}>
                            {trait.icon}
                        </div>
                        <div className="trait-info">
                            <h4>{trait.label}</h4>
                            <div className="progress-bar-bg">
                                <div
                                    className="progress-bar-fill"
                                    style={{
                                        width: `${getPercentage(trait.val)}%`,
                                        background: trait.color,
                                        boxShadow: `0 0 10px ${trait.color}`
                                    }}
                                ></div>
                            </div>
                            <span className="trait-stat">{trait.val} Failures</span>
                        </div>
                    </div>
                ))}
            </div>

            {stats.totalAttempts > 0 && (
                <div className="analysis-box">
                    <h3>⚠️ Primary Vulnerability: <span style={{ color: mostVulnerable.color }}>{mostVulnerable.label}</span></h3>
                    <p>
                        Attackers are most likely to target you using
                        <strong> {mostVulnerable.label.toLowerCase()}</strong> tactics.
                        Stay calm and double-check sources when you feel this emotion.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ManipulationHeatmap;
