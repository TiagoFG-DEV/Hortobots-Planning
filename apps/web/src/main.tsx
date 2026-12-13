import React from 'react'; import ReactDOM from 'react-dom/client'; import { BrowserRouter } from 'react-router-dom'; import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; import '@fontsource/open-sans/400.css'; import '@fontsource/open-sans/700.css'; import '@fontsource/barlow-condensed/700.css'; import '@fontsource/alegreya-sc/700.css'; import '@fontsource/caveat/600.css'; import './styles.css'; import './responsive.css'; import { App } from './App';
import './activity.css';
import './teamPortal.css';
import './portrait-mobile.css';
import { installOfflineFetch } from './offlineFetch';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';

installOfflineFetch();

if (Capacitor.isNativePlatform()) {
  CapApp.addListener('backButton', ({ canGoBack }) => {
    if (canGoBack || window.history.length > 1) {
      window.history.back();
    } else {
      CapApp.minimizeApp();
    }
  }).catch(() => {});
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
    navigator.storage?.persist?.().catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><div className="app-backdrop" aria-hidden="true"><span className="backdrop-layer backdrop-obr" /><span className="backdrop-layer backdrop-under" /><span className="backdrop-layer backdrop-calendar" /><span className="backdrop-layer backdrop-home" /></div><QueryClientProvider client={new QueryClient()}><BrowserRouter><App /></BrowserRouter></QueryClientProvider></React.StrictMode>);
