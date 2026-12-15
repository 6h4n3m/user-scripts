interface YouTubeQualityData {
  quality?: string;
  qualityLabel?: string;
  formatId?: string;
  isPlayable?: boolean;
  paygatedQualityDetails?: {
    paygatedIndicatorText?: string;
  };
}

interface YouTubeVideoData {
  video_id?: string;
}

interface YouTubePlayer extends HTMLElement {
  getAvailableQualityData?: () => YouTubeQualityData[];
  setPlaybackQualityRange?: (minQuality: string, maxQuality: string, formatId?: string) => void;
  getVideoData?: () => YouTubeVideoData;
}

interface VikiQualityFloorAPI {
  minHeight: number;
  filterMpd: (text: string, url?: string) => string;
}

interface Window {
  __ytPreferredQualityInstalled?: boolean;
  __vikiQualityFloorInstalled?: boolean;
  __vikiQualityFloor?: VikiQualityFloorAPI;
}

interface XMLHttpRequest {
  __vikiQualityFloorUrl?: string;
}
