/**
 * The connect page. It skips the root layout on purpose: the layout loads
 * analytics, and Pinterest's sign-in code is in the address when the
 * callback serves this same page.
 */
type View = "ready" | "connected" | "cancelled" | "failed" | "setup" | "studio";

const MESSAGE: Record<View, string> = {
  ready: "", connected: "",
  cancelled: "Pinterest wasn’t connected. You can try again whenever you like.",
  failed: "Pinterest couldn’t finish signing you in. Please try again.",
  setup: "Pinterest isn’t set up on this site yet.",
  studio: "Sign in to the studio first, then press Connect in Claude again.",
};

function shell(title: string, body: string, status: number) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Madison 4</title><link rel="icon" href="/m4/icon.svg"><style>
@font-face{font-family:Geist;src:url(/m4/fonts/geist.woff2) format("woff2");font-weight:100 900;font-display:swap}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;background:#0b0d12;color:#f5f6f8;font:16px/1.5 Geist,system-ui,sans-serif}
main,header{max-width:980px;margin:auto;padding:28px 20px}main{padding-bottom:140px}h1{font-size:clamp(34px,6vw,54px);line-height:1.05;letter-spacing:-.03em;margin:24px 0 14px;max-width:14ch}h2{font-size:22px;margin:36px 0 12px}
p{max-width:60ch;color:#b9bfcc;margin:0 0 16px}a{color:inherit}button,.btn{font:500 16px/1 Geist,system-ui,sans-serif;min-height:46px;padding:0 20px;border-radius:99px;border:1px solid #4d5568;background:none;color:inherit;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}
.go{background:#3d5afe;border-color:#3d5afe}button:disabled{opacity:.45;cursor:default}:focus-visible{outline:3px solid #8f9dff;outline-offset:3px}.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
#boards button[aria-pressed=true]{background:#f5f6f8;color:#0b0d12}#pins{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;padding:0;margin:0;list-style:none}
#pins label{display:block;border-radius:14px;overflow:hidden;border:3px solid transparent;cursor:pointer;background:#171a22}#pins label:has(:checked){border-color:#8f9dff}#pins label:has(:focus-visible){outline:3px solid #8f9dff;outline-offset:2px}
#pins img{display:block;width:100%;height:210px;object-fit:contain}#pins input{display:block;margin:10px;width:22px;height:22px;accent-color:#3d5afe}#pins a{font-size:14px;color:#b9bfcc;display:inline-block;padding:8px 2px}
#bar{position:sticky;bottom:0;background:#0b0d12;border-top:1px solid #262a33;padding:14px 0;margin-top:20px}#bar p,#msg{margin:0;font-size:15px}#msg{min-height:24px;margin-top:14px;color:#f5f6f8}
textarea{width:100%;min-height:170px;background:#12151c;color:inherit;border:1px solid #4d5568;border-radius:14px;padding:14px;font:inherit}
</style></head><body>${body}</body></html>`;
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
      "Content-Security-Policy":
        "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' https://i.pinimg.com; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    },
  });
}

export function pinterestPage(view: View, status = 200) {
  return shell("Connect Pinterest", `<header class="row" style="justify-content:space-between"><a href="/"><img src="/m4/logo-reversed.svg" alt="Madison 4" height="30"></a><button id="off" ${view === "connected" ? "" : "hidden"}>Disconnect Pinterest</button></header>
<main><section id="intro" ${view === "connected" ? "hidden" : ""}><h1>Show us the look you like.</h1><p>Connect Pinterest, choose a board and pick a few Pins. Claude describes their style for your photo request.</p><p>We can only look at your boards and Pins. We don’t save them. Secret boards aren’t included.</p>${view === "setup" ? "" : view === "studio" ? '<a class="btn go" href="/studio/login">Sign in to the studio</a>' : '<a class="btn go" href="/auth/pinterest/start">Connect Pinterest</a>'}</section>
<section id="app" ${view === "connected" ? "" : "hidden"}><h1>Choose a board.</h1><div class="row" id="boards" role="group" aria-label="Your Pinterest boards"></div>
<div id="pinBox" hidden><h2 id="boardName"></h2><p>Pick up to 4 Pins. They come from Pinterest.</p><ul id="pins"></ul><div class="row" style="margin-top:16px"><button id="more" hidden>Show more</button></div><div id="bar" class="row"><button class="go" id="describe" disabled>Describe this style</button><p id="picked">The Pins you pick are sent to Claude, an AI service.</p></div></div>
<div id="result" hidden><h2><label for="text">The style, in words</label></h2><p>Change anything you like. This text disappears when you close the page.</p><textarea id="text"></textarea><div class="row" style="margin-top:12px"><button class="go" id="copy">Copy for my photo request</button></div></div></section>
<p id="msg" role="status">${MESSAGE[view]}</p></main><script src="/m4/pinterest.js" defer></script>`, status);
}

/**
 * The last step when someone connects from Claude. It is a link they press
 * rather than a redirect: Pinterest doesn't allow a second redirect, and it
 * gives them a moment to stop if they didn't start this themselves.
 */
export function continuePage(to: string | null) {
  const body = to
    ? `<h1>Pinterest is ready.</h1><p>Claude will be able to look at your boards and Pins. It can’t change anything. Only continue if you started this in Claude.</p><a class="btn go" href="${to.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">Continue to Claude</a>`
    : `<h1>Pinterest wasn’t connected.</h1><p>You can close this page and try again from Claude.</p>`;
  return shell("Connect Pinterest to Claude", `<main><img src="/m4/logo-reversed.svg" alt="Madison 4" height="30">${body}</main>`, 200);
}
