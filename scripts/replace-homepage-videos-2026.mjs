// Replaces the homepage's video sections (in page order) with new videos and poster frames.
// Backs up the current homepage config first; image sections and order are untouched.
// node --env-file=.env.local scripts/replace-homepage-videos-2026.mjs <dir> <name> <name> <name>
//   uses <dir>/<name>.mp4 and <dir>/<name>.poster.jpg for each
import mongoose from 'mongoose'
import fs from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'

const [dir, ...names] = process.argv.slice(2)
if (!dir || names.length === 0) throw new Error('usage: <dir> <name> ...')

const BUCKET = process.env.AWS_S3_BUCKET_NAME || 'bora-honey-bucket-737759272707-ap-southeast-2-an'
const REGION = process.env.AWS_REGION
const s3 = new S3Client({ region: REGION, credentials: { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY } })

async function put(file, type) {
  const key = `bora-honeys/homepage/${randomUUID()}${path.extname(file)}`
  await s3.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: fs.readFileSync(file), ContentType: type, CacheControl: 'public, max-age=31536000, immutable' }))
  return { url: `https://${BUCKET}.s3.${REGION}.amazonaws.com/${key}`, key }
}

await mongoose.connect(process.env.MONGODB_URI)
const col = mongoose.connection.db.collection('homepageconfigs')
const cfg = await col.findOne({})

const videoSections = cfg.sections.filter((s) => s.type === 'video').sort((a, b) => a.order - b.order)
if (videoSections.length !== names.length) throw new Error(`${videoSections.length} video sections but ${names.length} videos given`)

const backup = `scripts/homepage-config-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
fs.writeFileSync(backup, JSON.stringify(cfg, null, 1))
console.log('backup ->', backup)

for (const [k, section] of videoSections.entries()) {
  const v = await put(path.join(dir, `${names[k]}.mp4`), 'video/mp4')
  const p = await put(path.join(dir, `${names[k]}.poster.jpg`), 'image/jpeg')
  await col.updateOne(
    { _id: cfg._id, 'sections._id': section._id },
    { $set: { 'sections.$.video': { url: v.url, publicId: v.key, poster: p.url }, updatedAt: new Date() } }
  )
  console.log(`video section (order ${section.order}) -> ${names[k]}: ${v.key}`)
}
process.exit(0)
