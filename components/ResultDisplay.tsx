
import React from 'react';
import { ComponentResult } from '../types';

interface ResultDisplayProps {
  result: ComponentResult;
  onClear: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onClear }) => {
  return (
    <div className="p-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
        <div className="bg-blue-600 p-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">{result.name}</h2>
              <span className="text-blue-100 text-sm font-medium px-2 py-0.5 bg-blue-500/50 rounded-full mt-1 inline-block">
                {result.type}
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs text-blue-200 uppercase tracking-wider font-semibold">Match Confidence</div>
              <div className="text-xl font-mono font-bold text-white">{(result.confidence * 100).toFixed(0)}%</div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
              <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Package</span>
              <span className="font-mono text-sm text-blue-400 font-medium">{result.package}</span>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
              <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">Marking</span>
              <span className="font-mono text-sm text-blue-400 font-medium">{result.marking}</span>
            </div>
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold block mb-2 uppercase tracking-wide">Pinout Information</span>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-700 font-mono text-sm space-y-2">
              {result.pinout.map((pin, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-slate-500 font-bold">{i + 1}.</span>
                  <span className="text-slate-300">{pin}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold block mb-2 uppercase tracking-wide">Functional Description</span>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/30 p-3 rounded-lg border border-slate-800">
              {result.description}
            </p>
          </div>

          {result.equivalents.length > 0 && (
            <div>
              <span className="text-xs text-slate-400 font-semibold block mb-2 uppercase tracking-wide">Equivalents / Substitutes</span>
              <div className="flex flex-wrap gap-2">
                {result.equivalents.map((eq, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-700 rounded-lg text-xs font-mono border border-slate-600 text-slate-200">
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={onClear}
            className="w-full py-3 bg-slate-700 hover:bg-slate-600 rounded-xl transition-colors font-semibold text-sm border border-slate-600 mt-4"
          >
            Start New Search
          </button>
        </div>
      </div>
    </div>
  );
};
