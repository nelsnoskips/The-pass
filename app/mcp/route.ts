import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { config } from "@/lib/pinterest/client";
import { bearer, noStore, origin } from "@/lib/pinterest/connector";
import { pinterestServer } from "@/lib/pinterest/tools";

export const dynamic = "force-dynamic";

/** Claude talks to this address. Each request stands alone; nothing is kept between them. */
export async function POST(req: Request) {
  const c = config();
  if (!c) return noStore({ error: "not_configured" }, 503);
  const signIn = () =>
    noStore({ error: "invalid_token" }, 401, {
      "WWW-Authenticate": `Bearer error="invalid_token", resource_metadata="${origin(c)}/.well-known/oauth-protected-resource/mcp"`,
    });
  const token = bearer(c, req);
  if (!token) return signIn();

  let signedOut = false;
  const server = pinterestServer(token, () => { signedOut = true; });
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  try {
    const res = await transport.handleRequest(req);
    // Only a 401 makes Claude offer to reconnect; a tool error doesn't.
    return signedOut ? signIn() : res;
  } finally {
    await server.close();
  }
}

const notAllowed = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
export { notAllowed as GET, notAllowed as DELETE };
