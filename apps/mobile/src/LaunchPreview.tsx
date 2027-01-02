import { SafeAreaView } from 'react-native-safe-area-context';
import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import splashMark from '../assets/splash-mark.png';
import { colours } from '@cleancall/design';

/** Development-only composition preview. Actual native timing requires a release build. */
export function LaunchPreview({ onClose }: { onClose: () => void }) {
  return <SafeAreaView style={styles.screen}>
    <StatusBar barStyle="dark-content" backgroundColor={colours.white} />
    <View style={styles.centre}><Image source={splashMark} style={styles.mark} accessibilityLabel="CleanCall pin, drop and sparkle logo" /></View>
    <View style={styles.controls}><Text style={styles.caption}>Launch screen design preview</Text><TouchableOpacity accessibilityRole="button" onPress={onClose} style={styles.button}><Text style={styles.buttonText}>Back to CleanCall</Text></TouchableOpacity></View>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colours.white },
  centre: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' },
  mark: { width: 200, height: 200 },
  controls: { marginTop: 'auto', padding: 28, alignItems: 'center', gap: 12 },
  caption: { color: colours.slate, fontSize: 13 },
  button: { minHeight: 48, padding: 15, paddingHorizontal: 24, borderRadius: 12, borderColor: colours.aqua, borderWidth: 1 },
  buttonText: { color: colours.navy, fontSize: 14, fontFamily: 'Nunito_700Bold', fontWeight: '700' }
});
