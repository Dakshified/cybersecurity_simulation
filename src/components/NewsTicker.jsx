import React from 'react';
import { AlertCircle } from 'lucide-react';
import './NewsTicker.css';

const newsItems = [
    {
        text: "UP police bust int’l cyber fraud racket; 12 held across 7 states",
        url: "https://www.bbc.com/news/articles/cedxyvx74p4o"
    },
    {
        text: "Cyber fraud racket busted: Four arrested for duping people on KYC updates from Jharkhand and West Bengal",
        url: "https://indianexpress.com/article/cities/delhi/cyber-fraud-racket-four-arrested-duping-kyc-jharkhand-west-bengal-10492368/"
    },
    {
        text: "Airtel brings AI-powered OTP fraud detection feature in India",
        url: "https://www.deccanherald.com/technology/artificial-intelligence/airtel-brings-ai-powered-otp-fraud-detection-feature-in-india-3894450"
    }
];

const NewsTicker = () => {
    return (
        <div className="news-ticker-container">
            <div className="ticker-label">
                <AlertCircle size={16} />
                <span>CYBER ALERT</span>
            </div>
            <div className="ticker-wrapper">
                <div className="ticker-content">
                    {newsItems.map((item, index) => (
                        <span key={index} className="ticker-item">
                            <a href={item.url} target="_blank" rel="noopener noreferrer" className="ticker-link">
                                {item.text}
                            </a>
                            <span className="separator">•</span>
                        </span>
                    ))}
                    {/* Duplicate for seamless loop */}
                    {newsItems.map((item, index) => (
                        <span key={`dup-${index}`} className="ticker-item">
                            <a href={item.url} target="_blank" rel="noopener noreferrer" className="ticker-link">
                                {item.text}
                            </a>
                            <span className="separator">•</span>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewsTicker;
