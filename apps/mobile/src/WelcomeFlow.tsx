import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from 'react-native-safe-area-context';
import { useEffect, useState, type ReactNode } from "react";
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import App from "../App";
import { Icon } from "./Icon";
import { colours as brandColours } from "@cleancall/design";
import {
  type AccountErrors,
  type AccountFields,
  type AccountScreen,
  type PreviewRole,
  emptyAccountFields,
  sampleAccount,
  validateAccountPreview,
} from "./account-preview";

const colours = { ...brandColours, border: "#dce7eb", white: "#ffffff" };

type Route = "welcome" | AccountScreen | "workspace";

export default function WelcomeFlow() {
  return <SafeAreaProvider initialMetrics={initialWindowMetrics}><WelcomeRoutes /></SafeAreaProvider>;
}

function WelcomeRoutes() {
  const [route, setRoute] = useState<Route>("welcome");
  const [role, setRole] = useState<PreviewRole>("customer");
  useEffect(() => {
    if (route === "welcome" || route === "workspace") return;
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        setRoute("welcome");
        return true;
      },
    );
    return () => subscription.remove();
  }, [route]);
  function enter(nextRole: PreviewRole) {
    setRole(nextRole);
    setRoute("workspace");
  }
  if (route === "workspace")
    return <App initialMode={role} onExit={() => setRoute("welcome")} />;
  if (route === "welcome")
    return (
      <Welcome
        onLogin={() => setRoute("login")}
        onSignup={() => setRoute("signup")}
        onGuest={() => enter("customer")}
      />
    );
  return (
    <AccountPage
      key={route}
      screen={route}
      onBack={() => setRoute("welcome")}
      onSwitch={() => setRoute(route === "login" ? "signup" : "login")}
      onContinue={enter}
    />
  );
}

function Brand({ large = false }: { large?: boolean }) {
  return (
    <View style={styles.brandRow} accessibilityLabel="CleanCall">
      <View style={[styles.mark, large && styles.largeMark]}>
        <Icon name="brand" size={large ? 38 : 30} colour={colours.aqua} />
      </View>
      <View>
        <Text style={[styles.brand, large && styles.brandLight]}>
          CleanCall
        </Text>
        <Text style={[styles.brandSub, large && styles.brandSubLight]}>
          A cleaner way to connect
        </Text>
      </View>
    </View>
  );
}

