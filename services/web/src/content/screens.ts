// The 8 screens of the presentation, copied exactly from reference/screens.md.

export type Effect = 0 | 1 | 2;

export interface Triad {
  constraint: string;
  curve: string;
  tangent: string;
}

export interface AgendaItem {
  label: string;
  text: string;
  example: string;
}

export interface LadderItem {
  label: string;
  text: string;
}

export interface Screen {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  formula?: string;
  triad?: Triad;
  agenda?: AgendaItem[];
  ladder?: LadderItem[];
  note?: string;
  /** File name in public/figures/. */
  image: string;
  alt: string;
  /** Morph effect for the move between this screen and the one before it: 0 twist, 1 vortex dissolve, 2 ripple twist. */
  effect: Effect;
}

const CORE_IDEA_ALT = "A fixed pin, the curve traced from it, and a straight line touching the curve at one point.";

export const screens: Screen[] = [
  {
    id: "intro",
    kicker: "Van Schooten and AI",
    title: "From Sticks to Memory Sticks",
    lead: "Five ideas, from a 17th-century drawing tool to machine learning, turn out to be one move.",
    triad: {
      constraint: "Something fixed.",
      curve: "The shape that follows.",
      tangent: "Its lean at one point.",
    },
    note: "Fix something, trace a curve, read the tangent.",
    image: "core-idea.png",
    alt: CORE_IDEA_ALT,
    effect: 0,
  },
  {
    id: "overview",
    kicker: "What comes",
    title: "Five steps, one move",
    lead: "Each step runs on the same three parts. What changes is how much of them we are handed.",
    agenda: [
      { label: "Step 1", text: "Van Schooten's machine", example: "a seventeenth-century drawing tool" },
      { label: "Step 2", text: "The quadratic", example: "a ball thrown straight up" },
      { label: "Step 3", text: "The cubic", example: "a rolling road" },
      { label: "Step 4", text: "Bayesian belief", example: "a coin that might be rigged" },
      { label: "Step 5", text: "Machine learning", example: "a model of exam scores" },
    ],
    image: "overview.png",
    alt: "The five steps' figures as numbered thumbnails: Van Schooten's drawing machine, a parabola, a cubic curve, a belief curve and an error curve.",
    effect: 2,
  },
  {
    id: "machine",
    kicker: "Step 1 · Van Schooten's machine",
    title: "Pin a stick. Push the tip.",
    lead: "Mark the tip as you push. The marks make a curve, and the stick, at every position, is its tangent.",
    triad: {
      constraint: "The pin.",
      curve: "The marks on the paper.",
      tangent: "The stick itself.",
    },
    note: "All three are in your hands.",
    image: "van-schooten.png",
    alt: "Seventeenth-century engraving of Van Schooten's drawing machine, a hand pushing a hinged frame of sticks that traces a dotted curve.",
    effect: 0,
  },
  {
    id: "quadratic",
    kicker: "Step 2 · The quadratic",
    title: "Write the shape as a rule",
    formula: "h(t) = −t² + 6t",
    lead: "A ball thrown straight up. Gravity supplies the −1; your throw supplies the 6.",
    triad: {
      constraint: "The fixed numbers.",
      curve: "The ball's arc.",
      tangent: "Flat at the peak, steeper further out.",
    },
    note: "The pin becomes numbers we choose.",
    image: "quadratic.png",
    alt: "The parabola h(t) = −t² + 6t, with a flat tangent at the peak (t = 3) and a leaning tangent at t = 5.",
    effect: 2,
  },
  {
    id: "cubic",
    kicker: "Step 3 · The cubic",
    title: "One more fixed number",
    formula: "y = x³ − 3x",
    lead: "A rolling road. The −3x term turns one flat spot into two: a hilltop and a dip.",
    triad: {
      constraint: "The −3x term.",
      curve: "Hill, dip, climb.",
      tangent: "Flat twice, not once.",
    },
    note: "Some constraints move a curve. Some change its structure.",
    image: "cubic.png",
    alt: "The curve y = x³ − 3x, with flat tangents at the hilltop (x = −1) and the dip (x = 1).",
    effect: 0,
  },
  {
    id: "bayes",
    kicker: "Step 4 · Bayesian belief",
    title: "The evidence plants the pin",
    formula: "belief ∝ chance of the evidence × belief before",
    lead: "10 flips, 8 heads. Is the coin rigged? Score every possible rate of heads by how well it explains the flips.",
    triad: {
      constraint: "The evidence: 8 heads in 10 flips.",
      curve: "Belief in every possible rate of heads.",
      tangent: "Flat at the best guess, p = 0.8. Steep at a fair coin, p = 0.5.",
    },
    note: "Nobody chose this pin. A sharp lean means the data pins the answer down.",
    image: "bayes-curve.png",
    alt: "Belief across every possible rate of heads after 8 heads in 10 flips, peaking at p = 0.8 with a flat tangent, and a steep tangent at p = 0.5.",
    effect: 1,
  },
  {
    id: "learning",
    kicker: "Step 5 · Machine learning",
    title: "Only the tangent is left",
    formula: "next guess = guess − step × lean",
    lead: "Predict score as w × hours studied. A real model's error curve is too big to see: feel its lean, step against it.",
    triad: {
      constraint: "The data: past hours and scores.",
      curve: "The error of each guess w, out of sight.",
      tangent: "Steep at the first guess, flat at w ≈ 2.00.",
    },
    note: "w ≈ 2: each hour studied adds about 2 points.",
    image: "gradient-descent.png",
    alt: "The error of each guessed multiplier w as a parabola, with a steep tangent at the first guess (w = 0), steps down the curve and a flat tangent near w = 2.00; an inset shows the data, with scores rising 2 points per hour studied.",
    effect: 2,
  },
  {
    id: "throughline",
    kicker: "The throughline",
    title: "Same three parts. Less handed to us.",
    lead: "Something fixed. A curve that follows. A tangent that tells you where you stand.",
    ladder: [
      { label: "Step 1", text: "A pin you can touch" },
      { label: "Steps 2–3", text: "Numbers we choose" },
      { label: "Step 4", text: "Evidence chooses for us" },
      { label: "Step 5", text: "Only the tangent is left" },
    ],
    image: "core-idea.png",
    alt: CORE_IDEA_ALT,
    effect: 0,
  },
];

/** URL of a figure in public/figures/, relative to the page so the build works from any folder. */
export function figureUrl(image: string): string {
  return `${import.meta.env.BASE_URL}figures/${image}`;
}
