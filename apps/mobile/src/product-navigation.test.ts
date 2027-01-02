import assert from "node:assert/strict";
import test from "node:test";
import {
  navigate,
  homeFor,
  canVisit,
  customerRoutes,
  cleanerRoutes,
  type ProductNavigation,
} from "./product-navigation";
test("customer details unwind to their originating tab", () => {
  let s: ProductNavigation = { role: "customer", stack: ["Discover"] };
  s = navigate(s, { type: "open", route: "profile" });
  s = navigate(s, { type: "open", route: "request" });
  assert.deepEqual(navigate(s, { type: "back" }).stack, [
    "Discover",
    "profile",
  ]);
  assert.deepEqual(navigate(s, { type: "tab", route: "Bookings" }).stack, [
    "Bookings",
  ]);
});
test("role-specific routes cannot leak across workspaces", () => {
  for (const route of customerRoutes)
    if (!(cleanerRoutes as readonly string[]).includes(route))
      assert.equal(canVisit("cleaner", route), false);
  for (const route of cleanerRoutes)
    if (!(customerRoutes as readonly string[]).includes(route))
      assert.equal(canVisit("customer", route), false);
  const s: ProductNavigation = { role: "cleaner", stack: ["Today"] };
  assert.equal(navigate(s, { type: "open", route: "payment" }), s);
});
test("root back and duplicate navigation do not grow history", () => {
  for (const role of ["customer", "cleaner"] as const) {
    const s: ProductNavigation = { role, stack: [homeFor(role)] };
    assert.equal(navigate(s, { type: "back" }), s);
    assert.equal(navigate(s, { type: "open", route: homeFor(role) }), s);
  }
});
