import { pgTable, uuid, varchar, pgEnum, boolean, timestamp } from 'drizzle-orm/pg-core';
import { user } from './user.ts'
import { relations } from 'drizzle-orm'

export const VerificationStatus = pgEnum('verification_status', ['pending', 'used', 'expired'])
export const VerificationType = pgEnum('verification_type', ['account_activation', 'phone_change', 'password_reset', 'email_change'])
export const verificationCode = pgTable('verificationCode', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  status: VerificationStatus('status').default('pending'),
  code:varchar('code').notNull(),
  type: VerificationType('type').default('account_activation'),
  issuedAt: timestamp('issued_at').defaultNow(),
  expiredAt: timestamp('expired_at'),
  verifiedAt: timestamp('verified_at')
})
export const verificationCodeRelation = relations(verificationCode, ({one}) => ({
  user: one(user, {
    fields: [verificationCode.userId],
    references: [user.id]
  })
}))