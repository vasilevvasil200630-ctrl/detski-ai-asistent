/**
 * Създава таблиците в НОВА, празна база: npm run db:migrate:empty
 *
 * Prisma подрежда миграциите по азбучен ред (0, 10, 11, 12, 13, 1, 2…), а те трябва да се
 * изпълнят по номер. Преименуване не може: живата база помни старите имена и би ги пуснала
 * пак. Затова прилагаме на стъпки — първо едноцифрените, после с двуцифрените и т.н. — така
 * редът е верен, а историята в базата е същата като на живата.
 *
 * База, която вече има таблиците, се обновява с обикновеното npm run db:migrate:deploy.
 */
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SOURCE = "prisma/migrations";
const digits = (name) => name.match(/^\d+/)?.[0].length ?? Infinity;

const all = readdirSync(SOURCE, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
const steps = [...new Set(all.map(digits))].sort((a, b) => a - b);
const dir = mkdtempSync(join(tmpdir(), "migrations-"));

let status = 0;
try {
  cpSync(join(SOURCE, "migration_lock.toml"), join(dir, "migration_lock.toml"));
  for (const step of steps) {
    for (const name of all.filter((n) => digits(n) === step)) {
      cpSync(join(SOURCE, name), join(dir, name), { recursive: true });
    }
    const run = spawnSync(process.execPath, ["node_modules/prisma/build/index.js", "migrate", "deploy"], {
      stdio: "inherit",
      env: { ...process.env, MIGRATIONS_PATH: dir },
    });
    status = run.status ?? 1;
    if (status !== 0) break;
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
process.exit(status);
