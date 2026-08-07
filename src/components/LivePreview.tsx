import React, { useState } from 'react';
import { PostDraft, TargetPlatform, PlatformInfo } from '../types';
import { Instagram, Camera, Facebook, Flag, Twitter, Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Globe, Repeat, ThumbsUp, Sparkles, Eye } from 'lucide-react';

interface LivePreviewProps {
  draft: PostDraft;
  selectedPlatforms: TargetPlatform[];
  platformsInfo: PlatformInfo[];
}

export const LivePreview: React.FC<LivePreviewProps> = ({
  draft,
  selectedPlatforms,
  platformsInfo
}) => {
  const [activePreviewTab, setActivePreviewTab] = useState<TargetPlatform>(
    selectedPlatforms[0] || 'instagram_feed'
  );

  // Fallback media image
  const mediaSrc = draft.mediaUrl || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80';
  const fullCaptionWithHashtags = `${draft.caption}\n\n${draft.hashtags.join(' ')}`;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
      
      {/* Header & Platform Selector Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-indigo-400" />
            <span>લાઇવ રિયલ-ટાઇમ પ્રીવ્યુ (Live Multi-Platform Preview)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            See exactly how your post renders natively on each selected app before dispatching.
          </p>
        </div>

        {/* Preview Platform Switcher */}
        <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {platformsInfo.map((platform) => {
            const isTargeted = selectedPlatforms.includes(platform.id);
            const isActive = activePreviewTab === platform.id;

            return (
              <button
                key={platform.id}
                onClick={() => setActivePreviewTab(platform.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : isTargeted
                    ? 'text-slate-300 hover:bg-slate-800'
                    : 'text-slate-400 opacity-60 hover:opacity-100'
                }`}
              >
                <span>{platform.name}</span>
                {isTargeted && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Card Stage */}
      <div className="flex justify-center py-2">
        
        {/* 1. INSTAGRAM FEED PREVIEW */}
        {activePreviewTab === 'instagram_feed' && (
          <div className="w-full max-w-md bg-black text-white rounded-2xl border border-slate-800 overflow-hidden shadow-2xl font-sans">
            {/* Header */}
            <div className="p-3 flex items-center justify-between border-b border-slate-900">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs font-bold text-white">
                    MB
                  </div>
                </div>
                <div>
                  <span className="text-xs font-semibold block leading-tight">mybrand_official</span>
                  <span className="text-[10px] text-slate-400 leading-tight">Sponsored / Post</span>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-slate-400" />
            </div>

            {/* Media Area */}
            <div className="relative bg-slate-950 aspect-square flex items-center justify-center overflow-hidden">
              {draft.mediaType === 'video' ? (
                <video src={mediaSrc} controls className="w-full h-full object-cover" />
              ) : (
                <img src={mediaSrc} alt="IG Feed preview" className="w-full h-full object-cover" />
              )}
            </div>

            {/* Action Bar */}
            <div className="p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Heart className="w-6 h-6 text-slate-200 hover:text-rose-500 cursor-pointer" />
                  <MessageCircle className="w-6 h-6 text-slate-200" />
                  <Share2 className="w-6 h-6 text-slate-200" />
                </div>
                <Bookmark className="w-6 h-6 text-slate-200" />
              </div>

              <p className="text-xs font-semibold">1,482 likes</p>

              {/* Caption */}
              <div className="text-xs space-y-1">
                <p className="whitespace-pre-wrap leading-relaxed">
                  <span className="font-semibold mr-1.5">mybrand_official</span>
                  {draft.caption || 'Write your caption above...'}
                </p>
                {draft.hashtags.length > 0 && (
                  <p className="text-indigo-400 font-medium">
                    {draft.hashtags.join(' ')}
                  </p>
                )}
              </div>

              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                2 MINUTES AGO
              </p>
            </div>
          </div>
        )}

        {/* 2. INSTAGRAM STORY PREVIEW (9:16 Vertical Phone Mockup) */}
        {activePreviewTab === 'instagram_story' && (
          <div className="relative w-full max-w-xs h-[520px] rounded-[36px] bg-slate-950 border-4 border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between text-white p-3 font-sans">
            {/* Story Background */}
            <img
              src={mediaSrc}
              alt="Story Background"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.9]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>

            {/* Top Bar (Progress + Header) */}
            <div className="relative z-10 space-y-2 pt-1">
              <div className="h-1 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-white w-2/3 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-pink-500 p-0.5">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-[10px] font-bold">
                      IG
                    </div>
                  </div>
                  <span className="font-semibold text-white drop-shadow">mybrand_official</span>
                  <span className="text-[10px] text-white/80">1m</span>
                </div>
                <MoreHorizontal className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Middle Overlay Text Sticker */}
            <div className="relative z-10 my-auto text-center px-4">
              {draft.storyText ? (
                <div className="inline-block bg-white text-black font-extrabold text-sm px-4 py-2 rounded-xl shadow-2xl tracking-wide uppercase">
                  {draft.storyText}
                </div>
              ) : (
                <div className="inline-block bg-black/60 backdrop-blur-md text-white font-semibold text-xs px-3 py-1.5 rounded-lg border border-white/20">
                  Story Overlay Preview
                </div>
              )}
            </div>

            {/* Bottom Interactive Sticker & Message Input */}
            <div className="relative z-10 space-y-2 pb-2">
              <div className="flex items-center justify-center">
                <span className="bg-indigo-600/90 text-white text-[11px] font-semibold px-3 py-1 rounded-full backdrop-blur-md flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  <span>Swipe Up / Link Sticker</span>
                </span>
              </div>
              <div className="flex items-center space-x-2 bg-black/50 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-xs text-white/70">
                <span className="flex-1">Send message...</span>
                <Heart className="w-4 h-4 text-white" />
                <Share2 className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        )}

        {/* 3. FACEBOOK PROFILE PREVIEW */}
        {activePreviewTab === 'facebook_profile' && (
          <div className="w-full max-w-md bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 p-4 shadow-2xl font-sans space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
                  KG
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Krunal Gamit</h4>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1">
                    Just now · <Globe className="w-3 h-3" />
                  </p>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-slate-400" />
            </div>

            {/* Post Text */}
            <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
              {draft.caption || 'Write your caption...'}
            </p>

            {draft.hashtags.length > 0 && (
              <p className="text-xs text-blue-400 font-medium">
                {draft.hashtags.join(' ')}
              </p>
            )}

            {/* Media */}
            <div className="rounded-xl overflow-hidden bg-black max-h-64 flex items-center justify-center">
              <img src={mediaSrc} alt="FB Post preview" className="w-full h-full object-cover" />
            </div>

            {/* Reactions Bar */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
              <button className="flex items-center space-x-1.5 hover:text-blue-400">
                <ThumbsUp className="w-4 h-4" />
                <span>Like</span>
              </button>
              <button className="flex items-center space-x-1.5 hover:text-slate-200">
                <MessageCircle className="w-4 h-4" />
                <span>Comment</span>
              </button>
              <button className="flex items-center space-x-1.5 hover:text-slate-200">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        )}

        {/* 4. FACEBOOK PAGE PREVIEW */}
        {activePreviewTab === 'facebook_page' && (
          <div className="w-full max-w-md bg-slate-900 text-slate-100 rounded-2xl border border-blue-900/40 p-4 shadow-2xl font-sans space-y-3">
            {/* Page Header Badge */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                  <Flag className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="text-xs font-bold text-white">My Brand Official Page</h4>
                    <span className="w-3.5 h-3.5 rounded-full bg-blue-500 text-white text-[9px] flex items-center justify-center font-bold">✓</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Business Page · Public</p>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-slate-400" />
            </div>

            <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
              {draft.caption || 'Write your Facebook Page post caption...'}
            </p>

            {draft.hashtags.length > 0 && (
              <p className="text-xs text-blue-400 font-medium">
                {draft.hashtags.join(' ')}
              </p>
            )}

            <div className="rounded-xl overflow-hidden bg-black max-h-64 flex items-center justify-center">
              <img src={mediaSrc} alt="FB Page Preview" className="w-full h-full object-cover" />
            </div>

            {/* Business Call to Action Button Bar */}
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-white block">Special Official Update</span>
                <span className="text-[10px] text-slate-400">mybrandofficial.com</span>
              </div>
              <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg shadow-sm">
                Learn More
              </button>
            </div>
          </div>
        )}

        {/* 5. TWITTER / X PREVIEW */}
        {activePreviewTab === 'twitter' && (
          <div className="w-full max-w-md bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 p-4 shadow-2xl font-sans space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-white text-xs border border-slate-700">
                  X
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs font-bold text-white">My Brand X</span>
                    <span className="text-[10px] text-sky-400">✓</span>
                    <span className="text-[11px] text-slate-500">@mybrand_x · 1m</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Twitter API v2 User Context</span>
                </div>
              </div>
              <Twitter className="w-4 h-4 text-sky-400" />
            </div>

            {/* Tweet Text */}
            <p className="text-xs text-slate-100 whitespace-pre-wrap leading-relaxed">
              {draft.twitterCaption || draft.caption.substring(0, 240) || 'Tweet caption preview...'}
            </p>

            {draft.hashtags.length > 0 && (
              <p className="text-xs text-sky-400 font-medium">
                {draft.hashtags.slice(0, 4).join(' ')}
              </p>
            )}

            {/* Media */}
            <div className="rounded-2xl overflow-hidden border border-slate-800 max-h-56 bg-black">
              <img src={mediaSrc} alt="Tweet media" className="w-full h-full object-cover" />
            </div>

            {/* Tweet Action Icons */}
            <div className="flex items-center justify-between text-slate-400 text-xs pt-1 px-2">
              <span className="flex items-center space-x-1 hover:text-sky-400 cursor-pointer">
                <MessageCircle className="w-4 h-4" />
                <span>24</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-emerald-400 cursor-pointer">
                <Repeat className="w-4 h-4" />
                <span>182</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-rose-500 cursor-pointer">
                <Heart className="w-4 h-4" />
                <span>940</span>
              </span>
              <span className="flex items-center space-x-1 hover:text-sky-400 cursor-pointer">
                <Share2 className="w-4 h-4" />
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
