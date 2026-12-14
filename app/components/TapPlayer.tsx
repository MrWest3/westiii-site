"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** No video element or video request exists until someone presses play. */
export default function TapPlayer({
  src,
  poster,
  title,
  description,
  className = "",
}: {
  src: string;
  poster: string;
  title: string;
  description: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing || !videoRef.current) return;
    videoRef.current.focus({ preventScroll: true });
    videoRef.current.play().catch(() => {});
  }, [playing]);

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-2xl bg-[var(--ink)] shadow-xl ${className}`}
    >
      {playing ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          controls
          playsInline
          preload="none"
          tabIndex={0}
          aria-label={`${title}. ${description}`}
          className="absolute inset-0 h-full w-full object-cover focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--gold)]"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}. ${description}`}
          className="group absolute inset-0 flex h-full w-full items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--gold)]"
        >
          <Image
            src={poster}
            alt={description}
            fill
            sizes="(min-width: 1024px) 540px, 92vw"
            className="object-cover"
          />
          <span className="relative inline-flex min-h-12 items-center gap-3 rounded border border-white/25 bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white transition-[color,border-color,transform] duration-200 group-active:scale-[0.97] group-hover:border-[var(--gold)] group-hover:text-[var(--gold)]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="m5 2 9 6-9 6V2Z" />
            </svg>
            Play film
          </span>
        </button>
      )}
    </div>
  );
}
