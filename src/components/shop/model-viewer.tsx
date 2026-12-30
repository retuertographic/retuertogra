"use client";

import { createElement, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ModelViewerElement } from "@google/model-viewer";
import { Camera, Maximize, Minus, Plus, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ViewerCopy } from "@/shop/viewer-copy";
import { btn } from "./ui";

type Status = "idle" | "ready" | "error";

const round =
  "flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/**
 * Interactive 3D model with augmented reality (WebXR / Scene Viewer on Android,
 * Quick Look on iPhone). The library is only downloaded when the viewer is
 * about to enter the screen; until then the poster image is shown.
 */
export function ModelViewer({ src, poster, alt, qrSvg, copy }: { src: string; poster: string; alt: string; qrSvg: string; copy: ViewerCopy }) {
  const box = useRef<HTMLDivElement>(null);
  const viewer = useRef<ModelViewerElement>(null);
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [canAr, setCanAr] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [arFailed, setArFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Browsers without 3D graphics keep the photo.
        if (!document.createElement("canvas").getContext("webgl2")) return setStatus("error");
        import("@google/model-viewer").then(() => setActive(true)).catch(() => setStatus("error"));
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = viewer.current;
    if (!active || !el) return;
    const onLoad = () => {
      setStatus("ready");
      setCanAr(el.canActivateAR);
      setCanFullscreen(document.fullscreenEnabled === true);
    };
    const onError = () => setStatus("error");
    const onAr = (event: Event) => {
      if ((event as CustomEvent<{ status: string }>).detail.status === "failed") setArFailed(true);
    };
    el.addEventListener("load", onLoad);
    el.addEventListener("error", onError);
    el.addEventListener("ar-status", onAr);
    if (el.loaded) onLoad();
    return () => {
      el.removeEventListener("load", onLoad);
      el.removeEventListener("error", onError);
      el.removeEventListener("ar-status", onAr);
    };
  }, [active]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void box.current?.requestFullscreen();
  };

  const savePicture = async () => {
    const blob = await viewer.current?.toBlob({ mimeType: "image/png", idealAspect: false });
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "retuerto-3d.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const ready = status === "ready";

  return (
    <div>
      <div
        ref={box}
        className="relative aspect-[4/5] overflow-hidden rounded-[20px] border border-line bg-[radial-gradient(circle_at_50%_40%,#fff,#e3ebd6)] min-[640px]:aspect-[16/11]"
      >
        <Image
          src={poster}
          alt={ready ? "" : alt}
          fill
          sizes="(min-width: 1025px) 760px, 100vw"
          className={cn("object-cover transition-opacity duration-300", ready && "opacity-0")}
        />
        {active &&
          // eslint-disable-next-line react-hooks/refs -- the ref is only handed over, not read
          createElement("model-viewer", {
            ref: viewer,
            src,
            alt,
            ar: true,
            "ar-modes": "webxr scene-viewer quick-look",
            "ar-scale": "fixed",
            "camera-controls": true,
            "touch-action": "pan-y",
            "camera-orbit": "28deg 82deg 105%",
            "shadow-intensity": "1",
            "shadow-softness": "0.8",
            exposure: "1.05",
            "interaction-prompt": "none",
            style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: ready ? 1 : 0 },
            // Empty slot: hides the built-in AR button (ours is below the model).
          }, createElement("span", { slot: "ar-button", hidden: true }))}
        {ready && (
          <>
            <div className="absolute left-3 top-3 flex flex-col gap-2">
              <button type="button" className={round} aria-label={copy.zoomIn} title={copy.zoomIn} onClick={() => viewer.current?.zoom(2)}>
                <Plus className="size-5" aria-hidden="true" />
              </button>
              <button type="button" className={round} aria-label={copy.zoomOut} title={copy.zoomOut} onClick={() => viewer.current?.zoom(-2)}>
                <Minus className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="absolute right-3 top-3 flex flex-col gap-2">
              {canFullscreen && (
                <button type="button" className={round} aria-label={copy.fullscreen} title={copy.fullscreen} onClick={toggleFullscreen}>
                  <Maximize className="size-5" aria-hidden="true" />
                </button>
              )}
              <button type="button" className={round} aria-label={copy.picture} title={copy.picture} onClick={() => void savePicture()}>
                <Camera className="size-5" aria-hidden="true" />
              </button>
            </div>
            {canAr && (
              <div className="absolute inset-x-4 bottom-4 flex justify-center">
                <button type="button" className={btn.primary} onClick={() => void viewer.current?.activateAR()}>
                  <Smartphone className="size-[18px]" aria-hidden="true" />
                  {copy.ar}
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <p className="mt-3 font-figtree text-sm leading-[1.5] text-muted" aria-live="polite">
        {status === "error" ? copy.error : arFailed ? copy.arFailed : copy.hint}
      </p>
      {/* Small screens without AR: say so (the QR code would point to this same phone). */}
      {ready && !canAr && !arFailed && <p className="mt-2 font-figtree text-sm leading-[1.5] text-muted min-[1025px]:hidden">{copy.arFailed}</p>}
      {ready && !canAr && (
        <div className="mt-5 hidden items-center min-[1025px]:flex gap-5 rounded-[20px] bg-surface p-5">
          <div role="img" aria-label={copy.qrAlt} className="size-28 shrink-0 rounded-xl bg-white p-2 [&_svg]:size-full" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <div>
            <p className="font-poppins text-[17px] font-semibold text-ink">{copy.qrTitle}</p>
            <p className="mt-1 font-figtree text-[15px] leading-[1.5] text-muted">{copy.qrBody}</p>
          </div>
        </div>
      )}
    </div>
  );
}
