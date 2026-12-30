# CleanCall visual direction

Provisional implementation for owner visual review. Intended for UK domestic and commercial cleaning; this is a brand direction, not an industry certification.

- Navy #102D4E: brand, navigation, headings and corporate structure.
- Teal #08777B: primary actions and interactive accents.
- Aqua #83DDD2: decorative highlights on navy.
- White and mist #F3F7FA: clean surfaces with generous spacing.
- Slate #526879: supporting copy on light surfaces.
- Amber: sample/pending notices. Red: errors. Status always includes text.

Use consistent outline icons with rounded caps, 24px view boxes and visible text labels. The CleanCall mark combines a C-shaped sweep and cleaning sparkles. A spray bottle identifies the cleaner role, a house and office identify service contexts, and calendar, card and sliders identify their respective tasks. Verification navigation uses a review clipboard, not an approval badge.

Use system sans-serif typography, clear hierarchy, British English, GBP prices and UK postcode labels. Avoid flag motifs, unsupported eco claims, certification badges and emoji navigation. Keep demo status visible. Both domestic and office use should feel welcome without implying services are live.

The shared @cleancall/design package owns original vector paths and core colours. Mobile uses react-native-svg; the dashboard uses inline SVG. All control icons accompany visible text and are hidden from assistive technology to avoid duplicate names. Keep initials for people, rather than replacing identity with equipment icons.

Native launch uses a navy background and aqua cleaning mark. No artificial startup delay or API dependency is introduced. A development-only launch composition preview is available for review in Expo Go; it is not evidence of native launch timing. See BRAND_LAUNCH.md.

Owner direction: capture actual screenshots while testing UI and save them under docs/screenshots with descriptive feature/platform/state names. Check screenshots for private content before committing. Keep baseline evidence, and clearly label previews and untested platforms.
