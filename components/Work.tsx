"use client";

import { useRef, useState, useCallback } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// ADD YOUR PROJECTS HERE
// ─────────────────────────────────────────────────────────────────────────────
// video:     .mp4 only — browsers don't support .mov (convert with HandBrake
//            or: ffmpeg -i input.mov -vcodec h264 -acodec aac output.mp4)
//            place files in /public/videos/
// thumbnail: place images in /public/thumbnails/
// roles:     one or more strings shown beneath the title
// ─────────────────────────────────────────────────────────────────────────────
const CDN = "https://pub-9d0f6ef6a78647e99092f318281bfc9d.r2.dev";

const projects = [
  {
    title: "Slayyyter - OLD TECHNOLOGY (Official Video)",
    roles: ["DP", "Editor"],
    video: `${CDN}/OLDTECH_FINAL_H264.mp4`,
    thumbnail: `${CDN}/thumbnails/OLDTECH_FINAL_H264.jpg`,
  },
  {
    title: "Slayyyter - DANCE... (TEA$ER)",
    roles: ["Editor", "Second Shooter"],
    video: `${CDN}/DANCE...TEA%24ER_HORIZONTAL.mp4`,
    thumbnail: `${CDN}/thumbnails/DANCE...TEA%24ER_HORIZONTAL.jpg`,
  },
];

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function VideoTile({ title, roles, video, thumbnail }: (typeof projects)[number]) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout>>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const showControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    hideTimeout.current = setTimeout(() => setControlsVisible(false), 2500);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      showControls();
    } else {
      v.pause();
      setControlsVisible(true);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - rect.left) / rect.width) * duration;
    showControls();
  };

  const handleEnded = () => {
    setPlaying(false);
    setCurrentTime(0);
    setControlsVisible(true);
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
  };

  return (
    <div>
      {/* Video container */}
      <div
        className="relative aspect-video overflow-hidden bg-[#111] cursor-pointer"
        onClick={togglePlay}
        onMouseMove={playing ? showControls : undefined}
      >
        {/* Thumbnail — hidden once playing */}
        {thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnail}
            alt={title}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${playing ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          />
        )}

        {/* Video */}
        <video
          ref={videoRef}
          src={video}
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
          onLoadedMetadata={() => setDuration(videoRef.current?.duration ?? 0)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={handleEnded}
        />

        {/* Play button — shown when paused */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${playing ? "opacity-0" : "opacity-100"}`}
        >
          <div className="w-14 h-14 rounded-full border border-white/30 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="white">
              <polygon points="5,2 16,9 5,16" />
            </svg>
          </div>
        </div>

        {/* Controls bar — shown when playing, fades on inactivity */}
        <div
          className={`absolute bottom-0 left-0 right-0 px-3 pt-6 pb-2.5 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 ${playing && controlsVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          {/* Scrubber */}
          <div
            ref={progressRef}
            className="w-full h-1 bg-white/20 rounded-full cursor-pointer mb-2.5 group/scrub"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-primary rounded-full relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary opacity-0 group-hover/scrub:opacity-100 translate-x-1/2" />
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            {/* Play / pause */}
            <button
              className="text-white/70 hover:text-white transition-colors"
              onClick={togglePlay}
            >
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <rect x="2" y="1" width="4" height="12" rx="1" />
                  <rect x="8" y="1" width="4" height="12" rx="1" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <polygon points="3,1 13,7 3,13" />
                </svg>
              )}
            </button>

            {/* Time */}
            <span className="text-white/50 text-[11px] font-mono tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="pt-3 pb-1">
        <p className="text-[15px] font-bold tracking-[-0.01em] leading-snug">{title}</p>
        <p className="text-[12px] text-muted-foreground tracking-[0.08em] uppercase mt-0.5">
          {roles.join(" · ")}
        </p>
      </div>
    </div>
  );
}

export function Work() {
  return (
    <main className="px-6 md:px-14 pt-16 pb-20">
      <header className="mb-24">
        <h1 className="text-[clamp(32px,5vw,64px)] font-bold tracking-[-0.03em] leading-none">
          Kaitlyn Muro
        </h1>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10">
        {projects.map((p) => (
          <VideoTile key={p.title} {...p} />
        ))}
      </div>
    </main>
  );
}
