// Central registry aggregating all 6 specialist subagent design packages
import './nothing/tokens.css';
import './teenage-engineering/tokens.css';
import './bauhaus/tokens.css';
import './suckless/tokens.css';
import './metro/tokens.css';
import './antigravity/tokens.css';
import './de-clarus/tokens.css';

import { spec as nothingSpec, mountPrimitives as nothingPrimitives } from './nothing/spec.js';
import { mountMusicMockup as nothingMusic } from './nothing/music-mockup.js';

import { spec as teSpec, mountPrimitives as tePrimitives } from './teenage-engineering/spec.js';
import { mountMusicMockup as teMusic } from './teenage-engineering/music-mockup.js';

import { spec as bauhausSpec, mountPrimitives as bauhausPrimitives } from './bauhaus/spec.js';
import { mountMusicMockup as bauhausMusic } from './bauhaus/music-mockup.js';

import { spec as sucklessSpec, mountPrimitives as sucklessPrimitives } from './suckless/spec.js';
import { mountMusicMockup as sucklessMusic } from './suckless/music-mockup.js';

import { spec as metroSpec, mountPrimitives as metroPrimitives } from './metro/spec.js';
import { mountMusicMockup as metroMusic } from './metro/music-mockup.js';

import { spec as antigravitySpec, mountPrimitives as antigravityPrimitives } from './antigravity/spec.js';
import { mountMusicMockup as antigravityMusic } from './antigravity/music-mockup.js';

import { spec as deClarusSpec, mountPrimitives as deClarusPrimitives } from './de-clarus/spec.js';
import { mountMusicMockup as deClarusMusic } from './de-clarus/music-mockup.js';

export const DESIGNS = [
  { ...nothingSpec, mountPrimitives: nothingPrimitives, mountMusicMockup: nothingMusic },
  { ...teSpec, mountPrimitives: tePrimitives, mountMusicMockup: teMusic },
  { ...bauhausSpec, mountPrimitives: bauhausPrimitives, mountMusicMockup: bauhausMusic },
  { ...sucklessSpec, mountPrimitives: sucklessPrimitives, mountMusicMockup: sucklessMusic },
  { ...metroSpec, mountPrimitives: metroPrimitives, mountMusicMockup: metroMusic },
  { ...antigravitySpec, mountPrimitives: antigravityPrimitives, mountMusicMockup: antigravityMusic },
  { ...deClarusSpec, mountPrimitives: deClarusPrimitives, mountMusicMockup: deClarusMusic },
].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const DESIGN_MAP = Object.fromEntries(DESIGNS.map((d) => [d.id, d]));

export const DESIGN_IDS = DESIGNS.map((d) => d.id);
