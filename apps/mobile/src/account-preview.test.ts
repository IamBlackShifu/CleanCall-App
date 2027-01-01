import assert from "node:assert/strict";
import { test } from "node:test";
import {
  emptyAccountFields,
  sampleAccount,
  validateAccountPreview,
} from "./account-preview";

test("empty login and signup are rejected with field-level errors", () => {
  assert.deepEqual(
    Object.keys(validateAccountPreview("login", emptyAccountFields)).sort(),
    ["email", "password"],
  );
  assert.deepEqual(
    Object.keys(validateAccountPreview("signup", emptyAccountFields)).sort(),
    ["email", "name", "password"],
  );
});
test("synthetic sample details pass both paths for each role", () => {
  for (const role of ["customer", "cleaner"] as const) {
    assert.deepEqual(validateAccountPreview("login", sampleAccount(role)), {});
    assert.deepEqual(validateAccountPreview("signup", sampleAccount(role)), {});
    assert.equal(sampleAccount(role).email, `${role}@example.test`);
  }
});
test("real-looking addresses and personal passwords cannot advance the preview", () => {
  const result = validateAccountPreview("login", {
    ...sampleAccount("customer"),
    email: "person@example.com",
    password: "not-demo",
  });
  assert.ok(result.email);
  assert.ok(result.password);
});
test("signup blocks a non-fictional name and mismatched confirmation", () => {
  const result = validateAccountPreview("signup", {
    ...sampleAccount("cleaner"),
    name: "Someone",
    confirm: "mismatch",
  });
  assert.ok(result.name);
  assert.ok(result.confirm);
});
test("login ignores signup-only fields and accepts a trimmed demo address", () => {
  assert.deepEqual(
    validateAccountPreview("login", {
      ...sampleAccount("customer"),
      name: "",
      confirm: "",
      email: "  Customer@example.test  ",
    }),
    {},
  );
});
