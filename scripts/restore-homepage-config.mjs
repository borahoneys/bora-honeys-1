// Restores the homepage sections from a backup file (backs up the current config first).
// node --env-file=.env.local scripts/restore-homepage-config.mjs <backup.json>
import mongoose from 'mongoose'
import fs from 'fs'

const file = process.argv[2]
if (!file) throw new Error('usage: <backup.json>')
const saved = JSON.parse(fs.readFileSync(file, 'utf8'))
if (!Array.isArray(saved.sections)) throw new Error('backup has no sections')

await mongoose.connect(process.env.MONGODB_URI)
const col = mongoose.connection.db.collection('homepageconfigs')
const cfg = await col.findOne({})

const backup = `scripts/homepage-config-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`
fs.writeFileSync(backup, JSON.stringify(cfg, null, 1))
console.log('backup ->', backup)

// JSON turned ObjectIds into strings; give sections back real ObjectIds.
const sections = saved.sections.map((s) => ({ ...s, _id: new mongoose.Types.ObjectId(String(s._id)) }))
await col.updateOne({ _id: cfg._id }, { $set: { sections, updatedAt: new Date() } })
console.log(`restored ${sections.length} sections from ${file}`)
process.exit(0)
