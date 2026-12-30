import { boards } from "@/lib/pinterest/client";
import { json, withPinterest } from "@/lib/pinterest/guard";

export const dynamic = "force-dynamic";

export const GET = () => withPinterest(async (token) => json({ boards: await boards(token) }));
