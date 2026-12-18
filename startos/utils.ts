import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'
import {
  AppConfig,
  defaultRememberMeTtlDays,
  storeJson,
} from './fileModels/store.json'

export const uiPort = 8080

export const binary = '/app/ovumcy'

export const appUser = 'ovumcy'

export const chownCommand: [string, ...string[]] = [
  'chown',
  '-R',
  '10001:10001',
  '/app/data',
  '/app/fence',
]

export const dbPath = '/app/data/ovumcy.db'
export const fencePath = '/app/fence/calendar-feed.fence'

export const mounts = () =>
  sdk.Mounts.of()
    .mountVolume({
      volumeId: 'main',
      subpath: null,
      mountpoint: '/app/data',
      readonly: false,
    })
    .mountVolume({
      volumeId: 'fence',
      subpath: null,
      mountpoint: '/app/fence',
      readonly: false,
    })

// Shared by the daemon and every CLI command: a CLI run with a different DB_PATH would operate on a different, empty database.
export const appEnv = async (effects: T.Effects, store: AppConfig | null) => ({
  SECRET_KEY: store?.secretKey ?? '',
  DB_DRIVER: 'sqlite',
  DB_PATH: dbPath,
  // The CLI refuses a relative fence path.
  CALENDAR_FEED_FENCE_PATH: fencePath,
  PORT: String(uiPort),
  REGISTRATION_MODE: store?.registrationOpen ? 'open' : 'closed',
  TZ: store?.timezone ?? 'UTC',

  COOKIE_SECURE: String(store?.cookieSecure ?? true),
  HSTS_ENABLED: 'false',

  // Without these, fiber sees scheme http against the browser's https Origin and its CSRF check refuses every sign-in.
  // The OS proxy strips client-supplied X-Forwarded-* before adding its own, so trusting it is safe.
  TRUST_PROXY_ENABLED: 'true',
  PROXY_HEADER: 'X-Forwarded-For',
  // The host's address on lxcbr0: the source of every proxied request.
  TRUSTED_PROXIES: `${await sdk.getOsIp(effects)},fd00:3::1`,

  // The edge limiters key on IP alone, and every Tor client shares the box's own Tor daemon
  // address, so upstream's 8 per 15m is spent by a whole household. 40 per 15m stays under
  // upstream's 100 ceiling and its 30-per-minute cap on these credential pairs.
  RATE_LIMIT_LOGIN_MAX: '40',
  RATE_LIMIT_LOGIN_WINDOW: '15m',
  // Same shared bucket, same reasoning: 2.0 split the second-factor challenge out of the login
  // budget with its own 8 per 15m, which one household's authenticators exhaust between them.
  RATE_LIMIT_TOTP_CHALLENGE_MAX: '40',
  RATE_LIMIT_TOTP_CHALLENGE_WINDOW: '15m',

  // Absolute, not sliding: upstream never extends a remembered sign-in by using the app. A value
  // outside 8–365 refuses the boot, which is why the store clamps rather than passing it through.
  REMEMBER_ME_TTL_DAYS: String(
    store?.rememberMeTtlDays ?? defaultRememberMeTtlDays,
  ),

  REMINDER_SCHEDULER_ENABLED: String(store?.reminderScheduler ?? true),
  REMINDER_SCHEDULER_HOUR: String(store?.reminderHour ?? 9),
  AUDIT_LOG_ENABLED: String(store?.auditLog ?? false),
  WEBHOOK_BLOCK_PRIVATE_ADDRESSES: String(store?.blockPrivateWebhooks ?? false),

  OIDC_ENABLED: 'false',
})

// Passwords go in `input`: upstream reads them from piped stdin and refuses argv and the environment.
export async function runCli(
  effects: T.Effects,
  args: string[],
  input?: string,
): Promise<string> {
  const store = await storeJson.read().once()

  return sdk.SubContainer.withTemp(
    effects,
    { imageId: 'ovumcy' },
    mounts(),
    'ovumcy-cli',
    async (sub) => {
      // An action can run before the service has ever started.
      await sub.execFail(chownCommand, { user: 'root' })

      const { stdout } = await sub.execFail([binary, ...args], {
        env: await appEnv(effects, store),
        user: appUser,
        input,
        // A first-ever command creates and migrates the database.
        timeout: null,
      })
      return stdout.toString()
    },
  )
}
