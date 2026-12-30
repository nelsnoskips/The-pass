import { noStore, register } from "@/lib/pinterest/connector";

export async function POST(req: Request) {
  const client = register((await req.json().catch(() => null))?.redirect_uris);
  return client ? noStore(client, 201) : noStore({ error: "invalid_redirect_uri" }, 400);
}
