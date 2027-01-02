import { Icon } from './Icon';
import { useReducer } from 'react';
import { Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { formatGbp } from '@cleancall/contracts';
import { initialPreview, previewReducer } from './onboarding-preview';

export function OnboardingPreview() {
  const [state, dispatch] = useReducer(previewReducer, undefined, initialPreview);
  const editing = state.stage === 'editing';
  const pending = state.stage === 'pending';
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}><Icon name="spray" size={32} colour="#00C2C2" /></View>
        <Text style={styles.kicker}>FOR INDEPENDENT CLEANERS</Text>
        <Text style={styles.title}>Your work. Your terms.</Text>
        <Text style={styles.heroCopy}>Explore setting your own rate and coverage for home and office cleaning. You choose which requests to accept.</Text>
      </View>
      <View style={styles.notice}>
        <View style={styles.noticeHeading}><Icon name="info" size={20} colour="#725a22" /><Text style={styles.noticeTitle}>Onboarding rehearsal</Text></View>
        <Text style={styles.noticeCopy}>Fictional profile only. Nothing is sent or saved. Your changes clear when you leave this tab or reload. Do not enter personal information.</Text>
      </View>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.heading}>{editing ? '1. Set your preferences' : pending ? '3. Pending review preview' : '2. Review your example'}</Text>
        <Text style={styles.identity}>Sample cleaner · Fictional identity</Text>
        {editing ? <>
          <Text style={styles.label}>Your hourly rate (£)</Text>
          <Text style={styles.help}>Choose the rate you want to show in this example.</Text>
          <TextInput accessibilityLabel="Your hourly rate in pounds" style={[styles.input, state.errors.rate ? styles.invalid : null]} value={state.fields.rate} onChangeText={value => dispatch({ type: 'change', field: 'rate', value })} keyboardType="decimal-pad" maxLength={12} />
          {state.errors.rate && <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>{state.errors.rate}</Text>}
          <Text style={styles.label}>Areas you cover</Text>
          <Text style={styles.help}>Use outward areas such as E1, E2 or SW1A. Coverage is illustrative; it is not checked against a postcode directory.</Text>
          <TextInput accessibilityLabel="Service areas separated by commas" style={[styles.input, state.errors.areas ? styles.invalid : null]} value={state.fields.areas} onChangeText={value => dispatch({ type: 'change', field: 'areas', value })} autoCapitalize="characters" autoCorrect={false} maxLength={100} />
          {state.errors.areas && <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>{state.errors.areas}</Text>}
          <TouchableOpacity accessibilityRole="button" style={styles.primary} onPress={() => { Keyboard.dismiss(); dispatch({ type: 'review' }); }}><Icon name="review" size={20} colour="#fff" /><Text style={styles.primaryText}>Review example profile</Text></TouchableOpacity>
        </> : <>
          <View style={styles.summary}>
            <Text style={styles.label}>YOUR RATE</Text><Text style={styles.rate}>{formatGbp(state.profile!.hourlyRatePence)} / hour</Text>
            <Text style={styles.label}>YOUR COVERAGE</Text><Text style={styles.value}>{state.profile!.serviceAreas.join(' · ')}</Text>
          </View>
          {pending ? <View accessibilityLiveRegion="polite" style={styles.notice}>
            <Text style={styles.noticeTitle}>Pending review - simulation only</Text>
            <Text style={styles.noticeCopy}>No application was submitted. No identity, right-to-work or DBS evidence has been checked. This example is not added to search and cannot receive bookings.</Text>
          </View> : <Text style={styles.help}>The next step only previews a pending application. It does not create an account or request a real review.</Text>}
          {!pending && <TouchableOpacity accessibilityRole="button" style={styles.primary} onPress={() => dispatch({ type: 'submit' })}><Icon name="review" size={20} colour="#fff" /><Text style={styles.primaryText}>Preview pending review</Text></TouchableOpacity>}
          <TouchableOpacity accessibilityRole="button" style={styles.secondary} onPress={() => dispatch({ type: 'edit' })}><Text style={styles.secondaryText}>Edit your example</Text></TouchableOpacity>
        </>}
        <TouchableOpacity accessibilityRole="button" style={styles.secondary} onPress={() => dispatch({ type: 'reset' })}><Text style={styles.secondaryText}>Reset sample values</Text></TouchableOpacity>
      </View>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.heading}>Before a real profile can go live</Text>
        <Text style={styles.help}>Secure sign-in, availability controls and an evidence-based verification process are still being built. You will keep control of your rate, schedule and booking acceptance.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heroIcon: { marginBottom: 14 },
  noticeHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  container: { gap: 16 },
  hero: { backgroundColor: '#0E3B66', borderRadius: 20, padding: 23 },
  kicker: { color: '#00C2C2', fontSize: 10, fontFamily: 'Nunito_700Bold', fontWeight: '700', letterSpacing: 1.5, marginBottom: 12 },
  title: { color: '#fff', fontSize: 30, fontFamily: 'Nunito_700Bold', fontWeight: '700', lineHeight: 37, marginBottom: 14 },
  heroCopy: { color: '#d1e4ef', fontSize: 14, lineHeight: 22 },
  notice: { backgroundColor: '#fff9e9', borderColor: '#eadfbf', borderWidth: 1, borderRadius: 12, padding: 14 },
  noticeTitle: { color: '#725a22', fontFamily: 'Nunito_700Bold', fontWeight: '700', fontSize: 14, marginBottom: 6 },
  noticeCopy: { color: '#725a22', fontSize: 13, lineHeight: 20 },
  card: { padding: 20, borderRadius: 16, backgroundColor: '#fff', borderColor: '#e0e8ee', borderWidth: 1 },
  heading: { color: '#0E3B66', fontFamily: 'Nunito_700Bold', fontWeight: '700', fontSize: 20, marginBottom: 12 },
  identity: { color: '#526879', fontSize: 13, marginBottom: 20 },
  label: { color: '#0E3B66', fontSize: 13, fontFamily: 'Nunito_700Bold', fontWeight: '700', marginBottom: 6 },
  help: { color: '#526879', fontSize: 13, lineHeight: 20, marginBottom: 12 },
  input: { borderColor: '#91a7b6', borderWidth: 1, borderRadius: 9, padding: 13, minHeight: 48, fontSize: 16, color: '#0E3B66', backgroundColor: '#F4F9FC', marginBottom: 16 },
  invalid: { borderColor: '#a12f32' },
  error: { color: '#a12f32', fontSize: 13, lineHeight: 20, marginBottom: 16 },
  primary: { flexDirection: 'row', justifyContent: 'center', gap: 8, backgroundColor: '#0E3B66', borderRadius: 10, padding: 16, minHeight: 48, alignItems: 'center', marginTop: 4 },
  primaryText: { color: '#fff', fontFamily: 'Nunito_700Bold', fontWeight: '700', fontSize: 14 },
  secondary: { minHeight: 48, alignItems: 'center', justifyContent: 'center', padding: 12, marginTop: 8 },
  secondaryText: { color: '#0E3B66', fontFamily: 'Nunito_700Bold', fontWeight: '700', fontSize: 14 },
  summary: { backgroundColor: '#F4F9FC', padding: 16, borderRadius: 12, marginBottom: 16 },
  rate: { color: '#0E3B66', fontSize: 24, fontFamily: 'Nunito_700Bold', fontWeight: '700', marginBottom: 20 },
  value: { color: '#0E3B66', fontSize: 16 }
});
