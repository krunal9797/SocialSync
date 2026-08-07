import React from 'react';
import { PublishedPost } from '../types';
import { History, Calendar, Eye, Heart, Share2, ExternalLink, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface PostHistoryDashboardProps {
  posts: PublishedPost[];
}

export const PostHistoryDashboard: React.FC<PostHistoryDashboardProps> = ({ posts }) => {
  return (
    <div className="space-y-6">
      
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-sm flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <History className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
              Total Cross-Posts
            </span>
            <span className="text-xl font-bold text-white">
              {posts.length} Posts
            </span>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-sm flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
              Total Est. Reach
            </span>
            <span className="text-xl font-bold text-white">
              {posts.reduce((acc, p) => acc + p.totalReach, 0).toLocaleString()} Views
            </span>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-sm flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
              Avg. Engagement Rate
            </span>
            <span className="text-xl font-bold text-white">
              8.4%
            </span>
          </div>
        </div>
      </div>

      {/* Posts List / History Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-sm font-semibold text-white">
              પોસ્ટ લોગ્સ અને વિગત (Cross-Publishing Logs & Analytics)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Historical record of posts dispatched simultaneously across all platforms.
            </p>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs space-y-2">
            <p>અત્યાર સુધી કોઈ પબ્લિશ થયેલી પોસ્ટ નથી. (No published posts yet)</p>
            <p className="text-slate-400">
              Use the Composer tab to create and publish your first post across all 5 target channels!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800/90 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                <div className="flex items-start space-x-3.5">
                  <div className="w-16 h-16 rounded-xl bg-slate-900 overflow-hidden border border-slate-800 shrink-0">
                    <img
                      src={post.mediaUrl || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085'}
                      alt="Published media"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-slate-200 line-clamp-2 font-medium max-w-md">
                      {post.caption}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {post.platforms.map((p) => (
                        <span
                          key={p}
                          className="px-2 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[10px] font-semibold rounded"
                        >
                          {p.replace('_', ' ').toUpperCase()}
                        </span>
                      ))}
                    </div>

                    <p className="text-[10px] text-slate-400 font-mono">
                      Published on {new Date(post.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Right Analytics Badge */}
                <div className="flex items-center space-x-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-mono">Est. Reach</span>
                    <span className="text-xs font-bold text-emerald-400">
                      {post.totalReach.toLocaleString()} views
                    </span>
                  </div>

                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg flex items-center gap-1 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Dispatched</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
