// The presentation: one screen at a time, Next and Previous, figures morphing between screens.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { figureUrl, screens as allScreens, type Screen } from "../content/screens";
import { moveDirection, moveEffect } from "../morph/transition";
import { ImageStage, type Move } from "./ImageStage";
import { ProgressRail } from "./ProgressRail";
import { ScreenText } from "./ScreenText";
import { TEXT_IN_MS } from "./timing";

interface Props {
  screens?: Screen[];
}

export function Presentation({ screens = allScreens }: Props) {
  const last = screens.length - 1;
  const images = useMemo(() => screens.map((s) => figureUrl(s.image)), [screens]);
  const alts = useMemo(() => screens.map((s) => s.alt), [screens]);
  const effects = useMemo(() => screens.map((s) => s.effect), [screens]);

  const [current, setCurrent] = useState(0);
  const [move, setMove] = useState<Move | null>(null);
  const [arriving, setArriving] = useState(false);
  const busyRef = useRef(false);
  const moveRef = useRef<Move | null>(null);
  const nextId = useRef(1);
  const arriveTimer = useRef<number | undefined>(undefined);
  const busy = move !== null || arriving;

  const go = useCallback(
    (to: number) => {
      if (busyRef.current || to < 0 || to > last || to === current) return;
      busyRef.current = true;
      const next: Move = {
        id: nextId.current++,
        from: current,
        to,
        dir: moveDirection(current, to),
        effect: moveEffect(effects, current, to),
      };
      moveRef.current = next;
      setMove(next);
    },
    [current, effects, last],
  );

  const handleMoveEnd = useCallback(() => {
    const ended = moveRef.current;
    if (!ended) return;
    moveRef.current = null;
    setCurrent(ended.to);
    setMove(null);
    setArriving(true);
    window.clearTimeout(arriveTimer.current);
    arriveTimer.current = window.setTimeout(() => {
      setArriving(false);
      busyRef.current = false;
    }, TEXT_IN_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(arriveTimer.current), []);

  // Arrow keys and Page Up / Page Down step through the screens.
  const goRef = useRef(go);
  goRef.current = go;
  const currentRef = useRef(current);
  currentRef.current = current;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goRef.current(currentRef.current + 1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goRef.current(currentRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const screen = screens[current];

  return (
    <main className="deck">
      <header className="deck__header">
        <p className="deck__brand">From Sticks to Memory Sticks</p>
        <ProgressRail count={screens.length} current={move ? move.to : current} />
      </header>
      <div className="deck__stage">
        <ImageStage images={images} alts={alts} current={current} move={move} onMoveEnd={handleMoveEnd} />
      </div>
      <div className="deck__text">
        <ScreenText screen={screen} first={current === 0} visible={move === null} />
      </div>
      <nav className="deck__controls" aria-label="Presentation">
        {current > 0 && (
          <button type="button" className="btn btn--secondary" onClick={() => go(current - 1)} disabled={busy}>
            <span aria-hidden="true">←</span> Previous
          </button>
        )}
        {current < last && (
          <button type="button" className="btn btn--primary" onClick={() => go(current + 1)} disabled={busy}>
            Next <span aria-hidden="true">→</span>
          </button>
        )}
        {current === last && (
          <button type="button" className="btn btn--primary" onClick={() => go(0)} disabled={busy}>
            <span aria-hidden="true">↺</span> Back to start
          </button>
        )}
      </nav>
    </main>
  );
}
