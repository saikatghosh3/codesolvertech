import { NextResponse } from "next/server";
import { lookup } from "node:dns/promises";
import { createConnection } from "mariadb";

export const dynamic = "force-dynamic";

const SOCKETS = ["/var/lib/mysql/mysql.sock", "/tmp/mysql.sock", "/run/mysqld/mysqld.sock"];

async function tryConnect(target: { host?: string; socketPath?: string }) {
  const started = Date.now();
  try {
    const conn = await createConnection({
      ...target,
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      allowPublicKeyRetrieval: true,
      connectTimeout: 5_000,
    });
    const [row] = await conn.query("SELECT VERSION() AS version, CURRENT_USER() AS user");
    await conn.end();
    return { target, ok: true, ms: Date.now() - started, ...row };
  } catch (error) {
    const e = error as { code?: string; errno?: number; message?: string };
    return { target, ok: false, ms: Date.now() - started, code: e.code, errno: e.errno, message: e.message };
  }
}

export async function GET(req: Request) {
  const token = process.env.DB_DEBUG_TOKEN;
  if (!token || new URL(req.url).searchParams.get("token") !== token) {
    return new NextResponse(null, { status: 404 });
  }

  const host = process.env.DB_HOST ?? "";
  const resolved = await lookup(host, { all: true }).catch((e: Error) => e.message);

  const targets = [
    ...new Set([host, "127.0.0.1", "localhost"]),
  ].map((h) => ({ host: h }) as { host?: string; socketPath?: string });
  targets.push(...SOCKETS.map((socketPath) => ({ socketPath })));

  const attempts = [];
  for (const t of targets) attempts.push(await tryConnect(t));

  return NextResponse.json({
    node: process.version,
    env: {
      DB_HOST: host,
      DB_PORT: process.env.DB_PORT ?? "3306 (default)",
      DB_USER: process.env.DB_USER,
      DB_NAME: process.env.DB_NAME,
      DB_PASS_length: process.env.DB_PASS?.length ?? 0,
      DB_CONNECTION_LIMIT: process.env.DB_CONNECTION_LIMIT,
    },
    resolved,
    attempts,
  });
}