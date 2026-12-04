# Screen text (exact)

The presentation has 8 screens, in this order. Copy every string exactly,
including the typographic characters (− minus sign U+2212, ² ³ ⁸ superscripts,
× ∝ ≈ · – —). Text comes from From_Sticks_to_Memory_Sticks.pdf, cut down to the
core idea of each step. Do not add text that is not here.

Field meanings:

- **kicker**: small label above the title
- **title**: the screen's heading (h1 on screen 1, h2 elsewhere)
- **formula**: optional, shown in a formula style under the title
- **lead**: one or two short sentences
- **triad**: the three parts every step shares. Labels are always
  Constraint, Curve and Tangent; the values change per screen
- **ladder**: only on the last screen, a short list
- **note**: one closing line, smaller
- **image**: file in public/figures/ (all 1600 × 1000, white background)
- **alt**: text alternative for the image
- **effect**: the twist-morph effect used for the move between this screen and
  the one before it, in both directions (0 twist, 1 vortex dissolve, 2 ripple twist)

---

## 1. intro

- kicker: Van Schooten and AI
- title: From Sticks to Memory Sticks
- lead: Five ideas, from a 17th-century drawing tool to machine learning. One move, made five times.
- triad:
  - Constraint: Something fixed.
  - Curve: The shape that follows.
  - Tangent: Its lean at one point.
- note: Each time, less of it is handed to us.
- image: core-idea.png
- alt: A fixed pin, the curve traced from it, and a straight line touching the curve at one point.
- effect: 0

## 2. machine

- kicker: Step 1 · Van Schooten's machine
- title: Pin a stick. Push the tip.
- lead: Mark the tip as you push. The marks make a curve, and the stick, at every position, is its tangent.
- triad:
  - Constraint: The pin.
  - Curve: The marks on the paper.
  - Tangent: The stick itself.
- note: All three are in your hands.
- image: van-schooten.png
- alt: Seventeenth-century engraving of Van Schooten's drawing machine, a hand pushing a hinged frame of sticks that traces a dotted curve.
- effect: 0

## 3. quadratic

- kicker: Step 2 · The quadratic
- title: Write the shape as a rule
- formula: h(t) = −t² + 6t
- lead: A ball thrown straight up. Gravity supplies the −1; your throw supplies the 6.
- triad:
  - Constraint: The fixed numbers.
  - Curve: The ball's arc.
  - Tangent: Flat at the peak, steeper further out.
- note: The pin becomes numbers we choose.
- image: quadratic.png
- alt: The parabola h(t) = −t² + 6t, with a flat tangent at the peak (t = 3) and a leaning tangent at t = 5.
- effect: 2

## 4. cubic

- kicker: Step 3 · The cubic
- title: One more fixed number
- formula: y = x³ − 3x
- lead: A rolling road. The −3x term turns one flat spot into two: a hilltop and a dip.
- triad:
  - Constraint: The −3x term.
  - Curve: Hill, dip, climb.
  - Tangent: Flat twice, not once.
- note: Some constraints move a curve. Some change its structure.
- image: cubic.png
- alt: The curve y = x³ − 3x, with flat tangents at the hilltop (x = −1) and the dip (x = 1).
- effect: 0

## 5. bayes-guesses

- kicker: Step 4 · Bayesian belief
- title: The evidence plants the pin
- formula: belief ∝ chance of the evidence × belief before
- lead: 10 flips, 8 heads. Is the coin rigged? Start with three guesses, equally likely.
- triad:
  - Constraint: The evidence.
  - Curve: Belief, from flat to lopsided.
  - Tangent: Not yet. Three bars are not a curve.
- note: About 84% on rigged towards heads. Nobody chose this constraint.
- image: bayes-three-guesses.png
- alt: Bar chart: prior belief of one third for each guess, and posterior belief after 8 heads in 10 flips of about 84% for rigged towards heads.
- effect: 1

## 6. bayes-curve

- kicker: Step 4 · Bayesian belief
- title: From three guesses to a curve
- formula: belief(p) ∝ p⁸ (1 − p)²
- lead: Let the coin's rate of heads be any value from 0 to 1.
- triad:
  - Constraint: The evidence.
  - Curve: Belief across every p.
  - Tangent: Flat at p = 0.8, steep at 0.5.
- note: A sharp lean means the data pins the answer down.
- image: bayes-curve.png
- alt: Belief density across every possible rate of heads, peaking at p = 0.8 with a flat tangent, and a steep tangent at p = 0.5.
- effect: 2

## 7. learning

- kicker: Step 5 · Machine learning
- title: Only the tangent is left
- formula: next guess = guess − step × lean
- lead: Predict exam scores from hours studied. The error curve is too big to see, so feel its lean and step against it.
- triad:
  - Constraint: The data.
  - Curve: The error, out of sight.
  - Tangent: Steep at first, flat at w ≈ 2.00.
- note: Steep lean, big step. Nearly flat, tiny step.
- image: gradient-descent.png
- alt: The error curve as a parabola in w, with a steep tangent at the first guess (w = 0), steps down the curve, and a flat tangent where it settles near w = 2.00.
- effect: 1

## 8. throughline

- kicker: The throughline
- title: Same three parts. Less handed to us.
- lead: Something fixed. A curve that follows. A tangent that tells you where you stand.
- ladder:
  - Step 1: A pin you can touch
  - Steps 2–3: Numbers we choose
  - Step 4: Evidence chooses for us
  - Step 5: Only the tangent is left
- image: core-idea.png
- alt: A fixed pin, the curve traced from it, and a straight line touching the curve at one point.
- effect: 0
