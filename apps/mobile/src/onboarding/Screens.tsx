import { StyleSheet, Text, View } from "react-native";
import type { PreviewRole } from "../account-preview";
import { Icon } from "../Icon";
import {
  Action,
  iconContainerStyle,
  JourneyCard,
  OnboardingScreen,
} from "./Primitives";
import { onboardingTheme as t } from "./theme";

export function ChooseJourney({
  onChoose,
}: {
  onChoose: (role: PreviewRole) => void;
}) {
  return (
    <OnboardingScreen>
      <View style={styles.chooseIntro}>
        <Text style={styles.eyebrow}>CHOOSE YOUR JOURNEY</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {"Your clean.\nYour choice."}
        </Text>
        <Text style={styles.description}>
          A cleaner space or your next chapter in cleaning. Where would you like
          to start?
        </Text>
      </View>
      <View style={styles.cards}>
        {(["customer", "cleaner"] as const).map((role) => (
          <JourneyCard key={role} role={role} onPress={() => onChoose(role)} />
        ))}
      </View>
    </OnboardingScreen>
  );
}

export function Welcome({
  role,
  onBack,
  onLogin,
  onSignup,
  onGuest,
}: {
  role: PreviewRole;
  onBack: () => void;
  onLogin: () => void;
  onSignup: () => void;
  onGuest: () => void;
}) {
  const customer = role === "customer";
  return (
    <OnboardingScreen onBack={onBack}>
      <View style={styles.entryIntro}>
        <Text style={styles.eyebrow}>
          {customer ? "CUSTOMER PORTAL" : "FOR INDEPENDENT CLEANERS"}
        </Text>
        <Text accessibilityRole="header" style={styles.title}>
          {customer ? "A fresh start." : "Your work. Your way."}
        </Text>
        <Text style={styles.description}>
          {customer
            ? "Find an independent cleaner for your home or workplace. You choose who is right for you."
            : "Choose your rates, service areas and the work you accept. Start with your cleaner profile."}
        </Text>
      </View>
      <ValueStrip role={role} />
      <View style={styles.actions}>
        <Action
          title={
            customer ? "Create a customer account" : "Create a cleaner account"
          }
          onPress={onSignup}
        />
        <Action
          title={customer ? "Customer log in" : "Cleaner log in"}
          onPress={onLogin}
          variant="secondary"
        />
        {customer && (
          <Action
            title="Explore customer demo"
            onPress={onGuest}
            variant="tertiary"
          />
        )}
      </View>
      <CleaningIllustration />
    </OnboardingScreen>
  );
}

function ValueStrip({ role }: { role: PreviewRole }) {
  // Describe choices the preview demonstrates; do not imply vetting or live booking.
  const items =
    role === "customer"
      ? ([
          { icon: "profile", label: "Your choice" },
          { icon: "payments", label: "Clear rates" },
          { icon: "office", label: "Homes & offices" },
        ] as const)
      : ([
          { icon: "payments", label: "Your rates" },
          { icon: "pin", label: "Your areas" },
          { icon: "profile", label: "Your choice" },
        ] as const);
  return (
    <View style={styles.values}>
      {items.map((item) => (
        <View key={item.label} style={styles.value}>
          <Icon name={item.icon} size={18} colour={t.colour.slate} />
          <Text style={styles.valueText}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

function CleaningIllustration() {
  return (
    <View
      style={styles.art}
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={styles.artBackdrop} />
      <View style={styles.artCard}>
        <View style={styles.artIcon}>
          <Icon name="spray" size={28} />
        </View>
        <View style={styles.artLines}>
          <View style={styles.artLineLong} />
          <View style={styles.artLineShort} />
        </View>
        <Icon name="sparkle" size={24} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chooseIntro: { marginTop: t.space.section },
  entryIntro: { marginTop: t.space.lg },
  eyebrow: {
    ...t.type.heading,
    color: t.colour.navy,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.5,
    marginBottom: t.space.sm,
  },
  title: {
    ...t.type.heading,
    ...t.type.title,
    color: t.colour.navy,
    letterSpacing: -0.7,
    marginBottom: t.space.md,
  },
  description: { ...t.type.body, color: t.colour.slate },
  cards: { gap: t.space.md, marginTop: t.space.xl },
  values: {
    flexDirection: "row",
    gap: t.space.sm,
    paddingVertical: t.space.md,
    marginTop: t.space.lg,
    borderTopWidth: t.borderWidth,
    borderBottomWidth: t.borderWidth,
    borderColor: t.colour.border,
  },
  value: { flex: 1, alignItems: "center", gap: t.space.xs },
  valueText: { ...t.type.caption, color: t.colour.slate, textAlign: "center" },
  actions: { gap: t.space.md, marginTop: t.space.xl },
  art: {
    height: 112,
    alignItems: "center",
    justifyContent: "center",
    marginTop: t.space.lg,
  },
  artBackdrop: {
    width: 216,
    height: 96,
    borderRadius: 48,
    backgroundColor: t.colour.tint,
    position: "absolute",
  },
  artCard: {
    width: 208,
    height: 72,
    padding: t.space.md,
    flexDirection: "row",
    alignItems: "center",
    gap: t.space.md,
    borderWidth: t.borderWidth,
    borderColor: t.colour.border,
    borderRadius: t.radius.panel,
    backgroundColor: t.colour.surface,
    transform: [{ rotate: "-5deg" }],
  },
  artIcon: { ...iconContainerStyle, backgroundColor: t.colour.mist },
  artLines: { flex: 1, gap: t.space.sm },
  artLineLong: { height: 6, borderRadius: 3, backgroundColor: t.colour.navy },
  artLineShort: {
    height: 5,
    width: "72%",
    borderRadius: 3,
    backgroundColor: t.colour.sky,
  },
});
