const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

// Replace proj-1 images
code = code.replace(
  /images: \[\s*\"\/images\/Picture1\.jpg\",\s*\"\/images\/Picture2\.jpg\",\s*\"\/images\/Picture3\.jpg\"\s*\]/,
  `images: [
      "/images/Picture1.jpg",
      "/images/Picture2.jpg",
      "/images/Picture3.jpg",
      "/images/Picture4.jpg",
      "/images/Picture5.jpg",
      "/images/Picture6.jpg",
      "/images/Picture7.jpg",
      "/images/Picture8.jpg"
    ]`
);

// Replace proj-2 images
code = code.replace(
  /images: \[\s*\"\/images\/Picture4\.jpg\",\s*\"\/images\/Picture5\.jpg\"\s*\]/,
  `images: []`
);

// Replace proj-3 images
code = code.replace(
  /images: \[\s*\"\/images\/Picture6\.jpg\",\s*\"\/images\/Picture7\.jpg\",\s*\"\/images\/Picture8\.jpg\"\s*\]/,
  `images: []`
);

// Update localStorage keys
code = code.replace(/surapa_projects_v5/g, "surapa_projects_v6");
code = code.replace(/currentVersion !== "v5"/g, 'currentVersion !== "v6"');
code = code.replace(/setItem\("surapa_version", "v5"\)/g, 'setItem("surapa_version", "v6")');

fs.writeFileSync('src/components/PortfolioHome.tsx', code);
