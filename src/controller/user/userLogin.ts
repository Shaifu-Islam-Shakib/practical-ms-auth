import { Request, Response, NextFunction } from 'express'
import { UserLoginDTOSchema } from '../../zod/schemas.ts'
import {ZodIssue} from 'zod'
import * as userService from '../../lib/user/index.ts'
const userLogin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsedBody = UserLoginDTOSchema.safeParse(req.body)
    if (!parsedBody.success) {
      return res.status(400).json({
        code: 400,
        message: parsedBody.error.issues.map((issue: ZodIssue) => issue.message)
      })
    }
    const{token,user} = await userService.userLogin(parsedBody.data,req)
    res.cookie('token', token, {  
      maxAge: 2* 60 * 60 * 1000,
    httpOnly: true
    });
    res.set('Authorization',`Bearer ${token}`)
    res.status(200).json({
      message:'Login successfully',
      token:token
    })
    
  } catch (err) {
    //console.error('Error:', err);
    next(err)
  }
}
export default userLogin