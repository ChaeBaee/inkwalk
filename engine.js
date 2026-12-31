export function compile(source) {
  const tokens = source.match(/\[|\]|[^\s\[\]]+/g) || [];
  let i = 0;
  function block(depth) {
    if (depth > 20) throw Error("Keep nesting to 20 levels");
    let ops = [];
    while (i < tokens.length) {
      const op = tokens[i++];
      if (op === "]") {
        if (!depth) throw Error("Unexpected ]");
        return ops;
      }
      const raw = tokens[i++],
        value = Number(raw);
      if (op === "repeat") {
        if (
          !Number.isInteger(value) ||
          value < 1 ||
          value > 1000 ||
          tokens[i++] !== "["
        )
          throw Error("Use repeat 1–1000 [ commands ]");
        const inner = block(depth + 1);
        if (!inner.length) throw Error("Empty repeat");
        if (inner.length * value + ops.length > 50000)
          throw Error("Too many commands");
        for (let j = 0; j < value; j++) ops.push(...inner);
      } else if (op === "ink" && /^#[a-f0-9]{6}$/i.test(raw))
        ops.push([op, raw]);
      else if (
        ["turn", "go"].includes(op) &&
        Number.isFinite(value) &&
        Math.abs(value) <= 10000
      )
        ops.push([op, value]);
      else throw Error("Check " + op + " at token " + (i - 1));
      if (ops.length > 50000) throw Error("Too many commands");
    }
    if (depth) throw Error("Missing ]");
    return ops;
  }
  return block(0);
}
export function walk(ops, draw) {
  let x = 0,
    y = 0,
    a = -Math.PI / 2,
    color = "#164d45";
  for (const [op, v] of ops) {
    if (op === "turn") a += (v * Math.PI) / 180;
    if (op === "ink") color = v;
    if (op === "go") {
      const nx = x + Math.cos(a) * v,
        ny = y + Math.sin(a) * v;
      draw(x, y, nx, ny, color);
      x = nx;
      y = ny;
    }
  }
}
