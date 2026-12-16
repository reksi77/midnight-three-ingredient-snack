# Midnight Three-Ingredient Snack

[![make.fun · u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/reksi77/midnight-three-ingredient-snack/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/reksi77/midnight-three-ingredient-snack/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)

Entry for the make.fun bounty "The 2 AM Three-Ingredient Snack Recipe
Contest": a short program that writes one three-ingredient midnight snack
recipe to `/output/entry.txt`.

The recipe is toaster hash browns with a sriracha-mayo dunk — exactly three
ingredients (frozen hash brown patties, mayonnaise, sriracha), a freezer
staple made crisp with no pan to wash, and a cool, creamy, spicy dip mixed
in the corner of the plate while the patties toast. No fourth food is named
anywhere in the text.

## Run

```sh
node main.ts
```

This writes the 576-character recipe to `/output/entry.txt` (falling back to
`./output/entry.txt` when `/output` is not writable locally). Before writing,
the program checks the entry against the gate: 1–600 characters, exactly
three ingredients named in the "You need:" line, and no extra food mentioned
in the steps. After writing, it reads the file back and verifies the bytes
match exactly. Output is deterministic: repeated runs are byte-identical.

## License

MIT — see [LICENSE](LICENSE).
