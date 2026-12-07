import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface ImageLightboxProps {
  src: string | null;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function ImageLightbox({ src, alt, caption, onClose }: ImageLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!src) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || alt}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-fur-ink/92 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full game-card rounded-xl p-3 sm:p-4 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-4 px-1">
          <span className="font-title text-title-md text-on-surface truncate">
            {caption || alt}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="btn-canopy-glow inline-flex items-center justify-center w-11 h-11 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-moss/45 bg-fur-ink">
          <ResilientImage
            src={src}
            alt={alt}
            fallbackLabel={caption || alt}
            className="w-full max-h-[75vh] object-contain mx-auto block"
          />
        </div>
      </div>
    </div>
  );
}
