# Inkwalk

A tiny drawing language with a browser interpreter and a live canvas.

[Open Inkwalk](https://chaebaee.github.io/inkwalk/) · [Test runs](https://github.com/ChaeBaee/inkwalk/actions)

Marigold starts with a hexagon. Turn the pen ten degrees after each lap and the petals start to appear. Try changing that turn to 15 degrees and the repeat count to 24.

![Inkwalk in the browser](preview.png)

## A sketch in four commands

```text
ink #ac2455
repeat 36 [
  repeat 4 [ go 240 turn 90 ]
  turn 10
]
```

The pen starts at the center, facing up. `go` takes signed canvas pixels and `turn` takes clockwise degrees. Colors use six hex digits. Pick a preset to replace the editor contents. Export saves the drawing as a PNG, so copy the program separately if you want to edit it again.

## Inside the interpreter

The tokenizer splits brackets even without spaces. A recursive parser checks each block and expands loops into an instruction list before touching the canvas. A syntax error leaves the previous drawing intact. The walker then translates headings into line endpoints and passes them to a drawing callback.

Expansion keeps the walker simple at the cost of memory. Programs stop at 50,000 expanded commands, 20 nesting levels or 1,000 repetitions per loop. Tests cover loop expansion, invalid input and floating-point drift when closing a square.

## Run locally

With Node.js 22 or newer, run these commands from the repository root.

```sh
npm test
npx --yes serve .
```

Open the local URL printed by the server. The app uses native JavaScript modules and has no runtime dependencies. Changes stay in the current tab and disappear on refresh.

The math and tests live in `engine.js` and `engine.test.js`. Start with `app.js` for browser controls and canvas updates.

Inspired by [Build Your Own X](https://github.com/codecrafters-io/build-your-own-x).