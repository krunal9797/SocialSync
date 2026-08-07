import { PlatformInfo } from '../types';

export const INITIAL_PLATFORMS: PlatformInfo[] = [
  {
    id: 'instagram_feed',
    name: 'Instagram Feed',
    category: 'Instagram',
    iconName: 'Instagram',
    charLimit: 2200,
    hashtagLimit: 30,
    aspectRatio: '1:1 Square / 4:5 Portrait',
    color: 'from-purple-600 via-pink-600 to-amber-500',
    handle: '@mybrand_official',
    isConnected: true,
    notes: 'Meta Graph API /v19.0/{ig-user-id}/media'
  },
  {
    id: 'instagram_story',
    name: 'Instagram Story',
    category: 'Instagram',
    iconName: 'Camera',
    charLimit: 120,
    hashtagLimit: 10,
    aspectRatio: '9:16 Full Vertical (1080x1920)',
    color: 'from-pink-500 to-rose-600',
    handle: '@mybrand_official',
    isConnected: true,
    notes: 'Meta Graph API media_type=STORIES (24hr expiry)'
  },
  {
    id: 'facebook_profile',
    name: 'Facebook Profile',
    category: 'Facebook',
    iconName: 'Facebook',
    charLimit: 63206,
    hashtagLimit: 10,
    aspectRatio: '1:1 or 16:9 Landscape',
    color: 'from-blue-600 to-blue-800',
    handle: 'Krunal Gamit',
    isConnected: true,
    notes: 'Meta Graph API /me/photos or /me/feed'
  },
  {
    id: 'facebook_page',
    name: 'Facebook Page',
    category: 'Facebook',
    iconName: 'Flag',
    charLimit: 63206,
    hashtagLimit: 10,
    aspectRatio: '1:1 or 16:9 Landscape',
    color: 'from-blue-500 to-indigo-700',
    handle: 'My Brand Official Page',
    isConnected: true,
    notes: 'Meta Graph API /{page-id}/photos with Page Token'
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    category: 'Twitter',
    iconName: 'Twitter',
    charLimit: 280,
    hashtagLimit: 4,
    aspectRatio: '16:9 Landscape',
    color: 'from-slate-900 to-black',
    handle: '@mybrand_x',
    isConnected: true,
    notes: 'Twitter API v2 POST /2/tweets'
  }
];

export const HASHTAG_PRESETS = [
  {
    category: 'Gujarati & Local',
    tags: ['#Gujarati', '#Ahmedabad', '#Surat', '#Vadodara', '#GujaratDiaries', '#Gujju', '#GujaratiQuotes']
  },
  {
    category: 'Trending & Viral',
    tags: ['#TrendingNow', '#ViralPost', '#ExplorePage', '#ContentCreator', '#InstaGood', '#PhotoOfTheDay']
  },
  {
    category: 'Business & Tech',
    tags: ['#Innovation', '#BusinessGrowth', '#Entrepreneurship', '#StartupLife', '#TechNews', '#Marketing101']
  },
  {
    category: 'Festivals & Life',
    tags: ['#FestivalVibes', '#Celebration', '#DailyMotivation', '#LifeStyle', '#MotivationGujarati']
  }
];

export const SAMPLE_MEDIA = [
  {
    id: 'media_1',
    title: 'Modern Workspace',
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    type: 'image' as const,
    aspect: '16:9'
  },
  {
    id: 'media_2',
    title: 'Festive Celebration',
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    type: 'image' as const,
    aspect: '1:1'
  },
  {
    id: 'media_3',
    title: 'Minimal Product Showcase',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    type: 'image' as const,
    aspect: '1:1'
  },
  {
    id: 'media_4',
    title: 'Vertical Story Gradient',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1080&h=1920&q=80',
    type: 'image' as const,
    aspect: '9:16'
  }
];
