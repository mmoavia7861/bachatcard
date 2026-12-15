#!/usr/bin/env node
/**
 * Admin password ka hash banayein (ADMIN_PASSWORD_HASH env ke liye).
 *
 * Istemal (password argument mein NA dein — terminal history mein reh jayega):
 *   node scripts/hash-admin-password.mjs
 *   phir password type karein (screen par nazar nahi aayega).
 *
 * Output hash ko Cloudflare/hosting ke env variables mein
 * ADMIN_PASSWORD_HASH ke naam se rakhein. Asal password kahin save na karein.
 */
import { pbkdf2Sync, randomBytes } from "node:crypto";
import readline from "node:readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stderr });
process.stderr.write("Admin password likhein (nazar nahi aayega): ");
// Echo band karein
rl._writeToOutput = () => {};
rl.question("", (password) => {
  rl.close();
  process.stderr.write("\n");
  if (!password || password.length < 10) {
    console.error("Password kam az kam 10 haroof ka rakhein.");
    process.exit(1);
  }
  const iterations = 310_000;
  const salt = randomBytes(16);
  const hash = pbkdf2Sync(password, salt, iterations, 32, "sha256");
  console.log(
    `pbkdf2$${iterations}$${salt.toString("base64")}$${hash.toString("base64")}`
  );
});
