
import React, { useState, useCallback, useEffect } from 'react';
import { LogEntry } from './types';
import { analyzeScreenshot } from './services/geminiService';
import FileUploader from './components/FileUploader';
import LogTable from './components/LogTable';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('deepagent_auth') === 'true';
  });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('deepagent_auth', isAuthenticated.toString());
  }, [isAuthenticated]);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLogs([]);
  };

  const handleUpload = useCallback(async (base64: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const results = await analyzeScreenshot(base64);
      if (results.length === 0) {
        setError("No log entries detected in image. Please ensure the screenshot is clear.");
      } else {
        setLogs(prev => {
          const existingTexts = new Set(prev.map(l => l.rawText));
          const newLogs = results.filter(l => !existingTexts.has(l.rawText));
          return [...newLogs, ...prev];
        });
      }
    } catch (err) {
      setError("Analysis failed. Please check your API key and image quality.");
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const clearLogs = () => {
    setLogs([]);
    setError(null);
  };

  if (!isAuthenticated) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="border-b border-[#333] bg-[#0d0d0d] px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white">D</div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">DEEPAGENT</h1>
              <p className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.2em]">Logistics Intelligence</p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            {logs.length > 0 && (
              <button 
                onClick={clearLogs}
                className="text-xs font-bold text-red-500 hover:text-red-400 transition-colors uppercase tracking-widest"
              >
                Clear Database
              </button>
            )}
            <button 
              onClick={handleLogout}
              className="text-[10px] bg-[#222] border border-[#333] hover:border-gray-500 px-3 py-1 rounded-full text-gray-400 transition-all uppercase tracking-widest font-bold"
            >
              Disconnect
            </button>
            <div className="px-3 py-1 bg-[#222] border border-[#333] rounded-full text-[10px] text-gray-400 hidden sm:block">
              V 1.0.4 PROXY-ALPHA
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Header Section */}
        <div className="mb-12 text-center animate-in fade-in slide-in-from-top-4 duration-1000">
          <h2 className="text-3xl font-bold text-white mb-4">Stockpile Intelligence Analysis</h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Upload screenshots of your Colonial or Warden storage logs. 
            DeepAgent will automatically parse nicknames, transaction quantities, and item types 
            using advanced neural OCR technology.
          </p>
        </div>

        {/* Upload Area */}
        <div className="mb-16">
          <FileUploader onUpload={handleUpload} isAnalyzing={isAnalyzing} />
          {error && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-900/50 rounded-lg text-red-400 text-sm text-center">
              {error}
            </div>
          )}
        </div>

        {/* Analytics Section */}
        {logs.length > 0 && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="w-2 h-6 bg-blue-500 rounded-full"></span>
                  Logistics Overview
                </h3>
                <span className="text-sm text-gray-500">{logs.length} Operations Indexed</span>
              </div>
              <Dashboard logs={logs} />
            </div>

            <div>
              <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
                <span className="w-2 h-6 bg-green-500 rounded-full"></span>
                Transaction Ledger
              </h3>
              <LogTable logs={logs} />
            </div>
          </div>
        )}

        {logs.length === 0 && !isAnalyzing && (
          <div className="mt-20 border-t border-[#222] pt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-40">
              <div className="p-6 bg-[#111] rounded-lg border border-[#222]">
                <div className="font-bold text-xs mb-2 uppercase tracking-widest text-blue-500">Feature 01</div>
                <h4 className="text-lg font-bold mb-2">Multi-Lang OCR</h4>
                <p className="text-sm text-gray-500">Supports Cyrillic and Latin alphabets seamlessly.</p>
              </div>
              <div className="p-6 bg-[#111] rounded-lg border border-[#222]">
                <div className="font-bold text-xs mb-2 uppercase tracking-widest text-green-500">Feature 02</div>
                <h4 className="text-lg font-bold mb-2">Wiki Mapping</h4>
                <p className="text-sm text-gray-500">Matches item names to foxhole.gg database.</p>
              </div>
              <div className="p-6 bg-[#111] rounded-lg border border-[#222]">
                <div className="font-bold text-xs mb-2 uppercase tracking-widest text-purple-500">Feature 03</div>
                <h4 className="text-lg font-bold mb-2">Reserve Tracking</h4>
                <p className="text-sm text-gray-500">Differentiates between public and private logistics.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[#222] py-8 text-center mt-20">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
          &copy; 2024 DEEPAGENT LOGISTICS // NEURAL ASSET MANAGEMENT
        </p>
      </footer>
    </div>
  );
};

export default App;
