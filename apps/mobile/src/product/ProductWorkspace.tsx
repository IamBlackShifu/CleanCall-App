import { useEffect, useReducer, useRef, useState } from "react";
import {
  BackHandler,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { IconName } from "@cleancall/design";
import type { PreviewRole } from "../account-preview";
import { Brand, PreviewFooter } from "../onboarding/Primitives";
import { onboardingTheme as t } from "../onboarding/theme";
import { Icon } from "../Icon";
import {
  navigate,
  homeFor,
  customerTabs,
  cleanerTabs,
  type ProductNavigation,
  type ProductRoute,
} from "../product-navigation";
import App from "../../App";
import { CustomerScreens, type CustomerDraft } from "./CustomerScreens";
import { CleanerScreens } from "./CleanerScreens";
import { SharedScreens } from "./SharedScreens";
import { profiles, sampleSlots } from "./fixtures";
const icons: Record<string, IconName> = {
  Discover: "search",
  Bookings: "calendar",
  Inbox: "review",
  Account: "profile",
  Today: "home",
  Requests: "review",
  Availability: "calendar",
  Earnings: "payments",
};
export function ProductWorkspace({
  role,
  onExit,
}: {
  role: PreviewRole;
  onExit: () => void;
}) {
  const [nav, dispatch] = useReducer(navigate, {
    role,
    stack: [homeFor(role)],
  } as ProductNavigation);
  const [draft, setDraft] = useState<CustomerDraft>({
    profile: profiles[0],
    service: "Home cleaning",
    slot: sampleSlots[0],
    hours: 3,
    sent: false,
  });
  const [saved, setSaved] = useState<string[]>([]);
  const route = nav.stack.at(-1)!;
  const scroll = useRef<ScrollView>(null);
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [route]);
  const tabs = role === "customer" ? customerTabs : cleanerTabs;
  const go = (next: ProductRoute) =>
    dispatch({
      type: (tabs as readonly string[]).includes(next) ? "tab" : "open",
      route: next,
    });
  const back = () =>
    nav.stack.length > 1 ? dispatch({ type: "back" }) : onExit();
  useEffect(() => {
    if (route === "api") return;
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (nav.stack.length > 1) dispatch({ type: "back" });
        else onExit();
        return true;
      },
    );
    return () => subscription.remove();
  }, [nav.stack.length, onExit, route]);
  if (route === "api") return <App onExit={back} />;
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={t.colour.white} />
      <View style={styles.header}>
        <Brand />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open notifications"
          onPress={() => go("notifications")}
          style={styles.notification}
        >
          <Icon name="info" />
        </Pressable>
      </View>
      <ScrollView
        ref={scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          accessibilityRole="button"
          onPress={back}
          style={styles.back}
        >
          <Icon name="arrowLeft" size={18} />
          <Text style={styles.backText}>
            {nav.stack.length > 1 ? "Back" : `Leave ${role} preview`}
          </Text>
        </Pressable>
        {role === "customer" && (
          <CustomerScreens
            route={route}
            go={go}
            draft={draft}
            setDraft={setDraft}
            saved={saved}
            toggleSaved={(id) =>
              setSaved(
                saved.includes(id)
                  ? saved.filter((x) => x !== id)
                  : [...saved, id],
              )
            }
          />
        )}
        {role === "cleaner" && <CleanerScreens route={route} go={go} />}
        <SharedScreens route={route} role={role} go={go} onExit={onExit} />
      </ScrollView>
      <View style={styles.tabs} accessibilityRole="tablist">
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: nav.stack[0] === tab }}
            onPress={() => go(tab)}
            style={({ pressed }) => [
              styles.tab,
              nav.stack[0] === tab && styles.selected,
              pressed && styles.pressed,
            ]}
          >
            <Icon name={icons[tab]} size={21} />
            <Text style={styles.tabText}>{tab}</Text>
          </Pressable>
        ))}
      </View>
      <PreviewFooter />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: t.colour.white },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: t.colour.border,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
  },
  notification: {
    minWidth: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: t.colour.mist,
    borderRadius: 16,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingBottom: 32,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
  },
  back: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 44,
    alignSelf: "flex-start",
  },
  backText: { ...t.type.heading, fontSize: 13, color: t.colour.navy },
  tabs: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: t.colour.border,
    padding: 6,
    gap: 2,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
  },
  tab: {
    flex: 1,
    minHeight: 60,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    borderRadius: 12,
    paddingVertical: 8,
  },
  selected: { backgroundColor: t.colour.tint },
  pressed: { backgroundColor: t.colour.pressedLight },
  tabText: { ...t.type.heading, fontSize: 10, color: t.colour.navy },
});
