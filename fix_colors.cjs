const fs = require('fs');
let file = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf8');

// Colors & Layout Replacements for "Editorial Luxury"
const replacements = [
  // Base App Backgrounds
  [/bg-\[\#0b120e\]/g, 'bg-[#080C0A]'],
  [/text-\[\#e2ede6\]/g, 'text-[#F3F4F1]'],
  [/bg-\[\#fcfdfa\]/g, 'bg-[#F9F8F6]'],
  [/text-slate-900/g, 'text-[#1C201E]'],
  
  // Headers & Cards
  [/bg-\[\#0d1611\]/g, 'bg-[#0D120F]'],
  [/bg-\[\#111e16\]/g, 'bg-[#121614]'],
  [/bg-\[\#0e1712\]/g, 'bg-[#0E1210]'],
  
  // Light Mode Cards
  [/bg-slate-50/g, 'bg-white'],
  [/bg-slate-100/g, 'bg-[#F4F3F0]'],
  [/bg-slate-200/g, 'bg-[#EAE8E2]'],
  [/text-slate-800/g, 'text-[#2A2E2C]'],
  [/text-slate-700/g, 'text-[#3E4341]'],
  [/text-slate-600/g, 'text-[#565B59]'],
  [/text-slate-500/g, 'text-[#727875]'],
  
  // Borders
  [/border-slate-300/g, 'border-[#EAE8E2]'],
  [/border-slate-200/g, 'border-[#F4F3F0]'],
  [/border-slate-100/g, 'border-[#F9F8F6]'],
  [/border-emerald-900\/40/g, 'border-white/5'],
  [/border-emerald-900\/30/g, 'border-white/5'],
  [/border-emerald-950\/40/g, 'border-white/5'],
  [/border-emerald-950\/50/g, 'border-white/5'],
  [/border-emerald-950\/20/g, 'border-white/5'],
  [/border-emerald-950/g, 'border-white/10'],
  
  // Accents (Muted Sage/Olive instead of bright Emerald)
  [/bg-emerald-600/g, 'bg-[#4A5D53]'],
  [/bg-emerald-500/g, 'bg-[#5B6F64]'],
  [/text-emerald-600/g, 'text-[#4A5D53]'],
  [/text-emerald-500/g, 'text-[#5B6F64]'],
  [/hover:bg-emerald-700/g, 'hover:bg-[#3D4C44]'],
  [/hover:bg-emerald-600/g, 'hover:bg-[#4A5D53]'],
  [/ring-emerald-500/g, 'ring-[#5B6F64]'],
  [/hover:text-emerald-600/g, 'hover:text-[#4A5D53]'],
  [/hover:text-emerald-500/g, 'hover:text-[#5B6F64]'],
  
  // Shapes
  [/rounded-2xl/g, 'rounded-xl'],
  [/rounded-3xl/g, 'rounded-xl'],
  
  // Typographic tweaks
  [/font-bold/g, 'font-semibold'], // Editorial feels less "shouty"
  [/tracking-wider/g, 'tracking-widest'], // More elegant letter spacing
  
  // Motion tweaks
  [/hover:scale-105/g, 'hover:scale-[1.03]'], // Subtle motion
  [/hover:scale-\[1.02\]/g, 'hover:scale-[1.01]'], // Subtle motion
];

replacements.forEach(([regex, replacement]) => {
  file = file.replace(regex, replacement);
});

fs.writeFileSync('src/components/PortfolioHome.tsx', file);
