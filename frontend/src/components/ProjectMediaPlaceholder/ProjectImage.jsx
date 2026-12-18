import { useEffect, useRef, useState } from 'react';
import ProjectMediaPlaceholder from './ProjectMediaPlaceholder';

/**
 * Renders a project preview image with LoaderOne centered until the asset loads.
 */
export default function ProjectImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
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

  useEffect(() => {
    const img = imgRef.current;
    if (!src || !img || !img.complete) return undefined;

    let cancelled = false;
    const nextStatus = img.naturalWidth > 0 ? 'loaded' : 'error';
    Promise.resolve().then(() => {
      if (!cancelled) {
        setMediaStatus({ src, status: nextStatus });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [src]);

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
          onLoad={() => setMediaStatus({ src, status: 'loaded' })}
          onError={() => setMediaStatus({ src, status: 'error' })}
        />
      )}
    </>
  );
}
