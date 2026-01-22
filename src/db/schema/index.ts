export { loginHistoryRelation, loginHistory, LoginAttempt } from './loginHistory.ts';
export { verificationCode, VerificationStatus, VerificationType, verificationCodeRelation } from './verificationCode.ts'
export { Role, AccountStatus, userRelation, user } from './user.ts'
import { loginHistoryRelation, loginHistory, LoginAttempt } from './loginHistory.ts';
import { verificationCode, VerificationStatus, VerificationType, verificationCodeRelation } from './verificationCode.ts'
import { Role, AccountStatus, userRelation, user } from './user.ts'
export const schema = {
  loginHistoryRelation,
  loginHistory,
  LoginAttempt,
  verificationCode,
  VerificationStatus,
  VerificationType,
  verificationCodeRelation,
  Role,
  AccountStatus,
  userRelation,
  user
}