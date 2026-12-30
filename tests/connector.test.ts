import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { bearer, CLAUDE_CALLBACK, issueCode, readRequest, redeem, register } from "@/lib/pinterest/connector";

const c = { id: "1", secret: "s3cret", redirect: "https://madisonfour.com/auth/pinterest/callback" };
const verifier = "v".repeat(43);
const challenge = createHash("sha256").update(verifier).digest("base64url");
const ask = (o = {}) => new URLSearchParams({
  client_id: "claude", redirect_uri: CLAUDE_CALLBACK, response_type: "code", state: "s",
  code_challenge: challenge, code_challenge_method: "S256", resource: "https://madisonfour.com/mcp", ...o,
});
const withToken = (t: string) => new Request("https://madisonfour.com/mcp", { headers: { authorization: `Bearer ${t}` } });

describe("claude connector", () => {
  it("only ever sends people back to Claude", () => {
    expect(register([CLAUDE_CALLBACK])?.client_id).toBe("claude");
    expect(register(["https://evil.test/cb"])).toBeNull();
    expect(readRequest(c, ask())).toEqual({ claudeState: "s", challenge });
    for (const bad of [{ redirect_uri: "https://evil.test" }, { resource: "https://other.test/mcp" }, { code_challenge_method: "plain" }])
      expect(readRequest(c, ask(bad))).toBeNull();
  });

  it("trades a code for access only with the right proof, and never shows the Pinterest token", () => {
    const url = issueCode(c, { claudeState: "s", challenge }, { token: "pina_x", seconds: 1e9 });
    expect(url).not.toContain("pina_x");
    const code = new URL(url).searchParams.get("code")!;
    const form = (v: string) => new URLSearchParams({ code, code_verifier: v, client_id: "claude", redirect_uri: CLAUDE_CALLBACK });
    expect(redeem(c, form("wrong"))).toBeNull();
    const t = redeem(c, form(verifier))!;
    expect(t.expires_in).toBeLessThanOrEqual(30 * 86400);
    expect(bearer(c, withToken(t.access_token))).toBe("pina_x");
    expect(bearer(c, withToken(code))).toBeNull();
  });
});
