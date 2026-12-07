// Sets (or rotates) the admin login for /admin.
//
//   npm run admin:set-password -- admin@example.com
//
// Uses DATABASE_URL from .env. Generates a strong random password and prints
// it once (set ADMIN_PASSWORD in the environment to choose your own instead).
// If a user with that email exists it is updated and made super_admin;
// otherwise, if exactly one admin user exists, that row is re-pointed at the
// new email; otherwise a new super_admin row is created.
import { randomBytes } from "node:crypto";
import postgres from "postgres";
import { hashPassword } from "../api/_lib/session.ts";

const email = process.argv[2]?.trim().toLowerCase();
if (!email || !email.includes("@")) {
  console.error("Usage: npm run admin:set-password -- <email>");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const provided = process.env.ADMIN_PASSWORD;
if (provided !== undefined && provided.length < 12) {
  console.error("ADMIN_PASSWORD must be at least 12 characters");
  process.exit(1);
}
const password = provided ?? randomBytes(18).toString("base64url");
const hash = hashPassword(password);

const sql = postgres(process.env.DATABASE_URL, { max: 1 });
try {
  await sql`alter table users add column if not exists password_hash text`;

  const byEmail = await sql`select id from users where lower(email) = ${email}`;
  const admins = await sql`select id from users where role = 'super_admin' or is_admin = true`;

  let id: string;
  if (byEmail.length > 0) {
    id = byEmail[0].id;
  } else if (admins.length === 1) {
    id = admins[0].id;
  } else {
    const [row] = await sql`
      insert into users (token_identifier, name, email, role)
      values (${`local|${email}`}, 'Influexa Admin', ${email}, 'super_admin') returning id`;
    id = row.id;
  }

  await sql`
    update users set email = ${email}, token_identifier = ${`local|${email}`},
      role = 'super_admin', password_hash = ${hash},
      name = case when name is null or name = 'Local Dev Admin' then 'Influexa Admin' else name end
    where id = ${id}`;

  console.log(`Admin login set for ${email} (user ${id}).`);
  if (provided === undefined) console.log(`Password: ${password}`);
} finally {
  await sql.end();
}
