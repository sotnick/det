
import React, { useState, useRef, useCallback } from 'react';
import { Layout } from './components/Layout';
import { SearchMode, ComponentResult, COMMON_PACKAGES } from './types';
import { identifyComponentByText, identifyComponentByImage } from './services/geminiService';
import { ResultDisplay } from './components/ResultDisplay';

const App: React.FC = () => {
  const [mode, setMode] = useState<SearchMode>(SearchMode.MANUAL);
  const [marking, setMarking] = useState('');
  const [pkg, setPkg] = useState('SOT-23');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ComponentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleManualSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!marking.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const data = await identifyComponentByText(marking, pkg);
      setResult(data);
    } catch (err) {
      setError('Failed to identify component. Please check your internet connection or try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      try {
        const data = await identifyComponentByImage(base64, marking);
        setResult(data);
      } catch (err) {
        setError('Failed to process image. Make sure the component is clear and well-lit.');
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearResult = () => {
    setResult(null);
    setError(null);
    setMarking('');
  };

  return (
    <Layout>
      <div className="p-4 flex gap-2">
        <button
          onClick={() => setMode(SearchMode.MANUAL)}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
            mode === SearchMode.MANUAL 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          Manual Code
        </button>
        <button
          onClick={() => setMode(SearchMode.IMAGE)}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
            mode === SearchMode.IMAGE 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          Visual ID
        </button>
      </div>

      {!result ? (
        <div className="px-4 space-y-6">
          {mode === SearchMode.MANUAL ? (
            <form onSubmit={handleManualSearch} className="space-y-4 bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Marking / Code</label>
                <input
                  type="text"
                  value={marking}
                  onChange={(e) => setMarking(e.target.value)}
                  placeholder="e.g. A7W, 1AM, 2N3904"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono text-lg"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Package Type</label>
                <select
                  value={pkg}
                  onChange={(e) => setPkg(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none appearance-none"
                >
                  {COMMON_PACKAGES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                  <option value="Other / Unknown">Other / Unknown</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isLoading || !marking}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-900/30 transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Searching Database...
                  </>
                ) : (
                  'Identify Component'
                )}
              </button>
            </form>
          ) : (
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 shadow-lg text-center space-y-6">
              <div className="p-8 border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center gap-4 bg-slate-900/30">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-blue-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Visual Search</h3>
                  <p className="text-sm text-slate-500">Take a photo of the component to identify it with AI</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageUpload}
                  ref={fileInputRef}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/30"
                >
                  Open Camera
                </button>
              </div>
              
              <div className="space-y-2 text-left">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Optional Code (if visible)</label>
                 <input
                  type="text"
                  value={marking}
                  onChange={(e) => setMarking(e.target.value)}
                  placeholder="e.g. A7W"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono text-lg"
                />
                <p className="text-[10px] text-slate-500 italic">Entering the visible code helps the AI be more accurate.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl text-red-500 text-sm flex gap-3 animate-in fade-in zoom-in-95 duration-200">
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {isLoading && mode === SearchMode.IMAGE && (
             <div className="flex flex-col items-center justify-center py-12 gap-4">
                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <div className="text-center">
                    <p className="font-bold text-lg">Analyzing Image...</p>
                    <p className="text-sm text-slate-500">Cross-referencing component databases</p>
                </div>
             </div>
          )}
        </div>
      ) : (
        <ResultDisplay result={result} onClear={clearResult} />
      )}

      {/* Quick Access Bottom Bar (Android feel) */}
      {!result && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-800/90 backdrop-blur-md border border-slate-700 p-2 rounded-2xl flex gap-1 shadow-2xl z-40">
            <button className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-700 transition-colors">
                History
            </button>
            <div className="w-px bg-slate-700 mx-1 self-stretch"></div>
            <button className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-700 transition-colors">
                Bookmarks
            </button>
            <div className="w-px bg-slate-700 mx-1 self-stretch"></div>
            <button className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:bg-slate-700 transition-colors">
                About
            </button>
        </div>
      )}
    </Layout>
  );
};

export default App;
