import { useEffect } from 'react';
import { BackHandler, ScrollView, StatusBar, StyleSheet, Text, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colours } from '@cleancall/design';
import { Icon } from './Icon';
import { OnboardingPreview } from './OnboardingPreview';

/** Cleaner-only preview. Does not mount or fetch customer discovery. */
export function CleanerWorkspace({ onExit }: { onExit: () => void }) {
  useEffect(() => { const subscription = BackHandler.addEventListener('hardwareBackPress', () => { onExit(); return true; }); return () => subscription.remove(); }, [onExit]);
  return <SafeAreaView style={styles.safe}><StatusBar barStyle="dark-content" />
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.brand}><Icon name="brand" size={38} /><Text style={styles.name}><Text style={{ color: colours.teal }}>Clean</Text>Call</Text></View>
      <Text style={styles.label}>CLEANER SPACE</Text>
      <OnboardingPreview />
      <View style={styles.next}><Icon name="calendar" colour={colours.navy} /><Text style={styles.nextText}>Availability and booking requests are coming next. No work is assigned or bookable in this preview.</Text></View>
      <Pressable accessibilityRole="button" onPress={onExit} style={styles.back}><Icon name="arrowLeft" /><Text style={styles.backText}>Return to cleaner start</Text></Pressable>
    </ScrollView>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colours.white },
  content: { padding: 22, paddingBottom: 36 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 },
  name: { fontFamily: 'Nunito_700Bold', fontSize: 26, color: colours.navy },
  label: { fontFamily: 'Nunito_700Bold', color: colours.navy, letterSpacing: 1.5, marginBottom: 18 },
  next: { flexDirection: 'row', gap: 12, backgroundColor: '#EAF6FD', padding: 18, borderRadius: 16, marginTop: 20 },
  nextText: { flex: 1, color: colours.navy, lineHeight: 21 },
  back: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 },
  backText: { color: colours.navy, fontWeight: '700' }
});
