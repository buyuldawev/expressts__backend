import { logger } from "@buyuldawevv/logger";
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    PORT: z.coerce.number().int().positive().default(4000),


    MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),

    JWT_ACCESS_SECRET: z.string().min(1, "MONGODB_URI is required"),
    JWT_REFRESH_SECRET: z.string().min(1, "MONGODB_URI is required"),

    PREFIX: z.coerce.number().int().positive(),


});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    logger({message: "Invalid environment variables:", type: "error"})

    logger({message: `${z.treeifyError(parsedEnv.error)}`, type: "error"})

    process.exit(1);
}

export const env = parsedEnv.data;
export type Env = z.infer<typeof envSchema>;