"use client";

import { useEffect, useRef } from "react";
import { images } from "@/config/images";

const retryDelay = 1500;

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    const video: HTMLVideoElement = videoElement;
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    let inView = true;
    let retryTimer: number | undefined;
    let hasReportedPlaybackError = false;
    let disposed = false;

    const canPlay = () =>
      !disposed &&
      inView &&
      document.visibilityState === "visible";

    function clearRetry() {
      if (retryTimer !== undefined) {
        window.clearTimeout(retryTimer);
        retryTimer = undefined;
      }
    }

    function removeGestureListeners() {
      window.removeEventListener("touchstart", handleUserInteraction);
      window.removeEventListener("scroll", handleUserInteraction);
    }

    function scheduleRetry() {
      if (retryTimer !== undefined || !canPlay()) return;
      retryTimer = window.setTimeout(() => {
        retryTimer = undefined;
        attemptPlayback();
      }, retryDelay);
    }

    function handleUserInteraction() {
      if (canPlay()) attemptPlayback();
    }

    function attemptPlayback() {
      if (!canPlay() || !video.paused) return;

      video.muted = true;
      void video.play().then(
        () => {
          if (disposed || video.paused) return;
          clearRetry();
          removeGestureListeners();
        },
        (error: unknown) => {
          if (!canPlay()) return;

          const expectedBlock =
            error instanceof DOMException &&
            (error.name === "NotAllowedError" || error.name === "AbortError");
          if (!expectedBlock && !hasReportedPlaybackError) {
            hasReportedPlaybackError = true;
            console.error("Hero video playback failed.", error);
          }
          scheduleRetry();
        },
      );
    }

    function handleMediaReady() {
      attemptPlayback();
    }

    function handlePlaying() {
      clearRetry();
      removeGestureListeners();
    }

    function restartPlayback() {
      video.currentTime = 0;
      attemptPlayback();
    }

    function handlePause() {
      if (!canPlay()) return;
      video.currentTime = 0;
      attemptPlayback();
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        attemptPlayback();
      } else {
        video.pause();
      }
    }

    function updateVideoSource() {
      const nextSource = mediaQuery.matches
        ? images.heroVideo.mobileMp4
        : images.heroVideo.desktopMp4;
      const nextSourceUrl = new URL(nextSource, document.baseURI).href;

      if (video.src !== nextSourceUrl) {
        video.src = nextSource;
        video.load();
      }

      attemptPlayback();
    }

    function handleMediaQueryChange() {
      updateVideoSource();
    }

    function handleIntersection(
      entries: IntersectionObserverEntry[],
    ) {
      const [entry] = entries;
      if (!entry) return;
      inView = entry.isIntersecting;
      if (inView) {
        attemptPlayback();
      } else {
        clearRetry();
        video.pause();
      }
    }

    video.defaultMuted = true;
    video.addEventListener("loadstart", handleMediaReady);
    video.addEventListener("loadeddata", handleMediaReady);
    video.addEventListener("canplay", handleMediaReady);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", restartPlayback);
    video.addEventListener("playing", handlePlaying);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    window.addEventListener("touchstart", handleUserInteraction, {
      passive: true,
    });
    window.addEventListener("scroll", handleUserInteraction, {
      passive: true,
    });

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(handleIntersection, { threshold: 0 })
        : undefined;
    observer?.observe(video.closest(".hero") ?? video);

    updateVideoSource();

    return () => {
      disposed = true;
      clearRetry();
      observer?.disconnect();
      video.removeEventListener("loadstart", handleMediaReady);
      video.removeEventListener("loadeddata", handleMediaReady);
      video.removeEventListener("canplay", handleMediaReady);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", restartPlayback);
      video.removeEventListener("playing", handlePlaying);
      removeGestureListeners();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <video
      aria-hidden="true"
      autoPlay
      className="hero-video"
      disablePictureInPicture
      loop
      muted
      playsInline
      preload="auto"
      ref={videoRef}
      tabIndex={-1}
    />
  );
}
