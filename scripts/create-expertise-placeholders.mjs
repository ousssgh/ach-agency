import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')

const imgs = [
  ['expertise-strategie.jpg', '#d4cdc4', 'Stratégie'],
  ['expertise-branding.jpg', '#cdc8c0', 'Branding'],
  ['expertise-digital.jpg', '#c8c3bb', 'Digital'],
]

for (const [name, bg, label] of imgs) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${bg}"/><text x="50%" y="50%" font-family="serif" font-size="32" fill="#7B1D24" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
  fs.writeFileSync(path.join(dir, name), svg)
  console.log('created', name)
}
