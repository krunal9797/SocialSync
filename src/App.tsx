/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TargetPlatform, PostDraft, ApiCredentials, PublishedPost, PublishLogItem } from './types';
import { INITIAL_PLATFORMS, SAMPLE_MEDIA } from './data/platforms';
import { Header } from './components/Header';
import { PlatformSelector } from './components/PlatformSelector';
import { MediaUploader } from './components/MediaUploader';
import { CaptionEditor } from './components/CaptionEditor';
import { LivePreview } from './components/LivePreview';
import { SetupGuideModal } from './components/SetupGuideModal';
import { PublishingConsole } from './components/PublishingConsole';
import { PostHistoryDashboard } from './components/PostHistoryDashboard';
import { Send, Calendar, Sparkles, CheckCircle2, ShieldCheck, RefreshCw, Key, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'composer' | 'history' | 'guide'>('composer');
  
  // Selected Target Platforms (Default to all 5)
  const [selectedPlatforms, setSelectedPlatforms] = useState<TargetPlatform[]>([
    'instagram_feed',
    'instagram_story',
    'facebook_profile',
    'facebook_page',
    'twitter'
  ]);

  // Post Draft State
  const [draft, setDraft] = useState<PostDraft>({
    caption: 'અમારી નવી પ્રોડક્ટ/સર્વિસ લોન્ચ થઈ ગઈ છે! 🚀 બધી વિગતો અને ઓફર્સ માટે પ્રોફાઇલ લિંક ચેક કરો. #Gujarati #Gujarat #Viral #Business #Trending',
    twitterCaption: 'અમારી નવી વિગતવાર લોન્ચ અપડેટ! 🚀 Check profile link for offers! #Gujarat #Business',
    storyText: 'SWIPE UP / CHECK LINK 🚀',
    hashtags: ['#Gujarati', '#Ahmedabad', '#Surat', '#TrendingNow', '#ViralPost', '#GujaratDiaries'],
    mediaUrl: SAMPLE_MEDIA[0].url,
    mediaType: 'image',
    scheduledAt: ''
  });

  // API Credentials Config
  const [credentials, setCredentials] = useState<ApiCredentials>({
    metaToken: '',
    fbPageId: '109283746510293',
    igUserId: '17841409283746510',
    twitterBearerToken: '',
    isSandboxMode: true
  });

  // Modals state
  const [isSetupGuideOpen, setIsSetupGuideOpen] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishLogs, setPublishLogs] = useState<PublishLogItem[]>([]);
  const [publishSummary, setPublishSummary] = useState('');

  // History state
  const [publishedPosts, setPublishedPosts] = useState<PublishedPost[]>([
    {
      id: 'post_init_1',
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
      caption: 'નવરાત્રી અને તહેવારો માટે સ્પેશિયલ ઓફર શરૂ થઈ ગઈ છે! 🎉 #Navratri #Gujarat',
      mediaUrl: SAMPLE_MEDIA[1].url,
      platforms: ['instagram_feed', 'instagram_story', 'facebook_profile', 'facebook_page', 'twitter'],
      totalReach: 4820,
      engagement: 412,
      logs: []
    }
  ]);

  // Handle Platform Toggle
  const handleTogglePlatform = (id: TargetPlatform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSelectAllPlatforms = () => {
    setSelectedPlatforms(INITIAL_PLATFORMS.map((p) => p.id));
  };

  const handleDeselectAllPlatforms = () => {
    setSelectedPlatforms([]);
  };

  // Trigger Multi-Platform Publish Action
  const handlePublishNow = async () => {
    if (selectedPlatforms.length === 0) {
      alert('કૃપા કરીને ઓછામાં ઓછું એક પ્લેટફોર્મ સિલેક્ટ કરો (Please select at least one platform)');
      return;
    }

    if (!draft.caption.trim()) {
      alert('કેપ્શન લખવું ફરજિયાત છે (Please enter a caption)');
      return;
    }

    setIsPublishing(true);
    setIsConsoleOpen(true);
    setPublishLogs([]);
    setPublishSummary('Initiating API dispatch sequence...');

    try {
      const response = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postData: draft,
          selectedPlatforms,
          apiKeys: credentials
        })
      });

      const data = await response.json();

      if (response.ok) {
        setPublishLogs(data.logs || []);
        setPublishSummary(data.summary || 'Post successfully published across all selected platforms!');

        // Add to history
        const newPost: PublishedPost = {
          id: data.postId || 'post_' + Date.now(),
          timestamp: data.timestamp || new Date().toISOString(),
          caption: draft.caption,
          mediaUrl: draft.mediaUrl,
          platforms: [...selectedPlatforms],
          totalReach: Math.floor(Math.random() * 3000) + 1200,
          engagement: Math.floor(Math.random() * 300) + 90,
          logs: data.logs || []
        };

        setPublishedPosts((prev) => [newPost, ...prev]);
      } else {
        alert('Dispatch error: ' + (data.error || 'Failed to dispatch post'));
      }
    } catch (err: any) {
      console.error('Publishing failed:', err);
      alert('Network or server error while publishing');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSetupGuide={() => setIsSetupGuideOpen(true)}
        onOpenTokenSettings={() => setIsSetupGuideOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* TAB 1: COMPOSER & PUBLISHER */}
        {activeTab === 'composer' && (
          <div className="space-y-6">
            
            {/* Banner info */}
            <div className="bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-white text-sm sm:text-base">
                    એક સાથે Instagram, FB Profile, FB Page, Twitter અને IG Story પર ઓટો-પોસ્ટ કરો
                  </span>
                  <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold border border-indigo-500/30 rounded-full">
                    Meta Graph API v19.0 + Twitter v2
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Select your platforms below, write or generate AI Gujarati caption & hashtags, preview in real-time, and dispatch!
                </p>
              </div>

              <button
                onClick={() => setIsSetupGuideOpen(true)}
                className="inline-flex items-center space-x-2 px-3.5 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold rounded-xl border border-amber-500/30 transition-all shrink-0"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>કેવી રીતે થાય? સેટઅપ ગાઇડ જુઓ</span>
              </button>
            </div>

            {/* Platform Selector Grid */}
            <PlatformSelector
              platforms={INITIAL_PLATFORMS}
              selectedPlatforms={selectedPlatforms}
              onTogglePlatform={handleTogglePlatform}
              onSelectAll={handleSelectAllPlatforms}
              onDeselectAll={handleDeselectAllPlatforms}
            />

            {/* Media Uploader & Caption Editor Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MediaUploader
                mediaUrl={draft.mediaUrl}
                mediaType={draft.mediaType}
                onMediaChange={(url, type) => setDraft((prev) => ({ ...prev, mediaUrl: url, mediaType: type }))}
              />

              <CaptionEditor
                draft={draft}
                setDraft={setDraft}
                selectedPlatforms={selectedPlatforms}
                platformsInfo={INITIAL_PLATFORMS}
              />
            </div>

            {/* Live Preview */}
            <LivePreview
              draft={draft}
              selectedPlatforms={selectedPlatforms}
              platformsInfo={INITIAL_PLATFORMS}
            />

            {/* Bottom Publishing Action Bar */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl sticky bottom-4 z-20 backdrop-blur-md">
              <div className="flex items-center space-x-3 text-xs text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                  {selectedPlatforms.length}
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {selectedPlatforms.length} પ્લેટફોર્મ્સ સિલેક્ટ કરેલા છે
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Instagram Feed + IG Story + FB Profile + FB Page + Twitter/X
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={handlePublishNow}
                  disabled={selectedPlatforms.length === 0 || isPublishing}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>હવે બધી જગ્યાએ પબ્લિશ કરો (Publish All Now)</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: POST HISTORY LOGS */}
        {activeTab === 'history' && (
          <PostHistoryDashboard posts={publishedPosts} />
        )}

        {/* TAB 3: STEP-BY-STEP GUIDE */}
        {activeTab === 'guide' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-2">
              સ્ટેપ-બાય-સ્ટેપ ટેકનિકલ ગાઇડ અને આર્કિટેક્ચર
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Full step-by-step documentation on how Instagram, Facebook, and Twitter multi-publishing APIs work.
            </p>

            <button
              onClick={() => setIsSetupGuideOpen(true)}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md"
            >
              ઓપન સ્ટેપ-બાય-સ્ટેપ સેટઅપ વિઝાર્ડ (Open Interactive Setup Wizard)
            </button>
          </div>
        )}

      </main>

      {/* Setup & API Guide Modal */}
      <SetupGuideModal
        isOpen={isSetupGuideOpen}
        onClose={() => setIsSetupGuideOpen(false)}
        credentials={credentials}
        onSaveCredentials={(updated) => {
          setCredentials(updated);
          setIsSetupGuideOpen(false);
        }}
      />

      {/* Live Publishing Console Modal */}
      <PublishingConsole
        isOpen={isConsoleOpen}
        onClose={() => setIsConsoleOpen(false)}
        isPublishing={isPublishing}
        logs={publishLogs}
        summary={publishSummary}
      />

    </div>
  );
}
