// ─── Content Creation Videos Configuration ───────────────────────────────────
// 1. Drop your .mp4, .mov, .webm, or .m4v videos into:
//    frontend/src/assets/content creation/
//    Every video placed in that folder automatically appears in this section.
// 2. Optional matching poster thumbnails (.jpg/.png/.webp) placed in:
//    frontend/src/assets/content-posters/
//    prevent blank black frames on initial load and avoid eager video downloads.
// 3. Update `handle` and `profileUrl` below with your Instagram account.

export const INSTAGRAM_PROFILE = {
  handle: 'aakhyan',
  inviteMessage: 'Videos & agency work on Instagram',
  profileUrl: 'https://www.instagram.com/aakhyan.x/',
};

export const AGENCY_PROFILE = {
  handle: 'aakhyancreatives',
  label: 'Agency',
  description: 'Client videos, ads & content marketing',
  profileUrl: 'https://www.instagram.com/aakhyancreatives/',
};

const uploadedVideoModules = import.meta.glob(
  '../assets/content creation/*.{mp4,webm,mov,m4v,MP4,WEBM,MOV,M4V}',
  { eager: true, import: 'default' }
);

const posterModules = import.meta.glob(
  '../assets/content-posters/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

function getStem(filePath) {
  const fileName = filePath.split('/').pop() || '';
  return fileName.replace(/\.[^.]+$/, '');
}

const posterByStem = new Map(
  Object.entries(posterModules).map(([path, url]) => [getStem(path).toLowerCase(), url])
);

function formatVideoTitle(filePath, index) {
  const stem = getStem(filePath);
  if (!stem) {
    return `Video ${String(index + 1).padStart(2, '0')}`;
  }

  const cleaned = stem
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([a-zA-Z])(\d)/g, '$1 $2')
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
  .map(([path, url], index) => {
    const stem = getStem(path);
    return {
      id: `video-${index + 1}-${path.split('/').pop()}`,
      number: String(index + 1).padStart(2, '0'),
      title: formatVideoTitle(path, index),
      url,
      poster: posterByStem.get(stem.toLowerCase()) || undefined,
    };
  });
