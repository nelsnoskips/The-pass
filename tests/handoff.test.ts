import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { GET as metadata } from "@/app/.well-known/oauth-protected-resource/[[...path]]/route";
import { POST } from "@/app/mcp/[code]/route";
import { isHandoff } from "@/lib/handoff";

const code = "a-client-k1k2k3";
const codes = new Set([createHash("sha256").update(code).digest("hex")]);

describe("guide connector", () => {
  it("opens listed codes only", async () => {
    expect(isHandoff(code, codes)).toBe(true);
    for (const bad of ["a-client-k1k2k4", "evil.test/x", "", `${code}.evil`]) expect(isHandoff(bad, codes)).toBe(false);
    const res = await POST(new Request("https://madisonfour.com/mcp/x", { method: "POST" }), { params: Promise.resolve({ code }) });
    expect(res.status).toBe(404);
  });

  it("never sends a guide user to the Pinterest sign-in", async () => {
    const res = await metadata(new Request("https://madisonfour.com"), { params: Promise.resolve({ path: ["mcp", code] }) });
    expect(res.status).toBe(404);
  });
});
