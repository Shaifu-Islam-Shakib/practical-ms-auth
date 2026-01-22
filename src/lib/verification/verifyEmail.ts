import db from '../../db/index.ts'
import { VerifyEmailDTO } from "../../zod/schemas.ts"
import { NotFoundError, BadRequestError } from '../../utils/error.ts'
import { findUserByEmail } from '../user/index.ts'
import { updateUserStatus } from '../user/index.ts'
const verifyEmail = async (data: VerifyEmailDTO) => {
  const { email, code } = data

  // check if the user with that  email is exist
  const user = await findUserByEmail(email)
  if (!user) {
    throw new NotFoundError(`User with that email: ${email} is not exist `)
  }


  //check if the user with that code exist 
  const isCodeExist = await db.query.verificationCode.findFirst({
    where: (verificationCode, { and, eq }) => and(
      eq(verificationCode.userId, user.id),
      eq(verificationCode.code, code)
    )
  })
  if (!isCodeExist) {
    throw new NotFoundError('Invalid  verification Code');
  }
  if (isCodeExist.status === 'used') {
    throw new BadRequestError('Code is already used')
  }

  //check if verification code jas expiration 
  if (!isCodeExist.expiredAt) {
    throw new BadRequestError('Code has no expiration')
  }
  //check if the code has expired     
  if (isCodeExist.expiredAt < new Date()) {
    throw new BadRequestError('Verificatikn code has expired')
  }

  //update user with status
  const result = await updateUserStatus({ userId: user.id, verified: true, status: 'active' })
return result
}
export default verifyEmail