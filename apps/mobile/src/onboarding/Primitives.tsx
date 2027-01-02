import type { ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { PreviewRole } from "../account-preview";
import { Icon } from "../Icon";
import { onboardingTheme as t } from "./theme";

export function Brand() {
  return (
    <View
      style={styles.brand}
      accessible
      accessibilityLabel="CleanCall. A cleaner way to connect"
    >
      <View style={styles.brandIcon}>
        <Icon name="brand" size={30} />
      </View>
      <View style={styles.brandCopy}>
        <Text style={styles.brandName}>
          <Text style={styles.brandAccent}>Clean</Text>Call
        </Text>
        <Text style={styles.tagline}>A cleaner way to connect</Text>
      </View>
    </View>
  );
}

export function PreviewFooter() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>
        {"Development preview \u00b7 No live bookings"}
      </Text>
    </View>
  );
}

export function OnboardingScreen({
  children,
  onBack,
  backLabel = "Choose your journey",
}: {
  children: ReactNode;
  onBack?: () => void;
  backLabel?: string;
}) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={t.colour.surface} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Brand />
        {onBack && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={backLabel}
            onPress={onBack}
            style={({ pressed }) => [
              styles.back,
              pressed && styles.lightPressed,
            ]}
          >
            <Icon name="arrowLeft" size={20} />
            <Text style={styles.backText}>{backLabel}</Text>
          </Pressable>
        )}
        {children}
      </ScrollView>
      <PreviewFooter />
    </SafeAreaView>
  );
}

export function Action({
  title,
  onPress,
  variant = "primary",
}: {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "tertiary";
}) {
  const tertiary = variant === "tertiary";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.control,
        variant === "primary"
          ? styles.primary
          : variant === "secondary"
            ? styles.secondary
            : styles.tertiary,
        pressed &&
          (variant === "primary" ? styles.tealPressed : styles.lightPressed),
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.actionText, tertiary && styles.tertiaryText]}>
        {title}
      </Text>
      {!tertiary && (
        <View style={styles.arrow}>
          <Icon name="arrow" size={22} colour={t.colour.navy} />
        </View>
      )}
    </Pressable>
  );
}

export function JourneyCard({
  role,
  onPress,
}: {
  role: PreviewRole;
  onPress: () => void;
}) {
  const customer = role === "customer";
  const title = customer ? "Find a cleaner" : "Work as a cleaner";
  const subtitle = customer
    ? "Choose cleaning for your home or workplace."
    : "Build your profile. Set your own terms.";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={subtitle}
      onPress={onPress}
      style={({ pressed }) => [
        styles.control,
        styles.card,
        customer ? styles.primary : styles.secondary,
        pressed && (customer ? styles.tealPressed : styles.lightPressed),
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.iconContainer}>
        <Icon
          name={customer ? "home" : "spray"}
          size={26}
          colour={t.colour.navy}
        />
      </View>
      <View style={styles.cardCopy}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
      <View style={styles.arrow}>
        <Icon name="arrow" size={22} colour={t.colour.navy} />
      </View>
    </Pressable>
  );
}

export const iconContainerStyle = {
  width: 44,
  height: 44,
  borderRadius: t.radius.icon,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: t.colour.iconSurface,
} as const;
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: t.colour.surface },
  scroll: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: t.layout.maxWidth,
    alignSelf: "center",
    paddingHorizontal: t.layout.pageInset,
    paddingTop: t.space.lg,
    paddingBottom: t.space.xl,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: t.space.md,
    flexShrink: 1,
  },
  brandIcon: { ...iconContainerStyle, backgroundColor: t.colour.navy },
  brandCopy: { flexShrink: 1 },
  brandName: {
    ...t.type.heading,
    color: t.colour.navy,
    fontSize: 21,
    lineHeight: 27,
  },
  brandAccent: { color: t.colour.teal },
  tagline: { fontSize: 11, lineHeight: 17, color: t.colour.slate },
  back: {
    alignSelf: "flex-start",
    minHeight: t.touch.minimum,
    flexDirection: "row",
    alignItems: "center",
    gap: t.space.sm,
    borderRadius: t.radius.icon,
    paddingHorizontal: t.space.sm,
    marginTop: t.space.sm,
    marginLeft: -t.space.sm,
  },
  backText: { ...t.type.heading, fontSize: 13, color: t.colour.navy },
  footer: {
    backgroundColor: t.colour.mist,
    borderTopWidth: t.borderWidth,
    borderTopColor: t.colour.border,
    paddingHorizontal: t.layout.pageInset,
    paddingVertical: t.space.md,
  },
  footerText: { ...t.type.caption, color: t.colour.slate, textAlign: "center" },
  control: {
    minHeight: t.touch.button,
    flexDirection: "row",
    alignItems: "center",
    gap: t.space.md,
    paddingHorizontal: t.space.lg,
    paddingVertical: t.space.lg,
    borderRadius: t.radius.control,
    borderWidth: t.borderWidth,
    borderColor: t.colour.navy,
  },
  primary: { backgroundColor: t.colour.teal },
  secondary: { backgroundColor: t.colour.tint },
  tertiary: {
    minHeight: t.touch.minimum,
    paddingVertical: t.space.md,
    borderColor: "transparent",
    backgroundColor: t.colour.surface,
  },
  actionText: {
    ...t.type.heading,
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: t.colour.navy,
  },
  tertiaryText: { textAlign: "center", fontSize: 14 },
  arrow: {
    width: 24,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  card: { minHeight: 112, gap: t.space.lg },
  iconContainer: iconContainerStyle,
  cardCopy: { flex: 1, gap: 6 },
  cardTitle: {
    ...t.type.heading,
    fontSize: 19,
    lineHeight: 25,
    color: t.colour.navy,
  },
  cardSubtitle: { fontSize: 13, lineHeight: 20, color: t.colour.navy },
  tealPressed: { backgroundColor: t.colour.pressedTeal },
  lightPressed: { backgroundColor: t.colour.pressedLight },
  pressed: { transform: [{ translateY: 1 }] },
});
