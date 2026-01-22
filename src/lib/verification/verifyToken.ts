import findUserByEmail from '../user/findUserByEmail.ts'
import { BadRequestError, NotFoundError } from '../../utils/error.ts'
import { verifyToken } from '../../token/generateToken.ts'
const verifyTokens = async (token: string) => {
  if (!token) {
    throw new BadRequestError('Token is not provided')
  }
  const decodedToken = verifyToken(token)
  if (!decodedToken) {
    throw new BadRequestError('Token is not valid')
  }
  const user = await findUserByEmail(decodedToken.email)
  if (!user) {
    throw new NotFoundError('Invalid credentials')
  }
  //delete user.password
  return {
    id:user.id,
    email:user.email,
    name:user.name,
    role:user.role
  }
}
export default verifyTokens