export type PreviewRole = "customer" | "cleaner";
export type AccountScreen = "login" | "signup";
export type AccountFields = {
  name: string;
  email: string;
  password: string;
  confirm: string;
};
export type AccountErrors = Partial<Record<keyof AccountFields, string>>;

export const emptyAccountFields: AccountFields = {
  name: "",
  email: "",
  password: "",
  confirm: "",
};
const demoPassword = "CleanCallDemo1!";

export function sampleAccount(role: PreviewRole): AccountFields {
  return {
    name: role === "customer" ? "Demo Customer" : "Demo Cleaner",
    email: `${role}@example.test`,
    password: demoPassword,
    confirm: demoPassword,
  };
}

// This is a UI rehearsal, not an identity boundary. Only reserved demo addresses
// and the published sample password may advance; nothing is transmitted or saved.
export function validateAccountPreview(
  screen: AccountScreen,
  fields: AccountFields,
): AccountErrors {
  const errors: AccountErrors = {};
  if (screen === "signup" && !/^demo\s+\S.{0,48}$/i.test(fields.name.trim()))
    errors.name = "Enter a fictional name beginning with Demo.";
  if (!/^[a-z0-9._-]+@example\.test$/i.test(fields.email.trim()))
    errors.email = "Use a sample address ending in @example.test.";
  if (fields.password !== demoPassword)
    errors.password = "Use the sample password from “Fill sample details”.";
  if (screen === "signup" && fields.confirm !== fields.password)
    errors.confirm = "The passwords must match.";
  return errors;
}
