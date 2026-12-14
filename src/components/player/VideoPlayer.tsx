import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
} from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  autoPlay?: boolean;
}

function VideoPlayer({
  src,
  poster,
  title = 'Movie Recap',
  autoPlay = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setError(false);
    setLoading(true);
    setPlaying(false);
    setMuted(false);

    const video = videoRef.current;

    if (video) {
      video.load();
    }
  }, [src]);

  async function togglePlay() {
    const video = videoRef.current;

    if (!video || error) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
    }
  }

  function toggleMute() {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  }

  async function toggleFullscreen() {
    const video = videoRef.current;

    if (!video) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else {
        const mobileVideo = video as HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
        };

        mobileVideo.webkitEnterFullscreen?.();
      }
    } catch {
      // Fullscreen may not be supported by every browser.
    }
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
      <div className="relative aspect-video">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          playsInline
          preload="metadata"
          className="h-full w-full object-contain"
          onLoadStart={() => {
            setLoading(true);
            setError(false);
          }}
          onWaiting={() => setLoading(true)}
          onCanPlay={() => setLoading(false)}
          onPlay={() => {
            setPlaying(true);
            setError(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => {
            setError(true);
            setLoading(false);
            setPlaying(false);
          }}
          aria-label={title}
        />

        {loading && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-brand" />
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 px-5 text-center">
            <p className="mb-2 font-semibold text-white">
              Video could not be loaded
            </p>

            <p className="text-sm text-gray-400">
              Please check the video URL and try again.
            </p>
          </div>
        )}

        {!error && !loading && !playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center bg-black/20"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-xl transition hover:scale-110">
              <Play size={30} fill="currentColor" />
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <p className="min-w-0 truncate text-sm font-medium text-white">
          {title}
        </p>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            disabled={error}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="text-gray-300 transition hover:text-white disabled:opacity-40"
          >
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            className="text-gray-300 transition hover:text-white"
          >
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen"
            className="text-gray-300 transition hover:text-white"
          >
            <Maximize size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
