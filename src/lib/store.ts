/**
 * Simple JSON file store for alerts / orders / reports.
 *
 * Data project ke `data/` folder mein rehta hai (gitignored).
 * Ye abhi ke liye hai — jab site live hogi to asal database
 * (aur alerts bhejne wala system) is ki jagah lega.
 * Sirf server par istemal karein (route handlers).
 */

import { promises as fs } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");

export type StoreName = "alerts" | "orders" | "reports" | "feedback";

async function readAll<T>(name: StoreName): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, `${name}.json`), "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

async function writeAll<T>(name: StoreName, rows: T[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, `${name}.json`);
  const tmp = `${file}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(rows, null, 2), "utf8");
  await fs.rename(tmp, file);
}

// Aik hi waqt mein do writes file kharab na karein — choti si queue.
const queues = new Map<StoreName, Promise<unknown>>();
function enqueue<T>(name: StoreName, job: () => Promise<T>): Promise<T> {
  const prev = queues.get(name) ?? Promise.resolve();
  const next = prev.then(job, job);
  queues.set(name, next);
  return next;
}

export function appendRecord<T extends Record<string, unknown>>(
  name: StoreName,
  record: T
): Promise<T> {
  return enqueue(name, async () => {
    const rows = await readAll<T>(name);
    rows.push(record);
    await writeAll(name, rows);
    return record;
  });
}

export function updateRecords<T extends Record<string, unknown>>(
  name: StoreName,
  fn: (rows: T[]) => { rows: T[]; result: number }
): Promise<number> {
  return enqueue(name, async () => {
    const rows = await readAll<T>(name);
    const { rows: next, result } = fn(rows);
    await writeAll(name, next);
    return result;
  });
}

export function countRecords(name: StoreName): Promise<number> {
  return readAll(name).then((rows) => rows.length);
}
