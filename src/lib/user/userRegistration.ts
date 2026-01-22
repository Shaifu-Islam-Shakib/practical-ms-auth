import db from '../../db/index.ts'
import { CreateUserDTO } from '../../zod/schemas.ts'
import { schema } from '../../db/schema/index.ts'
const userRegistration = async (data: CreateUserDTO) => {

  const { name, email, password, role, status, verified } = data
  const [newUser] = await db.insert(schema.user).values({
    name, email, password, role, status, verified
  }).returning({ id: schema.user.id, name: schema.user.name, email: schema.user.email, role: schema.user.role, status: schema.user.status, verified: schema.user.verified })
  
  return newUser;
}
export default userRegistration