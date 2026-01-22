import { schema } from '../../db/schema/index.ts'
import db from '../../db/index.ts';
type LoginHistory = {
  userId: string,
  ipAddress: string | undefined,
  userAgent: string | undefined,
  attempt: 'success' | 'failed',
}
export const createLoginHistory = async (info: LoginHistory) => {
  const [loginHistory] = await db.insert(schema.loginHistory).values(info).returning()
  console.log(loginHistory);
  return loginHistory
}