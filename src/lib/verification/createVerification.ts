import db from '../../db/index.ts';
import { schema } from '../../db/schema/index.ts'
import { VerficationCodeDTO } from '../../zod/schemas.ts'
type CodeVerification = {
  userId: string,
  expiredAt: Date,
  code: string
}
const createVerification = async (data: CodeVerification) => {
  const {userId,code,expiredAt} = data
  await db.insert(schema.verificationCode).values({userId:userId,
    code:code,
    expiredAt:expiredAt
  }).returning()
}
export default createVerification