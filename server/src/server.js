import 'dotenv/config'
import dns from 'node:dns'
import cookieParser from 'cookie-parser'
import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { connectDatabase } from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express()

app.use(helmet())
app.use(express.json({ limit: '20kb' }))
app.use(cookieParser())
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ message: 'Invalid request body' })
  }
  return res.status(500).json({ message: 'Unexpected server error' })
})

const port = Number(process.env.PORT) || 5000

function sanitizedErrorDetails(error) {
  const name = typeof error?.name === 'string' ? error.name : 'Error'
  const rawMessage = typeof error?.message === 'string' ? error.message : 'Unknown startup error'
  const message = rawMessage
    .replace(/mongodb(?:\+srv)?:\/\/[^\s]+/gi, '[MongoDB URI redacted]')
    .replace(/([?&](?:password|username|authSource|authMechanism)=)[^&\s]+/gi, '$1[redacted]')
    .replace(/(password|pwd|secret|token)\s*[:=]\s*\S+/gi, '$1=[redacted]')

  return { name, message }
}

async function start() {
  try {
    dns.setServers(['8.8.8.8', '8.8.4.4'])
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured')
    }
    await connectDatabase()
    await new Promise((resolve, reject) => {
      const server = app.listen(port)
      server.once('listening', () => {
        console.log(`Skill Circle server listening on port ${port}`)
        resolve()
      })
      server.once('error', reject)
    })
  } catch (error) {
    const details = sanitizedErrorDetails(error)
    console.error('Server startup failed. Check environment configuration and database connectivity.')
    console.error(`Underlying error: ${details.name}: ${details.message}`)
    await mongoose.disconnect()
    process.exit(1)
  }
}

start()
