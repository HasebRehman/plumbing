"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ImageLightboxProps {
  src: string;
  title: string;
  onClose: () => void;
}

export default function ImageLightbox({ src, title, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      data-lenis-prevent
      className="image-lightbox m-auto max-h-[100dvh] max-w-none overflow-y-auto border-0 bg-transparent p-3 sm:p-6 text-slate-900 dark:text-slate-100 outline-none backdrop:bg-slate-950/85 backdrop:backdrop-blur-md"
    >
      <figure className="m-0 w-fit overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4 px-3 py-2">
          <span className="font-outfit text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Our workmanship</span>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close image"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-[#FF6B00] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-[#FF6B00]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {/* Natural dimensions keep the frame flush around portrait and landscape photos. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={title}
          className="mx-auto block h-auto w-auto max-h-[calc(100dvh-190px)] max-w-[min(1120px,calc(100vw-48px))] rounded-xl object-contain sm:max-w-[min(1120px,calc(100vw-80px))]"
        />
        <figcaption className="max-w-0 min-w-full px-4 py-3 font-outfit text-sm font-bold leading-relaxed">
          {title}
        </figcaption>
      </figure>
    </dialog>,
    document.body
  );
}
