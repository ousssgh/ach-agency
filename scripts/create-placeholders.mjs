import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dir = path.join(__dirname, '..', 'public', 'images')

fs.mkdirSync(dir, { recursive: true })

const images = [
  { name: 'hero-bg.jpg', w: 1920, h: 1080, label: 'Hero Background', bg: '#1C1C1C' },
  { name: 'about-hero.jpg', w: 1920, h: 1080, label: 'About Hero', bg: '#2a1a1a' },
  { name: 'about-editorial.jpg', w: 800, h: 1000, label: 'About Editorial', bg: '#3a2a2a' },
  { name: 'services-hero.jpg', w: 1920, h: 1080, label: 'Services Hero', bg: '#1a1a2a' },
  { name: 'contact-editorial.jpg', w: 800, h: 1000, label: 'Contact Editorial', bg: '#2a1a2a' },
]

for (const { name, w, h, label, bg } of images) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${bg}"/><text x="50%" y="50%" font-family="serif" font-size="48" fill="#7B1D24" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
  fs.writeFileSync(path.join(dir, name), svg)
  console.log('Created:', name)
}

console.log('Done.')
