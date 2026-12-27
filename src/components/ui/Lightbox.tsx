'use client';

import { Children, useEffect, useRef, useState } from 'react';

export function Lightbox({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [thumb, highRes, caption] = Children.toArray(children);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className="cursor-zoom-in">
        {thumb}
      </button>
      {isOpen && (
        <dialog
          ref={dialogRef}
          onClick={() => setIsOpen(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          className="m-0 border-none bg-transparent p-0 backdrop:bg-canvas/50 backdrop:backdrop-blur-sm open:flex open:h-screen open:max-h-full open:w-screen open:max-w-full open:items-center open:justify-center"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 cursor-pointer rounded-full bg-accent-secondary p-2 text-white transition-colors duration-200 hover:bg-accent-primary hover:text-white"
            aria-label="Close lightbox"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <title>Close lightbox icon.</title>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button type="button" onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl">
            <div className="max-h-[85vh] overflow-hidden border border-text-main">{highRes}</div>
            {caption}
          </button>
        </dialog>
      )}
    </>
  );
}
