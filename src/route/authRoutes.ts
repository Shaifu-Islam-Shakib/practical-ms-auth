import express from 'express'
import * as userController from '../controller/user/index.ts'
import * as verificationService from '../controller/verification/index.ts'
const router = express.Router()

router.route('/login')
  .post(userController.userLogin)
router.route('/registration')
  .post(userController.userRegistration)
router.route('/email-verification')
  .post(verificationService.verifyEmail)
router.route('/token-verification')
  .post(verificationService.verifyToken)

export default router;