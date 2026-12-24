'use client';

import { useEffect, useState } from 'react';

interface ParticipantGalleryProps {
  name: string;
  images: string[];
}

function getNextIndex(current: number | null, step: number, total: number) {
  if (current === null) return null;
  return (current + step + total) % total;
}

export function ParticipantGallery({ name, images }: ParticipantGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isViewerOpen = activeIndex !== null;

  const changePhoto = (step: number) => {
    setActiveIndex((current) => getNextIndex(current, step, images.length));
  };

  useEffect(() => {
    if (!isViewerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) => getNextIndex(current, 1, images.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) => getNextIndex(current, -1, images.length));
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [images.length, isViewerOpen]);

  if (images.length === 0) return null;

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-ink">Фото</h2>
        <span className="text-sm text-ink-muted">{images.length} фото · открываются на весь экран</span>
      </div>

      <button
        type="button"
        onClick={() => setActiveIndex(0)}
        aria-label={`Открыть фото 1 из ${images.length}`}
        className="block h-56 w-full overflow-hidden rounded-2xl bg-surface-light sm:h-80"
      >
        <img src={images[0]} alt={`${name} — фото 1`} className="h-full w-full object-cover" />
      </button>

      {images.length > 1 && (
        <div className="mt-2 grid grid-cols-3 gap-2 lg:grid-cols-4">
          {images.slice(1, 5).map((image, index) => {
            const imageIndex = index + 1;
            const isMobileMoreButton = imageIndex === 3 && images.length > 4;
            const isLaptopMoreButton = imageIndex === 4 && images.length > 5;
            const hasMorePhotos = isMobileMoreButton || isLaptopMoreButton;
            const hiddenPhotos = images.length - (isMobileMoreButton ? 4 : 5);

            return (
              <button
                key={`${image}-${imageIndex}`}
                type="button"
                onClick={() => setActiveIndex(imageIndex)}
                aria-label={
                  hasMorePhotos
                    ? `Открыть все фотографии, ещё ${hiddenPhotos}`
                    : `Открыть фото ${imageIndex + 1}`
                }
                className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-light ${
                  imageIndex === 4 ? 'hidden lg:block' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`${name} — фото ${imageIndex + 1}`}
                  className="h-full w-full object-cover"
                />
                {hasMorePhotos && (
                  <span
                    className={`absolute inset-0 items-center justify-center bg-ink/55 text-lg font-semibold text-white ${
                      isMobileMoreButton ? 'flex lg:hidden' : 'hidden lg:flex'
                    }`}
                  >
                    +{hiddenPhotos}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Фотографии компании ${name}`}
          className="fixed inset-0 z-[100] flex h-dvh flex-col bg-ink p-4 text-white sm:p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm">{activeIndex + 1} / {images.length}</span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Закрыть фотографии"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl hover:bg-white/20"
            >
              ×
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center gap-2 py-4 sm:gap-6">
            <button
              type="button"
              onClick={() => changePhoto(-1)}
              aria-label="Предыдущее фото"
              className="shrink-0 rounded-full bg-white/10 px-3 py-2 text-xl hover:bg-white/20"
            >
              ←
            </button>
            <div className="flex h-full min-w-0 flex-1 items-center justify-center">
              <img
                src={images[activeIndex]}
                alt={`${name} — фото ${activeIndex + 1}`}
                className="h-full w-full rounded-xl object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => changePhoto(1)}
              aria-label="Следующее фото"
              className="shrink-0 rounded-full bg-white/10 px-3 py-2 text-xl hover:bg-white/20"
            >
              →
            </button>
          </div>

          <div className="flex justify-center gap-2 overflow-x-auto pb-1">
            {images.map((image, index) => (
              <button
                key={`${image}-modal-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Показать фото ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 ${activeIndex === index ? 'border-orange' : 'border-transparent opacity-70'}`}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
