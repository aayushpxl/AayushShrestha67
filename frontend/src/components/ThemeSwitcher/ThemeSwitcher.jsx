import { useEffect, useRef, useState } from 'react';
import { COLOR_THEMES, getThemeMeta } from '../../config/themes';
import { useColorTheme } from '../../context/useColorTheme';
import './ThemeSwitcher.css';

/**
 * Multi-color theme switcher supporting navbar, mobile drawer, and footer layouts.
 */
export default function ThemeSwitcher({ variant = 'navbar', className = '' }) {
  const { colorTheme, setColorTheme, resetToDefaultTheme } = useColorTheme();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const popoverRootRef = useRef(null);

  const activeMeta = getThemeMeta(colorTheme);
  const isDefault = colorTheme === 'default';

  useEffect(() => {
    if (!isPopoverOpen) return undefined;

    const handlePointerDown = (e) => {
      if (popoverRootRef.current && !popoverRootRef.current.contains(e.target)) {
        setIsPopoverOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsPopoverOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPopoverOpen]);

  const handleSelect = (themeId) => {
    setColorTheme(themeId);
    setIsPopoverOpen(false);
  };

  if (variant === 'drawer') {
    return (
      <div className={`theme-drawer-section${className ? ` ${className}` : ''}`}>
        <div className="theme-drawer-head">
          <span className="theme-drawer-label">COLOR MODE</span>
          {!isDefault && (
            <button
              type="button"
              className="theme-reset-link"
              onClick={resetToDefaultTheme}
            >
              Reset Default
            </button>
          )}
        </div>

        <div className="theme-drawer-grid" role="group" aria-label="Choose color mode">
          {COLOR_THEMES.map((theme) => {
            const isActive = colorTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                className={`theme-chip-btn${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleSelect(theme.id)}
              >
                <span
                  className="theme-swatch-dot"
                  style={{ background: theme.swatchBg }}
                  aria-hidden="true"
                />
                <span>{theme.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`theme-footer-bar${className ? ` ${className}` : ''}`} role="region" aria-label="Website color switcher">
        <div className="theme-footer-meta">
          <span className="theme-footer-kicker">Color Mode</span>
          <span className="theme-footer-active-name">
            {activeMeta.name}
            {activeMeta.id === 'ember' ? ` · ${activeMeta.hex}` : ''}
          </span>
        </div>

        <div className="theme-footer-pills" role="group" aria-label="Color presets">
          {COLOR_THEMES.map((theme) => {
            const isActive = colorTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                className={`theme-chip-btn theme-chip-btn--footer${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                title={`${theme.name} (${theme.hex})`}
                onClick={() => handleSelect(theme.id)}
              >
                <span
                  className="theme-swatch-dot"
                  style={{ background: theme.swatchBg }}
                  aria-hidden="true"
                />
                <span>{theme.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Default: Compact navbar control (inline swatches on desktop + popover trigger on narrow screens)
  return (
    <div
      ref={popoverRootRef}
      className={`theme-nav-root${className ? ` ${className}` : ''}`}
    >
      <div className="theme-nav-pill" role="group" aria-label="Switch website color mode">
        {COLOR_THEMES.map((theme) => {
          const isActive = colorTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              className={`theme-nav-swatch${isActive ? ' is-active' : ''}`}
              aria-label={`Switch to ${theme.name} color mode (${theme.description})`}
              aria-pressed={isActive}
              data-tooltip={theme.id === 'ember' ? `${theme.name} · ${theme.hex}` : theme.name}
              onClick={() => handleSelect(theme.id)}
            >
              <span
                className="theme-nav-swatch-fill"
                style={{ background: theme.swatchBg }}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {!isDefault && (
          <button
            type="button"
            className="theme-nav-default-btn"
            onClick={resetToDefaultTheme}
            title="Switch back to Default color"
          >
            Default
          </button>
        )}
      </div>

      {/* Compact mobile trigger beside Download CV */}
      <button
        type="button"
        className="theme-mobile-trigger"
        aria-label={`Color mode: ${activeMeta.name}. Tap to switch colors.`}
        aria-expanded={isPopoverOpen}
        onClick={() => setIsPopoverOpen((prev) => !prev)}
      >
        <span
          className="theme-nav-swatch-fill"
          style={{ background: activeMeta.swatchBg }}
          aria-hidden="true"
        />
      </button>

      {isPopoverOpen && (
        <div className="theme-mobile-popover" role="dialog" aria-label="Select website color mode">
          <div className="theme-popover-head">
            <span>Color Mode</span>
            {!isDefault && (
              <button
                type="button"
                className="theme-reset-link"
                onClick={() => handleSelect('default')}
              >
                Default
              </button>
            )}
          </div>
          <div className="theme-popover-list">
            {COLOR_THEMES.map((theme) => {
              const isActive = colorTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  className={`theme-popover-item${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => handleSelect(theme.id)}
                >
                  <span className="theme-popover-item-left">
                    <span
                      className="theme-swatch-dot"
                      style={{ background: theme.swatchBg }}
                      aria-hidden="true"
                    />
                    <span className="theme-popover-item-text">
                      <strong>{theme.name}</strong>
                      <small>{theme.id === 'ember' ? theme.hex : theme.description}</small>
                    </span>
                  </span>
                  {isActive && <span className="theme-popover-check" aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
