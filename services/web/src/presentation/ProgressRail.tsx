// Where the viewer is: one dot per screen and "3 / 8".
export function ProgressRail({ count, current }: { count: number; current: number }) {
  return (
    <div className="rail">
      <ol className="rail__dots" aria-label="Progress">
        {Array.from({ length: count }, (_, i) => (
          <li
            key={i}
            className={i === current ? "rail__dot is-current" : i < current ? "rail__dot is-past" : "rail__dot"}
            aria-current={i === current ? "step" : undefined}
          >
            <span className="visually-hidden">Screen {i + 1}</span>
          </li>
        ))}
      </ol>
      <span className="rail__count">
        {current + 1} / {count}
      </span>
    </div>
  );
}
