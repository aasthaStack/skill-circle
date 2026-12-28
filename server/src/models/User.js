import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    profilePictureUrl: {
      type: String,
      trim: true,
      default: '',
    },
    profilePicturePublicId: {
      type: String,
      trim: true,
      default: '',
    },
    interests: {
      type: [{ type: String, trim: true, maxlength: 50 }],
      default: [],
    },
    skillsOffered: {
      type: [{ type: String, trim: true, maxlength: 50 }],
      default: [],
    },
    skillsWanted: {
      type: [{ type: String, trim: true, maxlength: 50 }],
      default: [],
    },
  },
  { timestamps: true },
)

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password)
}

export default mongoose.model('User', userSchema)
