import React, { useState } from 'react';
import { ApiCredentials } from '../types';
import { BookOpen, CheckCircle2, Copy, Key, ExternalLink, ShieldCheck, HelpCircle, Layers, ArrowRight, Sparkles, Terminal, Code2 } from 'lucide-react';

interface SetupGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  credentials: ApiCredentials;
  onSaveCredentials: (creds: ApiCredentials) => void;
}

export const SetupGuideModal: React.FC<SetupGuideModalProps> = ({
  isOpen,
  onClose,
  credentials,
  onSaveCredentials
}) => {
  const [activeTab, setActiveTab] = useState<'steps' | 'tokens' | 'payloads'>('steps');
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  
  const [formState, setFormState] = useState<ApiCredentials>(credentials);

  if (!isOpen) return null;

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(index);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCredentials(formState);
    alert('API Access Tokens and credentials updated successfully!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        
        {/* Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-amber-500 flex items-center justify-center text-white shadow-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>સ્ટેપ-બાય-સ્ટેપ ગાઇડ: ઓટો-પોસ્ટિંગ કેવી રીતે સેટ કરવું?</span>
              </h2>
              <p className="text-xs text-slate-400">
                Step-by-Step Meta Graph API & Twitter API Setup Guide + Live Token Tester
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold"
          >
            ✕ બંધ કરો (Close)
          </button>
        </div>

        {/* Modal Sub-Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 px-5 pt-2">
          <button
            onClick={() => setActiveTab('steps')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'steps'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>૧. સ્ટેપ-બાય-સ્ટેપ સેટઅપ (Step Guide)</span>
          </button>

          <button
            onClick={() => setActiveTab('tokens')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'tokens'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>૨. API Access Tokens ઉમેરો (Token Config)</span>
          </button>

          <button
            onClick={() => setActiveTab('payloads')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'payloads'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>૩. API Payloads Inspector</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs leading-relaxed">
          
          {activeTab === 'steps' && (
            <div className="space-y-6">
              
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 space-y-1">
                <p className="font-semibold text-sm text-indigo-300">
                  💡 એક જગ્યાએથી Instagram + Facebook + Twitter પર કઈ રીતે પોસ્ટ થાય?
                </p>
                <p className="text-xs text-indigo-200/90">
                  Meta (Facebook & Instagram) અને Twitter/X એમ બંને પ્લેટફોર્મ ડાયરેક્ટ API પ્રદાન કરે છે. નીચે દર્શાવેલા ૪ સ્ટેપ્સ મુજબ Meta Graph API અને Twitter v2 API કનેક્ટ કરીને તમે ઓટો-પોસ્ટિંગ સર્વર સાથે જોડી શકો છો.
                </p>
              </div>

              {/* STEP 1 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-xs">૧</span>
                  <span>Meta Developer Portal પર App બનાવો (Facebook Developer Setup)</span>
                </div>
                <p className="text-slate-300">
                  1. <a href="https://developers.facebook.com" target="_blank" rel="noreferrer" className="text-indigo-400 underline inline-flex items-center gap-1">developers.facebook.com <ExternalLink className="w-3 h-3" /></a> પર જાઓ અને તમારું Facebook એકાઉન્ટ લૉગિન કરો.
                  <br />
                  2. <strong>My Apps</strong> &gt; <strong>Create App</strong> પર ક્લિક કરો અને &quot;Business&quot; સિલેક્ટ કરો.
                  <br />
                  3. App ના Dashboard માંથી <strong>Instagram Graph API</strong> અને <strong>Facebook Page API</strong> પ્રોડક્ટ ઉમેરો.
                </p>
              </div>

              {/* STEP 2 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs">૨</span>
                  <span>Instagram Business/Professional Account ને Facebook Page સાથે જોડો</span>
                </div>
                <p className="text-slate-300">
                  - Instagram Graph API માટે તમારું Instagram Account એ <strong>Professional or Business Account</strong> હોવું ફરજિયાત છે અને તે તમારા Facebook Page સાથે લિંક હોવું જોઈએ.
                  <br />
                  - <strong>Instagram App Settings &gt; Account &gt; Switch to Professional Account</strong> &gt; Select Facebook Page.
                </p>
              </div>

              {/* STEP 3 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xs">૩</span>
                  <span>Access Token અને Permissions મેળવો (60-Day Long-Lived Token)</span>
                </div>
                <p className="text-slate-300">
                  - Graph API Explorer માં આ પર્મિશન્સ સિલેક્ટ કરો:
                  <span className="font-mono text-emerald-400 block my-1 bg-slate-900 p-2 rounded border border-slate-800">
                    instagram_basic, instagram_content_publish, pages_show_list, pages_read_engagement, pages_manage_posts
                  </span>
                  - ત્યાર બાદ short-lived token ને આ cURL કમાન્ડ વડે ૬૦ દિવસ ચાલે તેવા <strong>Long-lived Token</strong> માં કન્વર્ટ કરો:
                </p>

                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-amber-300 relative">
                  <code>
                    GET https://graph.facebook.com/v19.0/oauth/access_token?<br />
                    grant_type=fb_exchange_token&<br />
                    client_id=YOUR_APP_ID&<br />
                    client_secret=YOUR_APP_SECRET&<br />
                    fb_exchange_token=SHORT_LIVED_TOKEN
                  </code>
                  <button
                    onClick={() => handleCopyCode(`https://graph.facebook.com/v19.0/oauth/access_token?grant_type=fb_exchange_token&client_id=YOUR_APP_ID&client_secret=YOUR_APP_SECRET&fb_exchange_token=SHORT_LIVED_TOKEN`, 1)}
                    className="absolute top-2 right-2 p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded"
                  >
                    {copiedCodeIndex === 1 ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* STEP 4 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-sky-400 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-xs">૪</span>
                  <span>Twitter / X API v2 Bearer Token અને OAuth 2.0 સેટઅપ</span>
                </div>
                <p className="text-slate-300">
                  1. <a href="https://developer.x.com" target="_blank" rel="noreferrer" className="text-sky-400 underline inline-flex items-center gap-1">developer.x.com <ExternalLink className="w-3 h-3" /></a> પર ફ્રી Developer Account ખોલો.
                  <br />
                  2. App settings માં <strong>User authentication settings</strong> માં <strong>Read and Write</strong> પરમિશન આપીને Bearer Token અથવા OAuth2 Access Token કોપી કરો.
                </p>
              </div>

            </div>
          )}

          {activeTab === 'tokens' && (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200">
                <p className="font-semibold text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Interactive API Credential Config</span>
                </p>
                <p className="text-[11px] text-amber-200/80 mt-0.5">
                  You can enter your actual or test Graph API & Twitter tokens here to test live endpoints or use sandbox mode.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Meta Graph API Access Token (Facebook & Instagram)
                  </label>
                  <input
                    type="password"
                    value={formState.metaToken}
                    onChange={(e) => setFormState({ ...formState, metaToken: e.target.value })}
                    placeholder="EAAG... (Long-lived Graph Token)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 font-mono text-xs focus:border-indigo-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Facebook Page ID
                    </label>
                    <input
                      type="text"
                      value={formState.fbPageId}
                      onChange={(e) => setFormState({ ...formState, fbPageId: e.target.value })}
                      placeholder="109283746510293"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 font-mono text-xs focus:border-indigo-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">
                      Instagram Business User ID
                    </label>
                    <input
                      type="text"
                      value={formState.igUserId}
                      onChange={(e) => setFormState({ ...formState, igUserId: e.target.value })}
                      placeholder="17841409283746510"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 font-mono text-xs focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Twitter / X API v2 Bearer Token
                  </label>
                  <input
                    type="password"
                    value={formState.twitterBearerToken}
                    onChange={(e) => setFormState({ ...formState, twitterBearerToken: e.target.value })}
                    placeholder="AAAAAAAAAAAAAAAAAAAAA..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 font-mono text-xs focus:border-sky-500 outline-none"
                  />
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <input
                    type="checkbox"
                    id="sandboxToggle"
                    checked={formState.isSandboxMode}
                    onChange={(e) => setFormState({ ...formState, isSandboxMode: e.target.checked })}
                    className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor="sandboxToggle" className="text-slate-300 font-medium">
                    Enable High-Speed Dispatch Simulation Mode (Safe testing without burning live tokens)
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-500 shadow-md"
                >
                  Save API Configuration
                </button>
              </div>
            </form>
          )}

          {activeTab === 'payloads' && (
            <div className="space-y-4">
              <p className="text-slate-300">
                Here are the exact JSON payloads that our Express backend (`server.ts`) constructs and sends to Meta Graph API and Twitter API v2 endpoints during execution:
              </p>

              {/* Instagram Feed Endpoint Payload */}
              <div className="space-y-1">
                <span className="font-mono text-xs text-pink-400 font-semibold">
                  1. Instagram Feed API (POST /v19.0/{`{ig-user-id}`}/media)
                </span>
                <pre className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
{`// Step A: Create Media Container
POST https://graph.facebook.com/v19.0/17841400000/media
{
  "image_url": "https://yourcdn.com/image.jpg",
  "caption": "નવો સ્પેશિયલ લોન્ચ! #Gujarati #Viral",
  "access_token": "EAAG..."
}

// Step B: Publish Container
POST https://graph.facebook.com/v19.0/17841400000/media_publish
{
  "creation_id": "178923485720",
  "access_token": "EAAG..."
}`}
                </pre>
              </div>

              {/* Instagram Story Endpoint Payload */}
              <div className="space-y-1">
                <span className="font-mono text-xs text-rose-400 font-semibold">
                  2. Instagram Story API (POST /v19.0/{`{ig-user-id}`}/media?media_type=STORIES)
                </span>
                <pre className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono text-rose-300 overflow-x-auto">
{`POST https://graph.facebook.com/v19.0/17841400000/media
{
  "media_type": "STORIES",
  "image_url": "https://yourcdn.com/vertical-916.jpg",
  "access_token": "EAAG..."
}`}
                </pre>
              </div>

              {/* Twitter API v2 Payload */}
              <div className="space-y-1">
                <span className="font-mono text-xs text-sky-400 font-semibold">
                  3. Twitter / X API v2 (POST https://api.twitter.com/2/tweets)
                </span>
                <pre className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] font-mono text-sky-300 overflow-x-auto">
{`POST https://api.twitter.com/2/tweets
Headers: { "Authorization": "Bearer AAAAAA..." }
Body:
{
  "text": "Exciting updates coming up! #Gujarat #Tech"
}`}
                </pre>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
