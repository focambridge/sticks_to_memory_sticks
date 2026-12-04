// The words of one screen: kicker, title, formula, lead, the three parts, agenda, ladder and note.
import type { Ref } from "react";
import type { Screen } from "../content/screens";
import { TriadCard } from "./TriadCard";

interface Props {
  screen: Screen;
  first: boolean;
  visible: boolean;
  headingRef?: Ref<HTMLHeadingElement>;
}

export function ScreenText({ screen, first, visible, headingRef }: Props) {
  const Heading = first ? "h1" : "h2";
  return (
    <div className={visible ? "text" : "text is-hidden"}>
      <p className="text__kicker">{screen.kicker}</p>
      <Heading className="text__title" ref={headingRef} tabIndex={-1}>
        {screen.title}
      </Heading>
      {screen.formula && <p className="text__formula">{screen.formula}</p>}
      <p className="text__lead">{screen.lead}</p>
      {screen.triad && <TriadCard triad={screen.triad} />}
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
          {screen.ladder.map((item, i, all) => (
            <li key={item.label} className="ladder__step">
              <span className="ladder__label">{item.label}</span> <span className="ladder__text">{item.text}</span>
              <span className="ladder__bar" style={{ width: `${100 - (i * 75) / Math.max(1, all.length - 1)}%` }} aria-hidden="true" />
            </li>
          ))}
        </ol>
      )}
      {screen.note && <p className="text__note">{screen.note}</p>}
    </div>
  );
}
