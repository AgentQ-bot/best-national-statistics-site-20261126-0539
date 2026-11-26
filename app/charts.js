// Hand-drawn canvas charts. No libraries: each function paints bars or a line
// with axes, labels and value callouts scaled for the device pixel ratio.

const INK = "#1c2333";
const MUTED = "#5b6478";
const GRID = "#e3ded2";
const ACCENT = "#c0392b";
const TEAL = "#14666b";

function setup(canvas, cssHeight) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(cssHeight * ratio);
  canvas.style.height = cssHeight + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, cssHeight);
  return { ctx, width, height: cssHeight };
}

function niceBounds(values) {
  let lo = Math.min(0, ...values);
  let hi = Math.max(...values);
  if (hi === lo) hi = lo + 1;
  const pad = (hi - lo) * 0.12;
  return { lo: lo - (lo < 0 ? pad : 0), hi: hi + pad };
}

export function drawBars(canvas, points, options = {}) {
  const { ctx, width, height } = setup(canvas, options.height || 260);
  const color = options.color || ACCENT;
  const format = options.format || ((v) => String(v));
  const left = 8, right = 8, top = 26, bottom = 34;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const { lo, hi } = niceBounds(points.map((p) => p.value));
  const y = (v) => top + plotH - ((v - lo) / (hi - lo)) * plotH;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.font = "12px 'Segoe UI', Arial, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(format(hi), left, 14);
  ctx.beginPath();
  ctx.moveTo(left, y(0));
  ctx.lineTo(width - right, y(0));
  ctx.stroke();
  const slot = plotW / points.length;
  const barW = Math.min(64, slot * 0.62);
  points.forEach((point, i) => {
    const cx = left + slot * i + slot / 2;
    const topY = y(Math.max(point.value, 0));
    const baseY = y(Math.min(point.value, 0));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(cx - barW / 2, topY, barW, Math.max(2, baseY - topY), 4);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.font = "bold 12px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(format(point.value), cx, topY - 6);
    ctx.fillStyle = MUTED;
    ctx.font = "12px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(String(point.year ?? point.label), cx, height - 12);
  });
}

export function drawLine(canvas, points, options = {}) {
  const { ctx, width, height } = setup(canvas, options.height || 260);
  const color = options.color || TEAL;
  const format = options.format || ((v) => String(v));
  const left = 24, right = 24, top = 28, bottom = 34;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const { lo, hi } = niceBounds(points.map((p) => p.value));
  const x = (i) => left + (plotW * i) / Math.max(1, points.length - 1);
  const y = (v) => top + plotH - ((v - lo) / (hi - lo)) * plotH;
  ctx.strokeStyle = GRID;
  ctx.beginPath();
  ctx.moveTo(left, y(0));
  ctx.lineTo(width - right, y(0));
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  points.forEach((point, i) => {
    if (i === 0) ctx.moveTo(x(i), y(point.value));
    else ctx.lineTo(x(i), y(point.value));
  });
  ctx.stroke();
  ctx.fillStyle = color;
  points.forEach((point, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(point.value), 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.font = "12px 'Segoe UI', Arial, sans-serif";
  points.forEach((point, i) => {
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.font = "bold 12px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(format(point.value), x(i), y(point.value) - 10);
    ctx.fillStyle = MUTED;
    ctx.font = "12px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(String(point.year ?? point.label), x(i), height - 12);
  });
}

export function drawShareBar(canvas, parts, options = {}) {
  const { ctx, width, height } = setup(canvas, options.height || 120);
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  const barY = 34, barH = 30;
  let cursor = 0;
  parts.forEach((part) => {
    const w = (part.value / total) * width;
    ctx.fillStyle = part.color;
    ctx.fillRect(cursor, barY, w, barH);
    cursor += w;
  });
  ctx.font = "12px 'Segoe UI', Arial, sans-serif";
  let lx = 0;
  parts.forEach((part) => {
    ctx.fillStyle = part.color;
    ctx.fillRect(lx, barY + barH + 14, 10, 10);
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    const label = `${part.label} ${part.value.toFixed(1)}%`;
    ctx.fillText(label, lx + 14, barY + barH + 24);
    lx += ctx.measureText(label).width + 34;
  });
  ctx.fillStyle = MUTED;
  ctx.fillText("Share of total population, 2024", 0, 16);
}
