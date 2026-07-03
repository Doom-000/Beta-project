const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

code = code.replace(/surapa_projects_v7/g, "surapa_projects_v8");
code = code.replace(/currentVersion !== "v7"/g, 'currentVersion !== "v8"');
code = code.replace(/setItem\("surapa_version", "v7"\)/g, 'setItem("surapa_version", "v8")');

fs.writeFileSync('src/components/PortfolioHome.tsx', code);
console.log("Updated local storage version");
