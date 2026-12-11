import type { VideoScene } from '../types/portfolio';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => 1 - (1 - clamp(n)) ** 3;
const pad = 0.08;

function wrap(ctx: CanvasRenderingContext2D, value: string, max: number) {
  const result: string[] = [];
  let line = '';
  for (const word of value.trim().split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) {
      result.push(line);
      line = word;
    } else line = next;
  }
  if (line) result.push(line);
  return result;
}

export function paintVideoFrame(
  ctx: CanvasRenderingContext2D, scene: VideoScene, width: number, height: number,
  progress: number, sceneIndex: number, projectId: string, image?: HTMLImageElement
) {
  const vertical = width < height;
  const motion = ease(progress * 3.5);
  const left = width * pad;
  const maxTextWidth = width - left * 2;
  const poster = projectId === 'studio-atelier';
  const film = projectId === 'studio-company';
  ctx.fillStyle = scene.bgColor;
  ctx.fillRect(0, 0, width, height);

  if (image?.complete && image.naturalWidth) {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight) * (1.04 + progress * 0.055);
    const photoWidth = image.naturalWidth * scale;
    const photoHeight = image.naturalHeight * scale;
    ctx.drawImage(image, (width - photoWidth) / 2, (height - photoHeight) / 2, photoWidth, photoHeight);
    const shade = ctx.createLinearGradient(0, 0, 0, height);
    shade.addColorStop(0, '#0808085c');
    shade.addColorStop(0.35, '#08080812');
    shade.addColorStop(1, '#080808f5');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);
  } else {
    const bars = [0.34, 0.49, 0.4, 0.65, 0.58, 0.89];
    const unit = width / 10;
    ctx.fillStyle = scene.accentColor;
    ctx.save();
    ctx.globalAlpha = 0.26;
    bars.forEach((bar, i) => {
      const barHeight = height * 0.35 * bar * ease(progress * 2.8 - i * 0.09);
      ctx.fillRect(left + i * unit * 1.32, height * 0.46 - barHeight, unit * 0.75, barHeight);
    });
    ctx.restore();
  }

  ctx.save();
  ctx.strokeStyle = '#ffffff6b';
  ctx.strokeRect(left * 0.55, height * 0.045, width - left * 1.1, height * 0.91);
  ctx.fillStyle = scene.accentColor;
  ctx.textBaseline = 'top';
  ctx.font = `700 ${Math.round(width * (vertical ? 0.036 : 0.022))}px sans-serif`;
  ctx.fillText(scene.metricBadge || 'RUZGAR DEV STUDIO', left, height * 0.076, maxTextWidth * 0.86);
  ctx.textAlign = 'right';
  ctx.fillText(String(sceneIndex + 1).padStart(2, '0'), width - left, height * 0.076);
  ctx.textAlign = 'left';

  const fontSize = Math.round(width * (vertical ? 0.125 : poster ? 0.107 : 0.076));
  ctx.font = `${poster || film ? 'italic 500' : '900'} ${fontSize}px ${poster || film ? 'Georgia, serif' : 'system-ui, sans-serif'}`;
  const lines = wrap(ctx, scene.title, maxTextWidth).slice(0, 3);
  const lineStep = fontSize * 1.04;
  const baseY = height * 0.73 - (lines.length - 1) * lineStep;
  ctx.fillStyle = '#fff8ec';
  for (const [index, line] of lines.entries()) {
    const lineMotion = ease(progress * 4 - index * 0.27);
    const x = left + (scene.animation === 'pan-left' ? (1 - lineMotion) * 30 : 0);
    const displacement = (1 - lineMotion) * (scene.animation === 'slide-up' ? 44 : 18);
    const pulse = scene.animation === 'pulse' ? 1 + Math.sin(progress * Math.PI) * 0.04 : 1;
    ctx.globalAlpha = 0.42 + lineMotion * 0.58;
    ctx.save();
    ctx.translate(x, baseY + index * lineStep + displacement);
    ctx.scale(pulse, pulse);
    ctx.fillText(line, 0, 0, maxTextWidth / pulse);
    ctx.restore();
  }
  ctx.globalAlpha = 0.64 + motion * 0.36;
  ctx.fillStyle = '#fff8ec';
  ctx.font = `500 ${Math.round(width * (vertical ? 0.041 : 0.026))}px sans-serif`;
  wrap(ctx, scene.subtitle, maxTextWidth).slice(0, 2).forEach((line, index) => {
    ctx.fillText(line, left, height * 0.87 + index * width * 0.044, maxTextWidth);
  });
  ctx.restore();

  if (sceneIndex > 0 && progress < 0.14) {
    const reveal = ease(progress / 0.14);
    ctx.fillStyle = scene.accentColor;
    ctx.fillRect(width * reveal, 0, width * (1 - reveal), height);
  }
}
