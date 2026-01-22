import express from 'express'
//import userRoutes from './userRoutes.ts'
import authRoutes from './authRoutes.ts'
const router = express.Router()
//router.use('/users',userRoutes)
router.use('/auth',authRoutes)
export default router