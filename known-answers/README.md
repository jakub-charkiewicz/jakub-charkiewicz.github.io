# Known Answers: a pilot

Three case cards about checking calculators that were written with AI.

- `index.html`: the cards and an empty card to fill in
- `niosh-table-1-1.json`: reference answers copied from NIOSH 98-126, Table 1-1
- `check.js`: runs the live calculator's function against the reference answers

Run: `node check.js`

At 99 dBA the script reports a difference. The formula in the same NIOSH document gives 18 min 54 s, while the table row says 18 min 59 s.

Text: CC BY 4.0. Code: MIT. Prepared with the help of Claude (AI).
