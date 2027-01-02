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
async function input(label, value) {
  await evaluate(
    `(()=>{const e=document.querySelector('input[aria-label="'+${JSON.stringify(label)}+'"]');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,${JSON.stringify(value)});e.dispatchEvent(new Event('input',{bubbles:true}));})()`,
  );
  await new Promise((r) => setTimeout(r, 150));
}
try {
  await call("Page.enable");
  await call("Runtime.enable");
  await call("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await call("Page.navigate", {
    url: process.env.MOBILE_PREVIEW_URL || "http://127.0.0.1:8086",
  });
  await contains("Your clean.");
  await click("Find a cleaner");
  await click("Explore customer demo");
  await contains("A cleaner space starts here.");
  await shot("customer-discover");
  await input("Filter sample areas", "ZZ");
  await contains("No examples in this area");
  await shot("customer-empty");
  await input("Filter sample areas", "");
  await click("View Alex Morgan");
  await contains("Meet your cleaner");
  await shot("customer-profile");
  await click("Save cleaner");
  await contains("Remove from saved");
  await click("Plan a sample request");
  await contains("REQUEST DETAILS");
  await shot("customer-request");
  await click("4 hours");
  await click("Review sample request");
  await contains("88.00");
  await shot("customer-review");
  await click("Simulate request sent");
  await contains("A request, not a commitment.");
  await shot("customer-sent");
  await click("View sample booking");
  await shot("customer-booking");
  await click("Change or cancel information");
  await contains("Plans can change.");
  await shot("customer-changes");
  await click("Back");
  await click("Visit completion preview");
  await contains("Visit not delivered");
  await shot("customer-completion");
  await click("Back");
  await click("Receipt information");
  await contains("No receipt available");
  await shot("customer-receipt");
  await click("Back");
  await click("Payment information");
  await contains("Not payable");
  await shot("customer-payment");
  await click("Back");
  await click("Review screen preview");
  await contains("Submission unavailable");
  await shot("customer-feedback");
  await click("Bookings");
  await click("Past");
  await contains("No past bookings");
  await click("Inbox");
  await click("Sample conversation");
  await click("Add a sample reply");
  await contains("Your sample reply");
  await shot("conversation");
  await click("Report a concern");
  await click("Preview support acknowledgement");
  await contains("No ticket created");
  await shot("support");
  await click("Account");
  await shot("customer-account");
  await click("Saved cleaners");
  await contains("Alex Morgan");
  await shot("customer-saved");
  await click("Back");
  await click("Homes and workplaces");
  await contains("No saved addresses");
  await shot("customer-places");
  await click("Back");
  await click("Preferences and privacy");
  await shot("settings");
  await click("Back");
  await click("Help centre");
  await shot("help");
  await click("Back");
  await click("Notifications");
  await shot("notifications");
  await click("Back");
  await click("Leave this preview");
  await contains("A fresh start.");
  await click("Choose your journey");
  await click("Work as a cleaner");
  await click("Cleaner log in");
  await click("Password recovery preview");
  await contains("Find your way back.");
  await shot("recovery");
  await click("Return to log in");
  await contains("Cleaner log in");
  await click("Fill sample details");
  await click("Log in to demo");
  await contains("Your business. Your rhythm.");
  await shot("cleaner-today");
  assert.equal(
    await evaluate(
      "!![...document.querySelectorAll('[role=tab]')].find(e=>e.textContent==='Discover')",
    ),
    false,
  );
  await click("Requests");
  await click("Sample home-cleaning request");
  await shot("cleaner-request");
  await click("Simulate decline");
  await contains("Simulation: declined");
  await shot("cleaner-declined");
  await click("Back");
  await contains("declined in this simulation");
  await click("Sample home-cleaning request");
  await click("Reset sample response");
  await click("Simulate accept");
  await contains("Simulation: accepted");
  await click("Availability");
  await click("Friday");
  await click("Keep pattern in this preview");
  await contains("3 days");
  await shot("cleaner-availability");
  await click("Today");
  await click("Availability");
  await contains("3 days");
  await click("Earnings");
  await shot("cleaner-earnings");
  await click("Payout setup information");
  await shot("cleaner-payout");
  await click("Account");
  await click("Verification checklist");
  await shot("cleaner-verification");
  await click("Review your sample profile");
  await shot("cleaner-profile");
  await click("Edit sample profile");
  await contains("Set your preferences");
  await shot("cleaner-onboarding");
  await call("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 568,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await click("Today");
  await shot("cleaner-small");
  await call("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await shot("cleaner-wide");
  console.log(
    "PASS mobile web: both role workspaces, request planning, saved list, mock responses, availability persistence, gated payments, shared screens and 320/390/1280 widths. Screenshots saved.",
  );
} finally {
  ws.close();
}
