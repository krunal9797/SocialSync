import React, { useRef } from 'react';
import { SAMPLE_MEDIA } from '../data/platforms';
import { Image, Upload, Film, CheckCircle2, Ratio, Sparkles } from 'lucide-react';

interface MediaUploaderProps {
  mediaUrl: string;
  mediaType: 'image' | 'video';
  onMediaChange: (url: string, type: 'image' | 'video') => void;
}

export const MediaUploader: React.FC<MediaUploaderProps> = ({
  mediaUrl,
  mediaType,
  onMediaChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const isVideo = file.type.startsWith('video/');
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onMediaChange(event.target.result as string, isVideo ? 'video' : 'image');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <span>૨. મીડિયા અપલોડ (Attach Photo/Video)</span>
        </h2>
        <span className="text-[11px] text-slate-400 font-mono">
          Supports JPG, PNG, MP4 (Feed + Story 9:16)
        </span>
      </div>

      {/* Main Dropzone / Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        
        {/* Upload Box or Active Image Preview */}
        <div className="md:col-span-2 relative min-h-[220px] rounded-xl border-2 border-dashed border-slate-700 hover:border-indigo-500/70 bg-slate-950/80 overflow-hidden flex flex-col items-center justify-center text-center p-4 transition-all group">
          {mediaUrl ? (
            <div className="relative w-full h-full min-h-[200px] flex items-center justify-center">
              {mediaType === 'video' ? (
                <video
                  src={mediaUrl}
                  controls
                  className="max-h-56 rounded-lg object-contain shadow-md"
                />
              ) : (
                <img
                  src={mediaUrl}
                  alt="Post preview"
                  className="max-h-56 rounded-lg object-contain shadow-md"
                />
              )}
              <div className="absolute top-2 right-2 flex items-center gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-slate-900/90 hover:bg-slate-800 text-white text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 shadow-md backdrop-blur-md flex items-center gap-1.5 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Change File</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 py-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-200">
                  Drag and drop photo/video, or click to browse
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  1:1 for Feed | 9:16 vertical for Instagram Story
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors shadow-sm"
              >
                <Image className="w-3.5 h-3.5" />
                <span>Select File from Computer</span>
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        {/* Stock Samples Quick Picker */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Sample Templates</span>
              </span>
              <span className="text-[10px] text-slate-400">Click to use</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {SAMPLE_MEDIA.map((item) => {
                const isActive = mediaUrl === item.url;
                return (
                  <div
                    key={item.id}
                    onClick={() => onMediaChange(item.url, item.type)}
                    className={`relative cursor-pointer rounded-lg overflow-hidden border transition-all h-20 group ${
                      isActive
                        ? 'border-indigo-500 ring-2 ring-indigo-500/40'
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-1.5">
                      <span className="text-[9px] font-medium text-slate-200 line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                    {isActive && (
                      <div className="absolute top-1 right-1 bg-indigo-600 text-white rounded-full p-0.5">
                        <CheckCircle2 className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <Ratio className="w-3 h-3 text-slate-400" />
              Aspect Auto-Fit
            </span>
            <span className="font-mono text-indigo-400">HD Ready</span>
          </div>
        </div>

      </div>
    </div>
  );
};
