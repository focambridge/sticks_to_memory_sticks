// The figure area: a WebGL twist morph between figures, or a cross-fade when WebGL is not
// available or the viewer prefers reduced motion.
import { useEffect, useRef, useState } from "react";
import type { Effect } from "../content/screens";
import { MorphRenderer } from "../morph/MorphRenderer";
import { MORPH_MS, progressAt } from "../morph/transition";
import { prefersReducedMotion } from "./motion";
import { CROSSFADE_MS } from "./timing";
import "./presentation.css";

export interface Move {
  id: number;
  from: number;
  to: number;
  dir: 1 | -1;
  effect: Effect;
}

interface Props {
  images: string[];
  alts: string[];
  current: number;
  move: Move | null;
  onMoveEnd: () => void;
}

type Mode = "pending" | "webgl" | "fade";

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${url}`));
    image.src = url;
  });
}

export function ImageStage({ images, alts, current, move, onMoveEnd }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<MorphRenderer | null>(null);
  const animatingRef = useRef(false);
  const currentRef = useRef(current);
  currentRef.current = current;
  const endRef = useRef(onMoveEnd);
  endRef.current = onMoveEnd;
  const [mode, setMode] = useState<Mode>("pending");
  const [ready, setReady] = useState(false);

  // Choose WebGL or the cross-fade, then load every figure as a texture once.
  useEffect(() => {
    const canvas = canvasRef.current;
    const renderer = canvas && !prefersReducedMotion() ? MorphRenderer.create(canvas) : null;
    if (!canvas || !renderer) {
      setMode("fade");
      return;
    }
    rendererRef.current = renderer;
    setMode("webgl");
    let cancelled = false;

    const redraw = () => {
      renderer.resize();
      if (!animatingRef.current) renderer.draw(currentRef.current, currentRef.current, 0, 1, 0);
    };
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(redraw);
      observer.observe(canvas);
    } else {
      window.addEventListener("resize", redraw);
    }

    Promise.all(images.map(loadImage))
      .then((loaded) => {
        if (cancelled) return;
        renderer.setImages(loaded);
        redraw();
        setReady(true);
      })
      .catch((error) => {
        if (cancelled) return;
        console.warn("Figures could not be loaded for the morph, using a cross-fade instead.", error);
        renderer.dispose();
        rendererRef.current = null;
        setMode("fade");
      });

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", redraw);
      renderer.dispose();
      rendererRef.current = null;
      setReady(false);
    };
  }, [images]);

  // Run a move: the morph frame by frame, or the cross-fade's timer.
  useEffect(() => {
    if (!move || mode === "pending") return;
    if (mode === "fade") {
      const timer = window.setTimeout(() => endRef.current(), CROSSFADE_MS);
      return () => window.clearTimeout(timer);
    }
    const renderer = rendererRef.current;
    if (!ready || !renderer) return;
    let frame = 0;
    const start = performance.now();
    animatingRef.current = true;
    const step = (now: number) => {
      const t = progressAt(now - start, MORPH_MS);
      renderer.draw(move.from, move.to, t, move.dir, move.effect);
      if (t < 1) {
        frame = requestAnimationFrame(step);
      } else {
        animatingRef.current = false;
        renderer.draw(move.to, move.to, 0, 1, 0);
        endRef.current();
      }
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      animatingRef.current = false;
    };
  }, [move, mode, ready]);

  const shown = move ? move.from : current;

  if (mode === "fade") {
    return (
      <div className="stage">
        <img className="stage__img" src={images[shown]} alt={alts[shown]} />
        {move && <img key={move.id} className="stage__img stage__img--in" src={images[move.to]} alt="" aria-hidden="true" />}
      </div>
    );
  }

  return (
    <div className="stage">
      {!ready && <img className="stage__img" src={images[current]} alt="" aria-hidden="true" />}
      <canvas
        ref={canvasRef}
        className={ready ? "stage__canvas is-ready" : "stage__canvas"}
        role="img"
        aria-label={alts[move ? move.to : current]}
      />
    </div>
  );
}
