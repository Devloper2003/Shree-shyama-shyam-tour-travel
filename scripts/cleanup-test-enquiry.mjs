// One-off cleanup: delete the CI verification test enquiry from Neon DB.
// Uses the same PrismaNeonHTTP adapter as the app (no schema/data changes).
import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";
import "dotenv/config";

const NEON_URL =
  "postgresql://neondb_owner:npg_IZosQ6mh3WTP@ep-long-butterfly-bezxsieg-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require";

const TEST_ID = process.argv[2] || "cmy4i6sx70000qd1m1xzf72h8";

async function main() {
  const adapter = new PrismaNeonHTTP(NEON_URL, {});
  const prisma = new PrismaClient({ adapter });

  const before = await prisma.enquiry.findUnique({ where: { id: TEST_ID } });
  if (!before) {
    console.log("Test enquiry not found — nothing to delete.");
    return;
  }
  const deleted = await prisma.enquiry.delete({ where: { id: TEST_ID } });
  console.log("Deleted test enquiry:", deleted.id, "| name:", deleted.name);

  const remaining = await prisma.enquiry.count();
  console.log("Remaining enquiries in DB:", remaining);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error("Cleanup failed:", e.message);
  process.exit(1);
});
