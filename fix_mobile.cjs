const fs = require('fs');
let file = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf8');

// Enhancing mobile layouts
const replacements = [
  // Make grid cards better on mobile
  [/grid-cols-1 md:grid-cols-2 lg:grid-cols-3/g, 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'],
  
  // Padding for standard sections
  [/py-12 px-4/g, 'py-16 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto'],
  
  // Make modal mobile-friendly
  [/w-full max-w-3xl/g, 'w-full sm:max-w-xl md:max-w-3xl mx-4 sm:mx-auto'],
];

replacements.forEach(([regex, replacement]) => {
  file = file.replace(regex, replacement);
});

fs.writeFileSync('src/components/PortfolioHome.tsx', file);
