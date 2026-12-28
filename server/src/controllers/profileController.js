import { v2 as cloudinary } from 'cloudinary'
import sharp from 'sharp'
import User from '../models/User.js'

const arrayLimits = {
  interests: 20,
  skillsOffered: 20,
  skillsWanted: 20,
}

function publicProfile(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    bio: user.bio || '',
    location: user.location || '',
    profilePictureUrl: user.profilePictureUrl || '',
    interests: user.interests || [],
    skillsOffered: user.skillsOffered || [],
    skillsWanted: user.skillsWanted || [],
  }
}

function normalizeList(value, field) {
  if (!Array.isArray(value)) {
    throw new Error(`${field} must be an array`)
  }
  if (value.length > arrayLimits[field]) {
    throw new Error(`${field} can contain no more than ${arrayLimits[field]} entries`)
  }

  const normalized = []
  const seen = new Set()
  for (const entry of value) {
    if (typeof entry !== 'string') {
      throw new Error(`${field} entries must be text`)
    }
    const clean = entry.trim()
    if (!clean) continue
    if (clean.length > 50) {
      throw new Error(`${field} entries must be 50 characters or fewer`)
    }
    const key = clean.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      normalized.push(clean)
    }
  }
  return normalized
}

export async function getProfile(req, res) {
  try {
    const user = await User.findById(req.user._id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    return res.json({ user: publicProfile(user) })
  } catch {
    return res.status(500).json({ message: 'Unable to load profile' })
  }
}

export async function updateProfile(req, res) {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Invalid profile data' })
    }

    const allowed = ['name', 'bio', 'location', 'interests', 'skillsOffered', 'skillsWanted']
    const unexpected = Object.keys(req.body).filter((field) => !allowed.includes(field))
    if (unexpected.length) {
      return res.status(400).json({ message: 'Email, password and unsupported fields cannot be updated here' })
    }

    const user = await User.findById(req.user._id)
    if (!user) return res.status(404).json({ message: 'User not found' })

    if (Object.hasOwn(req.body, 'name')) {
      if (typeof req.body.name !== 'string' || !req.body.name.trim()) {
        return res.status(400).json({ message: 'Name is required' })
      }
      if (req.body.name.trim().length > 80) {
        return res.status(400).json({ message: 'Name must be 80 characters or fewer' })
      }
      user.name = req.body.name.trim()
    }

    if (Object.hasOwn(req.body, 'bio')) {
      if (typeof req.body.bio !== 'string') return res.status(400).json({ message: 'Bio must be text' })
      if (req.body.bio.trim().length > 500) return res.status(400).json({ message: 'Bio must be 500 characters or fewer' })
      user.bio = req.body.bio.trim()
    }

    if (Object.hasOwn(req.body, 'location')) {
      if (typeof req.body.location !== 'string') return res.status(400).json({ message: 'Location must be text' })
      if (req.body.location.trim().length > 100) return res.status(400).json({ message: 'Location must be 100 characters or fewer' })
      user.location = req.body.location.trim()
    }

    for (const field of ['interests', 'skillsOffered', 'skillsWanted']) {
      if (Object.hasOwn(req.body, field)) user[field] = normalizeList(req.body[field], field)
    }

    await user.save()
    return res.json({ user: publicProfile(user) })
  } catch (error) {
    if (error?.name === 'ValidationError') {
      return res.status(400).json({ message: 'Please check the profile fields and try again' })
    }
    if (typeof error?.message === 'string' && /must be|contain no more than|entries must|50 characters/.test(error.message)) {
      return res.status(400).json({ message: error.message })
    }
    return res.status(500).json({ message: 'Unable to update profile' })
  }
}

const allowedSharpFormats = {
  'image/jpeg': 'jpeg',
  'image/png': 'png',
  'image/webp': 'webp',
}

async function validateAndDecodeImage(buffer, declaredMime) {
  const expectedFormat = allowedSharpFormats[declaredMime]
  if (!expectedFormat) return null

  const image = sharp(buffer, {
    limitInputPixels: 25_000_000,
    pages: 1,
    animated: false,
  })
  const metadata = await image.metadata()

  if (
    metadata.format !== expectedFormat ||
    !metadata.width ||
    !metadata.height ||
    metadata.width > 12_000 ||
    metadata.height > 12_000 ||
    metadata.width * metadata.height > 25_000_000
  ) {
    return null
  }

  await sharp(buffer, {
    limitInputPixels: 25_000_000,
    pages: 1,
    animated: false,
  })
    .resize({
      width: 4096,
      height: 4096,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .toColourspace('srgb')
    .raw()
    .toBuffer()

  return expectedFormat
}

function uploadBuffer(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'skill-circle/profile-pictures', resource_type: 'image' },
      (error, result) => error ? reject(error) : resolve(result),
    )
    stream.end(buffer)
  })
}

export async function uploadProfilePhoto(req, res) {
  try {
    if (!req.file) return res.status(400).json({ message: 'A profile image is required' })
    let detectedType
    try {
      detectedType = await validateAndDecodeImage(req.file.buffer, req.file.mimetype)
    } catch {
      detectedType = null
    }
    if (!detectedType) {
      return res.status(400).json({ message: 'Upload a valid JPEG, PNG or WebP image' })
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    })

    const uploaded = await uploadBuffer(req.file.buffer)
    const user = await User.findById(req.user._id)
    if (!user) {
      await cloudinary.uploader.destroy(uploaded.public_id)
      return res.status(404).json({ message: 'User not found' })
    }

    const previousPublicId = user.profilePicturePublicId
    user.profilePictureUrl = uploaded.secure_url
    user.profilePicturePublicId = uploaded.public_id

    try {
      await user.save()
    } catch {
      await cloudinary.uploader.destroy(uploaded.public_id)
      return res.status(500).json({ message: 'Unable to save profile picture' })
    }

    if (previousPublicId && previousPublicId !== uploaded.public_id) {
      try {
        await cloudinary.uploader.destroy(previousPublicId)
      } catch {
        console.error('Unable to delete previous profile picture')
      }
    }

    return res.json({ user: publicProfile(user) })
  } catch {
    return res.status(502).json({ message: 'Unable to upload profile picture' })
  }
}
