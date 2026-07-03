const fs = require('fs');
let file = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf8');

const replacements = [
  // Force headers to use display font
  [/<h1 /g, '<h1 className="font-display" '],
  [/<h2 /g, '<h2 className="font-display" '],
  [/<h3 /g, '<h3 className="font-display" '],
  
  // Clean up duplicated classes just in case
  [/className="font-display ([^"]*) font-display"/g, 'className="font-display $1"'],
  [/className="([^"]*) font-display font-display"/g, 'className="$1 font-display"'],
];

replacements.forEach(([regex, replacement]) => {
  file = file.replace(regex, replacement);
});

fs.writeFileSync('src/components/PortfolioHome.tsx', file);
