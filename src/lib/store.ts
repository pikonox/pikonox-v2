import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { MongoClient, ObjectId, type Db } from "mongodb";
import type { Enquiry } from "./types";

/**
 * Where the site keeps its data.
 *
 * - With MONGODB_URI set, everything lives in MongoDB: page content, blog
 *   posts, enquiries, admin accounts and the list of uploaded files (the
 *   files themselves are on Cloudinary, see cloudinary.ts).
 * - Without it, a local SQLite file is used so the site still runs on a
 *   developer's machine. That fallback cannot store uploads.
 */
export type StoreKind = "mongodb" | "file";

export type NewEnquiry = Omit<Enquiry, "id" | "createdAt" | "read">;

export function storeKind(): StoreKind {
  return process.env.MONGODB_URI ? "mongodb" : "file";
}

// ---------- MongoDB ----------

type MongoCache = { client?: Promise<MongoClient> };
const mongoCache = globalThis as unknown as { __pikonoxMongo?: MongoCache };

async function mongo(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set.");
  const cache = (mongoCache.__pikonoxMongo ??= {});
  cache.client ??= new MongoClient(uri, { maxPoolSize: 10 }).connect().catch((err) => {
    cache.client = undefined;
    throw err;
  });
  const client = await cache.client;
  return client.db(databaseName(uri));
}

