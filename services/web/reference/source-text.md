# Source document (text)

Plain-text extraction of From_Sticks_to_Memory_Sticks.pdf (in this folder). The PDF is the source of truth; its figures are in original-figures/.

From Sticks to Memory Sticks: Van Schooten and AI.
Five ideas, spanning a seventeenth-century drawing tool to modern machine learning, turn out
to be the same move performed with less and less handed to us for free. Each one runs on the
same three parts. Something is fixed — the constraint. A shape results from it — the curve. And
at any single point on that shape, a straight line matches its lean exactly — the tangent. Fix
something, trace a curve, then read the tangent at any point as information. That's the whole
trick, told five times, each time with less of it handed to us in advance.

Step 1 — Van Schooten's machine
Take a stick and pin one end to a table. Left alone, it can point any direction — nothing stops it
from rotating. That's the whole constraint: one point fixed, everything else free to swing.
Push the free end sideways, a little at a time, and mark where the tip is at each push. Directly
above the pin, the stick stands upright — no lean at all. Move away from that spot and it tips,
more sharply the further you push. Join the marks together and you get a curve traced on the
paper.
At every single position, the stick itself — rooted at the pin, leaning at the tip — is nothing but a
straight line, touching that curve at exactly the point it's currently marking and matching its lean
there and nowhere else. That's what mathematicians call a tangent.

So the machine runs on three things at once. The pin is the constraint. The string of marks is the
curve. The stick's lean, at any position, is the tangent — flat right above the pin, steeper the

further out you go. Everything that follows is this same triangle — constraint, curve, tangent —
with less and less of it handed to us for free.

Step 2 — Quadratic
Put the stick down and write the same shape as a rule instead of drawing it by hand —
measured from a fixed zero, the same job the pin used to do. Real example: toss a ball straight
up. Its height over time follows
h(t) = −t² + 6t
(height in meters, time in seconds — gravity pulling it back down supplies that fixed "−1" in front
of t²; how hard you threw it supplies the "6"). The ball leaves your hand at t = 0, climbs, and
lands again at t = 6.

The parabola h(t) = −t² + 6t, with its tangent shown at two points: flat at the peak, leaning on
the way down.
The fixed numbers in the rule — the "−1" and the "6" — pin the peak at t = 3, h = 9. That peak is
exactly Van Schooten's spot directly above the pin: right there, the tangent is flat. Move away
and the tangent leans, more sharply the further out you go — barely tilted just past the peak,
steeply tilted near takeoff and landing. Same triangle as before: the fixed numbers are the
constraint, the arc is the curve, and the tangent's lean is still the information.

Step 3 — Cubic
Allow one more number to be fixed. Real example: the elevation profile of a rolling road,
centered on the lowest dip in the middle of your drive:
y = x³ − 3x
(x = distance along the road in kilometers, centered on zero; y = elevation change in meters.)

y = x³ − 3x, with a flat tangent at both the hilltop (x = −1) and the dip (x = 1).
With plain y = x³ there is only one flat-tangent spot, at zero — the road just pauses on its way
up. Add the fixed "−3x" term and the road now has two flat-tangent spots: a small hilltop at x =
−1, a dip at x = 1, then a climb again. One flat tangent has become two.
Not every fixed number changes a curve the same way. Some just stretch or shift it, the way the
quadratic's constraints did. This one is more drastic — it changes how many flat-tangent spots
the curve is even allowed to have.

Step 4 — Bayesian
Here the constraint stops being something we choose. Real example: you flip a coin 10 times
and get 8 heads. Is it rigged? Start simple: weigh three possibilities — rigged toward tails (p =
0.3), fair (p = 0.5), rigged toward heads (p = 0.7) — with no reason to prefer any of them
beforehand (⅓ each). Bayes' rule updates that belief using how well each guess explains what
you saw:
belief in a guess ∝ (chance that guess produces 8-of-10 heads) × (belief beforehand)

