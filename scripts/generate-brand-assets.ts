import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { brandLayers, colours } from '../packages/design/index';

// Render the same original vector used by the UI. Adaptive foreground stays inside the safe zone.
function svg(size: number, extent: number, background: boolean, monochrome = false) {
  const margin = (size - extent) / 2;
  const paths = monochrome ? `<path d="${brandLayers[0].d}" fill="#fff"/>` : brandLayers.map(layer => `<path d="${layer.d}" fill="${layer.fill}" stroke="${layer.stroke}" stroke-width="${layer.strokeWidth}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${background ? `<rect width="${size}" height="${size}" fill="${colours.white}"/>` : ''}<g transform="translate(${margin} ${margin}) scale(${extent / 24})" stroke-linecap="round" stroke-linejoin="round">${paths}</g></svg>`;
}
async function main() {
  await mkdir('apps/mobile/assets', { recursive: true });
  for (const [name, size, extent, background, monochrome] of [
    ['icon', 1024, 640, true, false],
    ['adaptive-foreground', 1024, 576, false, false],
    ['adaptive-monochrome', 1024, 576, false, true],
    ['splash-mark', 512, 448, false, false]
  ] as const) {
    const render = sharp(Buffer.from(svg(size, extent, background, monochrome)));
    if (background) render.removeAlpha();
    await render.png().toFile(`apps/mobile/assets/${name}.png`);
  }
  await writeFile('apps/admin/app/icon.svg', svg(64, 44, true));
  console.log('Generated app, adaptive, splash and dashboard icon assets.');
}
void main().catch(error => { console.error(error); process.exitCode = 1; });
