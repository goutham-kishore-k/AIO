const readEnv = (
  key: keyof ImportMetaEnv | string,
  {
    defaultValue,
    required = false,
  }: { defaultValue?: string; required?: boolean } = {}
): string => {
  const value = (import.meta.env as Record<string, string | undefined>)[key]

  if (value !== undefined && `${value}`.trim() !== '') {
    return value
  }

  if (defaultValue !== undefined) {
    return defaultValue
  }

  if (required) {
    throw new Error(`Missing environment variable: ${key}`)
  }

  console.warn(`Environment variable ${key} not set; using empty string`)
  return ''
}

const auth0Domain = readEnv('VITE_AUTH0_DOMAIN', { required: true })

export const appEnv = {
  apiUrl: readEnv('VITE_API_URL', { required: true }),
  auth0Domain,
  auth0ClientId: readEnv('VITE_AUTH0_CLIENT_ID', { required: true }),
  auth0CallbackUrl: readEnv('VITE_AUTH0_CALLBACK_URL', {
    defaultValue: `${window.location.origin}/callback`,
  }),
  auth0Audience: readEnv('VITE_AUTH0_AUDIENCE', {
    defaultValue: auth0Domain ? `https://${auth0Domain}/api/v2/` : '',
  }),
  auth0Scope: 'openid profile email',
}

export type AppEnv = typeof appEnv
