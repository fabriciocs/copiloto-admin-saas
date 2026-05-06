import { z } from 'zod';
const EnvSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
    PORT: z.coerce.number().default(8080),
    FIREBASE_PROJECT_ID: z.string().min(1).default('copiloto-local'),
    FIRESTORE_DATABASE_ID: z.string().min(1).default('(default)'),
    GCP_PROJECT_ID: z.string().min(1).optional(),
    CORS_ORIGINS: z.string().default('http://localhost:5000,http://localhost:3000'),
    PAYMENT_GATEWAY_PROVIDER: z.enum(['mock', 'asaas']).default('mock'),
    ASAAS_BASE_URL: z.string().url().optional(),
    ASAAS_API_KEY: z.string().optional(),
    ASAAS_WEBHOOK_SECRET: z.string().optional(),
    LOG_LEVEL: z.string().default('info')
});
export const env = EnvSchema.parse(process.env);
