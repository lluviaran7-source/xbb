
import { DesignPreset } from './types';

export const DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'creamy-xhs',
    name: '奶呼呼奶油风',
    description: '小红书爆火软糯风格，温柔奶白色配正红刺绣。',
    tag: 'INS风格',
    prompt: 'Create a "Creamy Latte" style cat bib. Use soft, plush textures, muted cream and soft red colors. The design should look like a handmade high-end designer pet accessory from Xiaohongshu. Soft lighting, delicate embroidery, very aesthetic.',
    icon: '🧸'
  },
  {
    id: 'new-chinese',
    name: '新中式精致风',
    description: '极简中式美学，高级丝绒质感与极细金丝勾边。',
    tag: '高级定制',
    prompt: 'Design an "Elegant New Chinese" style cat scarf. Use high-quality dark red velvet, minimalist gold silk embroidery of traditional clouds, and a small jade-like charm. Sophisticated, clean lines, luxury fashion feel.',
    icon: '🏮'
  },
  {
    id: 'cyber-street',
    name: '潮酷机能红',
    description: '机能风与新年红碰撞，亮面材质，极具视觉冲击力。',
    tag: '潮流尖货',
    prompt: 'Create a "Cyber Lunar" streetwear cat collar. High-gloss technical fabrics, vibrant neon red accents, futuristic buckles, and tech-wear inspired patterns. High contrast, sharp details, very cool and modern.',
    icon: '⚡'
  },
  {
    id: 'french-vintage',
    name: '复古法式红',
    description: '法式蕾丝卷边配复古暗红，优雅名媛风，出片率极高。',
    tag: '名媛必备',
    prompt: 'Design a "French Vintage" cat bib. Dark burgundy lace edges, white ruffled collar underneath a red velvet bib, pearl button accents. Elegant, romantic, portrait-style lighting, extremely photogenic.',
    icon: '🌹'
  }
];

export const LOADING_MESSAGES = [
  "正在同步 Ins/小红书 流行趋势...",
  "正在为主子匹配设计师面料...",
  "正在进行 AI 智能剪裁与缝纫...",
  "正在优化光影表现，即将出片...",
  "最后检查一下定制细节...",
];

export const CAT_BREEDS = [
  "中华田园猫", "布偶猫", "英短", "美短", "暹罗猫", "缅因猫", "波斯猫", "金渐层", "银渐层", "无毛猫", "其他"
];