Prior belief (33% each) vs. posterior belief after 8 heads in 10 flips — jumping to about 84% for
rigged-toward-heads.
The prior started flat across the three guesses. After the evidence, belief is lopsided: about 84%
on rigged-toward-heads, under 1% on rigged-toward-tails.

From three guesses to a curve
Three guesses was a simplification. The coin's true rate of landing heads could be any number
between 0 and 1, not just 0.3, 0.5, or 0.7. Let it be any value, and belief stops being three bars —
it becomes a curve, using the same rule as before, now applied to every possible p at once:
belief density(p) ∝ p⁸ × (1 − p)²

The same coin evidence, spread across every possible rate p, with its tangent flat at the peak (p
= 0.8) and leaning steeply at p = 0.5.

This curve is the same object as the discrete bars, done properly. It peaks at p = 0.8, and right
there the tangent is flat — no better guess is left in either direction. Move to p = 0.5, and the
tangent leans sharply downward: belief is dropping off fast there, which is exactly what "under
1% for a fair-ish coin" felt like in the bar chart, now visible as a rate of change rather than a
single number.
We don't get to plant the pin this time — the evidence plants it for us, wherever the curve
happens to peak. But the same triangle still applies: the evidence is the constraint, the belief
curve is the curve, and the tangent's lean — flat at the peak, steep beside it — tells us exactly
how confident to be. A sharp lean means the data pins the answer down tightly. A lazy lean
would mean plenty of other guesses explain the evidence almost as well.

Step 5 — Machine learning
The last twist: for a real model, that belief curve — or, in this setting, an error curve to be
minimized rather than a belief to be maximized — isn't something you can draw and stare at. It
has too many dimensions to picture. So nothing looks for the flat spot directly. Instead, the
process feels its way there, one tangent at a time.
Real example: predict an exam score from hours studied. You have a handful of past results and
want the best multiplier w in "predicted score = w × hours." Start with a guess, w = 0, and
measure the total squared error against the real data — that error is itself a parabola in w, the
same shape as Step 2's tossed ball, just with "guessed slope" on the horizontal axis instead of
time:
next guess = current guess − (step size × tangent's lean at the current guess)

The error curve as a parabola in w: a steep tangent at the first guess (w = 0), a flat tangent
once the process settles near w ≈ 2.00.

The process has no way to see the whole curve. All it can do, at any single guess, is find the
tangent right there — check which way it leans, and by how much — then take a small step in
the opposite direction. Steep tangent, big step. Nearly flat tangent, tiny step. That's the entire
algorithm: find the tangent, lean against it, repeat.
Starting from w = 0 the tangent is steep, so the first steps are large. As the guess approaches
the true relationship, the tangent flattens, the steps shrink with it, and the process settles almost
exactly where the tangent goes flat — at w ≈ 2.00. Nobody handed it that answer. It found the
flat spot the only way it could: by repeatedly checking the tangent, the same lean Van
Schooten's stick had the whole time, just computed instead of felt.

The throughline
Across all five steps, the same three parts persist: something fixed (the constraint), a shape that
results from it (the curve), and a straight local read of that shape's lean at any one point (the
tangent). What keeps changing is how much of each is handed to us.
The pin in step one was physical and visible, and the curve it traced could be watched forming
in real time. The coefficients in steps two and three were choices too — a tossed ball's gravity
and throw-speed, a road's hidden dip — with consequences ranging from cosmetic (where the
peak sits) to structural (how many flat-tangent spots are even possible). By step four, the
constraint wasn't chosen by anyone; a real question — is this coin rigged? — let the evidence
plant the pin, and we could still see the whole curve, whether as three bars or one continuous
shape, tangent and all. By step five, even seeing the curve was off the table, and all that was left
was the tangent itself, checked and leaned against, one small step at a time, until the examscore model found almost exactly the relationship the data actually had.
What never changes is the logic: something fixed, a curve that follows from it, and a tangent —
flat where the curve has settled, leaning everywhere else — that tells you, at any single point,
everything you need to know about where you stand.

