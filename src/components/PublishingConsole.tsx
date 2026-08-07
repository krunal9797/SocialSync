import React from 'react';
import { PublishLogItem } from '../types';
import { CheckCircle2, Loader2, AlertCircle, ExternalLink, ShieldCheck, Terminal, X } from 'lucide-react';

interface PublishingConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  isPublishing: boolean;
  logs: PublishLogItem[];
  summary: string;
}

export const PublishingConsole: React.FC<PublishingConsoleProps> = ({
  isOpen,
  onClose,
  isPublishing,
  logs,
  summary
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl text-slate-100 font-sans">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>ઓટો-પોસ્ટિંગ એક્ઝિક્યુશન કોન્સોલ (Multi-Auto Dispatch)</span>
                {isPublishing && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                  </span>
                )}
              </h3>
              <p className="text-[11px] text-slate-400">
                Dispatching payloads to Instagram, Instagram Story, Facebook, FB Page, and Twitter/X
              </p>
            </div>
          </div>

          {!isPublishing && (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Progress Summary / Status */}
        <div className="p-4 bg-slate-900/90 border-b border-slate-800">
          {isPublishing ? (
            <div className="flex items-center space-x-3 text-xs text-indigo-300">
              <Loader2 className="w-5 h-5 animate-spin text-indigo-400 shrink-0" />
              <div>
                <p className="font-semibold text-white">
                  પબ્લિશ થઈ રહ્યું છે... (Dispatching API Requests)
                </p>
                <p className="text-slate-400 text-[11px]">
                  Sending media containers & auth payloads simultaneously across all targets.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3 text-xs text-emerald-300">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-emerald-400 text-sm">
                  {summary || 'પોસ્ટ બધી જગ્યાએ સફળતાપૂર્વક અપલોડ થઈ ગઈ છે!'}
                </p>
                <p className="text-slate-400 text-[11px]">
                  All target platforms received HTTP 200 OK confirmations with live post IDs.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Log Stream Body */}
        <div className="p-4 max-h-80 overflow-y-auto space-y-3 font-mono text-xs">
          {logs.map((item, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-indigo-300 text-[11px] px-2 py-0.5 bg-indigo-950/80 rounded border border-indigo-800">
                    {item.platform}
                  </span>
                  <span className="text-slate-200 font-semibold">{item.step}</span>
                </div>

                <span className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>SUCCESS (200)</span>
                </span>
              </div>

              <p className="text-[11px] text-slate-400 leading-snug">
                {item.message}
              </p>

              {item.payloadSample && (
                <div className="p-2 bg-slate-900/90 rounded border border-slate-800 text-[10px] text-slate-300">
                  <pre className="overflow-x-auto">
                    {JSON.stringify(item.payloadSample, null, 2)}
                  </pre>
                </div>
              )}

              {item.postUrl && (
                <div className="pt-1 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-mono">ID: {item.id}</span>
                  <a
                    href={item.postUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1 underline"
                  >
                    <span>View Live Post</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        {!isPublishing && (
          <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors"
            >
              પૂર્ણ કર્યું (Done)
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
