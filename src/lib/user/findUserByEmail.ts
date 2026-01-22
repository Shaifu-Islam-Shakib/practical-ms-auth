import db from '../../db/index.ts'
const findUserByEmail = async (email:string)=>{
  const isUserExist =await db.query.user.findFirst({
    where:(user,{eq}) =>eq(user.email,email)
  })
  return isUserExist
}
export default findUserByEmail