// Small headless-Chrome-over-CDP helper for the deck clip scripts.
// Each page() gets its own browser context, so every "phone" has its own storage.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
const WebSocket = createRequire("E:/Projects/Codex/city-hunt/package.json")("ws");
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch({ port = 9351, profile }) {
  fs.rmSync(profile, { recursive: true, force: true });
  const chrome = spawn(
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--mute-audio", "--autoplay-policy=no-user-gesture-required", "about:blank"],
    { stdio: "ignore" },
  );
  let ver;
  for (let i = 0; i < 75 && !ver; i++) {
    await sleep(200);
    ver = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.json()).catch(() => null);
  }
  if (!ver) throw new Error("Chrome did not start");
  const ws = new WebSocket(ver.webSocketDebuggerUrl, { maxPayload: 256 * 1024 * 1024 });
  await new Promise((r) => ws.once("open", r));
  let n = 0;
  const pending = new Map(),
    listeners = [];
  ws.on("message", (m) => {
    const msg = JSON.parse(m);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else if (msg.method) for (const l of listeners) l(msg);
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((res, rej) => {
      const k = ++n;
      pending.set(k, (msg) => (msg.error ? rej(new Error(`${method}: ${msg.error.message}`)) : res(msg.result)));
      ws.send(JSON.stringify({ id: k, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  const on = (fn) => listeners.push(fn);

  async function page(name, { width = 380, height = 822, scale = 2, init = "" } = {}) {
    const { browserContextId } = await send("Target.createBrowserContext", { disposeOnDetach: true });
    const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId: sid } = await send("Target.attachToTarget", { targetId, flatten: true });
    const s = (m, p) => send(m, p, sid);
    await s("Page.enable");
    await s("Runtime.enable");
    await s("DOM.enable");
    await s("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: true });
    await s("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await s("Emulation.setFocusEmulationEnabled", { enabled: true });
    await s("Emulation.setTimezoneOverride", { timezoneId: "Asia/Bangkok" }).catch(() => {});
    await s("Emulation.setGeolocationOverride", { latitude: 13.7466, longitude: 100.5393, accuracy: 20 });
    await send("Browser.grantPermissions", { permissions: ["geolocation", "clipboardReadWrite", "clipboardSanitizedWrite"], browserContextId }).catch(() => {});
    if (init) await s("Page.addScriptToEvaluateOnNewDocument", { source: init });
    on((msg) => {
      if (msg.sessionId !== sid) return;
      if (msg.method === "Runtime.exceptionThrown") console.log(`[${name}] ERR`, (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text || "").slice(0, 300));
      if (msg.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(msg.params.type)) console.log(`[${name}] ${msg.params.type}`, msg.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 300));
    });
    const evaluate = async (expr) => {
      const r = await s("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error(`[${name}] eval: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}\n${expr.slice(0, 200)}`);
      return r.result.value;
    };
    const p = {
      name,
      sid,
      send: s,
      evaluate,
      async goto(url) {
        await s("Page.navigate", { url });
        await p.waitFor("document.readyState === 'complete'");
      },
      async waitFor(expr, timeout = 20000) {
        const t0 = Date.now();
        for (;;) {
          const v = await evaluate(`(()=>{try{return !!(${expr})}catch{return false}})()`).catch(() => false);
          if (v) return;
          if (Date.now() - t0 > timeout) throw new Error(`[${name}] timed out waiting for: ${expr}`);
          await sleep(120);
        }
      },
      // Click the first visible element matching css (optionally containing text).
      async click(css, text) {
        const ok = await evaluate(`(()=>{const els=[...document.querySelectorAll(${JSON.stringify(css)})].filter(e=>e.offsetParent||e.getClientRects().length);const el=${text ? `els.find(e=>e.textContent.includes(${JSON.stringify(text)}))` : "els[0]"};if(!el)return false;el.click();return true})()`);
        if (!ok) throw new Error(`[${name}] nothing to click: ${css} ${text || ""}`);
      },
      async setFile(css, file) {
        const { root } = await s("DOM.getDocument", { depth: -1, pierce: true });
        const { nodeIds } = await s("DOM.querySelectorAll", { nodeId: root.nodeId, selector: css });
        if (!nodeIds.length) throw new Error(`[${name}] no file input ${css}`);
        await s("DOM.setFileInputFiles", { nodeId: nodeIds[0], files: [file] });
      },
      async shot(file) {
        const { data } = await s("Page.captureScreenshot", { format: "png" });
        fs.writeFileSync(file, Buffer.from(data, "base64"));
      },
    };
    return p;
  }
  return {
    send,
    on,
    page,
    async close() {
      try {
        await send("Browser.close");
      } catch {}
      ws.close();
      chrome.kill();
    },
  };
}
