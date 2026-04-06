export type Video = {
  id: string;
  thumbnail: string;
  title: string;
  channel: string;
  views: string;
  uploadedAt: string;
  duration?: string;
  isLive?: boolean;
  channelAvatar: string;
};

export const videos: Video[] = [
  {
    id: "1",
    thumbnail: "https://picsum.photos/seed/v1/480/270",
    title:
      "Full DC Fullwave Conversion on Suzuki Tornado GS — Stator Rewind Guide",
    channel: "Dolanan Motor ID",
    views: "128K",
    uploadedAt: "3 days ago",
    duration: "12:34",
    isLive: false,
    channelAvatar: "https://picsum.photos/seed/a1/36/36",
  },
];
