import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { createSearchRunner, type SearchState } from './src/search-runner';
import { parseCleanerSearchResponse } from '@cleancall/contracts';

const API_BASE = process.env.EXPO_PUBLIC_API_URL || (Platform.OS === 'android' ? 'http://10.0.2.2:4000' : 'http://localhost:4000');
type Mode = 'customer' | 'cleaner';

export default function App({ initialMode = 'customer', onExit }: { initialMode?: Mode; onExit?: () => void } = {}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [postcode, setPostcode] = useState('');
  const [{ cleaners, busy, error }, setSearchState] = useState<SearchState>({ cleaners: [], busy: false, error: null });
  const runner = useMemo(() => createSearchRunner(async (query, signal) => {
    const url = API_BASE + '/v1/demo/cleaners' + (query.trim() ? '?postcode=' + encodeURIComponent(query.trim()) : '');
    const response = await fetch(url, { signal });
    const data: unknown = await response.json();
    if (!response.ok) throw new Error(typeof data === 'object' && data !== null && 'message' in data && typeof data.message === 'string' ? data.message : 'Search failed.');
    return parseCleanerSearchResponse(data).data;
  }, setSearchState), []);

  async function search(query: string): Promise<void> {
    Keyboard.dismiss();
    await runner.run(query);
  }

  useEffect(() => {
    void runner.run('');
    return () => runner.cancel();
  }, [runner]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f3f7fa" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
        <View style={styles.brandRow}>
          <View style={styles.mark}><Text style={styles.markText}>C<Text style={styles.dot}>.</Text></Text></View>
          <View><Text style={styles.brand}>CleanCall</Text><Text style={styles.brandSub}>A cleaner way to connect</Text></View>
          <View style={styles.previewBadge}><Text style={styles.previewLabel}>M1 DEMO</Text></View>
        </View>

        <View style={styles.segment} accessibilityRole="tablist">
          <TouchableOpacity accessibilityRole="tab" accessibilityState={{ selected: mode === 'customer' }} onPress={() => setMode('customer')} style={[styles.segmentButton, mode === 'customer' && styles.selected]}><Text style={[styles.segmentText, mode === 'customer' && styles.selectedText]}>I need a cleaner</Text></TouchableOpacity>
          <TouchableOpacity accessibilityRole="tab" accessibilityState={{ selected: mode === 'cleaner' }} onPress={() => setMode('cleaner')} style={[styles.segmentButton, mode === 'cleaner' && styles.selected]}><Text style={[styles.segmentText, mode === 'cleaner' && styles.selectedText]}>I am a cleaner</Text></TouchableOpacity>
        </View>

        {mode === 'customer' ? (
          <>
            <View style={styles.hero}>
              <Text style={styles.kicker}>CLEAN SPACES. SIMPLE BOOKINGS.</Text>
              <Text style={styles.heroTitle}>Find the right clean, right around you.</Text>
              <Text style={styles.heroDescription}>For homes, offices and shared spaces. Explore independent cleaners in your area and choose who you want to book.</Text>
              <View style={styles.searchCard}>
                <Text style={styles.inputLabel}>YOUR POSTCODE</Text>
                <TextInput style={styles.input} value={postcode} onChangeText={setPostcode} placeholder="e.g. E1 or SW1A 1AA" autoCapitalize="characters" autoCorrect={false} returnKeyType="search" onSubmitEditing={() => void search(postcode)} accessibilityLabel="UK postcode or outward area" />
                <TouchableOpacity onPress={() => void search(postcode)} disabled={busy} style={styles.primaryButton} accessibilityRole="button"><Text style={styles.primaryButtonText}>{busy ? 'Searching…' : 'Find sample cleaners →'}</Text></TouchableOpacity>
              </View>
            </View>

            <View style={styles.sectionRow}><Text style={styles.sectionTitle}>Explore cleaners</Text><Text style={styles.count}>{cleaners.length} sample profiles</Text></View>
            <View style={styles.notice}><Text style={styles.noticeText}>ⓘ This is a development preview. All cleaner profiles are fictional; no one is verified or bookable yet.</Text></View>
            {busy && <ActivityIndicator color="#08777b" style={styles.activity} accessibilityLabel="Loading cleaners" />}
            {error && <View style={styles.error}><Text style={styles.errorTitle}>Connection or search error</Text><Text style={styles.errorCopy}>{error}</Text><TouchableOpacity onPress={() => void search(postcode)}><Text style={styles.retry}>Try again</Text></TouchableOpacity></View>}
            {!busy && !error && cleaners.length === 0 && <View style={styles.empty}><Text style={styles.emptyTitle}>No sample cleaners for this area</Text><Text style={styles.emptyBody}>Try E1, SW1, or clear your search to see all examples.</Text></View>}
            {cleaners.map((cleaner, index) =>
              <View style={styles.cleanerCard} key={cleaner.id}>
                <View style={styles.cleanerAvatar}><Text style={styles.avatarInitial}>{cleaner.displayName[0]}</Text></View>
                <View style={styles.cardMain}>
                  <Text style={styles.cleanerName}>{cleaner.displayName}</Text>
                  <Text style={styles.headline}>{cleaner.headline}</Text>
                  <Text style={styles.area}>⌁  {cleaner.serviceAreas.join(' · ')}</Text>
                  <View style={styles.cardFoot}><Text style={styles.price}>£{(cleaner.hourlyRatePence / 100).toFixed(2)}<Text style={styles.perHour}> / hour</Text></Text><Text style={styles.samplePill}>SAMPLE {index + 1}</Text></View>
                </View>
              </View>
            )}
          </>
        ) : (
          <View style={styles.cleanerIntro}><Text style={styles.kicker}>FOR INDEPENDENT CLEANERS</Text><Text style={styles.heroTitle}>Your rates. Your schedule. Your choice.</Text><Text style={styles.heroDescription}>Set your own hourly rate, the areas you cover, and whether to accept each request. The cleaner onboarding and verification journey will arrive in Milestone 2.</Text><View style={styles.cleanerFeature}><Text style={styles.featureHeading}>What comes next</Text><Text style={styles.featureLine}>✓ Create and edit your own profile</Text><Text style={styles.featureLine}>✓ Set your own availability and rates</Text><Text style={styles.featureLine}>✓ Choose whether to accept bookings</Text><Text style={styles.featureLine}>✓ Manage payments and reviews</Text></View><View style={styles.notice}><Text style={styles.noticeText}>Sign-up and real bookings are not active. No real customer or cleaner data is collected.</Text></View></View>
        )}
        <Text style={styles.footer}>CleanCall · Private development preview · UK marketplace concept</Text>
        {onExit && <TouchableOpacity accessibilityRole="button" onPress={onExit} style={{ minHeight: 48, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#08777b', fontWeight: '800' }}>Return to welcome</Text></TouchableOpacity>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f7fa' },
  page: { paddingHorizontal: 22, paddingTop: 20, paddingBottom: 50 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 26 },
  mark: { width: 42, height: 42, borderRadius: 13, backgroundColor: '#102d4e', alignItems: 'center', justifyContent: 'center' },
  markText: { fontSize: 26, fontWeight: '900', color: '#fff' },
  dot: { color: '#83ddd2' },
  brand: { fontWeight: '800', fontSize: 21, letterSpacing: -0.8, color: '#102d4e' },
  brandSub: { fontSize: 10, color: '#526879', marginTop: 2 },
  previewBadge: { marginLeft: 'auto', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 7, backgroundColor: '#e9efe8' },
  previewLabel: { color: '#56766b', fontWeight: '800', letterSpacing: 1.1, fontSize: 9 },
  segment: { flexDirection: 'row', backgroundColor: '#e8f0eb', padding: 4, borderRadius: 12, marginBottom: 23 },
  segmentButton: { flex: 1, padding: 12, alignItems: 'center', borderRadius: 9 },
  selected: { backgroundColor: '#fff', shadowColor: '#093a2e', shadowOpacity: 0.07, shadowRadius: 6 },
  segmentText: { color: '#5e7a70', fontWeight: '700', fontSize: 12 },
  selectedText: { color: '#1f6556' },
  hero: { padding: 23, borderRadius: 21, backgroundColor: '#102d4e', marginBottom: 30 },
  kicker: { color: '#83ddd2', letterSpacing: 2.1, fontSize: 9, fontWeight: '900', marginBottom: 14 },
  heroTitle: { fontSize: 32, lineHeight: 39, letterSpacing: -1.2, fontWeight: '800', color: 'white', marginBottom: 14 },
  heroDescription: { color: '#d1e4ef', fontSize: 13, lineHeight: 21, marginBottom: 20 },
  searchCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16 },
  inputLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 1.5, color: '#3d6a5d', marginBottom: 9 },
  input: { padding: 13, backgroundColor: '#f3f7f5', borderColor: '#e1eae6', borderWidth: 1, borderRadius: 9, fontSize: 14, color: '#163a32', marginBottom: 12 },
  primaryButton: { backgroundColor: '#08777b', padding: 15, alignItems: 'center', borderRadius: 10 },
  primaryButtonText: { color: '#ffffff', fontWeight: '900', fontSize: 13 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 12 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#102d4e' },
  count: { fontSize: 11, color: '#526879' },
  notice: { padding: 13, borderRadius: 11, borderWidth: 1, borderColor: '#eadfbf', backgroundColor: '#fff9e9', marginBottom: 15 },
  noticeText: { color: '#7e672f', fontSize: 11, lineHeight: 18 },
  cleanerCard: { backgroundColor: 'white', flexDirection: 'row', gap: 13, padding: 16, borderRadius: 15, borderWidth: 1, borderColor: '#e5ece8', marginBottom: 12 },
  cleanerAvatar: { height: 45, width: 45, backgroundColor: '#e1f3f1', borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { color: '#08777b', fontWeight: '900', fontSize: 18 },
  cardMain: { flex: 1 },
  cleanerName: { color: '#102d4e', fontSize: 15, fontWeight: '800', marginBottom: 5 },
  headline: { fontSize: 11, color: '#526879', lineHeight: 17 },
  area: { color: '#4f8c72', fontWeight: '700', fontSize: 11, marginTop: 9 },
  cardFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 13 },
  price: { color: '#102d4e', fontWeight: '800', fontSize: 16 },
  perHour: { color: '#526879', fontWeight: '400', fontSize: 11 },
  samplePill: { backgroundColor: '#fff3df', color: '#a97c2e', paddingHorizontal: 8, paddingVertical: 5, overflow: 'hidden', borderRadius: 20, fontSize: 9, fontWeight: '700' },
  activity: { margin: 18 },
  error: { backgroundColor: '#fff1f1', padding: 16, borderRadius: 12, marginTop: 12 },
  errorTitle: { color: '#a12f32', fontWeight: '800' },
  errorCopy: { color: '#99494a', fontSize: 12, marginTop: 5, lineHeight: 19 },
  retry: { color: '#893538', fontWeight: '800', marginTop: 12 },
  empty: { backgroundColor: '#fff', borderRadius: 12, padding: 24 },
  emptyTitle: { color: '#29554a', fontWeight: '800' },
  emptyBody: { color: '#69877c', marginTop: 7, fontSize: 12 },
  cleanerIntro: { backgroundColor: '#102d4e', padding: 22, borderRadius: 20 },
  cleanerFeature: { padding: 19, backgroundColor: '#204969', borderRadius: 13, marginBottom: 17 },
  featureHeading: { color: '#fff', fontSize: 15, fontWeight: '800', marginBottom: 15 },
  featureLine: { color: '#c7eadd', fontSize: 12, marginBottom: 12 },
  footer: { textAlign: 'center', color: '#526879', fontSize: 10, marginTop: 25 }
});
