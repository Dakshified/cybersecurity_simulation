import React, { createContext, useContext, useState } from 'react';
import { translations } from '../data/Translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Default to English
    const [language, setLanguage] = useState('en');

    const t = (key, params = {}) => {
        let text = translations[language][key] || key;

        // Simple interpolation for variables like {name}
        Object.keys(params).forEach(param => {
            text = text.replace(`{${param}}`, params[param]);
        });

        return text;
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'hi' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
