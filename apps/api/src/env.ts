import * as z from "zod"
import dotenv from "dotenv"

dotenv.config()
const envSchema = z.object({
    DATABASE_URL: z.string().min(1, "DATABASE_URL is missing"),
    JWT_SECRET: z.string().min(1, "JWT_SECRET is missing"),
    PORT: z.string().default("3000")
})

export const env = envSchema.parse(process.env);