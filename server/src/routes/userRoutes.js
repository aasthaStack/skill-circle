import express from 'express'
import multer from 'multer'
import { requireAuth } from '../middleware/authMiddleware.js'
import {
  getProfile,
  updateProfile,
  uploadProfilePhoto,
} from '../controllers/profileController.js'

const router = express.Router()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter(req, file, callback) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      return callback(new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname))
    }
    return callback(null, true)
  },
})

function photoUpload(req, res, next) {
  upload.single('photo')(req, res, (error) => {
    if (!error) return next()
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'Profile image must be 2 MB or smaller' })
      }
      return res.status(400).json({ message: 'Choose one JPEG, PNG or WebP image' })
    }
    return res.status(400).json({ message: 'Unable to read the uploaded image' })
  })
}

router.use(requireAuth)
router.get('/profile', getProfile)
router.put('/profile', updateProfile)
router.post('/profile/photo', photoUpload, uploadProfilePhoto)

export default router
