// Creates an admin account, or resets its password.
//
//   npm run seed:admin -- you@example.com "your password"
//
// The email and password can also be given as ADMIN_SEED_EMAIL and
// ADMIN_SEED_PASSWORD. The account is written to the MongoDB database named
// by MONGODB_URI (read from the environment, or from .env.local). Only a
// salted hash of the password is stored.
import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { MongoClient } from "mongodb";

function fromEnvFile(key) {
  if (!existsSync(".env.local")) return undefined;
  const line = readFileSync(".env.local", "utf8")
    .split("\n")
    .find((l) => l.startsWith(`${key}=`));
  return line?.slice(key.length + 1).trim() || undefined;
}

const email = (process.argv[2] ?? process.env.ADMIN_SEED_EMAIL ?? "").trim().toLowerCase();
const password = process.argv[3] ?? process.env.ADMIN_SEED_PASSWORD ?? "";
const uri = process.env.MONGODB_URI || fromEnvFile("MONGODB_URI");

const stop = (message) => {
  console.error(message);
  process.exit(1);
};
if (!/^\S+@\S+\.\S+$/.test(email)) stop('Give the admin email, for example: npm run seed:admin -- you@example.com "your password"');
if (password.length < 10) stop("Choose a password of at least 10 characters.");
if (!uri) stop("MONGODB_URI is not set. Admin accounts are stored in MongoDB.");

// Same format as hashPassword() in src/lib/auth.ts.
const salt = randomBytes(16);
const passwordHash = `scrypt:${salt.toString("hex")}:${scryptSync(password, salt, 64).toString("hex")}`;

const fromUri = uri.replace(/^mongodb(\+srv)?:\/\//, "").split("?")[0].split("/")[1];
const dbName = process.env.MONGODB_DB || fromEnvFile("MONGODB_DB") || fromUri || "pikonox";

const client = await new MongoClient(uri, { serverSelectionTimeoutMS: 15000 }).connect();
try {
  const result = await client
    .db(dbName)
    .collection("admins")
    .updateOne({ _id: email }, { $set: { passwordHash, updatedAt: new Date() } }, { upsert: true });
  console.log(
    result.upsertedCount
      ? `Created the admin account ${email} in the "${dbName}" database.`
      : `Updated the password for ${email} in the "${dbName}" database.`,
  );
} finally {
  await client.close();
}
