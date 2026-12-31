import test from "node:test";
import assert from "node:assert/strict";
import * as core from "./engine.js";
test("nested loops", () =>
  assert.equal(core.compile("repeat 2[repeat 3[go 1]]").length, 6));
test("malformed and oversized programs", () => {
  for (const s of [
    "go",
    "repeat 3 [",
    "repeat 1000 [repeat 1000 [go 1]]",
    "ink red",
    "]",
  ])
    assert.throws(() => core.compile(s));
});
test("square closes", () => {
  let end;
  core.walk(
    core.compile("repeat 4 [go 10 turn 90]"),
    (x, y, u, v) => (end = Math.hypot(u, v)),
  );
  assert.ok(end < 1e-8);
});