function Welcome({
  onLogin,
  onSignup,
  onGuest,
}: {
  onLogin: () => void;
  onSignup: () => void;
  onGuest: () => void;
}) {
  return (
    <SafeAreaView style={styles.welcomeSafe}>
      <StatusBar barStyle="light-content" backgroundColor={colours.navy} />
      <ScrollView contentContainerStyle={styles.welcomeContent}>
        <Brand large />
        <View
          style={styles.art}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <View style={styles.orbitOuter} />
          <View style={styles.orbitInner} />
          <View style={styles.artCard}>
            <View style={styles.artIcon}>
              <Icon name="spray" size={36} />
            </View>
            <View style={styles.artLines}>
              <View style={styles.artLineLong} />
              <View style={styles.artLineShort} />
            </View>
          </View>
          <View style={styles.artChip}>
            <Icon name="sparkle" size={26} colour={colours.navy} />
          </View>
        </View>
        <View style={styles.welcomeCopy}>
          <Text style={styles.kicker}>CLEAN SPACES. SIMPLE CONNECTIONS.</Text>
          <Text accessibilityRole="header" style={styles.welcomeTitle}>
            A fresh start.
          </Text>
          <Text style={styles.welcomeDescription}>
            Find a cleaner you choose, or build your own independent cleaning
            business. One simple place to connect.
          </Text>
        </View>
        <View style={styles.welcomeActions}>
          <Action
            title="Create an account"
            onPress={onSignup}
            variant="light"
          />
          <Action title="Log in" onPress={onLogin} variant="outlineLight" />
          <Pressable
            onPress={onGuest}
            accessibilityRole="button"
            style={styles.guest}
          >
            <Text style={styles.guestText}>Explore the demo as a guest</Text>
          </Pressable>
        </View>
        <Text style={styles.welcomeFoot}>
          DEVELOPMENT PREVIEW · NO LIVE BOOKINGS
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function AccountPage({
  screen,
  onBack,
  onSwitch,
  onContinue,
}: {
  screen: AccountScreen;
  onBack: () => void;
  onSwitch: () => void;
  onContinue: (role: PreviewRole) => void;
}) {
  const signup = screen === "signup";
  const [role, setRole] = useState<PreviewRole>("customer");
  const [fields, setFields] = useState<AccountFields>({
    ...emptyAccountFields,
  });
  const [errors, setErrors] = useState<AccountErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  function update(field: keyof AccountFields, value: string) {
    setFields((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }
  function submit() {
    const next = validateAccountPreview(screen, fields);
    setErrors(next);
    if (Object.keys(next).length === 0) onContinue(role);
  }
  function fill() {
    setFields(sampleAccount(role));
    setErrors({});
  }
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colours.mist} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.accountContent}
        >
          <View style={styles.topRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to welcome"
              onPress={onBack}
              style={styles.back}
            >
              <Icon name="arrowLeft" size={24} />
            </Pressable>
            <Brand />
            <View style={styles.demoPill}>
              <Text style={styles.demoPillText}>DEMO</Text>
            </View>
          </View>
          <Text style={styles.accountKicker}>
            {signup ? "LET’S GET STARTED" : "GOOD TO SEE YOU"}
          </Text>
          <Text accessibilityRole="header" style={styles.accountTitle}>
            {signup ? "Create your account" : "Welcome back"}
          </Text>
          <Text style={styles.accountSubtitle}>
            {signup
              ? "Choose how you want to use CleanCall."
              : "Log in to explore your CleanCall experience."}
          </Text>
          <View
            style={styles.roles}
            accessibilityRole="radiogroup"
            accessibilityLabel="Account type"
          >
            {(["customer", "cleaner"] as const).map((option) => (
              <Pressable
                key={option}
                accessibilityRole="radio"
                accessibilityState={{ checked: role === option }}
                onPress={() => {
                  setRole(option);
                  setFields({ ...emptyAccountFields });
                  setErrors({});
                }}
                style={[styles.role, role === option && styles.roleSelected]}
              >
                <Icon name={option === "customer" ? "home" : "spray"} size={24} />
                <Text
                  style={[
                    styles.roleText,
                    role === option && styles.roleSelectedText,
                  ]}
                >
                  {option === "customer" ? "Find a cleaner" : "I’m a cleaner"}
                </Text>
                <Text style={styles.roleCaption}>
                  {option === "customer" ? "Customer" : "Independent"}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.form}>
            <View style={styles.demoNotice}>
              <Text style={styles.demoNoticeTitle}>
                Try the fictional account flow
              </Text>
              <Text style={styles.demoNoticeCopy}>
                No account is created, no credentials are sent or saved. Please
                use sample details only.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={fill}
                style={styles.fill}
              >
                <Text style={styles.fillText}>Fill sample details</Text>
              </Pressable>
            </View>
            {signup && (
              <Field
                label="Full name (fictional)"
                value={fields.name}
                onChange={(v) => update("name", v)}
                error={errors.name}
                placeholder="Demo Customer"
              />
            )}
            <Field
              label="Email address"
              value={fields.email}
              onChange={(v) => update("email", v)}
              error={errors.email}
              placeholder="customer@example.test"
              email
            />
            <Field
              label="Password"
              value={fields.password}
              onChange={(v) => update("password", v)}
              error={errors.password}
              placeholder="Sample password"
              secret={!showPassword}
              right={
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={
                    showPassword ? "Hide password" : "Show password"
                  }
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eye}
                >
                  <Text style={styles.eyeText}>
                    {showPassword ? "Hide" : "Show"}
                  </Text>
                </Pressable>
              }
            />
            {signup && (
              <Field
                label="Confirm password"
                value={fields.confirm}
                onChange={(v) => update("confirm", v)}
                error={errors.confirm}
                placeholder="Repeat sample password"
                secret={!showPassword}
              />
            )}
            <Action
              title={signup ? "Create demo account" : "Log in to demo"}
              onPress={submit}
            />
            {!signup && (
              <Text style={styles.recovery}>
                Password recovery will be available when real accounts are
                enabled.
              </Text>
            )}
          </View>
          <View style={styles.switchRow}>
            <Text style={styles.switchText}>
              {signup ? "Already have an account?" : "New to CleanCall?"}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={onSwitch}
              style={styles.switchButton}
            >
              <Text style={styles.switchLink}>
                {signup ? "Log in" : "Sign up"}
              </Text>
            </Pressable>
          </View>
          <Text style={styles.footer}>
            CleanCall · Private development preview
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  email = false,
  secret = false,
  right,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder: string;
  email?: boolean;
  secret?: boolean;
  right?: ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.inputRow, !!error && styles.inputError]}>
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor="#698093"
          keyboardType={email ? "email-address" : "default"}
          autoCapitalize={
            email || secret || label.includes("assword") ? "none" : "words"
          }
          autoCorrect={false}
          autoComplete="off"
          importantForAutofill="no"
          secureTextEntry={secret}
          maxLength={label.includes("assword") ? 64 : 100}
          style={styles.input}
        />
        {right}
      </View>
      {error && (
        <Text accessibilityRole="alert" style={styles.errorText}>
          {error}
        </Text>
      )}
    </View>
  );
}
function Action({
  title,
  onPress,
  variant = "primary",
}: {
  title: string;
  onPress: () => void;
  variant?: "primary" | "light" | "outlineLight";
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        variant === "light" && styles.actionLight,
        variant === "outlineLight" && styles.actionOutline,
        pressed && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.actionText,
          variant === "light" && styles.actionTextDark,
        ]}
      >
        {title}
      </Text>
      <Icon name="arrow" size={20} colour={variant === "light" ? colours.navy : colours.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: colours.mist },
  welcomeSafe: { flex: 1, backgroundColor: colours.navy },
  welcomeContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingVertical: 28,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexShrink: 1,
  },
  mark: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: colours.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  largeMark: {
    backgroundColor: "#23466a",
    width: 54,
    height: 54,
    borderRadius: 16,
  },
  brand: {
    color: colours.navy,
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  brandLight: { color: colours.white, fontSize: 25 },
  brandSub: { color: colours.slate, fontSize: 10, marginTop: 2 },
  brandSubLight: { color: "#c7dce7" },
  art: {
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginVertical: 10,
  },
  orbitOuter: {
    position: "absolute",
    width: 236,
    height: 236,
    borderColor: "#315676",
    borderWidth: 1,
    borderRadius: 118,
  },
  orbitInner: {
    position: "absolute",
    width: 184,
    height: 184,
    borderColor: "#315676",
    borderWidth: 1,
    borderRadius: 92,
  },
  artCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: 206,
    height: 86,
    padding: 15,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    transform: [{ rotate: "-8deg" }],
  },
  artIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "#dbf4ee",
    alignItems: "center",
    justifyContent: "center",
  },
  artLines: { flex: 1, gap: 9 },
  artLineLong: {
    height: 9,
    borderRadius: 5,
    backgroundColor: "#22496b",
    width: "93%",
  },
  artLineShort: {
    height: 7,
    borderRadius: 4,
    backgroundColor: "#b7d9df",
    width: "65%",
  },
  artChip: {
    position: "absolute",
    right: "13%",
    top: 37,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colours.aqua,
    alignItems: "center",
    justifyContent: "center",
  },
  welcomeCopy: { marginBottom: 28 },
  kicker: {
    color: colours.aqua,
    letterSpacing: 1.8,
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 46,
    lineHeight: 51,
    letterSpacing: -2,
    color: colours.white,
    fontWeight: "900",
    marginBottom: 14,
  },
  welcomeDescription: { color: "#d1e4ef", fontSize: 16, lineHeight: 25 },
  welcomeActions: { gap: 12, marginTop: "auto" },
  action: {
    flexDirection: "row",
    gap: 10,
    minHeight: 55,
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 14,
    backgroundColor: colours.teal,
  },
  actionLight: { backgroundColor: colours.aqua },
  actionOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#87a8bd",
  },
  actionText: { fontSize: 15, fontWeight: "800", color: colours.white },
  actionTextDark: { color: colours.navy },
  pressed: { opacity: 0.75 },
  guest: { minHeight: 48, justifyContent: "center", alignItems: "center" },
  guestText: {
    color: "#c7dce7",
    fontWeight: "700",
    fontSize: 13,
    textDecorationLine: "underline",
  },
  welcomeFoot: {
    color: "#a8c3d6",
    fontSize: 10,
    letterSpacing: 0.9,
    textAlign: "center",
    marginTop: 15,
  },
  accountContent: {
    paddingHorizontal: 22,
    paddingVertical: 22,
    paddingBottom: 36,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 32,
  },
  back: {
    minWidth: 44,
    minHeight: 44,
    borderRadius: 14,
    backgroundColor: "#e3edf0",
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 31, color: colours.navy, lineHeight: 35 },
  demoPill: {
    marginLeft: "auto",
    backgroundColor: "#fff1d9",
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 7,
  },
  demoPillText: { fontSize: 10, color: "#795a20", fontWeight: "900" },
  accountKicker: {
    color: colours.teal,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 9,
  },
  accountTitle: {
    color: colours.navy,
    fontSize: 35,
    fontWeight: "900",
    letterSpacing: -1.25,
    marginBottom: 8,
  },
  accountSubtitle: {
    fontSize: 15,
    color: colours.slate,
    lineHeight: 22,
    marginBottom: 22,
  },
  roles: { flexDirection: "row", gap: 10, marginBottom: 19 },
  role: {
    flex: 1,
    padding: 13,
    minHeight: 68,
    borderRadius: 14,
    borderColor: colours.border,
    borderWidth: 1,
    backgroundColor: colours.white,
  },
  roleSelected: {
    borderColor: colours.teal,
    borderWidth: 2,
    padding: 12,
    backgroundColor: "#e5f5f2",
  },
  roleText: { color: colours.navy, fontSize: 13, fontWeight: "800" },
  roleSelectedText: { color: "#075e61" },
  roleCaption: { fontSize: 11, marginTop: 5, color: colours.slate },
  form: {
    backgroundColor: colours.white,
    padding: 17,
    borderRadius: 20,
    borderColor: colours.border,
    borderWidth: 1,
  },
  demoNotice: {
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#edf7f5",
    marginBottom: 20,
  },
  demoNoticeTitle: { fontSize: 13, color: "#14615d", fontWeight: "800" },
  demoNoticeCopy: {
    color: "#365c60",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  fill: { minHeight: 44, justifyContent: "center", alignSelf: "flex-start" },
  fillText: {
    color: "#08666a",
    fontSize: 13,
    fontWeight: "800",
    textDecorationLine: "underline",
  },
  field: { marginBottom: 16 },
  fieldLabel: {
    color: colours.navy,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 8,
  },
  inputRow: {
    minHeight: 51,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#f4f8f9",
    borderWidth: 1,
    borderColor: colours.border,
    flexDirection: "row",
    alignItems: "center",
  },
  inputError: { borderColor: "#a12f32" },
  input: {
    minHeight: 48,
    flex: 1,
    fontSize: 15,
    color: colours.navy,
    paddingVertical: 10,
  },
  eye: {
    minHeight: 44,
    minWidth: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  eyeText: { color: colours.teal, fontWeight: "800", fontSize: 12 },
  errorText: { color: "#a12f32", fontSize: 12, lineHeight: 18, marginTop: 6 },
  recovery: {
    color: colours.slate,
    textAlign: "center",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 14,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 12,
  },
  switchText: { color: colours.slate, fontSize: 13 },
  switchButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  switchLink: { color: colours.teal, fontSize: 13, fontWeight: "900" },
  footer: {
    textAlign: "center",
    color: colours.slate,
    fontSize: 10,
    marginTop: 14,
  },
});
