# CleanCall visual direction - 1 January 2027

Owner-specified palette: Bright Teal #00C2C2, Sky Blue #29A3E3, Dark Navy #0E3B66 and Crisp White #FFFFFF. Mist and slate are neutral supporting colours; amber/red retain explicit pending/error meanings. Navy text is used on bright teal actions; bright accents are not small body text on white.

Headings use Nunito Bold 700. Mobile bundles @expo-google-fonts/nunito through expo-font. The dashboard self-hosts the same static 700 font with next/font/local, with its SIL Open Font License alongside the asset. Neither client requests Google Fonts at runtime. Body copy uses a system sans-serif stack. Keep British English, GBP and UK postcode labels.

The shared vector mark adapts the owner's supplied pin/drop/sparkle reference. It is a code-native adaptation, not a claim of pixel-identical tracing of the supplied image. Teal/sky layers, white droplet outline and sparkle are shared by mobile, admin, favicon and generated launcher/splash assets. Monochrome launcher artwork uses the pin silhouette. Native splash is now white with the colour mark; older navy/C-mark screenshots are historical evidence.

Rounded outline task icons retain visible text labels. The cleaner role uses a spray bottle; customer contexts use home/office. Review icons never imply completed vetting. Initials identify fictional people.

One app has separate customer and cleaner entry, account and workspace journeys. An account form retains the selected journey; switching journeys requires returning to the chooser. This is navigation isolation, not server authorization. See ROLE_JOURNEYS.md.

Capture actual UI testing screenshots in docs/screenshots. Exclude private notifications and real personal data. Distinguish native launch evidence from composition previews and record untested platforms explicitly.

## Onboarding layout revision

The January light-surface refactor supersedes the earlier chooser/entry layout. Shared tokens and components remove the duplicate mark, tighten spacing, align controls and standardize the footer without changing the route reducer. See [onboarding polish and current screenshots](ONBOARDING_POLISH.md).

## Full product preview - 2 January 2027

Customer and cleaner workspaces now share the onboarding palette, heading face, control geometry and safe-area footer. Role-specific bottom tabs and a reversible detail stack lead to explicit sample screens. Admin operational panels share the same surface/contrast vocabulary. See [screen inventory and wiring plan](PRODUCT_SCREENS.md); all product-web screenshots are browser renders of actual UI components, not native device captures.
