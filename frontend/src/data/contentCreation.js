// ─── Content Creation Videos Configuration ───────────────────────────────────
// 1. Drop your .mp4, .mov, .webm, or .m4v videos into:
//    frontend/src/assets/content creation/
//    Every video placed in that folder automatically appears in this section.
// 2. Update `handle` and `profileUrl` below with your Instagram account.

export const INSTAGRAM_PROFILE = {
  handle: '@aayush.creates',
  profileUrl: 'https://www.instagram.com/',
};

const uploadedVideoModules = import.meta.glob(
  '../assets/content creation/*.{mp4,webm,mov,m4v,MP4,WEBM,MOV,M4V}',
  { eager: true, import: 'default' }
);

function formatVideoTitle(filePath, index) {
  const fileName = filePath.split('/').pop() || `Video ${index + 1}`;
  const withoutExt = fileName.replace(/\.[^.]+$/, '');
  const cleaned = withoutExt
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) {
    return `Video ${String(index + 1).padStart(2, '0')}`;
  }

  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export const CONTENT_CREATION_VIDEOS = Object.entries(uploadedVideoModules)
  .sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  )
  .map(([path, url], index) => ({
    id: `video-${index + 1}-${path.split('/').pop()}`,
    number: String(index + 1).padStart(2, '0'),
    title: formatVideoTitle(path, index),
    url,
  }));
