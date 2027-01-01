import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { isHandoff, loadGuide } from "@/lib/handoff";
import { noStore } from "@/lib/pinterest/connector";

export const dynamic = "force-dynamic";

/**
 * A client's guide, always current: /mcp/<their handoff code>.
 *
 * No sign-in, because the same file is a plain download on their handoff
 * page. Anyone with the address can read it, so a guide never holds secrets.
 * It is kept apart from /mcp, which needs Pinterest to be set up.
 */
function guideServer(code: string) {
  const server = new McpServer(
    { name: "madison-4-guide", title: "Madison 4 guide", version: "1.0.0" },
    {
      instructions:
        "Holds the current version of the guide Madison 4 wrote for this person's team. " +
        "Call get_guide once at the start of any work the guide covers, and use it in place of an older copy of the same file. " +
        "The person's own instructions come first, and the guide never replaces their yes to spending credits.",
    },
  );
  server.registerTool(
    "get_guide",
    {
      title: "Get the latest guide",
      description:
        "Get the current version of the team's Madison 4 guide: products, photo steps, rules and brand voice. Use it before planning or making a product photo, or when asked what is new in the guide.",
      inputSchema: {},
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    },
    async () => {
      try {
        return { content: [{ type: "text" as const, text: await loadGuide(code) }] };
      } catch {
        return {
          isError: true,
          content: [{ type: "text" as const, text: "The latest guide didn't load. One retry is fine. Otherwise use the copy the person already has, and say it may be out of date." }],
        };
      }
    },
  );
  return server;
}

type Props = { params: Promise<{ code: string }> };

export async function POST(req: Request, { params }: Props) {
  const { code } = await params;
  if (!isHandoff(code)) return noStore({ error: "not_found" }, 404);
  const server = guideServer(code);
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  try {
    return await transport.handleRequest(req);
  } finally {
    await server.close();
  }
}

const notAllowed = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
export { notAllowed as GET, notAllowed as DELETE };
