// Run against an isolated Chromium remote-debugging profile. See docs/PRODUCT_SCREENS.md.
import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const targets = await (
  await fetch((process.env.CDP_URL || "http://127.0.0.1:9224") + "/json")
).json();
const ws = new WebSocket(
  targets.find((t) => t.type === "page").webSocketDebuggerUrl,
);
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});
let id = 0;
const pending = new Map();
ws.addEventListener("message", (event) => {
  const m = JSON.parse(event.data);
  const p = pending.get(m.id);
  if (p) {
    clearTimeout(p.timer);
    pending.delete(m.id);
    if (m.error) p.reject(new Error(JSON.stringify(m.error)));
    else p.resolve(m.result);
  }
});
function call(method, params = {}) {
  return new Promise((resolve, reject) => {
    const key = ++id;
    const timer = setTimeout(() => {
      pending.delete(key);
      reject(new Error("Timeout: " + method));
    }, 45000);
    pending.set(key, { resolve, reject, timer });
    ws.send(JSON.stringify({ id: key, method, params }));
  });
}
async function evaluate(expression) {
  const r = await call("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
async function ready(expression) {
  for (let n = 0; n < 160; n++) {
    if (await evaluate(expression)) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Page condition failed: " + expression);
}
async function screenshot(name) {
  await evaluate("document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))");
  const r = await call("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: false,
  });
  await writeFile("docs/screenshots/" + name, Buffer.from(r.data, "base64"));
}

async function click(label) {
  await evaluate(
    `(()=>{const el=[...document.querySelectorAll('button,[role=button],[role=tab]')].find(e=>e.offsetParent!==null&&(e.getAttribute('aria-label')===${JSON.stringify(label)}||e.textContent.trim()===${JSON.stringify(label)}));if(!el)throw new Error('Missing '+${JSON.stringify(label)});el.scrollIntoView({block:'center'});el.click();})()`,
  );
  await new Promise((r) => setTimeout(r, 130));
}
async function contains(text) {
  await ready(`document.body.innerText.includes(${JSON.stringify(text)})`);
}
async function shot(name) {
  await screenshot("product-web-" + name + ".png");
  assert.equal(
    await evaluate("document.documentElement.scrollWidth <= innerWidth"),
    true,
    "page overflow " + name,
  );
}

try {
  await call("Page.enable");
  await call("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1100,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await call("Page.navigate", {
    url: process.env.ADMIN_PREVIEW_URL || "http://127.0.0.1:3003",
  });
  await contains("Good foundations.");
  await new Promise((r) => setTimeout(r, 800));
  await click("BookingsPREVIEW");
  await contains("Booking workspace");
  await click("Inspect CC-DEMO-01");
  await contains("Request details");
  await shot("admin-booking");
  await click("VerificationPREVIEW");
  await click("Open sample review");
  await evaluate(
    `(()=>{const e=document.querySelector('select[aria-label="Example review outcome"]');e.value='Example: request more information';e.dispatchEvent(new Event('change',{bubbles:true}));})()`,
  );
  await click("Record simulation locally");
  await contains("Latest local note: Example: request more information");
  await shot("admin-review");
  await click("PaymentsPREVIEW");
  await contains("No transactions");
  await shot("admin-payments");
  await click("SupportPREVIEW");
  await click("Open sample case");
  await click("Mark example reviewed locally");
  await contains("Example reviewed in this session.");
  await shot("admin-support");
  await click("AuditPREVIEW");
  await contains("Example: request more information");
  await contains("Sample support response reviewed");
  await shot("admin-audit");
  await click("SettingsPREVIEW");
  await shot("admin-settings");
  await call("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await click("BookingsPREVIEW");
  await shot("admin-narrow");
  await click("VerificationPREVIEW");
  await shot("admin-review-narrow");
  console.log(
    "PASS admin: booking inspection, simulated review, support, session audit continuity, payments/settings and narrow layout. Eight screenshots.",
  );
} finally {
  ws.close();
}
