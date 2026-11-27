import { readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cwd } from 'node:process'

const assetsDirectory = join(cwd(), 'dist', 'assets')
const entries = await readdir(assetsDirectory, { withFileTypes: true })
const assets = entries
  .filter((entry) => entry.isFile() && /\.(?:css|js|avif|gif|jpe?g|png|svg|webp|woff2?)$/i.test(entry.name))
  .map((entry) => `/assets/${entry.name}`)
  .sort()

await writeFile(
  join(cwd(), 'dist', 'precache-manifest.json'),
  `${JSON.stringify(assets, null, 2)}\n`,
)
