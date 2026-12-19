import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// The logo video is transparent. Safari (and every browser on iOS) only
// decodes alpha from HEVC; everything else from VP9 WebM. Chrome on macOS can
// play the HEVC file but drops its alpha, so the pick is by engine rather
// than by canPlayType. The opaque mp4 stays as a last-resort fallback.
const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
const isIOS =
  /iPhone|iPad|iPod/.test(ua) ||
  (/Macintosh/.test(ua) && typeof navigator !== "undefined" && navigator.maxTouchPoints > 1);
const isSafari = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|OPR|Android/.test(ua);
const useHevcLogo = isIOS || isSafari;

/** Seconds into the loop where the logo is fully drawn: the still frame for reduced motion and Low Power Mode. */
const RESTING_TIME = 6;

/**
 * The animated logo, painted frame by frame into a canvas.
 *
 * Safari decodes the HEVC file's transparency, but on some devices (the
 * iPhone Duo, for one) it drops it when it puts the <video> itself on screen,
 * leaving a white box. Drawn into a canvas, the frames keep their alpha
 * everywhere. The video plays hidden underneath and only feeds the canvas.
 *
 * With reduced motion, or when iOS blocks autoplay (Low Power Mode), the
 * canvas shows the finished logo as a still, and a tap tries to play again.
 */
const LogoAnimation = ({ className }: { className?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!video || !canvas || !context) return;

    const draw = () => {
      if (video.readyState < 2 || !video.videoWidth) return;
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
    };

    // Draw every new frame while it plays.
    let stopped = false;
    let frameHandle = 0;
    const usesFrameCallback = "requestVideoFrameCallback" in video;
    const onFrame = () => {
      if (stopped) return;
      draw();
      frameHandle = usesFrameCallback ? video.requestVideoFrameCallback(onFrame) : requestAnimationFrame(onFrame);
    };
    onFrame();

    // When it can't play, show the finished logo instead of an empty first frame.
    const showStill = () => {
      if (video.readyState < 1) return;
      if (video.paused && video.currentTime < RESTING_TIME / 2) video.currentTime = RESTING_TIME;
    };
    video.addEventListener("loadeddata", draw);
    video.addEventListener("seeked", draw);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    video.muted = true;
    video.setAttribute("muted", "");

    const tryPlay = () => {
      if (reducedMotion.matches) {
        video.pause();
        showStill();
        return;
      }
      video.play().catch(showStill);
    };
    video.addEventListener("loadedmetadata", tryPlay);
    tryPlay();

    const onInteract = () => tryPlay();
    const onVisible = () => {
      if (!document.hidden) tryPlay();
    };
    window.addEventListener("touchstart", onInteract, { passive: true });
    window.addEventListener("click", onInteract);
    document.addEventListener("visibilitychange", onVisible);
    reducedMotion.addEventListener("change", tryPlay);

    return () => {
      stopped = true;
      if (usesFrameCallback) video.cancelVideoFrameCallback(frameHandle);
      else cancelAnimationFrame(frameHandle);
      video.removeEventListener("loadeddata", draw);
      video.removeEventListener("seeked", draw);
      video.removeEventListener("loadedmetadata", tryPlay);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("click", onInteract);
      document.removeEventListener("visibilitychange", onVisible);
      reducedMotion.removeEventListener("change", tryPlay);
    };
  }, []);

  return (
    <div className={cn("relative", className)} aria-hidden>
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
      >
        {useHevcLogo ? (
          <source src="/logo-animation-hevc.mov" type='video/mp4; codecs="hvc1"' />
        ) : (
          <source src="/logo-animation.webm" type="video/webm" />
        )}
        <source src="/logo-animation.mp4" type="video/mp4" />
      </video>
      <canvas ref={canvasRef} className="logo-animation relative h-full w-full object-contain" />
    </div>
  );
};

export default LogoAnimation;
