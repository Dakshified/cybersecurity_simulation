import React, { useState } from 'react';
import { Play, Award, CheckCircle, ExternalLink } from 'lucide-react';
import './PhishingAwareness.css';

const videos = [
    {
        id: '5yfbcQw0hLY',
        title: 'Phishing Explained',
        desc: 'Understand the basics of phishing attacks and how they work.',
        duration: '5:21'
    },
    {
        id: 'b_DrAudSo38',
        title: 'Spotting Phishing Scams',
        desc: 'Learn to identify the subtle signs of a phishing attempt in emails.',
        duration: '4:15'
    },
    {
        id: 'BhGWnSeNXq0',
        title: 'Spear Phishing Tactics',
        desc: 'Deep dive into targeted attacks and how they differ from mass phishing.',
        duration: '6:30'
    },
    {
        id: 'SNltfDv4ZiY',
        title: 'Social Engineering',
        desc: 'How psychological manipulation is used to trick you into revealing info.',
        duration: '7:45'
    },
    {
        id: 'ilhGh9CEIwM',
        title: 'Email Security Best Practices',
        desc: 'Essential tips for securing your inbox and communicating safely.',
        duration: '5:50'
    },
    {
        id: 'GpngIucpMkw',
        title: 'Safe Browsing Habits',
        desc: 'Protect yourself while surfing the web and avoid malicious sites.',
        duration: '4:12'
    }
];

const PhishingAwareness = () => {
    const [activeVideo, setActiveVideo] = useState(null);

    return (
        <div className="phishing-awareness-container">
            <header className="awareness-header">
                <div className="header-content">
                    <h1>
                        <Award className="header-icon" />
                        Phishing Awareness Academy
                    </h1>
                    <p>Master the art of digital defense with our curated video series.</p>
                </div>
            </header>

            <div className="video-grid">
                {videos.map((video, index) => (
                    <div key={video.id} className="video-card">
                        <div className="video-thumbnail-wrapper" onClick={() => setActiveVideo(video.id)}>
                            <img
                                src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                                alt={video.title}
                                className="video-thumbnail"
                            />
                            <div className="play-overlay">
                                <Play size={48} fill="white" />
                            </div>
                            <span className="video-duration">{video.duration}</span>
                        </div>
                        <div className="video-info">
                            <h3>{video.title}</h3>
                            <p>{video.desc}</p>
                            <div className="card-actions">
                                <button className="watch-btn" onClick={() => setActiveVideo(video.id)}>
                                    Watch Now
                                </button>
                                <span className="module-number">Module {index + 1}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Video Modal */}
            {activeVideo && (
                <div className="video-modal-overlay" onClick={() => setActiveVideo(null)}>
                    <div className="video-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setActiveVideo(null)}>&times;</button>
                        <div className="video-responsive">
                            <iframe
                                width="560"
                                height="315"
                                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PhishingAwareness;
