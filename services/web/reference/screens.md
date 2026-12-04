# Screen text (exact)

The presentation has 8 screens, in this order. Copy every string exactly,
including the typographic characters (− minus sign U+2212, ² ³ ⁸ superscripts,
× ∝ ≈ · – —). Text comes from From_Sticks_to_Memory_Sticks.pdf, cut down to the
core idea of each step. Do not add text that is not here.

Revised after the first review: a second screen says what comes, step 4 is
one screen built on the belief curve (the three-guesses bar chart is gone), and
step 5 says plainly that its horizontal axis is a guessed multiplier, not hours.

Field meanings:

- **kicker**: small label above the title
- **title**: the screen's heading (h1 on screen 1, h2 elsewhere)
- **formula**: optional, shown in a formula style under the title
- **lead**: one or two short sentences
- **triad**: the three parts every step shares. Labels are always
  Constraint, Curve and Tangent; the values change per screen
- **agenda**: only on the second screen, the five steps to come: a label, a name and an everyday example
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
- lead: Five ideas, from a 17th-century drawing tool to machine learning, turn out to be one move.
- triad:
  - Constraint: Something fixed.
  - Curve: The shape that follows.
  - Tangent: Its lean at one point.
- note: Fix something, trace a curve, read the tangent.
- image: core-idea.png
- alt: A fixed pin, the curve traced from it, and a straight line touching the curve at one point.
- effect: 0

## 2. overview

- kicker: What comes
- title: Five steps, one move
- lead: Each step runs on the same three parts. What changes is how much of them we are handed.
- agenda:
  - Step 1 | Van Schooten's machine | a seventeenth-century drawing tool
  - Step 2 | The quadratic | a ball thrown straight up
  - Step 3 | The cubic | a rolling road
  - Step 4 | Bayesian belief | a coin that might be rigged
  - Step 5 | Machine learning | a model of exam scores
- image: overview.png
- alt: The five steps' figures as numbered thumbnails: Van Schooten's drawing machine, a parabola, a cubic curve, a belief curve and an error curve.
- effect: 2

## 3. machine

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

## 4. quadratic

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

## 5. cubic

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

## 6. bayes

- kicker: Step 4 · Bayesian belief
- title: The evidence plants the pin
- formula: belief ∝ chance of the evidence × belief before
- lead: 10 flips, 8 heads. Is the coin rigged? Score every possible rate of heads by how well it explains the flips.
- triad:
  - Constraint: The evidence: 8 heads in 10 flips.
  - Curve: Belief in every possible rate of heads.
  - Tangent: Flat at the best guess, p = 0.8. Steep at a fair coin, p = 0.5.
- note: Nobody chose this pin. A sharp lean means the data pins the answer down.
- image: bayes-curve.png
- alt: Belief across every possible rate of heads after 8 heads in 10 flips, peaking at p = 0.8 with a flat tangent, and a steep tangent at p = 0.5.
- effect: 1

## 7. learning

- kicker: Step 5 · Machine learning
- title: Only the tangent is left
- formula: next guess = guess − step × lean
- lead: Predict score as w × hours studied. A real model's error curve is too big to see: feel its lean, step against it.
- triad:
  - Constraint: The data: past hours and scores.
  - Curve: The error of each guess w, out of sight.
  - Tangent: Steep at the first guess, flat at w ≈ 2.00.
- note: w ≈ 2: each hour studied adds about 2 points.
- image: gradient-descent.png
- alt: The error of each guessed multiplier w as a parabola, with a steep tangent at the first guess (w = 0), steps down the curve and a flat tangent near w = 2.00; an inset shows the data, with scores rising 2 points per hour studied.
- effect: 2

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
