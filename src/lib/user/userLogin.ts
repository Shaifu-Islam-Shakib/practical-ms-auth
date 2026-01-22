import { v5 as uuidV5 } from 'uuid'
import { Request } from 'express'
import { UserLoginDTO } from '../../zod/schemas.ts'
import { getClientIp } from '../../utils/getClientIp.ts'
import findUserByEmail from './findUserByEmail.ts'
import { generateToken } from '../../token/generateToken.ts'
import { BadRequestError, UnauthenticatedError } from '../../utils/error.ts'
import { createLoginHistory } from '../loginHistory/createLoginHistory.ts'
import { match } from '../../utils/hashing.ts'
const userLogin = async (data: UserLoginDTO, req: Request) => {
  const ipAddress = getClientIp(req)
  const userAgent = req.headers['user-agent'] || 'Unknown'
  const { email, password } = data
  const user = await findUserByEmail(email)
  if (!user) {
    /*await createLoginHistory({
      ipAddress,
      userAgent,
      userId: 'null',
      attempt: 'failed'
    })*/
    throw new BadRequestError();
  }
  // compare raw password with user password 
  const isMatach = await match(password, user.password)
  if (!isMatach) {
    await createLoginHistory({
      ipAddress,
      userAgent,
      userId: user.id,
      attempt: 'failed'
    })
    throw new BadRequestError();
  }

  //check is the account is varified or not 
  if (!user.verified) {
    await createLoginHistory({
      ipAddress,
      userAgent,
      userId: user.id,
      attempt: 'failed'
    })
    throw new UnauthenticatedError()
  }
  //check is the account active or not
  if (user.status !== 'active') {
    await createLoginHistory({
      ipAddress,
      userAgent,
      userId: user.id,
      attempt: 'failed'
    })
    throw new UnauthenticatedError()
  }

  //generate the token 
  const payload = {
    name: user.name,
    email: user.email
  }
  const token = generateToken(payload)
  await createLoginHistory({
      ipAddress,
      userAgent,
      userId: user.id,
      attempt: 'success'
    })
  return { token, user }
}
export default userLogin