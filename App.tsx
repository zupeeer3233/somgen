
import React, { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import ImageGeneratorPage from './components/ImageGenerator';
import VideoGeneratorPage from './components/VideoGenerator';
import { ApiKeyContext } from './contexts/ApiKeyContext';
import Tabs from './components/Tabs';

type Tab = 'image' | 'video';

const App: React.FC = () => {
    const [apiKey, setApiKey] = useState<string | null>(() => localStorage.getItem('gemini-api-key'));
    const [activeTab, setActiveTab] = useState<Tab>('image');

    const handleSetApiKey = useCallback((key: string) => {
        setApiKey(key);
        localStorage.setItem('gemini-api-key', key);
    }, []);

    const contextValue = useMemo(() => ({ apiKey, setApiKey: handleSetApiKey }), [apiKey, handleSetApiKey]);

    return (
        <ApiKeyContext.Provider value={contextValue}>
            <div className="min-h-screen bg-white dark:bg-dark-background text-foreground dark:text-dark-foreground font-sans">
                <Header />
                <main className="container mx-auto p-4 md:p-8">
                    <Tabs
                        activeTab={activeTab}
                        onTabChange={(tabId) => setActiveTab(tabId as Tab)}
                        tabs={[
                            { id: 'image', label: 'Image Generator' },
                            { id: 'video', label: 'Video Generator' },
                        ]}
                    />

                    <div className="mt-6">
                        {activeTab === 'image' && <ImageGeneratorPage />}
                        {activeTab === 'video' && <VideoGeneratorPage />}
                    </div>
                </main>
            </div>
        </ApiKeyContext.Provider>
    );
};

export default App;
