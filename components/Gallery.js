'use client';

import { useState } from 'react';

export default function Gallery({ images, title }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  function next() {
    setIndex((i) => (i + 1) % images.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }

  return (
    <>
      <div className="relative">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-72 object-cover rounded-2xl mb-2 cursor-pointer"
          onClick={() => {
            setIndex(0);
            setOpen(true);
          }}
        />
        <button
          onClick={() => {
            setIndex(0);
            setOpen(true);
          }}
          className="absolute bottom-5 left-5 bg-surface2/90 backdrop-blur text-xs px-4 py-2 rounded-full flex items-center gap-2"
        >
          ▦ معرض الصور ({images.length})
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4">
          <button onClick={() => setOpen(false)} className="absolute top-6 left-6 text-white text-2xl">
            ✕
          </button>
          {images.length > 1 && (
            <button onClick={prev} className="absolute right-6 text-white text-3xl">
              ‹
            </button>
          )}
          <img src={images[index]} className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg" alt="" />
          {images.length > 1 && (
            <button onClick={next} className="absolute left-6 text-white text-3xl">
              ›
            </button>
          )}
          <p className="absolute bottom-6 text-white/70 text-xs">
            {index + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
