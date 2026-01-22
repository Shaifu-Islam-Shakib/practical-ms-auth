import { pgTable, pgEnum, uuid, varchar,timestamp } from 'drizzle-orm/pg-core'
import { user } from "./user.ts"
import { relations } from 'drizzle-orm'

export const LoginAttempt = pgEnum('login_attempt', ['success', 'failed'])
export const loginHistory = pgTable('loginHistory', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  ipAddress: varchar('ipAddress'),
  userAgent: varchar('user_agent'),
  attempt: LoginAttempt('attempt').default('success'),
  createdAt: timestamp('created_at').defaultNow()
})
export const loginHistoryRelation = relations(loginHistory, ({ one }) => ({
  user: one(user, {
    fields: [loginHistory.userId],
    references: [user.id]
  })
}))