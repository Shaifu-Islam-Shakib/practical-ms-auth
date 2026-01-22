import { Request, Response, NextFunction } from 'express'
import { VerifyEmailDTOSchema } from '../../zod/schemas.ts'
import * as verificationService from '../../lib/verification/index.ts'
const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsedBody = VerifyEmailDTOSchema.safeParse(req.body)
  if (!parsedBody.success) {
    return res.status(400).json({
      error: parsedBody.error.issues.map(issue => issue.message)
    })
  }
const result = await verificationService.verifyEmail(parsedBody.data)
res.status(200).json({
  status:'success',
  message:'your email is verified'
})
  } catch (err) {
    console.error('Error:', err);
    next(err)
  }
}
export default verifyEmail