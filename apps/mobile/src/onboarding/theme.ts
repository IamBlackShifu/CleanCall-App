import { colours } from "@cleancall/design";

/** Shared onboarding rhythm and interaction tokens. Keep foreground contrast on pressed fills. */
export const onboardingTheme = {
  colour: {
    ...colours,
    surface: colours.white,
    tint: "#EAF6FD",
    border: "#DCE7EB",
    pressedTeal: "#00BABA",
    pressedLight: "#DDEFFA",
    iconSurface: "#FFFFFFB3",
  },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, section: 32 },
  radius: { icon: 12, control: 16, panel: 20 },
  borderWidth: 1,
  touch: { minimum: 48, button: 56 },
  layout: { maxWidth: 560, pageInset: 24 },
  type: {
    heading: { fontFamily: "Nunito_700Bold", fontWeight: "700" as const },
    title: { fontSize: 38, lineHeight: 44 },
    body: { fontSize: 15, lineHeight: 23 },
    caption: { fontSize: 12, lineHeight: 18 },
  },
} as const;
