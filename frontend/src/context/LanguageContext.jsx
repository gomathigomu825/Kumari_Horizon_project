import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ta' : 'en');
    };

    const value = {
        language,
        toggleLanguage,
        t: (key) => {
            // Very basic mock translation function for now.
            // In a real production app, we would use react-i18next and JSON files.
            const translations = {
                en: {
                    'nav.home': 'Home',
                    'nav.places': 'Places',
                    'nav.stays': 'Stays',
                    'nav.planner': 'Trip Planner',
                    'nav.emergency': 'Emergency',
                    'hero.title': 'Discover the Magic of Kanniyakumari',
                    'hero.subtitle': 'Where Three Seas Meet and History Comes Alive',
                },
                ta: {
                    'nav.home': 'முகப்பு',
                    'nav.places': 'இடங்கள்',
                    'nav.stays': 'தங்கும் இடங்கள்',
                    'nav.planner': 'பயண திட்டம்',
                    'nav.emergency': 'அவசரம்',
                    'hero.title': 'கன்னியாகுமரியின் மாயஜாலத்தை கண்டறியுங்கள்',
                    'hero.subtitle': 'மூன்று கடல்கள் சங்கமிக்கும் மற்றும் வரலாறு உயிர்ப்பிக்கும் இடம்',
                }
            };

            return translations[language]?.[key] || key;
        }
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};
