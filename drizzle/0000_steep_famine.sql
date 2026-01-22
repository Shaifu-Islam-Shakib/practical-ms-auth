CREATE TYPE "public"."account_status" AS ENUM('pending', 'active', 'inactive', 'suspended');--> statement-breakpoint
CREATE TYPE "public"."login_attempt" AS ENUM('success', 'failed');--> statement-breakpoint
CREATE TYPE "public"."account_role" AS ENUM('user', 'admin');--> statement-breakpoint
CREATE TYPE "public"."verification_status" AS ENUM('pending', 'used', 'expired');--> statement-breakpoint
CREATE TYPE "public"."verification_type" AS ENUM('account_activation', 'phone_change', 'password_reset', 'email_change');--> statement-breakpoint
CREATE TABLE "loginHistory" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"ipAddress" varchar,
	"user_agent" varchar,
	"attempt" "login_attempt" DEFAULT 'success',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar NOT NULL,
	"email" varchar NOT NULL,
	"password" varchar NOT NULL,
	"role" "account_role" DEFAULT 'user' NOT NULL,
	"verified" boolean DEFAULT false NOT NULL,
	"status" "account_status" DEFAULT 'pending' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verificationCode" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"status" "verification_status" DEFAULT 'pending',
	"code" varchar NOT NULL,
	"type" "verification_type" DEFAULT 'account_activation',
	"issued_at" timestamp DEFAULT now(),
	"expired_at" timestamp,
	"verified_at" timestamp
);
--> statement-breakpoint
ALTER TABLE "loginHistory" ADD CONSTRAINT "loginHistory_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "verificationCode" ADD CONSTRAINT "verificationCode_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;