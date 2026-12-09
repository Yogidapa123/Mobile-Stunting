import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

function Plus({ x, y, s = 8 }: { x: number; y: number; s?: number }) {
  return (
    <G>
      <Rect x={x - s} y={y - 1.5} width={s * 2} height={3} rx={1.5} fill="#fff" />
      <Rect x={x - 1.5} y={y - s} width={3} height={s * 2} rx={1.5} fill="#fff" />
    </G>
  );
}

/** Healthcare illustration backdrop for the header banner (viewBox 402x258). */
export function BannerArt({ width, height }: { width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 402 258">
      {/* squiggle outlines */}
      <Path d="M0 28 C20 -6 50 0 60 -4" stroke="#10264A" strokeWidth={2} fill="none" />
      <Path d="M335 12 C360 -2 388 20 372 62 C366 78 372 92 380 98" stroke="#10264A" strokeWidth={2} fill="none" />
      <Path d="M250 258 C262 236 288 240 296 258" stroke="#10264A" strokeWidth={2} fill="none" />

      {/* apple */}
      <G>
        <Path d="M37 34 C24 22 6 34 10 56 C14 76 28 84 37 78 C46 84 60 76 64 56 C68 34 50 22 37 34 Z" fill="#E02424" />
        <Path d="M37 34 C37 26 39 20 44 16" stroke="#6D4C41" strokeWidth={3} fill="none" strokeLinecap="round" />
        <Path d="M42 24 C50 12 64 16 56 28 C50 30 44 28 42 24 Z" fill="#3D8B40" />
        <Path d="M18 48 C16 56 18 62 22 66" stroke="#fff" strokeWidth={3} opacity={0.35} fill="none" strokeLinecap="round" />
      </G>

      {/* blue pen / lancet */}
      <G rotation={22} origin="212, 36">
        <Rect x={160} y={26} width={104} height={20} rx={10} fill="#2F6FD6" />
        <Rect x={160} y={26} width={30} height={20} rx={10} fill="#1B4FB0" />
        <Rect x={196} y={32} width={44} height={8} rx={4} fill="#9CC4F5" />
        <Rect x={264} y={32} width={14} height={8} rx={2} fill="#C9D4E6" />
      </G>

      {/* red capsule */}
      <G rotation={-8} origin="322, 22">
        <Rect x={304} y={14} width={38} height={16} rx={8} fill="#E02424" />
        <Rect x={304} y={14} width={19} height={16} rx={8} fill="#fff" opacity={0.85} />
      </G>
      <G rotation={-30} origin="150, 55">
        <Rect x={141} y={49} width={20} height={12} rx={6} fill="#E02424" />
        <Rect x={151} y={49} width={10} height={12} rx={6} fill="#2F6FD6" />
      </G>

      {/* blue pill */}
      <G rotation={35} origin="40, 130">
        <Rect x={24} y={121} width={32} height={18} rx={9} fill="#2F6FD6" />
        <Rect x={40} y={121} width={16} height={18} rx={9} fill="#E02424" />
      </G>

      {/* glucose meter */}
      <G rotation={15} origin="357, 115">
        <Rect x={330} y={78} width={54} height={76} rx={14} fill="#2F6FD6" />
        <Rect x={338} y={88} width={38} height={30} rx={7} fill="#10264A" />
        <Circle cx={357} cy={134} r={7} fill="#1B4FB0" />
      </G>

      {/* jar */}
      <G rotation={-8} origin="87, 190">
        <Rect x={62} y={162} width={50} height={14} rx={4} fill="#10264A" />
        <Rect x={50} y={174} width={74} height={50} rx={12} fill="#4A90E2" />
      </G>

      {/* dots and plus signs */}
      <Circle cx={130} cy={25} r={2.5} fill="#E02424" />
      <Circle cx={308} cy={78} r={3} fill="#E02424" />
      <Circle cx={300} cy={160} r={2.5} fill="#E02424" />
      <Circle cx={14} cy={32} r={1.5} fill="#10264A" />
      <Circle cx={20} cy={38} r={1.5} fill="#10264A" />
      <Circle cx={364} cy={238} r={1.5} fill="#10264A" />
      <Circle cx={372} cy={244} r={1.5} fill="#10264A" />
      <Plus x={22} y={90} />
      <Plus x={269} y={20} />
      <Plus x={90} y={128} s={6} />
      <Plus x={370} y={167} />
    </Svg>
  );
}

/** Child standing next to a height ruler, used on the growth status screen. */
export function StatusFigure({ width = 110, height = 150, color = '#2864E8' }: { width?: number; height?: number; color?: string }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 110 150">
      <Rect x={84} y={10} width={14} height={135} rx={4} fill="#DCE8FF" />
      <Rect x={88} y={20} width={6} height={2} fill="#9DB4E6" />
      <Rect x={88} y={40} width={6} height={2} fill="#9DB4E6" />
      <Rect x={88} y={60} width={6} height={2} fill="#9DB4E6" />
      <Rect x={88} y={80} width={6} height={2} fill="#9DB4E6" />
      <Rect x={88} y={100} width={6} height={2} fill="#9DB4E6" />
      <Rect x={88} y={120} width={6} height={2} fill="#9DB4E6" />
      <Rect x={30} y={110} width={9} height={34} fill="#2F4E8F" />
      <Rect x={43} y={110} width={9} height={34} fill="#2F4E8F" />
      <Rect x={24} y={62} width={34} height={52} rx={9} fill={color} />
      <Rect x={14} y={64} width={9} height={36} rx={4.5} fill="#F6C9A0" />
      <Rect x={59} y={64} width={9} height={36} rx={4.5} fill="#F6C9A0" />
      <Circle cx={41} cy={40} r={20} fill="#F6C9A0" />
      <Path d="M21 40 A20 20 0 0 1 61 40 Q41 28 21 40 Z" fill="#3B2A20" />
      <Circle cx={34} cy={44} r={2} fill="#3B2A20" />
      <Circle cx={48} cy={44} r={2} fill="#3B2A20" />
      <Path d="M35 54 Q41 50 47 54" stroke="#B5533C" strokeWidth={1.6} fill="none" />
    </Svg>
  );
}
