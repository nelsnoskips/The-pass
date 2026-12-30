import { afterEach, describe, expect, it, vi } from "vitest";
import { authorizeUrl, exchange, imageUrl, pins, seal, unseal } from "@/lib/pinterest/client";

const c = { id: "1", secret: "s3cret", redirect: "https://madisonfour.com/auth/pinterest/callback" };
afterEach(() => vi.unstubAllGlobals());

describe("pinterest", () => {
  it("asks for read access to boards and Pins only", () => {
    const q = new URL(authorizeUrl(c, "st")).searchParams;
    expect(q.get("scope")).toBe("boards:read,pins:read");
    expect(q.get("redirect_uri")).toBe(c.redirect);
    expect(q.get("state")).toBe("st");
  });

  it("encrypts the token and rejects tampering, another key and expiry", () => {
    const v = seal("session", { token: "tok_abc" }, 3600, c.secret);
    expect(Buffer.from(v, "base64url").toString("latin1")).not.toContain("tok_abc");
    expect(unseal("session", v, c.secret)).toEqual({ token: "tok_abc" });
    expect(unseal("access", v, c.secret)).toBeNull();
    expect(unseal("session", v, "other")).toBeNull();
    const bad = Buffer.from(v, "base64url");
    bad[bad.length - 1] ^= 1;
    expect(unseal("session", bad.toString("base64url"), c.secret)).toBeNull();
    expect(unseal("session", seal("session", { token: "tok_abc" }, -1, c.secret), c.secret)).toBeNull();
    expect(unseal("session", "junk", c.secret)).toBeNull();
  });

  it("only accepts images on Pinterest's image host", () => {
    const pin = (url: string) => ({ media: { images: { "600x": { url } } } });
    expect(imageUrl(pin("https://i.pinimg.com/600x/a.jpg"), "600x")).toBe("https://i.pinimg.com/600x/a.jpg");
    expect(imageUrl(pin("https://i.pinimg.com.evil.test/a.jpg"), "600x")).toBeNull();
    expect(imageUrl(pin("http://169.254.169.254/"), "600x")).toBeNull();
    expect(imageUrl({}, "600x")).toBeNull();
  });

  it("drops the refresh token", async () => {
    vi.stubGlobal("fetch", async () => Response.json({ access_token: "a", refresh_token: "r", expires_in: 60 }));
    expect(await exchange(c, "code")).toEqual({ token: "a", seconds: 60 });
  });

  it("recognises Pinterest's access refusal and does not retry it", async () => {
    const f = vi.fn(async () => Response.json({ code: 29, message: "PINNER_DATA_ACCESS_DENIED: no" }, { status: 403 }));
    vi.stubGlobal("fetch", f);
    await expect(pins("t", "1", "")).rejects.toMatchObject({ code: "not_approved" });
    expect(f).toHaveBeenCalledTimes(1);
  });
});
