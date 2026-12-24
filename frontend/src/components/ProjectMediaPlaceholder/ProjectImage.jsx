import { useLayoutEffect, useRef, useState } from 'react';
import ProjectMediaPlaceholder from './ProjectMediaPlaceholder';

/**
 * Renders a project preview image cleanly without getting stuck on cached loads.
 */
export default function ProjectImage({
  src,
  alt,
  className = '',
  loading = 'eager',
  decoding = 'async',
  fetchPriority,
  compact = false,
  noticeText = "Still loading — preview is taking longer than expected.",
  noticeDelayMs = 4500,
}) {
  const imgRef = useRef(null);
  const [mediaStatus, setMediaStatus] = useState({ src: '', status: 'idle' });

  const effectiveStatus = !src
    ? 'empty'
    : mediaStatus.src === src
      ? mediaStatus.status
      : 'loading';

  // Synchronously resolve cached / already-decoded images before paint
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!src || !img) return undefined;

    if (img.complete) {
      const nextStatus = img.naturalWidth > 0 ? 'loaded' : 'error';
      if (mediaStatus.src !== src || mediaStatus.status !== nextStatus) {
        setMediaStatus({ src, status: nextStatus });
      }
    }
    return undefined;
  }, [src, mediaStatus.src, mediaStatus.status]);

  if (!src) {
    return <ProjectMediaPlaceholder compact={compact} />;
  }

  return (
    <>
      {effectiveStatus === 'loading' && (
        <div className="project-image-loader-overlay">
          <ProjectMediaPlaceholder
            compact={compact}
            noticeText={noticeText}
            noticeDelayMs={noticeDelayMs}
          />
        </div>
      )}

      {effectiveStatus === 'error' ? (
        <ProjectMediaPlaceholder
          compact={compact}
          showLoader={false}
          noticeDelayMs={0}
          noticeText="Preview unavailable — could not load image."
        />
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={`${className} project-image-fade${effectiveStatus === 'loaded' ? ' is-loaded' : ''}`}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          onLoad={() => setMediaStatus({ src, status: 'loaded' })}
          onError={() => setMediaStatus({ src, status: 'error' })}
        />
      )}
    </>
  );
}
