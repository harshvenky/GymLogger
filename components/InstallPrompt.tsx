import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

export const InstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 z-50 animate-slide-up">
      <div className="bg-fin-card-dark border border-fin-orange/20 rounded-xl p-4 shadow-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-fin-orange/10 p-2 rounded-lg">
            <Download className="w-5 h-5 text-fin-orange" />
          </div>
          <div>
            <h3 className="font-medium text-white text-sm">Install App</h3>
            <p className="text-xs text-gray-400">Add to home screen for offline access</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <button 
                onClick={() => setIsVisible(false)}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
                <X className="w-4 h-4 text-gray-400" />
            </button>
            <button 
                onClick={handleInstallClick}
                className="bg-fin-orange text-black text-xs font-bold px-3 py-2 rounded-lg hover:bg-fin-orange/90 transition-colors"
            >
                Install
            </button>
        </div>
      </div>
    </div>
  );
};
