import { SafeAreaProvider, SafeAreaView, initialWindowMetrics } from 'react-native-safe-area-context';
import { useEffect, useReducer, useState, type ReactNode } from "react";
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
import { ProductWorkspace } from "./product/ProductWorkspace";
import { useFonts } from 'expo-font';
import { Nunito_700Bold } from '@expo-google-fonts/nunito/700Bold';
import { initialJourney, journeyReducer } from './journey';
import { Icon } from "./Icon";
import { Action, Brand, OnboardingScreen } from "./onboarding/Primitives";
import { ChooseJourney, Welcome } from "./onboarding/Screens";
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

import { Card, Copy, Heading, Notice } from "./product/UI";

const colours = { ...brandColours, border: "#dce7eb", white: "#ffffff" };

export default function WelcomeFlow() {
  const [fontsLoaded, fontError] = useFonts({ Nunito_700Bold });
  // Bundled font only: no network dependency. Fall back if native font loading fails.
  if (!fontsLoaded && !fontError) return <View style={{ flex: 1, backgroundColor: colours.white }} />;
  return <SafeAreaProvider initialMetrics={initialWindowMetrics}><WelcomeRoutes /></SafeAreaProvider>;
}

function WelcomeRoutes() {
  const [journey, dispatch] = useReducer(journeyReducer, initialJourney);
  const back = () => dispatch({ type: 'back' });
  useEffect(() => {
    if (journey.screen === 'choose' || journey.screen === 'workspace') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => { dispatch({ type: 'back' }); return true; });
    return () => subscription.remove();
  }, [journey.screen]);
  if (journey.screen === 'choose') return <ChooseJourney onChoose={role => dispatch({ type: 'choose', role })} />;
  if (journey.screen === 'workspace') return <ProductWorkspace key={journey.role} role={journey.role} onExit={back} />;
  if (journey.screen === 'recovery') return <OnboardingScreen onBack={back} backLabel="Back to log in"><View style={{ gap: 16 }}><Heading eyebrow={`${journey.role.toUpperCase()} ACCOUNT`} title="Find your way back."/><Card><Copy strong>Password recovery preview</Copy><Copy>A secure recovery flow will use the selected identity provider. No email is sent and no password is changed here.</Copy></Card><Notice>Do not enter real credentials into this preview. Recovery links, expiry and abuse protection are pending backend work.</Notice><Action title="Return to log in" onPress={back} /></View></OnboardingScreen>;
  if (journey.screen === 'entry') return <Welcome role={journey.role} onBack={back} onLogin={() => dispatch({ type: 'account', screen: 'login' })} onSignup={() => dispatch({ type: 'account', screen: 'signup' })} onGuest={() => dispatch({ type: 'guest' })} />;
  return <AccountPage key={`${journey.role}-${journey.screen}`} role={journey.role} screen={journey.screen} onBack={back} onSwitch={() => dispatch({ type: 'account', screen: journey.screen === 'login' ? 'signup' : 'login' })} onContinue={() => dispatch({ type: 'enter' })} onRecover={() => dispatch({ type: 'recovery' })} />;
}

function AccountPage({
  role,
  screen,
  onBack,
  onSwitch,
  onContinue,
  onRecover,
}: {
  role: PreviewRole;
  screen: AccountScreen;
  onBack: () => void;
  onSwitch: () => void;
  onContinue: (role: PreviewRole) => void;
  onRecover: () => void;
}) {
  const signup = screen === "signup";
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
              accessibilityLabel="Back to your journey"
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
            {signup ? `Create your ${role} account` : `${role === "customer" ? "Customer" : "Cleaner"} log in`}
          </Text>
          <Text style={styles.accountSubtitle}>
            {signup
              ? "Your account belongs to this journey."
              : "Log in to explore your CleanCall experience."}
          </Text>
          <View style={styles.roleBanner}><Icon name={role === 'customer' ? 'home' : 'spray'} colour={colours.navy} /><Text style={styles.roleBannerText}>{role === 'customer' ? 'Customer space / Find your cleaner' : 'Cleaner space / Your independent business'}</Text></View>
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
                placeholder={sampleAccount(role).name}
              />
            )}
            <Field
              label="Email address"
              value={fields.email}
              onChange={(v) => update("email", v)}
              error={errors.email}
              placeholder={sampleAccount(role).email}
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
              <Action title="Password recovery preview" variant="tertiary" onPress={onRecover} />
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
const styles = StyleSheet.create({
  roleBanner: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 15, borderRadius: 12, backgroundColor: '#EAF6FD', marginBottom: 20 },
  roleBannerText: { flex: 1, color: colours.navy, fontFamily: 'Nunito_700Bold', fontWeight: '700', lineHeight: 20 },
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: colours.mist },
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
  demoPill: {
    marginLeft: "auto",
    backgroundColor: "#fff1d9",
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: 7,
  },
  demoPillText: { fontSize: 10, color: "#795a20", fontFamily: 'Nunito_700Bold', fontWeight: '700' },
  accountKicker: {
    color: colours.navy,
    fontSize: 11,
    fontFamily: 'Nunito_700Bold', fontWeight: '700',
    letterSpacing: 1.6,
    marginBottom: 9,
  },
  accountTitle: {
    color: colours.navy,
    fontSize: 35,
    fontFamily: 'Nunito_700Bold', fontWeight: '700',
    letterSpacing: -1.25,
    marginBottom: 8,
  },
  accountSubtitle: {
    fontSize: 15,
    color: colours.slate,
    lineHeight: 22,
    marginBottom: 22,
  },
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
  demoNoticeTitle: { fontSize: 13, color: "#14615d", fontFamily: 'Nunito_700Bold', fontWeight: '700' },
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
    fontFamily: 'Nunito_700Bold', fontWeight: '700',
    textDecorationLine: "underline",
  },
  field: { marginBottom: 16 },
  fieldLabel: {
    color: colours.navy,
    fontSize: 13,
    fontFamily: 'Nunito_700Bold', fontWeight: '700',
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
  eyeText: { color: colours.navy, fontFamily: 'Nunito_700Bold', fontWeight: '700', fontSize: 12 },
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
  switchLink: { color: colours.navy, fontSize: 13, fontFamily: 'Nunito_700Bold', fontWeight: '700' },
  footer: {
    textAlign: "center",
    color: colours.slate,
    fontSize: 10,
    marginTop: 14,
  },
});
