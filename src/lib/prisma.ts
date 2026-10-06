import "server-only"
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

const REQUIRED_ENV = ['DB_HOST', 'DB_USER', 'DB_PASS', 'DB_NAME'] as const

function readDbConfig() {
  const missing = REQUIRED_ENV.filter((key) => !process.env[key])
  if (missing.length > 0) {
    throw new Error(`[prisma] Missing environment variables: ${missing.join(', ')}`)
  }

  const port = Number(process.env.DB_PORT ?? 3306)
  const connectionLimit = Number(process.env.DB_CONNECTION_LIMIT ?? 3)

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`[prisma] Invalid DB_PORT: ${process.env.DB_PORT}`)
  }
  if (!Number.isInteger(connectionLimit) || connectionLimit <= 0) {
    throw new Error(`[prisma] Invalid DB_CONNECTION_LIMIT: ${process.env.DB_CONNECTION_LIMIT}`)
  }

  return {
    host: process.env.DB_HOST as string,
    port,
    user: process.env.DB_USER as string,
    password: process.env.DB_PASS as string,
    database: process.env.DB_NAME as string,
    connectionLimit,
  }
}

function createPrismaClient() {
  const config = readDbConfig()
 

  const adapter = new PrismaMariaDb({
    host: config.host?.trim(),
    port: config.port,
    user: config.user?.trim(),
    password: config.password,
    database: config.database?.trim(),

    // Keep the pool small on shared hosting (LVE process/thread limits).
    connectionLimit: config.connectionLimit,

    // Fail fast instead of hanging when the DB is unreachable (milliseconds).
    connectTimeout: 10_000,
    acquireTimeout: 10_000,

    // Drop idle connections before MySQL's wait_timeout kills them (seconds).
    idleTimeout: 120,

    // Needed for MySQL 8 caching_sha2_password over a non-SSL localhost connection.
    allowPublicKeyRetrieval: true,
  })

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['error'],
  })
}

type PrismaClientSingleton = ReturnType<typeof createPrismaClient>

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClientSingleton
}

// One client per Node process, in every environment.
export const prisma = globalForPrisma.prisma ?? createPrismaClient()
globalForPrisma.prisma = prisma