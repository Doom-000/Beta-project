const fs = require('fs');
let file = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf8');

// Enhance typography and spacing in the hero section to match "Editorial Luxury"
const replacements = [
  // Hero Section Spacing
  [/py-20 md:py-32/g, 'py-24 md:py-40'],
  
  // Hero Typography
  [/text-4xl md:text-6xl/g, 'text-5xl md:text-7xl tracking-tight leading-[1.1]'],
  [/text-3xl md:text-5xl/g, 'text-4xl md:text-6xl tracking-tight'],
  [/text-lg md:text-xl/g, 'text-lg md:text-xl font-light tracking-wide'],
  [/font-bold/g, 'font-semibold'],
  
  // Tagline/Badge
  [/text-sm px-4 py-1.5 rounded-full/g, 'text-xs md:text-sm uppercase tracking-[0.2em] px-5 py-2 rounded-full border'],
  
  // Fix button styles (no generic shadows, more elegant)
  [/shadow-xl hover:shadow-2xl/g, 'shadow-sm hover:shadow-md'],
  [/shadow-md/g, 'shadow-sm'],
  
  // Dark mode button tweaks
  [/dark:bg-emerald-900\/20/g, 'dark:bg-white/5'],
  [/dark:border-emerald-900\/30/g, 'dark:border-white/10'],
  [/dark:border-emerald-900\/50/g, 'dark:border-white/10'],
  
  // Card layout (more breathable)
  [/p-5 space-y-2/g, 'p-6 space-y-3'],
  
  // Section Padding
  [/py-12/g, 'py-20'],
  [/py-8/g, 'py-16'],
];

replacements.forEach(([regex, replacement]) => {
  file = file.replace(regex, replacement);
});

fs.writeFileSync('src/components/PortfolioHome.tsx', file);
