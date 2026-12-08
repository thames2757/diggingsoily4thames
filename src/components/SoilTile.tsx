import React from 'react';
import { BurstParticle, SoilBlock } from '../types/game';
import { DiamondIcon } from './DiamondIcon';

interface SoilTileProps {
  block: SoilBlock;
  disabled: boolean;
  isDiscovering: boolean;
  particles: BurstParticle[];
  onDig: (block: SoilBlock) => void;
}

interface LayerTheme {
  bg: string;
  topBevel: string;
  bottomLip: string;
  pebbleLight: string;
  pebbleDark: string;
  cavernBg: string;
  label: string;
}

const LAYER_THEMES: LayerTheme[] = [
  {
    // Row 0: Rich Topsoil beneath grass turf
    bg: '#A46936',
    topBevel: '#BA7E48',
    bottomLip: '#784820',
    pebbleLight: '#C88D56',
    pebbleDark: '#6A3E1A',
    cavernBg: '#422814',
    label: 'Topsoil',
  },
  {
    // Row 1: Warm Sandy Loam
    bg: '#92582A',
    topBevel: '#A86B3A',
    bottomLip: '#693C19',
    pebbleLight: '#B47948',
    pebbleDark: '#5B3314',
    cavernBg: '#3A2110',
    label: 'Sandy Loam',
  },
  {
    // Row 2: Clay Soil
    bg: '#7F4922',
    topBevel: '#945B30',
    bottomLip: '#593013',
    pebbleLight: '#A36B3F',
    pebbleDark: '#4D280F',
    cavernBg: '#331C0D',
    label: 'Clay Layer',
  },
  {
    // Row 3: Deep Umber Earth
    bg: '#6C3B1A',
    topBevel: '#814A26',
    bottomLip: '#4A260E',
    pebbleLight: '#8E5834',
    pebbleDark: '#3E1E09',
    cavernBg: '#2A160A',
    label: 'Deep Umber',
  },
  {
    // Row 4: Dark Mineral Earth
    bg: '#592F14',
    topBevel: '#6D3D1E',
    bottomLip: '#3B1D0A',
    pebbleLight: '#7A4929',
    pebbleDark: '#311706',
    cavernBg: '#221108',
    label: 'Mineral Earth',
  },
  {
    // Row 5: Deep Bedrock Soil
    bg: '#47240F',
    topBevel: '#5B3118',
    bottomLip: '#2C1406',
    pebbleLight: '#6A3E24',
    pebbleDark: '#241004',
    cavernBg: '#190C05',
    label: 'Deep Bedrock',
  },
];

export const SoilTile: React.FC<SoilTileProps> = ({
  block,
  disabled,
  isDiscovering,
  particles,
  onDig,
}) => {
  const theme = LAYER_THEMES[block.row % LAYER_THEMES.length];
  const isTopRow = block.row === 0;

  return (
    <div className="relative aspect-square w-full select-none">
      {/* Excavated Cavern Background (always underneath) */}
      <div
        className="absolute inset-0 rounded-xl border border-black/35 shadow-inner flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: theme.cavernBg }}
      >
        {/* Subtle cavern rock pattern */}
        <svg
          viewBox="0 0 64 64"
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          aria-hidden="true"
        >
          <circle cx="14" cy="18" r="3" fill="#000" />
          <circle cx="48" cy="46" r="4" fill="#000" />
          <path d="M10 48 L18 42 L24 50" stroke="#000" strokeWidth="2" fill="none" />
          <path d="M40 16 L49 20" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Discovered Diamond sitting in the dug pocket */}
        {block.dug && block.hasDiamond && (
          <div
            className={`relative flex items-center justify-center w-full h-full ${
              isDiscovering ? 'animate-diamond-discover' : 'animate-diamond-float'
            }`}
          >
            <DiamondIcon className="w-[78%] h-[78%] drop-shadow-[0_4px_10px_rgba(56,189,248,0.55)]" />
          </div>
        )}
      </div>

      {/* Undug Tactile Soil Block */}
      {!block.dug && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDig(block)}
          aria-label={`Dig ${theme.label} block at row ${block.row + 1}, column ${block.col + 1}`}
          className={`group relative w-full h-full rounded-xl overflow-hidden transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 ${
            disabled
              ? 'cursor-not-allowed opacity-90'
              : 'cursor-pointer hover:-translate-y-0.5 hover:brightness-110 active:translate-y-1 active:scale-95'
          }`}
          style={{
            backgroundColor: theme.bg,
            boxShadow: `inset 0 3px 0 ${theme.topBevel}, inset 0 -5px 0 ${theme.bottomLip}, 0 3px 6px rgba(0,0,0,0.35)`,
          }}
        >
          {/* Lush green grass rim on Row 0 */}
          {isTopRow && (
            <div className="absolute top-0 inset-x-0 h-[24%] bg-[#4ADE80] border-b-[3px] border-[#16A34A] pointer-events-none">
              <div className="absolute top-0 inset-x-0 h-[35%] bg-[#86EFAC]/60" />
              {/* Jagged grass overhang teeth */}
              <svg
                viewBox="0 0 100 16"
                preserveAspectRatio="none"
                className="absolute -bottom-[7px] left-0 w-full h-[9px]"
                aria-hidden="true"
              >
                <path
                  d="M0,0 L12,0 L18,12 L26,0 L42,0 L49,14 L56,0 L74,0 L81,11 L88,0 L100,0 Z"
                  fill="#16A34A"
                />
              </svg>
            </div>
          )}

          {/* Realistic game-block soil pebbles & texture speckles */}
          <svg
            viewBox="0 0 64 64"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {block.textureSeed % 2 === 0 ? (
              <>
                <rect x="11" y="24" width="7" height="5" rx="2" fill={theme.pebbleLight} fillOpacity="0.65" />
                <rect x="42" y="34" width="9" height="6" rx="2" fill={theme.pebbleDark} fillOpacity="0.7" />
                <rect x="20" y="45" width="6" height="4" rx="1.5" fill={theme.pebbleDark} fillOpacity="0.6" />
                <circle cx="48" cy="21" r="2.5" fill={theme.pebbleLight} fillOpacity="0.5" />
                <circle cx="31" cy="30" r="2" fill={theme.pebbleDark} fillOpacity="0.45" />
              </>
            ) : (
              <>
                <rect x="15" y="36" width="8" height="5" rx="2" fill={theme.pebbleDark} fillOpacity="0.65" />
                <rect x="38" y="22" width="7" height="5" rx="2" fill={theme.pebbleLight} fillOpacity="0.6" />
                <rect x="44" y="45" width="6" height="4" rx="1.5" fill={theme.pebbleLight} fillOpacity="0.45" />
                <circle cx="22" cy="24" r="2.5" fill={theme.pebbleDark} fillOpacity="0.5" />
                <circle cx="33" cy="48" r="2" fill={theme.pebbleDark} fillOpacity="0.55" />
              </>
            )}
          </svg>

          {/* Subtle hover pickaxe hint */}
          {!disabled && (
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-150 pointer-events-none" />
          )}
        </button>
      )}

      {/* Flying Dirt Crumble / Diamond Sparkle Particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 animate-particle-burst rounded-sm"
          style={
            {
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: p.isDiamondSparkle ? '0 0 8px #38BDF8' : 'none',
              transform: 'translate(-50%, -50%)',
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
              '--rot': `${p.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
