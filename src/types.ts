export type TargetPlatform = 'instagram_feed' | 'instagram_story' | 'facebook_profile' | 'facebook_page' | 'twitter';

export interface PlatformInfo {
  id: TargetPlatform;
  name: string;
  category: string;
  iconName: string;
  charLimit: number;
  hashtagLimit: number;
  aspectRatio: string;
  color: string;
  handle: string;
  isConnected: boolean;
  notes: string;
}

export interface PostDraft {
  caption: string;
  twitterCaption: string;
  storyText: string;
  hashtags: string[];
  mediaUrl: string;
  mediaType: 'image' | 'video';
  scheduledAt?: string;
  location?: string;
}

export interface ApiCredentials {
  metaToken: string;
  fbPageId: string;
  igUserId: string;
  twitterBearerToken: string;
  isSandboxMode: boolean;
}

export interface PublishLogItem {
  platform: string;
  step: string;
  status: 'success' | 'pending' | 'error';
  message: string;
  payloadSample?: any;
  postUrl?: string;
  id?: string;
}

export interface PublishedPost {
  id: string;
  timestamp: string;
  caption: string;
  mediaUrl: string;
  platforms: TargetPlatform[];
  totalReach: number;
  engagement: number;
  logs: PublishLogItem[];
  scheduledAt?: string;
}
