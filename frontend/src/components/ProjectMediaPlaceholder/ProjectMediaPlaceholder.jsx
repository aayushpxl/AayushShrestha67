import { useEffect, useState } from 'react';
import { LoaderOne } from '@/components/ui/loader';
import './ProjectMediaPlaceholder.css';

const DEFAULT_NOTICE_DELAY_MS = 3500;

/**
 * Centered LoaderOne placeholder for projects without preview images or still loading.
 * Displays a subtle notice underneath after a short delay.
 */
export default function ProjectMediaPlaceholder({
  compact = false,
  noticeText = "Looks like this isn't loading — preview isn't available yet.",
  noticeDelayMs = DEFAULT_NOTICE_DELAY_MS,
  showLoader = true,
  className = '',
}) {
  const [delayedVisible, setDelayedVisible] = useState(false);

  useEffect(() => {
    if (noticeDelayMs <= 0) return undefined;

    const timer = window.setTimeout(() => {
      setDelayedVisible(true);
    }, noticeDelayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [noticeDelayMs]);

  const showNotice = noticeDelayMs <= 0 || delayedVisible;

  return (
    <div
      className={`project-media-placeholder${compact ? ' project-media-placeholder--compact' : ''}${className ? ` ${className}` : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading project preview"
    >
      {showLoader && <LoaderOne className={compact ? 'scale-90' : undefined} />}
      <p className={`project-media-placeholder-notice${showNotice ? ' is-visible' : ''}`}>
        {noticeText}
      </p>
    </div>
  );
}
