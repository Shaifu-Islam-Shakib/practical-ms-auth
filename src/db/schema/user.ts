import { pgTable, uuid, varchar, pgEnum, boolean, timestamp } from 'drizzle-orm/pg-core';
import { loginHistory } from './loginHistory.ts'
import { relations } from 'drizzle-orm'
import { verificationCode } from './verificationCode.ts'
export const Role = pgEnum('account_role', ['user', 'admin'])
export const AccountStatus = pgEnum('account_status', ['pending', 'active', 'inactive', 'suspended'])
export const user = pgTable('user', {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar('name').notNull(),
  email: varchar('email').unique().notNull(),
  password: varchar('password').notNull(),
  role: Role('role').default('user').notNull(),
  verified: boolean('verified').notNull().default(false),
  status: AccountStatus('status').notNull().default('pending'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})
export const userRelation = relations(user, ({ many }) => ({
  loginHistories: many(loginHistory),
  verificationCodes: many(verificationCode)
}))