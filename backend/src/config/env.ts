import path from 'path'
import dotenv from 'dotenv'

const nodeEnv = process.env.NODE_ENV || 'development'
const envFile = path.resolve(process.cwd(), `.env.${nodeEnv}`)

dotenv.config({ path: envFile })
dotenv.config()

const isProd = nodeEnv === 'production'

type EnvOptions = {
  defaultValue?: string
  required?: boolean
}

const readEnv = (key: string, options: EnvOptions = {}): string => {
  const rawValue = process.env[key]
  if (rawValue !== undefined && `${rawValue}`.trim() !== '') {
    return rawValue
  }

  if (options.defaultValue !== undefined) {
    return options.defaultValue
  }

  if (options.required || isProd) {
    throw new Error(`Missing required environment variable: ${key}`)
  }

  return ''
}

const parseNumber = (value: string, fallback: number): number => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

const parseOrigins = (origins: string): string[] => {
  return origins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

export const env = {
  nodeEnv,
  port: parseNumber(readEnv('PORT', { defaultValue: '5000' }), 5000),
  corsOrigins: parseOrigins(readEnv('CORS_ORIGIN', { defaultValue: 'http://localhost:4041' })),
  mongoUri: readEnv('MONGODB_URI', { required: true }),
  dbName: readEnv('DB_NAME', { defaultValue: 'aio-square' }),
  jwtSecret: readEnv('JWT_SECRET', { required: true }),
  jwtExpire: readEnv('JWT_EXPIRE', { defaultValue: '7d' }),
  encryptionKey: readEnv('ENCRYPTION_KEY', { required: true }),
  encryptionAlgorithm: readEnv('ENCRYPTION_ALGORITHM', { defaultValue: 'aes-256-cbc' }),
  auth0Domain: readEnv('AUTH0_DOMAIN', { defaultValue: '' }),
  auth0Audience: readEnv('AUTH0_AUDIENCE', { defaultValue: '' }),
  aiApiKey: readEnv('AI_API_KEY', { defaultValue: '' }),
  aiModel: readEnv('AI_MODEL', { defaultValue: 'gpt-4' }),
  maxFileSize: parseNumber(readEnv('MAX_FILE_SIZE', { defaultValue: '10485760' }), 10485760),
  uploadDir: readEnv('UPLOAD_DIR', { defaultValue: './uploads' }),
  smtpHost: readEnv('SMTP_HOST', { defaultValue: '' }),
  smtpPort: parseNumber(readEnv('SMTP_PORT', { defaultValue: '587' }), 587),
  smtpUser: readEnv('SMTP_USER', { defaultValue: '' }),
  smtpPass: readEnv('SMTP_PASS', { defaultValue: '' }),
}

export type AppEnv = typeof env
