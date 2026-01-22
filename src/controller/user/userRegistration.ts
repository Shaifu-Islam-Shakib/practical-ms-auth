import { Request, Response, NextFunction } from 'express'
import axios from 'axios'
import { ZodIssue } from 'zod'
import { CreateUserDTOSchema } from '../../zod/schemas.ts'
import { generateVerificationCode } from '../../utils/generateVerificationCode.ts'
import * as userService from '../../lib/user/index.ts'
import { verifyEmail } from '../../lib/verification/index.ts'
//import { getClientIp } from '../../utils/getClientIp.ts'
//import {EMAIL_SERVICE} from '../../config.ts'
import createVerification from '../../lib/verification/createVerification.ts'
import { hasingPassword } from '../../utils/hashing.ts'
import { USER_SERVICE, EMAIL_SERVICE } from '../../config.ts'
const userRegistration = async (req: Request, res: Response, next: NextFunction) => {
  const parsedBody = CreateUserDTOSchema.safeParse(req.body);
  if (!parsedBody.success) {
    return res.status(400).json({
      code: 400,
      error: parsedBody.error.issues.map((issue: ZodIssue) => issue.message)
    })
  }

  // check user with that email is exist or not 
  const isUserExist = await userService.findUserByEmail(parsedBody.data.email)
  if (isUserExist) {
    return res.status(409).json({
      code: 409,
      message: `User with that email: ${parsedBody.data.email} is already exist`
    })
  }

  //hasing the password
  const hashedPassword = await hasingPassword(parsedBody.data.password)
  //create new user

  const newUser = await userService.userRegistration({ ...parsedBody.data, password: hashedPassword })


  // generate verification code
  const code = generateVerificationCode()

  //create verfication
  const verificationPayload = {
    userId: newUser.id,
    code,
    expiredAt: new Date(Date.now() + 1000 * 60 * 60 * 24)
  }
  await createVerification(verificationPayload)

  //sending email 

  try {
    const { data: emailData } = await axios.post(`${EMAIL_SERVICE}/emails/send`, {
      recipient: newUser.email,
      subject: 'Email Verification',
      body: `Your verification code is :${code}`,
      source: 'user-registration'
    })
    
  } catch (err) {
    if (axios.isAxiosError(err)) {
      console.error('Axios error response:', {
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data, // This should show the actual error array
        headers: err.response?.headers
      })
    } else {
      console.error('Unexpected error:', err)
    }
    

  }

  //verify email
  //const updatedUser = await verifyEmail()

  // create user profile by using user service

  /*const { data } = await axios.post(`${USER_SERVICE}/users`, {
    authUserId: newUser.id,
    email: newUser.email,
    name: newUser.name
  })
*/
  res.status(201).json({
    message: 'User created.Check email for verification',
    data: newUser
  })
}
export default userRegistration