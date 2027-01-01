import Svg, { Path } from 'react-native-svg';
import { brandLayers, colours, iconPaths, type IconName } from '@cleancall/design';

/** Decorative: the parent control supplies its visible and accessible name. */
export function Icon({ name, size = 22, colour = colours.navy }: { name: IconName; size?: number; colour?: string }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={colour} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">{name === 'brand' ? brandLayers.map((layer, index) => <Path key={index} {...layer} />) : <Path d={iconPaths[name]} />}</Svg>;
}
