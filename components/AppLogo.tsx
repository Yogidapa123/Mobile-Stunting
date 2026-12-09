import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

/** App logo: heart with a medical cross on a white badge. */
export default function AppLogo({ size = 120 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx={60} cy={60} r={56} fill="#FFFFFF" />
      <Circle cx={60} cy={60} r={56} fill="none" stroke="#CFE3FF" strokeWidth={4} />
      <Path
        d="M60 96 C24 70 20 40 40 30 C50 26 58 32 60 38 C62 32 70 26 80 30 C100 40 96 70 60 96 Z"
        fill="#E53935"
      />
      <Rect x={54} y={42} width={12} height={32} rx={3} fill="#FFFFFF" />
      <Rect x={44} y={52} width={32} height={12} rx={3} fill="#FFFFFF" />
    </Svg>
  );
}
