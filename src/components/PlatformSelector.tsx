import React from 'react';
import { TargetPlatform, PlatformInfo } from '../types';
import { Instagram, Camera, Facebook, Flag, Twitter, Check, ShieldCheck } from 'lucide-react';

interface PlatformSelectorProps {
  platforms: PlatformInfo[];
  selectedPlatforms: TargetPlatform[];
  onTogglePlatform: (id: TargetPlatform) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
}

export const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  platforms,
  selectedPlatforms,
  onTogglePlatform,
  onSelectAll,
  onDeselectAll
}) => {
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Instagram':
        return <Instagram className="w-5 h-5 text-pink-500" />;
      case 'Camera':
        return <Camera className="w-5 h-5 text-rose-500" />;
      case 'Facebook':
        return <Facebook className="w-5 h-5 text-blue-600" />;
      case 'Flag':
        return <Flag className="w-5 h-5 text-blue-500" />;
      case 'Twitter':
        return <Twitter className="w-5 h-5 text-sky-400" />;
      default:
        return <Instagram className="w-5 h-5 text-purple-500" />;
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span>૧. પ્લેટફોર્મ પસંદ કરો (Target Platforms)</span>
            <span className="text-xs font-normal text-slate-400">
              ({selectedPlatforms.length} selected)
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select where your caption, media, and hashtags will automatically post simultaneously.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={onSelectAll}
            className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            All On
          </button>
          <span className="text-slate-700">|</span>
          <button
            onClick={onDeselectAll}
            className="text-slate-400 hover:text-slate-300 font-medium transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {platforms.map((platform) => {
          const isSelected = selectedPlatforms.includes(platform.id);

          return (
            <div
              key={platform.id}
              onClick={() => onTogglePlatform(platform.id)}
              className={`relative cursor-pointer rounded-xl p-3.5 border transition-all duration-200 select-none ${
                isSelected
                  ? 'bg-slate-800/90 border-indigo-500/70 shadow-md ring-1 ring-indigo-500/30'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              {/* Top Row: Icon & Checkbox */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    {getIcon(platform.iconName)}
                  </div>
                  <div>
                    <h3 className={`text-xs font-semibold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                      {platform.name}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono">
                      {platform.handle}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-700 bg-slate-900'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              {/* Aspect Ratio & API Info Badge */}
              <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px]">
                <span className="text-slate-400 font-medium">
                  {platform.aspectRatio}
                </span>
                <span className="text-emerald-400/90 font-mono flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  API Ready
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
