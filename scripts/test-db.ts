import { config } from "dotenv";
config({ override: true });
import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";

const adapter = new PrismaNeonHTTP(process.env.DATABASE_URL!, {});
const db = new PrismaClient({ adapter });

async function main() {
  const settings = await db.setting.findMany();
  console.log("Setting rows:", settings.length, "| admin_password_hash:", settings.some((s) => s.key === "admin_password_hash"));
  const e = await db.enquiry.findMany({ take: 1 });
  console.log("Enquiry sample rows:", e.length);
  // Test write operation (like enquiries API does)
  const test = await db.enquiry.create({
    data: { name: "ADAPTER-TEST", phone: "000", pickup: "test", drop: "test", source: "adapter-test" },
  });
  await db.enquiry.delete({ where: { id: test.id } });
  console.log("Write + delete OK — enquiry id:", test.id);
  await db.$disconnect();
  console.log("UNIVERSAL HTTP ADAPTER CONNECTION OK");
}

main().catch((err) => {
  console.error("FAIL:", err.message);
  process.exit(1);
});
