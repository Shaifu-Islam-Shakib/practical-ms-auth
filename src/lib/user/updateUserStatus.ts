import db from '../../db/index.ts'
//import {AccountStatus} from '../../db/schema/user.ts'
import { AccountStatus, schema } from '../../db/schema/index.ts'
import { eq } from 'drizzle-orm'
type StatusType = typeof schema.user.$inferInsert.status
type Data = {
  verified: boolean,
  status:StatusType,
  userId: string
}
const updateUserStatus = async (data: Data) => {
  const { verified, status, userId } = data
  //update user status 
  const [updateResult] = await db.update(schema.user).set({ verified: verified, status: status }).where(eq(schema.user.id, userId)).returning()
  return updateResult
}
export default updateUserStatus