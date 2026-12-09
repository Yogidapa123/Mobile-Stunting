import { useWindowDimensions } from 'react-native';

/** Reference design width (px). All layout numbers are scaled from it. */
const DESIGN_WIDTH = 470;

export function useScale() {
  const { width } = useWindowDimensions();
  const s = Math.min(width, 520) / DESIGN_WIDTH;
  return (n: number) => Math.round(n * s * 10) / 10;
}
