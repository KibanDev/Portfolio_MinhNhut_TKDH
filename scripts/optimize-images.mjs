// Creates WebP variants for images in public/images (e.g. avatar.jpg -> avatar-480.webp, avatar-800.webp).
// Run after adding/replacing images: npm run images
import sharp from 'sharp'
import { readdirSync, statSync } from 'node:fs'
import { join, parse } from 'node:path'

const WIDTHS = [480, 640, 800]
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))

for (const file of walk('public/images').filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const { dir, name } = parse(file)
  for (const w of WIDTHS) {
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(dir, `${name}-${w}.webp`))
  }
  console.log('optimized', file)
}
