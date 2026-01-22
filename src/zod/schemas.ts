import { z } from 'zod'
import {
  LoginAttempt, VerificationStatus, VerificationType, Role,
  AccountStatus,
} from "../db/schema/index.ts"

function drizzleEnumToZod<T extends readonly [string, ...string[]]>(drizzleEnum: { enumValues: T }) {
  if (drizzleEnum.enumValues.length === 0) {
    throw new Error('Enum values array cannot be empty');
  }
  return z.enum(drizzleEnum.enumValues);
}

export const CreateUserDTOSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email().min(1, 'Email is required'),
  password: z.string().min(4, 'password is required'),
  role: drizzleEnumToZod(Role).default('user'),
  status: drizzleEnumToZod(AccountStatus).default('pending'),
  verified: z.boolean().default(false)
})

export const CreateLoginHistoryDTOSchema = z.object({

  userId: z.string(),
  ipAddress: z.string().optional(),
  userAgent: z.string().optional(),
  attempt: drizzleEnumToZod(LoginAttempt).default('success')

})

export const UserLoginDTOSchema = z.object({
  email: z.string().email(),
  password: z.string()
})

export const VerficationCodeDTOSchema = z.object({
  userId: z.string().uuid().min(1, 'userid us required'),
  code: z.string().min(5, 'code is required'),
  status: drizzleEnumToZod(VerificationStatus).default('pending'),
  type: drizzleEnumToZod(VerificationType).default('account_activation'),
  expiredAt: z.date().optional(),
  verifiedAt: z.date().optional()

})


export const VerifyEmailDTOSchema =z.object({
  email:z.string().email(),
  code:z.string()
})

export type VerifyEmailDTO = z.infer<typeof VerifyEmailDTOSchema>
export type CreateUserDTO = z.infer<typeof CreateUserDTOSchema>
export type UserLoginDTO = z.infer<typeof UserLoginDTOSchema>
export type VerficationCodeDTO = z.infer<typeof VerficationCodeDTOSchema>

//export const CreateVerificationCodeDTOSchema = z.object({})