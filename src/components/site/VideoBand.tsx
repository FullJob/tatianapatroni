import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const YT_ID = "wGr9Tf1nJqc";

type YouTubePlayer = {
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
  unloadModule?: (module: string) => void;
  setOption?: (module: string, option: string, value: unknown) => void;
};

type YouTubeEvent = {
  target: YouTubePlayer;
  data?: number;
};

type YouTubeNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      host: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady: (event: YouTubeEvent) => void;
        onStateChange: (event: YouTubeEvent) => void;
      };
    },
  ) => YouTubePlayer;
};

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function VideoBand() {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadApi = () =>
      new Promise<void>((resolve) => {
        if (window.YT && window.YT.Player) return resolve();
        const existing = document.getElementById("yt-iframe-api");
        if (!existing) {
          const s = document.createElement("script");
          s.id = "yt-iframe-api";
          s.src = "https://www.youtube.com/iframe_api";
          document.body.appendChild(s);
        }
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          prev?.();
          resolve();
        };
      });

    loadApi().then(() => {
      if (cancelled || !containerRef.current) return;
      const YT = window.YT;
      if (!YT) return;

      playerRef.current = new YT.Player(containerRef.current, {
        videoId: YT_ID,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: YT_ID,
          controls: 0,
          showinfo: 0,
          modestbranding: 1,
          rel: 0,
          iv_load_policy: 3,
          playsinline: 1,
          disablekb: 1,
          fs: 0,
          cc_load_policy: 0,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            disableCaptions(e.target);
            e.target.playVideo();
            setReady(true);
          },
          onStateChange: (e) => {
            disableCaptions(e.target);
            if (e.data === 1) setPlaying(true);
            if (e.data === 2 || e.data === 0) setPlaying(false);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy?.();
      } catch (error) {
        if (import.meta.env.DEV) console.debug("YouTube player cleanup failed", error);
      }
    };
  }, []);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) p.pauseVideo();
    else p.playVideo();
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) {
      p.unMute();
      p.setVolume(80);
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  };

  return (
    <section
      aria-label="Vídeo institucional Dra. Tatiana Patruni"
      className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden bg-ink"
    >
      <div className="relative w-full aspect-video">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] pointer-events-none">
          <div ref={containerRef} className="w-full h-full" />
        </div>
        <div className="absolute inset-0 z-10" aria-hidden="true" />

        {ready && (
          <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
              className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 flex items-center justify-center transition-colors border border-white/15"
            >
              {playing ? (
                <Pause className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Play className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Ativar som" : "Silenciar"}
              className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white/90 flex items-center justify-center transition-colors border border-white/15"
            >
              {muted ? (
                <VolumeX className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Volume2 className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function disableCaptions(player: YouTubePlayer) {
  try {
    player.unloadModule?.("captions");
    player.unloadModule?.("cc");
    player.setOption?.("captions", "track", {});
    player.setOption?.("cc", "track", {});
  } catch (error) {
    if (import.meta.env.DEV) console.debug("YouTube captions cleanup failed", error);
  }
}
