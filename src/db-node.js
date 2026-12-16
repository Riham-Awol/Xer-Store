// Database adapter for Node.js (built-in SQLite, Node >= 22.13).
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

export function openNodeDb(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(path.join(dataDir, 'xer-store.db'));
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  db.exec(fs.readFileSync(path.join(ROOT, 'migrations', '0001_init.sql'), 'utf8'));
  return nodeAdapter(db);
}

export function nodeAdapter(db) {
  const cache = new Map();
  const prep = (sql) => {
    let s = cache.get(sql);
    if (!s) cache.set(sql, (s = db.prepare(sql)));
    return s;
  };
  return {
    async get(sql, ...params) {
      return prep(sql).get(...params) ?? null;
    },
    async all(sql, ...params) {
      return prep(sql).all(...params);
    },
    async run(sql, ...params) {
      const r = prep(sql).run(...params);
      return { changes: Number(r.changes), lastId: Number(r.lastInsertRowid) };
    },
    /** Runs [[sql, ...params], ...] as one transaction: all succeed or none do. */
    async batch(statements) {
      db.exec('BEGIN');
      try {
        for (const [sql, ...params] of statements) prep(sql).run(...params);
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    },
  };
}

// Demo data lives in demo-data.js (shared with Cloudflare). Re-exported here for older imports.
export { seedDemo } from './demo-data.js';
