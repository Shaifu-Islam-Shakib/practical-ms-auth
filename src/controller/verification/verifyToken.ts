import { Request, Response, NextFunction } from 'express'
import * as verificationService from '../../lib/verification/index.ts'
const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = req.body
    const user = await verificationService.verifyTokens(token)
    res.status(200).json({
      message: 'hello world'
    })
  } catch (err) {
    //console.error('Error:', err);
    next(err)
  }
}
export default verifyToken