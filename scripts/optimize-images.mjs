/**
 * Otimização de imagens: redimensiona para larguras máximas e comprime JPEG.
 * Executar: npm run optimize-images
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const DIR = path.resolve('public/images')

const WIDTH_OVERRIDES = {
  'hero-products.jpg': 1600,
  'xmas-trees-hero.jpg': 1500,
}

const DEFAULT_WIDTH = 1120
const QUALITY = 80

const files = (await readdir(DIR)).filter((file) => /\.(jpe?g|png)$/i.test(file))

for (const file of files) {
  const targetWidth = WIDTH_OVERRIDES[file] ?? DEFAULT_WIDTH
  const input = await readFile(path.join(DIR, file))
  const output = await sharp(input)
    .rotate()
    .resize({ width: targetWidth, withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toBuffer()

  const before = input.length
  const after = output.length
  await writeFile(path.join(DIR, file), output)

  const kb = (bytes) => `${Math.round(bytes / 1024)} kB`
  console.log(`${file}: ${kb(before)} → ${kb(after)}`)
}
