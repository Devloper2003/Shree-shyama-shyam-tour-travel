import { config } from "dotenv";
config();
console.log("dotenv loaded:", process.env.DATABASE_URL ? "YES, starts with: " + process.env.DATABASE_URL.slice(0, 40) : "NO");
console.log("all keys:", Object.keys(process.env).filter(k => k.includes("DATABASE") || k.includes("RESEND") || k.includes("ADMIN")).join(", ") || "none");
