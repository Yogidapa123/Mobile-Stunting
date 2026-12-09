import React from 'react';
import Svg, { Circle, G, Line, Polygon, Polyline, Text as SvgText } from 'react-native-svg';
import { Mode, curveValue } from '@/utils/growth';

interface Point {
  age: number;
  value: number;
}

interface GrowthChartProps {
  width: number;
  height: number;
  mode: Mode;
  female: boolean;
  points: Point[];
}

// Bands between SD lines, from the bottom up.
const BANDS: { from: number; to: number; color: string }[] = [
  { from: -4, to: -3, color: '#F2503C' },
  { from: -3, to: -2, color: '#FB9A2E' },
  { from: -2, to: -1, color: '#F7DF3E' },
  { from: -1, to: 1, color: '#58C06A' },
  { from: 1, to: 2, color: '#F7DF3E' },
  { from: 2, to: 3, color: '#FB9A2E' },
  { from: 3, to: 4, color: '#F2503C' },
];

const MAX_AGE = 24;

export default function GrowthChart({ width, height, mode, female, points }: GrowthChartProps) {
  const padL = 36;
  const padR = 10;
  const padT = 10;
  const padB = 30;
  const [yMin, yMax] = mode === 'tb' ? [40, 100] : [2, 17];
  const yStep = mode === 'tb' ? 10 : 2;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const x = (age: number) => padL + (Math.min(age, MAX_AGE) / MAX_AGE) * plotW;
  const y = (v: number) => padT + (1 - (Math.max(yMin, Math.min(yMax, v)) - yMin) / (yMax - yMin)) * plotH;

  const months = Array.from({ length: MAX_AGE + 1 }, (_, i) => i);
  const band = (from: number, to: number) => {
    const upper = months.map((m) => `${x(m)},${y(curveValue(mode, female, m, to))}`);
    const lower = [...months].reverse().map((m) => `${x(m)},${y(curveValue(mode, female, m, from))}`);
    return [...upper, ...lower].join(' ');
  };

  const yTicks: number[] = [];
  for (let v = yMin; v <= yMax; v += yStep) yTicks.push(v);

  return (
    <Svg width={width} height={height}>
      {BANDS.map((b, i) => (
        <Polygon key={i} points={band(b.from, b.to)} fill={b.color} />
      ))}

      {yTicks.map((v) => (
        <G key={`y${v}`}>
          <Line x1={padL} x2={padL + plotW} y1={y(v)} y2={y(v)} stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={0.6} />
          <SvgText x={padL - 6} y={y(v) + 3} fontSize={9} fill="#444" textAnchor="end">{v}</SvgText>
        </G>
      ))}
      {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((m) => (
        <G key={`x${m}`}>
          <Line x1={x(m)} x2={x(m)} y1={padT} y2={padT + plotH} stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={0.6} />
          <SvgText x={x(m)} y={padT + plotH + 13} fontSize={9} fill="#444" textAnchor="middle">{m}</SvgText>
        </G>
      ))}
      <Line x1={padL} x2={padL} y1={padT} y2={padT + plotH} stroke="#888" strokeWidth={1} />
      <Line x1={padL} x2={padL + plotW} y1={padT + plotH} y2={padT + plotH} stroke="#888" strokeWidth={1} />
      <SvgText x={padL + plotW / 2} y={height - 3} fontSize={9} fill="#444" textAnchor="middle">Usia (Bulan)</SvgText>
      <SvgText
        x={9}
        y={padT + plotH / 2}
        fontSize={9}
        fill="#444"
        textAnchor="middle"
        rotation={-90}
        origin={`9, ${padT + plotH / 2}`}
      >
        {mode === 'tb' ? 'Tinggi Badan (cm)' : 'Berat Badan (kg)'}
      </SvgText>

      {points.length > 1 && (
        <Polyline
          points={points.map((p) => `${x(p.age)},${y(p.value)}`).join(' ')}
          fill="none"
          stroke="#1747D4"
          strokeWidth={2}
        />
      )}
      {points.map((p, i) => (
        <Circle key={i} cx={x(p.age)} cy={y(p.value)} r={4} fill="#1747D4" stroke="#fff" strokeWidth={1.2} />
      ))}
    </Svg>
  );
}
