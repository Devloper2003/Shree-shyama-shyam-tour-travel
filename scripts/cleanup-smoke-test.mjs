// Cleanup script: removes the smoke-test enquiry row created during edge testing.
// Run: node scripts/cleanup-smoke-test.mjs
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}
const sql = neon(url);
const res = await sql`
  DELETE FROM "Enquiry"
  WHERE source = 'smoke-test' AND name LIKE 'CF-%-SMOKE-TEST'
  RETURNING id, name, "createdAt"
`;
console.log("Deleted rows:", JSON.stringify(res, null, 2));
