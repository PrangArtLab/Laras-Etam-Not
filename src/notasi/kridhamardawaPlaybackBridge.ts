import type { PlaybackEvent } from '../playback/scheduler';

export interface KridhamardawaNoteMapping {
  symbol: string;
  label: string;
  kind: 'kendang' | 'colotomic' | 'octave' | 'articulation' | 'marker';
  /** Kode pukulan kendang jika kind === 'kendang' (sesuai audioEngine.ts) */
  kendhangKode?: string;
  /** Offset oktaf relatif (-1 rendah, 0 tengah, +1 tinggi) */
  octaveOffset?: number;
  /** Flag kolotomik */
  colotomic?: 'gong' | 'kenong' | 'kempul' | 'kethuk';
  /** Penanda musikal */
  marker?: 'suwuk' | 'andhegan' | 'lambat' | 'cepat' | 'gregel';
}

export const KRIDHAMARDAWA_SYMBOL_MAPPINGS: Record<string, KridhamardawaNoteMapping> = {
  // Simbol Kěndhang (Petunjuk Teknis hal. 12–13)
  "'": { symbol: "'", label: 'Dlang / Blang', kind: 'kendang', kendhangKode: 'dlang' },
  B: { symbol: 'B', label: 'Dhěn', kind: 'kendang', kendhangKode: 'dhen' },
  C: { symbol: 'C', label: 'Dhah (Kěndhang Agěng)', kind: 'kendang', kendhangKode: 'dhah' },
  X: { symbol: 'X', label: 'Dhang / Dhah (Kěndhang Kalìh)', kind: 'kendang', kendhangKode: 'dhang' },
  v: { symbol: 'v', label: 'Dhět', kind: 'kendang', kendhangKode: 'dhet' },
  N: { symbol: 'N', label: 'Dlòng', kind: 'kendang', kendhangKode: 'dlong' },
  K: { symbol: 'K', label: 'Kět', kind: 'kendang', kendhangKode: 'ket' },
  M: { symbol: 'M', label: 'Krět', kind: 'kendang', kendhangKode: 'kret' },
  ';': { symbol: ';', label: 'Lang', kind: 'kendang', kendhangKode: 'lang' },
  L: { symbol: 'L', label: 'Lung', kind: 'kendang', kendhangKode: 'lung' },
  I: { symbol: 'I', label: 'Tak', kind: 'kendang', kendhangKode: 'tak' },
  O: { symbol: 'O', label: 'Tòng', kind: 'kendang', kendhangKode: 'tong' },
  Z: { symbol: 'Z', label: 'Tòk', kind: 'kendang', kendhangKode: 'tok' },
  '}': { symbol: '}', label: 'Těg', kind: 'kendang', kendhangKode: 'teg' },
  P: { symbol: 'P', label: 'Thung', kind: 'kendang', kendhangKode: 'thung' },
  J: { symbol: 'J', label: 'Tlung / Trung', kind: 'kendang', kendhangKode: 'tlung' },
  A: { symbol: 'A', label: 'Trang / Tlang', kind: 'kendang', kendhangKode: 'tlang' },
  ':': { symbol: ':', label: 'Tlòng / Tròng', kind: 'kendang', kendhangKode: 'tlong' },
  b: { symbol: 'b', label: 'Tlòk', kind: 'kendang', kendhangKode: 'tlok' },
  S: { symbol: 'S', label: 'Sut', kind: 'kendang', kendhangKode: 'sut' },
  '*': { symbol: '*', label: 'Hut', kind: 'kendang', kendhangKode: 'hut' },
  H: { symbol: 'H', label: 'Hěn', kind: 'kendang', kendhangKode: 'hen' },
  '{': { symbol: '{', label: 'Ndak / Ndag', kind: 'kendang', kendhangKode: 'ndak' },
  _: { symbol: '_', label: 'Ndòng', kind: 'kendang', kendhangKode: 'ndong' },
  D: { symbol: 'D', label: 'Ndang', kind: 'kendang', kendhangKode: 'ndang' },
  m: { symbol: 'm', label: 'Ndòut / Ndòt', kind: 'kendang', kendhangKode: 'ndot' },
  V: { symbol: 'V', label: 'Dlòk / Ndlòk', kind: 'kendang', kendhangKode: 'ndlok' },
  '“': { symbol: '“', label: 'Plak', kind: 'kendang', kendhangKode: 'plak' },

  // Kolotomik & Tanda Musikal (Petunjuk Teknis hal. 4 & 13–14)
  n: { symbol: 'n', label: 'Kěnòng', kind: 'colotomic', colotomic: 'kenong' },
  p: { symbol: 'p', label: 'Kěmpùl', kind: 'colotomic', colotomic: 'kempul' },
  '=': { symbol: '=', label: 'Kěthùk', kind: 'colotomic', colotomic: 'kethuk' },
  g: { symbol: 'g', label: 'Gòng Hagěng', kind: 'colotomic', colotomic: 'gong' },
  f: { symbol: 'f', label: 'Suwùk', kind: 'marker', marker: 'suwuk' },
  a: { symbol: 'a', label: 'Andhěgan', kind: 'marker', marker: 'andhegan' },
  d: { symbol: 'd', label: 'Diperlambat', kind: 'marker', marker: 'lambat' },
  h: { symbol: 'h', label: 'Dipercepat', kind: 'marker', marker: 'cepat' },
  '~': { symbol: '~', label: 'Gětěr / Nitìr', kind: 'marker', marker: 'gregel' },
};

export function applySymbolMappingToEvent(
  event: PlaybackEvent,
  symbol?: string
): PlaybackEvent {
  if (!symbol) return event;
  const spec = KRIDHAMARDAWA_SYMBOL_MAPPINGS[symbol];
  if (!spec) return event;

  return {
    ...event,
    ...(spec.kendhangKode ? { kendhangKode: spec.kendhangKode, isPercussion: true, midiChannel: 9 } : {}),
    ...(spec.colotomic === 'gong' ? { isGong: true } : {}),
    ...(spec.colotomic === 'kenong' ? { isKenong: true } : {}),
    ...(spec.colotomic === 'kempul' ? { isKempul: true } : {}),
    ...(spec.colotomic === 'kethuk' ? { isKethuk: true } : {}),
    ...(spec.marker === 'suwuk' ? { isSuwuk: true } : {}),
    ...(spec.marker === 'gregel'
      ? {
          gregelDepthCents: event.gregelDepthCents ?? 25,
          gregelRateHz: event.gregelRateHz ?? 6.5,
        }
      : {}),
  };
}
