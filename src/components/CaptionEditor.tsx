import React, { useState } from 'react';
import { PostDraft, TargetPlatform, PlatformInfo } from '../types';
import { HASHTAG_PRESETS } from '../data/platforms';
import { Sparkles, Hash, Twitter, MessageSquare, Plus, X, Languages, RefreshCw, Layers } from 'lucide-react';

interface CaptionEditorProps {
  draft: PostDraft;
  setDraft: React.Dispatch<React.SetStateAction<PostDraft>>;
  selectedPlatforms: TargetPlatform[];
  platformsInfo: PlatformInfo[];
}

export const CaptionEditor: React.FC<CaptionEditorProps> = ({
  draft,
  setDraft,
  selectedPlatforms,
  platformsInfo
}) => {
  const [topicInput, setTopicInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [newHashtag, setNewHashtag] = useState('');
  const [showTwitterOverride, setShowTwitterOverride] = useState(false);
  const [showStoryTextOverride, setShowStoryTextOverride] = useState(false);
  const [language, setLanguage] = useState<'mixed' | 'gujarati' | 'english'>('mixed');

  // Trigger Gemini API to generate caption and hashtags
  const handleGenerateAiCaption = async () => {
    if (!topicInput.trim() && !draft.caption.trim()) {
      alert('કૃપા કરીને ટોપિક અથવા પોસ્ટનો વિષય લખો (Please enter a topic or topic idea)');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicInput || draft.caption,
          language: language === 'gujarati' ? 'Pure Gujarati' : language === 'english' ? 'English' : 'Gujarati + English mix',
          tone: 'engaging, viral and friendly'
        })
      });

      const data = await response.json();
      if (response.ok) {
        setDraft((prev) => ({
          ...prev,
          caption: data.caption || prev.caption,
          twitterCaption: data.twitterCaption || prev.twitterCaption,
          storyText: data.storyText || prev.storyText,
          hashtags: Array.isArray(data.hashtags) ? Array.from(new Set([...prev.hashtags, ...data.hashtags])) : prev.hashtags
        }));
      } else {
        alert('AI generation notice: ' + (data.error || 'Failed to generate'));
      }
    } catch (err: any) {
      console.error('Error generating caption:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddHashtag = (tag: string) => {
    const formatted = tag.startsWith('#') ? tag : `#${tag}`;
    if (!draft.hashtags.includes(formatted)) {
      setDraft((prev) => ({ ...prev, hashtags: [...prev.hashtags, formatted] }));
    }
  };

  const handleRemoveHashtag = (tagToRemove: string) => {
    setDraft((prev) => ({
      ...prev,
      hashtags: prev.hashtags.filter((t) => t !== tagToRemove)
    }));
  };

  const handleCustomHashtagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHashtag.trim()) {
      handleAddHashtag(newHashtag.trim());
      setNewHashtag('');
    }
  };

  // Get max character count among selected platforms for warning
  const isTwitterSelected = selectedPlatforms.includes('twitter');
  const isStorySelected = selectedPlatforms.includes('instagram_story');

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
      
      {/* Title & AI Generation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div>
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <span>૩. કેપ્શન અને હેશટેગ્સ (Caption & Hashtags)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Write or auto-generate multi-platform post caption with trending Gujarati & global hashtags.
          </p>
        </div>

        {/* Gemini AI Generator Widget */}
        <div className="flex items-center space-x-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
          <input
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder="દા.ત. નવો પ્રોડક્ટ લોન્ચ / નવરાત્રી વિષય..."
            className="bg-transparent text-xs text-slate-200 placeholder-slate-400 px-2 py-1 outline-none w-44 sm:w-56"
          />
          <button
            type="button"
            onClick={handleGenerateAiCaption}
            disabled={isGenerating}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-200" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            )}
            <span>AI Auto-Write</span>
          </button>
        </div>
      </div>

      {/* Main Caption Textarea */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <label className="font-medium text-slate-300">
            Main Caption (Instagram + Facebook + FB Page)
          </label>
          <span className="font-mono text-[11px]">
            {draft.caption.length} chars
          </span>
        </div>

        <textarea
          rows={4}
          value={draft.caption}
          onChange={(e) => setDraft((prev) => ({ ...prev, caption: e.target.value }))}
          placeholder="અહીં તમારો કેપ્શન અને વિગતો લખો... (Write your main post caption here)..."
          className="w-full bg-slate-950/80 border border-slate-800 focus:border-indigo-500 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
        />
      </div>

      {/* Twitter Custom Caption Override (If Twitter selected or toggled) */}
      {isTwitterSelected && (
        <div className="bg-slate-950/70 border border-sky-900/50 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-sky-400 flex items-center gap-1.5">
              <Twitter className="w-3.5 h-3.5" />
              <span>Twitter / X Dedicated Caption (280 limit)</span>
            </span>
            <span className={`text-[11px] font-mono ${draft.twitterCaption.length > 280 ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
              {draft.twitterCaption.length} / 280
            </span>
          </div>
          <textarea
            rows={2}
            value={draft.twitterCaption || draft.caption.substring(0, 240)}
            onChange={(e) => setDraft((prev) => ({ ...prev, twitterCaption: e.target.value }))}
            placeholder="Twitter/X specific concise tweet text..."
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-sky-500 rounded-lg p-2.5 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500/50"
          />
        </div>
      )}

      {/* Instagram Story Text Sticker Overlay (If Story selected) */}
      {isStorySelected && (
        <div className="bg-slate-950/70 border border-rose-900/50 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Instagram Story Overlay Text Sticker</span>
            </span>
            <span className="text-[11px] text-slate-400 font-mono">Short punchy text</span>
          </div>
          <input
            type="text"
            value={draft.storyText}
            onChange={(e) => setDraft((prev) => ({ ...prev, storyText: e.target.value }))}
            placeholder="દા.ત. Swipe Up to Order! 🔥"
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-rose-500 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none"
          />
        </div>
      )}

      {/* Hashtag Section & Presets */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-indigo-400" />
            <span>ગુજરાતી અને ગ્લોબલ હેશટેગ્સ (Selected Hashtags: {draft.hashtags.length})</span>
          </label>

          <form onSubmit={handleCustomHashtagSubmit} className="flex items-center space-x-1.5">
            <input
              type="text"
              value={newHashtag}
              onChange={(e) => setNewHashtag(e.target.value)}
              placeholder="#AddHashtag"
              className="bg-slate-950 border border-slate-800 focus:border-indigo-500 text-xs px-2.5 py-1 rounded-lg text-slate-200 outline-none w-28"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-1 rounded-lg transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Selected Hashtags Active Pills */}
        <div className="flex flex-wrap gap-1.5 p-2.5 bg-slate-950/60 border border-slate-800 rounded-xl min-h-[44px]">
          {draft.hashtags.length === 0 ? (
            <span className="text-xs text-slate-400 italic self-center">
              No hashtags selected yet. Click any preset category below or use AI Auto-Write.
            </span>
          ) : (
            draft.hashtags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center space-x-1 px-2.5 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-medium"
              >
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveHashtag(tag)}
                  className="hover:text-rose-400 transition-colors ml-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>

        {/* Hashtag Categories Quick Add */}
        <div className="space-y-2">
          <span className="text-[11px] font-semibold text-slate-400">
            Quick Add Categories:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {HASHTAG_PRESETS.map((cat) => (
              <div key={cat.category} className="bg-slate-950/40 p-2 rounded-lg border border-slate-800/80">
                <span className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider block mb-1">
                  {cat.category}
                </span>
                <div className="flex flex-wrap gap-1">
                  {cat.tags.map((tag) => {
                    const isAdded = draft.hashtags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => (isAdded ? handleRemoveHashtag(tag) : handleAddHashtag(tag))}
                        className={`text-[10px] px-2 py-0.5 rounded transition-all ${
                          isAdded
                            ? 'bg-indigo-600 text-white font-semibold'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {tag} {isAdded ? '✓' : '+'}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
