import * as core from "./engine.js";
const $ = (id) => document.getElementById(id),
  canvas = $("art"),
  ctx = canvas.getContext("2d"),
  status = $("status");
$("save").onclick = () => {
  const a = document.createElement("a");
  a.download = "Inkwalk.png";
  a.href = canvas.toDataURL();
  a.click();
};
const sketches = {
  "01   •   Marigold":
    "repeat 36 [\n  repeat 6 [\n    go 195\n    turn 60\n  ]\n  turn 10\n]\nink #e5572b\nrepeat 60 [\n  go 155 turn 144\n  go 155 turn 42\n]",
  "02   •   Orbit":
    "ink #324db3\nrepeat 80 [\n repeat 4 [ go 280 turn 90 ]\n turn 4.5\n]",
  "03   •   Thistle":
    "ink #ac2455\nrepeat 72 [\n repeat 3 [ go 400 turn 120 ]\n turn 5\n]",
};
function run() {
  try {
    const ops = core.compile($("code").value);
    ctx.setTransform(1, 0, 0, 1, 550, 475);
    ctx.fillStyle = "#fffdf6";
    ctx.fillRect(-550, -475, 1100, 950);
    ctx.lineWidth = 2;
    let n = 0;
    core.walk(ops, (x, y, u, v, c) => {
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(u, v);
      ctx.stroke();
      n++;
    });
    status.textContent = n + " pen strokes";
    $("code").setAttribute("aria-invalid", "false");
  } catch (e) {
    status.textContent = e.message;
    $("code").setAttribute("aria-invalid", "true");
  }
}
const menu = $("preset");
for (const k in sketches) menu.add(new Option(k, k));
menu.onchange = () => {
  $("code").value = sketches[menu.value];
  run();
};
menu.onchange();
$("run").onclick = run;
