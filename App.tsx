import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import CampusAssistant from './views/CampusAssistant';
import SoftwareTutor from './views/SoftwareTutor';
import Settings from './views/Settings';
import UserProfile from './views/UserProfile';
import Chat from './views/Chat';
import { View, Theme } from './types';

function App() {
  const [currentView, setCurrentView] = useState<View>(View.CAMPUS);
  // Global state for the Floating Ball feature
  const [enableFloatBall, setEnableFloatBall] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  
  // Theme State
  const [theme, setTheme] = useState<Theme>('light');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkSystemTheme = () => {
      if (theme === 'system') {
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDark(systemDark);
      } else {
        setIsDark(theme === 'dark');
      }
    };

    checkSystemTheme();
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => checkSystemTheme();
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [theme]);

  const renderView = () => {
    switch (currentView) {
      case View.CAMPUS:
        return <CampusAssistant />;
      case View.TUTOR:
        return <SoftwareTutor />;
      case View.SETTINGS:
        return (
          <Settings 
            enableFloatBall={enableFloatBall} 
            setEnableFloatBall={setEnableFloatBall} 
            theme={theme}
            setTheme={setTheme}
          />
        );
      case View.USER:
        return <UserProfile />;
      case View.CHAT:
        return <Chat />;
      default:
        return <CampusAssistant />;
    }
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
        <Layout 
          currentView={currentView} 
          onNavigate={setCurrentView}
          isMinimized={isMinimized}
          setIsMinimized={setIsMinimized}
          enableFloatBall={enableFloatBall}
        >
          {renderView()}
        </Layout>
      </div>
    </div>
  );
}

export default App;