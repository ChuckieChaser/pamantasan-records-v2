// --- IMPORT ---
import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

import { MainShowcase } from './components/showcases';
import { SecondaryButton } from './components/buttons';

// --- COMPONENT ---
const App = () => {
    // STATE
    const [isDarkModeEnabled, setIsDarkModeEnabled] = useState(false);

    // HANDLER
    const handleThemeToggle = () => {
        setIsDarkModeEnabled((previousState) => !previousState);
    };

    // EFFECT
    React.useEffect(() => {
        if (isDarkModeEnabled) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkModeEnabled]);

    // RENDER
    return (
        <div className="min-h-screen bg-background text-text transition-colors duration-300 ease-in-out">
            {/* APPLICATION HEADER */}
            <header className="sticky top-0 z-10 bg-surface/80 backdrop-blur-md border-b border-surface-border">
                <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-accent" />
                        <span className="font-bold text-base tracking-tight text-text">
                            Pamantasan Design System
                        </span>
                    </div>

                    <SecondaryButton
                        text={isDarkModeEnabled ? 'Light Mode' : 'Dark Mode'}
                        leadingIcon={isDarkModeEnabled ? <Sun /> : <Moon />}
                        onClick={handleThemeToggle}
                    />
                </div>
            </header>

            {/* MAIN CONTENT AREA */}
            <main className="py-6">
                <MainShowcase />
            </main>
        </div>
    );
};

// --- EXPORT ---
export default App;