/** MONGODB_DB if set, else the database named in the connection string, else "pikonox". */
function databaseName(uri: string) {
  if (process.env.MONGODB_DB) return process.env.MONGODB_DB;
  const fromUri = uri.replace(/^mongodb(\+srv)?:\/\//, "").split("?")[0].split("/")[1];
  return fromUri || "pikonox";
}

type ContentDoc = { _id: string; value: unknown; updatedAt: Date };
type EnquiryDoc = Omit<Enquiry, "id" | "createdAt"> & { _id?: ObjectId; createdAt: Date };

// ---------- Local file fallback ----------

type FileCache = { ready?: Promise<import("@libsql/client").Client> };
const fileCache = globalThis as unknown as { __pikonoxFile?: FileCache };

async function file() {
  const cache = (fileCache.__pikonoxFile ??= {});
  cache.ready ??= (async () => {
    const { createClient } = await import("@libsql/client");
    const url = process.env.DATABASE_URL ?? "file:./data/pikonox.db";
    if (url.startsWith("file:")) mkdirSync(dirname(url.slice(5)), { recursive: true });
    const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
    const statements = [
      `CREATE TABLE IF NOT EXISTS content (key TEXT PRIMARY KEY, json TEXT NOT NULL, updated_at TEXT NOT NULL)`,
      `CREATE TABLE IF NOT EXISTS enquiries (
         id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL, name TEXT NOT NULL,
         email TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', company TEXT NOT NULL DEFAULT '',
         services TEXT NOT NULL DEFAULT '', message TEXT NOT NULL, read INTEGER NOT NULL DEFAULT 0)`,
    ];
    // Several build workers can open the file at once; retry if it is briefly locked.
    for (let attempt = 0; ; attempt++) {
      try {
        for (const sql of statements) await client.execute(sql);
        return client;
      } catch (err) {
        if (attempt >= 5) throw err;
        await new Promise((r) => setTimeout(r, 150 * (attempt + 1)));
      }
    }
  })().catch((err) => {
    cache.ready = undefined;
    throw err;
  });
  return cache.ready;
}

// ---------- Admin accounts ----------

/** Someone who can sign in to the admin. The password is kept only as a salted hash. */
export type AdminAccount = { email: string; passwordHash: string };
type AdminDoc = { _id: string; passwordHash: string; updatedAt: Date };

// Accounts need MongoDB. With the local file fallback there are none, and the
// single ADMIN_PASSWORD from .env.local is used to sign in instead.

export async function countAdmins(): Promise<number> {
  if (storeKind() !== "mongodb") return 0;
  return (await mongo()).collection<AdminDoc>("admins").countDocuments();
}

export async function findAdmin(email: string): Promise<AdminAccount | null> {
  if (storeKind() !== "mongodb") return null;
  const doc = await (await mongo()).collection<AdminDoc>("admins").findOne({ _id: email });
  return doc ? { email: doc._id, passwordHash: doc.passwordHash } : null;
}

/** Creates the account, or replaces its password if it already exists. */
export async function saveAdmin(email: string, passwordHash: string) {
  if (storeKind() !== "mongodb") throw new Error("Admin accounts need MongoDB.");
  await (await mongo())
    .collection<AdminDoc>("admins")
    .updateOne({ _id: email }, { $set: { passwordHash, updatedAt: new Date() } }, { upsert: true });
}

// ---------- Content ----------

/** Every saved content section, keyed by section name. */
export async function readContent(): Promise<Record<string, unknown>> {
  const out: Record<string, unknown> = {};
  if (storeKind() === "mongodb") {
    const docs = await (await mongo()).collection<ContentDoc>("content").find().toArray();
    for (const doc of docs) out[doc._id] = doc.value;
    return out;
  }
  const rows = await (await file()).execute("SELECT key, json FROM content");
  for (const row of rows.rows) {
    try {
      out[String(row.key)] = JSON.parse(String(row.json));
    } catch {
      // Ignore a corrupt row; the default for that section is used instead.
    }
  }
  return out;
}

export async function writeContent(key: string, value: unknown) {
  if (storeKind() === "mongodb") {
    await (await mongo())
      .collection<ContentDoc>("content")
      .updateOne({ _id: key }, { $set: { value, updatedAt: new Date() } }, { upsert: true });
    return;
  }
  await (await file()).execute({
    sql: `INSERT INTO content (key, json, updated_at) VALUES (?, ?, ?)
          ON CONFLICT(key) DO UPDATE SET json = excluded.json, updated_at = excluded.updated_at`,
    args: [key, JSON.stringify(value), new Date().toISOString()],
  });
}

export async function deleteContent(key: string) {
  if (storeKind() === "mongodb") {
    await (await mongo()).collection<ContentDoc>("content").deleteOne({ _id: key });
    return;
  }
  await (await file()).execute({ sql: "DELETE FROM content WHERE key = ?", args: [key] });
}

// ---------- Enquiries ----------

export async function addEnquiry(e: NewEnquiry) {
  if (storeKind() === "mongodb") {
    await (await mongo())
      .collection<EnquiryDoc>("enquiries")
      .insertOne({ ...e, createdAt: new Date(), read: false });
    return;
  }
  await (await file()).execute({
    sql: `INSERT INTO enquiries (created_at, name, email, phone, company, services, message)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [new Date().toISOString(), e.name, e.email, e.phone, e.company, e.services, e.message],
  });
}

export async function listEnquiries(limit = 200): Promise<Enquiry[]> {
  if (storeKind() === "mongodb") {
    const docs = await (await mongo())
      .collection<EnquiryDoc>("enquiries")
      .find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();
    return docs.map((d) => ({
      id: String(d._id),
      createdAt: d.createdAt.toISOString(),
      name: d.name,
      email: d.email,
      phone: d.phone,
      company: d.company,
      services: d.services,
      message: d.message,
      read: d.read,
    }));
  }
  const rows = await (await file()).execute({
    sql: "SELECT * FROM enquiries ORDER BY id DESC LIMIT ?",
    args: [limit],
  });
  return rows.rows.map((r) => ({
    id: String(r.id),
    createdAt: String(r.created_at),
    name: String(r.name),
    email: String(r.email),
    phone: String(r.phone),
    company: String(r.company),
    services: String(r.services),
    message: String(r.message),
    read: Number(r.read) === 1,
  }));
}

export async function countEnquiries(): Promise<{ total: number; unread: number }> {
  if (storeKind() === "mongodb") {
    const col = (await mongo()).collection<EnquiryDoc>("enquiries");
    const [total, unread] = await Promise.all([col.countDocuments(), col.countDocuments({ read: false })]);
    return { total, unread };
  }
  const r = await (await file()).execute(
    "SELECT COUNT(*) AS total, COALESCE(SUM(read = 0), 0) AS unread FROM enquiries",
  );
  return { total: Number(r.rows[0]?.total ?? 0), unread: Number(r.rows[0]?.unread ?? 0) };
}

export async function setEnquiryRead(id: string, read: boolean) {
  if (storeKind() === "mongodb") {
    if (!ObjectId.isValid(id)) return;
    await (await mongo())
      .collection<EnquiryDoc>("enquiries")
      .updateOne({ _id: new ObjectId(id) }, { $set: { read } });
    return;
  }
  await (await file()).execute({
    sql: "UPDATE enquiries SET read = ? WHERE id = ?",
    args: [read ? 1 : 0, Number(id)],
  });
}

export async function deleteEnquiry(id: string) {
  if (storeKind() === "mongodb") {
    if (!ObjectId.isValid(id)) return;
    await (await mongo()).collection<EnquiryDoc>("enquiries").deleteOne({ _id: new ObjectId(id) });
    return;
  }
  await (await file()).execute({ sql: "DELETE FROM enquiries WHERE id = ?", args: [Number(id)] });
}

// ---------- Uploaded images and videos ----------

/**
 * One uploaded file. The file itself is on Cloudinary; this record says which
 * spot on the site it belongs to and where to show it from.
 */
export type MediaFile = {
  /** The spot it fills, for example "hero" or "work/1". */
  name: string;
  type: "image" | "video";
  /** The address the site shows it from. */
  url: string;
  /** Its id on Cloudinary, needed to delete it. */
  publicId: string;
  size: number;
  updatedAt: number;
};
type MediaDoc = Omit<MediaFile, "name" | "updatedAt"> & { _id: string; updatedAt: Date };

const fromDoc = (d: MediaDoc): MediaFile => ({
  name: d._id,
  type: d.type,
  url: d.url,
  publicId: d.publicId,
  size: d.size,
  updatedAt: d.updatedAt.getTime(),
});

export async function listMedia(): Promise<MediaFile[]> {
  if (storeKind() !== "mongodb") return [];
  const docs = await (await mongo()).collection<MediaDoc>("uploads").find().sort({ _id: 1 }).toArray();
  return docs.map(fromDoc);
}

export async function findMedia(name: string): Promise<MediaFile | null> {
  if (storeKind() !== "mongodb") return null;
  const doc = await (await mongo()).collection<MediaDoc>("uploads").findOne({ _id: name });
  return doc ? fromDoc(doc) : null;
}

/** Records an upload under `name`, replacing any earlier one with that name. */
export async function saveMedia(file: Omit<MediaFile, "updatedAt">) {
  const { name, ...rest } = file;
  await (await mongo())
    .collection<MediaDoc>("uploads")
    .updateOne({ _id: name }, { $set: { ...rest, updatedAt: new Date() } }, { upsert: true });
}

export async function deleteMedia(name: string) {
  if (storeKind() !== "mongodb") return;
  await (await mongo()).collection<MediaDoc>("uploads").deleteOne({ _id: name });
}
