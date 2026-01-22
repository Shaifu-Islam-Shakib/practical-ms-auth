import bcrypt from 'bcryptjs'
export const hasingPassword = async (payload: string, saltRound: number = 10) => {
  const salt = await bcrypt.genSalt(saltRound)
  return await bcrypt.hash(payload, salt)
}
export const match = async (raw:string, hash:string) => {
  return await bcrypt.compare(raw, hash)
}