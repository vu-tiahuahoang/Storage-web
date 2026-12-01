import { sql } from "drizzle-orm";
import { db } from "./index";

async function main() {
    const result = await db.execute(sql`SELECT version()`);
    console.log("Kết nối DB thành công: ");
    console.log(result.rows[0]);
    process.exit(0);
}

main();