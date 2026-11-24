/**
 * 《道德经组曲》— 七乐章定稿
 *
 * 文本依据：王弼本《道德经》公有领域短引（章题与名句）。
 * 旋律：五声音阶手写定稿，非随机生成。
 */

import { expandPattern, degreeToMidi } from './theory.js';

/**
 * pattern 项：[音级, 拍数] | [音级, 拍数, 八度偏移]
 * 音级 0 = 休止；null 单拍休止（兼容）
 */

const MOVEMENTS_RAW = [
  {
    id: 'xuan',
    roman: 'I',
    title: '玄',
    subtitle: '道可道',
    chapter: 1,
    epigraph: '道可道，非常道',
    mood: '玄远 · 未发',
    mode: 'yu',
    modeLabel: '羽调',
    gongMidi: 57, // A3 为宫 → 羽=F#4 附近氛围
    tempo: 48,
    color: '#3a4a5c',
    ink: 'mist',
    drones: [
      { degree: 6, oct: -1, velocity: 0.1 },
      { degree: 3, oct: -1, velocity: 0.06 },
    ],
    // 极疏：长音与空白
    pattern: [
      [6, 3],
      [0, 1],
      [3, 2],
      [0, 2],
      [5, 2, -1],
      [6, 4],
      [0, 2],
      [1, 2],
      [6, 3, -1],
      [0, 1],
      [3, 2],
      [5, 2],
      [6, 6],
      [0, 2],
      [2, 2],
      [3, 2],
      [6, 4],
      [0, 4],
    ],
    kind: 'breath',
  },
  {
    id: 'shui',
    roman: 'II',
    title: '水',
    subtitle: '上善若水',
    chapter: 8,
    epigraph: '上善若水，水善利万物而不争',
    mood: '流淌 · 不争',
    mode: 'jue',
    modeLabel: '角调',
    gongMidi: 60, // C4
    tempo: 72,
    color: '#2f6b6a',
    ink: 'flow',
    drones: [{ degree: 3, oct: -1, velocity: 0.09 }],
    pattern: [
      [3, 1],
      [5, 1],
      [6, 1],
      [5, 1],
      [3, 2],
      [2, 1],
      [1, 1],
      [3, 2],
      [0, 1],
      [5, 1],
      [6, 1],
      [1, 1, 1],
      [6, 2],
      [5, 1],
      [3, 1],
      [5, 2],
      [3, 2],
      [0, 1],
      [2, 1],
      [3, 1],
      [5, 1],
      [6, 2],
      [5, 1],
      [3, 1],
      [2, 1],
      [1, 1],
      [3, 4],
      [0, 2],
      [6, 1, -1],
      [1, 1],
      [3, 1],
      [5, 1],
      [3, 2],
      [5, 1],
      [6, 1],
      [5, 2],
      [3, 4],
    ],
    kind: 'pluck',
  },
  {
    id: 'pu',
    roman: 'III',
    title: '朴',
    subtitle: '见素抱朴',
    chapter: 19,
    epigraph: '见素抱朴，少私寡欲',
    mood: '朴素 · 正直',
    mode: 'gong',
    modeLabel: '宫调',
    gongMidi: 62, // D4
    tempo: 66,
    color: '#6b5a3e',
    ink: 'grain',
    drones: [{ degree: 1, oct: -1, velocity: 0.11 }],
    pattern: [
      [1, 2],
      [2, 1],
      [3, 1],
      [5, 2],
      [3, 1],
      [2, 1],
      [1, 2],
      [0, 1],
      [5, 1, -1],
      [1, 2],
      [2, 2],
      [3, 2],
      [5, 2],
      [6, 1],
      [5, 1],
      [3, 2],
      [1, 4],
      [0, 1],
      [3, 1],
      [5, 1],
      [6, 1],
      [5, 2],
      [3, 1],
      [2, 1],
      [1, 2],
      [2, 1],
      [3, 1],
      [1, 4],
      [0, 2],
      [1, 2, -1],
      [1, 2],
      [5, 2, -1],
      [1, 4],
    ],
    kind: 'pluck',
  },
  {
    id: 'xu',
    roman: 'IV',
    title: '虚',
    subtitle: '致虚极',
    chapter: 16,
    epigraph: '致虚极，守静笃',
    mood: '虚静 · 守笃',
    mode: 'yu',
    modeLabel: '羽调',
    gongMidi: 55, // G3
    tempo: 42,
    color: '#4a5560',
    ink: 'void',
    drones: [
      { degree: 6, oct: -1, velocity: 0.12 },
      { degree: 1, oct: -1, velocity: 0.05 },
    ],
    pattern: [
      [6, 4],
      [0, 2],
      [5, 3, -1],
      [0, 1],
      [3, 4],
      [0, 2],
      [1, 3],
      [0, 1],
      [6, 6, -1],
      [0, 2],
      [2, 2],
      [3, 2],
      [5, 2],
      [6, 4],
      [0, 4],
      [3, 3],
      [0, 1],
      [6, 8],
    ],
    kind: 'breath',
  },
  {
    id: 'rou',
    roman: 'V',
    title: '柔',
    subtitle: '天下莫柔弱于水',
    chapter: 78,
    epigraph: '天下莫柔弱于水，而攻坚强者莫之能胜',
    mood: '至柔 · 能胜',
    mode: 'shang',
    modeLabel: '商调',
    gongMidi: 60,
    tempo: 78,
    color: '#5c6b7a',
    ink: 'wave',
    drones: [{ degree: 2, oct: -1, velocity: 0.08 }],
    pattern: [
      [2, 1],
      [3, 1],
      [5, 1],
      [6, 1],
      [5, 1],
      [3, 1],
      [2, 2],
      [0, 1],
      [1, 1],
      [2, 2],
      [3, 1],
      [5, 1],
      [2, 2],
      [0, 1],
      [6, 1, -1],
      [2, 1],
      [3, 1],
      [5, 2],
      [6, 1],
      [1, 1, 1],
      [6, 2],
      [5, 1],
      [3, 1],
      [2, 2],
      [3, 1],
      [5, 1],
      [2, 4],
      [0, 1],
      // 后半略刚：跳进
      [5, 1],
      [1, 1, 1],
      [6, 1],
      [5, 1],
      [3, 1],
      [2, 1],
      [1, 1],
      [2, 3],
      [0, 1],
      [2, 1],
      [5, 1],
      [6, 1],
      [2, 1, 1],
      [6, 2],
      [5, 1],
      [2, 4],
    ],
    kind: 'pluck',
  },
  {
    id: 'gui',
    roman: 'VI',
    title: '归',
    subtitle: '复归于婴儿',
    chapter: 28,
    epigraph: '知其雄，守其雌，为天下溪……复归于婴儿',
    mood: '归根 · 含德',
    mode: 'jue',
    modeLabel: '角调',
    gongMidi: 58, // A#3 / Bb
    tempo: 60,
    color: '#4d6b52',
    ink: 'return',
    drones: [
      { degree: 3, oct: -1, velocity: 0.09 },
      { degree: 1, oct: -1, velocity: 0.05 },
    ],
    pattern: [
      [3, 2],
      [2, 1],
      [1, 1],
      [3, 2],
      [5, 2],
      [3, 2],
      [0, 1],
      [6, 1, -1],
      [1, 1],
      [3, 2],
      [5, 1],
      [6, 1],
      [5, 2],
      [3, 4],
      [0, 1],
      [1, 2],
      [3, 1],
      [5, 1],
      [6, 2],
      [5, 1],
      [3, 1],
      [2, 1],
      [1, 1],
      [3, 2],
      [1, 2],
      [3, 4],
      [0, 2],
      [5, 2, -1],
      [1, 2],
      [3, 2],
      [1, 4],
    ],
    kind: 'pluck',
  },
  {
    id: 'xi',
    roman: 'VII',
    title: '希',
    subtitle: '大音希声',
    chapter: 41,
    epigraph: '大音希声，大象无形',
    mood: '希声 · 无形',
    mode: 'gong',
    modeLabel: '宫调',
    gongMidi: 57,
    tempo: 40,
    color: '#3d3830',
    ink: 'fade',
    drones: [{ degree: 1, oct: -1, velocity: 0.07 }],
    pattern: [
      [1, 4],
      [0, 2],
      [5, 3, -1],
      [0, 3],
      [3, 2],
      [0, 2],
      [1, 6],
      [0, 4],
      [6, 2, -1],
      [0, 2],
      [1, 8],
      [0, 4],
    ],
    kind: 'breath',
  },
];

