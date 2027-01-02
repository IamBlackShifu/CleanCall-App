import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { IconName } from "@cleancall/design";
import { Icon } from "../Icon";
import { onboardingTheme as t } from "../onboarding/theme";
export function Heading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <View style={s.intro}>
      <Text style={s.eyebrow}>{eyebrow}</Text>
      <Text accessibilityRole="header" style={s.title}>
        {title}
      </Text>
      {children && <Text style={s.body}>{children}</Text>}
    </View>
  );
}
export function Card({
  children,
  tint = false,
}: {
  children: ReactNode;
  tint?: boolean;
}) {
  return <View style={[s.card, tint && s.tint]}>{children}</View>;
}
export function Copy({
  children,
  strong = false,
}: {
  children: ReactNode;
  strong?: boolean;
}) {
  return <Text style={strong ? s.subtitle : s.body}>{children}</Text>;
}
export function Badge({ children }: { children: ReactNode }) {
  return (
    <View style={s.badge}>
      <Text style={s.badgeText}>{children}</Text>
    </View>
  );
}
export function Row({
  title,
  detail,
  icon = "arrow",
  onPress,
}: {
  title: string;
  detail?: string;
  icon?: IconName;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [s.row, pressed && s.pressed]}
    >
      <View style={s.icon}>
        <Icon name={icon} />
      </View>
      <View style={s.flex}>
        <Text style={s.subtitle}>{title}</Text>
        {detail && <Text style={s.small}>{detail}</Text>}
      </View>
      <Icon name="arrow" size={18} />
    </Pressable>
  );
}
export function Choice({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        s.choice,
        selected && s.selected,
        pressed && s.pressed,
      ]}
    >
      <Text style={s.choiceText}>{label}</Text>
    </Pressable>
  );
}
export function Notice({ children }: { children: ReactNode }) {
  return (
    <View style={s.notice}>
      <Icon name="info" size={18} />
      <Text style={[s.small, s.flex]}>{children}</Text>
    </View>
  );
}
export function Empty({
  title,
  children,
}: {
  title: string;
  children: string;
}) {
  return (
    <Card>
      <Icon name="sparkle" size={32} />
      <Copy strong>{title}</Copy>
      <Copy>{children}</Copy>
    </Card>
  );
}
export const s = StyleSheet.create({
  intro: { gap: 8, marginTop: 8, marginBottom: 8 },
  eyebrow: {
    ...t.type.heading,
    fontSize: 11,
    letterSpacing: 1.5,
    color: t.colour.navy,
  },
  title: {
    ...t.type.heading,
    fontSize: 30,
    lineHeight: 36,
    color: t.colour.navy,
  },
  subtitle: {
    ...t.type.heading,
    fontSize: 16,
    lineHeight: 23,
    color: t.colour.navy,
  },
  body: { fontSize: 15, lineHeight: 23, color: t.colour.slate },
  small: { fontSize: 12, lineHeight: 19, color: t.colour.slate },
  card: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: t.colour.border,
    backgroundColor: "white",
    gap: 12,
  },
  tint: { backgroundColor: t.colour.tint },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: t.colour.tint,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: { ...t.type.heading, fontSize: 11, color: t.colour.navy },
  row: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    padding: 16,
    minHeight: 76,
    borderWidth: 1,
    borderColor: t.colour.border,
    borderRadius: 16,
    backgroundColor: "white",
  },
  icon: {
    height: 42,
    width: 42,
    borderRadius: 12,
    backgroundColor: t.colour.mist,
    alignItems: "center",
    justifyContent: "center",
  },
  flex: { flex: 1 },
  pressed: { backgroundColor: t.colour.pressedLight },
  choice: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: t.colour.border,
    borderRadius: 12,
    padding: 12,
    justifyContent: "center",
  },
  selected: { backgroundColor: t.colour.teal, borderColor: t.colour.navy },
  choiceText: { ...t.type.heading, color: t.colour.navy, fontSize: 13 },
  notice: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: t.colour.mist,
    padding: 14,
    borderRadius: 12,
  },
  wrap: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  stack: { gap: 12 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: t.colour.tint,
  },
  price: { ...t.type.heading, fontSize: 24, color: t.colour.navy },
  rule: { height: 1, backgroundColor: t.colour.border },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: t.colour.slate,
    borderRadius: 12,
    padding: 14,
    color: t.colour.navy,
    backgroundColor: "white",
    fontSize: 15,
  },
});
