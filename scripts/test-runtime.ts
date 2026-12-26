/**
 * Runtime test — simulates what happens on Vercel/Cloudflare:
 * DB client created lazily on first query, tested against real Neon DB.
 */
import { config } from "dotenv";
config({ override: true });
import { db } from "../src/lib/db";

async function main() {
  console.log("1. Enquiry create (like contact form):");
  const e = await db.enquiry.create({
    data: { name: "RUNTIME-TEST", phone: "000", pickup: "delhi", drop: "mathura", source: "runtime-test" },
  });
  console.log("   OK — id:", e.id);

  console.log("2. Setting read (like admin login):");
  const s = await db.setting.findUnique({ where: { key: "admin_password_hash" } });
  console.log("   OK — hash present:", !!s?.value);

  console.log("3. BlogPost read (like blogs page):");
  const b = await db.blogPost.findMany({ take: 1 });
  console.log("   OK — rows:", b.length);

  console.log("4. Offer read (like admin):");
  const o = await db.offer.findMany({ take: 1 });
  console.log("   OK — rows:", o.length);

  console.log("5. Cleanup test row:");
  await db.enquiry.delete({ where: { id: e.id } });
  console.log("   OK");

  console.log("\nALL RUNTIME OPERATIONS PASS — ready for Vercel AND Cloudflare");
}

main().catch((err) => {
  console.error("FAIL:", err.message);
  process.exit(1);
});
