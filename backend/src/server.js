import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'

import authRoutes from './routes/authRoutes.js'
import profileRoutes from './routes/profileRoutes.js' 

const app = express()

/**
 * Middleware
 */
app.use(cors())
app.use(express.json())

/**
 * Health check route
 */
app.get('/', (req, res) => {
  res.json({
    message: 'GeoLoop backend running',
  })
})

/**
 * Routes
 */
app.use('/auth', authRoutes)
app.use('/profile', profileRoutes)  // ✅ ADD THIS

/**
 * Server start
 */
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})