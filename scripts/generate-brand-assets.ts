import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { colours, iconPaths } from '../packages/design/index';

// Render the same original vector used by the UI. Adaptive foreground stays inside the safe zone.
function svg(size: number, extent: number, background: boolean, stroke: string = colours.aqua) {
  const margin = (size - extent) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${background ? `<rect width="${size}" height="${size}" fill="${colours.navy}"/>` : ''}<g transform="translate(${margin} ${margin}) scale(${extent / 24})" fill="none" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths.brand}"/></g></svg>`;
}
async function main() {
  await mkdir('apps/mobile/assets', { recursive: true });
  for (const [name, size, extent, background, stroke] of [
    ['icon', 1024, 640, true, colours.aqua],
    ['adaptive-foreground', 1024, 576, false, colours.aqua],
    ['adaptive-monochrome', 1024, 576, false, '#ffffff'],
    ['splash-mark', 512, 448, false, colours.aqua]
  ] as const) {
    const render = sharp(Buffer.from(svg(size, extent, background, stroke)));
    if (background) render.removeAlpha();
    await render.png().toFile(`apps/mobile/assets/${name}.png`);
  }
  await writeFile('apps/admin/app/icon.svg', svg(64, 44, true));
  console.log('Generated app, adaptive, splash and dashboard icon assets.');
}
void main().catch(error => { console.error(error); process.exitCode = 1; });
