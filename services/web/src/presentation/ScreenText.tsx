// The words of one screen: kicker, title, formula, lead, the three parts, agenda, ladder and note.
import type { Screen } from "../content/screens";

interface Props {
  screen: Screen;
  first: boolean;
  visible: boolean;
}

export function ScreenText({ screen, first, visible }: Props) {
  const Heading = first ? "h1" : "h2";
  return (
    <div className={visible ? "text" : "text is-hidden"}>
      <p className="text__kicker">{screen.kicker}</p>
      <Heading className="text__title">{screen.title}</Heading>
      {screen.formula && <p className="text__formula">{screen.formula}</p>}
      <p className="text__lead">{screen.lead}</p>
      {screen.triad && (
        <dl className="triad">
          <div className="triad__row">
            <dt>Constraint</dt>
            <dd>{screen.triad.constraint}</dd>
          </div>
          <div className="triad__row">
            <dt>Curve</dt>
            <dd>{screen.triad.curve}</dd>
          </div>
          <div className="triad__row">
            <dt>Tangent</dt>
            <dd>{screen.triad.tangent}</dd>
          </div>
        </dl>
      )}
      {screen.agenda && (
        <ol className="agenda">
          {screen.agenda.map((item) => (
            <li key={item.label} className="agenda__step">
              <span className="agenda__label">{item.label}</span> <span className="agenda__text">{item.text}</span>{" "}
              <span className="agenda__example">{item.example}</span>
            </li>
          ))}
        </ol>
      )}
      {screen.ladder && (
        <ol className="ladder">
          {screen.ladder.map((item) => (
            <li key={item.label}>
              <span className="ladder__label">{item.label}</span> <span className="ladder__text">{item.text}</span>
            </li>
          ))}
        </ol>
      )}
      {screen.note && <p className="text__note">{screen.note}</p>}
    </div>
  );
}
