import type { PreviewRole } from "./account-preview";
export const customerTabs = [
  "Discover",
  "Bookings",
  "Inbox",
  "Account",
] as const;
export const cleanerTabs = [
  "Today",
  "Requests",
  "Availability",
  "Earnings",
  "Account",
] as const;
export const sharedRoutes = [
  "notifications",
  "conversation",
  "help",
  "support",
  "settings",
] as const;
export const customerRoutes = [
  "Discover",
  "Bookings",
  "Inbox",
  "Account",
  "profile",
  "request",
  "review",
  "sent",
  "booking",
  "changes",
  "completion",
  "receipt",
  "payment",
  "feedback",
  "saved",
  "places",
  "api",
] as const;
export const cleanerRoutes = [
  "Today",
  "Requests",
  "Availability",
  "Earnings",
  "Account",
  "request-detail",
  "cleaner-profile",
  "verification",
  "onboarding",
  "payout",
] as const;
export type ProductRoute =
  | (typeof sharedRoutes)[number]
  | (typeof customerRoutes)[number]
  | (typeof cleanerRoutes)[number];
export type ProductNavigation = { role: PreviewRole; stack: ProductRoute[] };
export function homeFor(role: PreviewRole): ProductRoute {
  return role === "customer" ? "Discover" : "Today";
}
export function canVisit(role: PreviewRole, route: ProductRoute): boolean {
  return (
    (sharedRoutes as readonly string[]).includes(route) ||
    (
      (role === "customer"
        ? customerRoutes
        : cleanerRoutes) as readonly string[]
    ).includes(route)
  );
}
export function navigate(
  state: ProductNavigation,
  event: { type: "open" | "tab"; route: ProductRoute } | { type: "back" },
): ProductNavigation {
  if (event.type === "back")
    return state.stack.length > 1
      ? { ...state, stack: state.stack.slice(0, -1) }
      : state;
  if (!canVisit(state.role, event.route)) return state;
  if (event.type === "tab") return { ...state, stack: [event.route] };
  return state.stack.at(-1) === event.route
    ? state
    : { ...state, stack: [...state.stack, event.route] };
}