/**
 * @typedef {object} Movement
 * @property {string} id
 * @property {string} roman
 * @property {string} title
 * @property {string} subtitle
 * @property {number} chapter
 * @property {string} epigraph
 * @property {string} mood
 * @property {string} mode
 * @property {string} modeLabel
 * @property {number} gongMidi
 * @property {number} tempo
 * @property {string} color
 * @property {string} ink
 * @property {string} kind
 * @property {Array<{midi:number,beat:number,duration:number,degree:number}>} melody
 * @property {Array<{midi:number,velocity:number}>} drones
 * @property {number} totalBeats
 * @property {number} durationSec
 * @property {number} index
 */

/** @returns {Movement[]} */
export function buildSuite() {
  return MOVEMENTS_RAW.map((raw, index) => {
    const { notes, totalBeats } = expandPattern(raw.pattern, raw.gongMidi);
    const drones = (raw.drones || []).map((d) => ({
      midi: degreeToMidi(raw.gongMidi, d.degree, d.oct ?? 0),
      velocity: d.velocity ?? 0.1,
    }));
    const durationSec = (totalBeats * 60) / raw.tempo;
    return {
      id: raw.id,
      roman: raw.roman,
      title: raw.title,
      subtitle: raw.subtitle,
      chapter: raw.chapter,
      epigraph: raw.epigraph,
      mood: raw.mood,
      mode: raw.mode,
      modeLabel: raw.modeLabel,
      gongMidi: raw.gongMidi,
      tempo: raw.tempo,
      color: raw.color,
      ink: raw.ink,
      kind: raw.kind,
      melody: notes,
      drones,
      totalBeats,
      durationSec,
      index,
    };
  });
}

export const SUITE_META = Object.freeze({
  title: '道德经组曲',
  english: 'Daodejing Suite',
  movements: 7,
  basis: '王弼本《道德经》章旨 · 五声音阶定稿',
  description:
    '七乐章循「玄—水—朴—虚—柔—归—希」，以羽、角、宫、商诸调写五千言气象。',
});

/** @param {number} index */
export function getMovement(index) {
  const suite = buildSuite();
  const n = suite.length;
  const i = ((index % n) + n) % n;
  return suite[i];
}

export function movementCount() {
  return MOVEMENTS_RAW.length;
}
