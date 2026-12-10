// Three ribbons represent the three reporting agents in the illustrative workflow.
const canvas = document.querySelector("canvas[data-signals]");
function paint() {
  const box = canvas.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(box.width * scale);
  canvas.height = Math.round(box.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx || !canvas.width || !canvas.height) return;
  ctx.scale(canvas.width / 650, canvas.height / 365);
  const palette = [
    [113, 237, 236],
    [97, 164, 255],
    [166, 130, 255],
  ];
  function point(t, v, band) {
    const phase = t * 6.6 + band * 0.45;
    const bump = Math.exp(-Math.pow((t - 0.53) * 2.8, 2));
    const x = 5 + 635 * t + v * 22 * Math.sin(phase);
    const y =
      138 +
      band * 43 -
      22 * t +
      Math.sin(phase) * 58 +
      v * (10 + bump * 27) * Math.cos(phase + 0.6) +
      bump * 24 * Math.sin(v * 2.6 + phase);
    return [x, y];
  }
  palette
    .slice()
    .reverse()
    .forEach((rgb, i) => {
      const band = 2 - i;
      for (let j = 0; j <= 48; j++) {
        const v = j / 24 - 1;
        ctx.beginPath();
        for (let k = 0; k <= 190; k++) {
          const p = point(k / 190, v, band);
          if (k) ctx.lineTo(...p);
          else ctx.moveTo(...p);
        }
        ctx.strokeStyle =
          "rgba(" + rgb + "," + (0.17 + 0.5 * Math.pow(Math.abs(v), 4)) + ")";
        ctx.lineWidth = j === 0 || j === 48 ? 1.8 : 0.72;
        ctx.stroke();
      }
      for (let k = 3; k < 115; k += 2) {
        ctx.beginPath();
        for (let j = 0; j <= 24; j++) {
          const p = point(k / 115, j / 12 - 1, band);
          if (j) ctx.lineTo(...p);
          else ctx.moveTo(...p);
        }
        ctx.strokeStyle = "rgba(" + rgb + ",.18)";
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
    });
}
if (canvas) {
  paint();
  new ResizeObserver(paint).observe(canvas);
}
