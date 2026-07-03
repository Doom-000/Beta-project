const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

const effectCode = `  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null || !selectedProjectForPhotos?.images) return;
      const totalImages = selectedProjectForPhotos.images.length;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : totalImages - 1));
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev! < totalImages - 1 ? prev! + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, selectedProjectForPhotos]);
`;

// Remove the wrongly placed effect
code = code.replace(
  /\s*useEffect\(\(\) => \{\n\s*const handleKeyDown = \(e: KeyboardEvent\) => \{\n\s*if \(lightboxIndex === null \|\| !selectedProjectForPhotos\?\.images\) return;\n\s*const totalImages = selectedProjectForPhotos\.images\.length;\n\s*if \(e\.key === "Escape"\) \{\n\s*setLightboxIndex\(null\);\n\s*\} else if \(e\.key === "ArrowLeft"\) \{\n\s*setLightboxIndex\(\(prev\) => \(prev! > 0 \? prev! - 1 : totalImages - 1\)\);\n\s*\} else if \(e\.key === "ArrowRight"\) \{\n\s*setLightboxIndex\(\(prev\) => \(prev! < totalImages - 1 \? prev! \+ 1 : 0\)\);\n\s*\}\n\s*\};\n\s*window\.addEventListener\("keydown", handleKeyDown\);\n\s*return \(\) => window\.removeEventListener\("keydown", handleKeyDown\);\n\s*\}, \[lightboxIndex, selectedProjectForPhotos\]\);\n/,
  ""
);

// Add it correctly after the state definitions
code = code.replace(
  /(const \[selectedProjectForPhotos, setSelectedProjectForPhotos\] = useState<PortfolioProject \| null>\(null\);)/,
  "$1\n" + effectCode
);

fs.writeFileSync('src/components/PortfolioHome.tsx', code);
console.log("Fixed lint error");
