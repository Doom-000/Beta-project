const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

// 1. Add ChevronLeft import
code = code.replace(
  /Printer, ChevronRight, RefreshCw, X, Play, Pause, Bookmark, CheckCircle2, QrCode, Palette/,
  "Printer, ChevronRight, ChevronLeft, RefreshCw, X, Play, Pause, Bookmark, CheckCircle2, QrCode, Palette"
);

// 2. Add lightboxIndex state
if (!code.includes('const [lightboxIndex, setLightboxIndex]')) {
  code = code.replace(
    /const \[showLineModal, setShowLineModal\] = useState\(false\);/,
    `const [showLineModal, setShowLineModal] = useState(false);\n  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);`
  );
}

// 3. Add keyboard events for lightbox
const keyboardEffect = `
  useEffect(() => {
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

if (!code.includes('window.addEventListener("keydown", handleKeyDown)')) {
  code = code.replace(
    /useEffect\(\(\) => \{\n\s*localStorage\.setItem\("surapa_theme_color", themeColor\);/,
    keyboardEffect + '\n  useEffect(() => {\n    localStorage.setItem("surapa_theme_color", themeColor);'
  );
}

// 4. Make image click open lightbox
code = code.replace(
  /<div key=\{idx\} className="relative rounded-xl overflow-hidden shadow-sm border border-\[#F4F3F0\]\/50 dark:border-emerald-900\/20 group">/,
  '<div key={idx} onClick={() => setLightboxIndex(idx)} className="cursor-pointer relative rounded-xl overflow-hidden shadow-sm border border-[#F4F3F0]/50 dark:border-emerald-900/20 group">'
);

// 5. Add Lightbox component at the end
const lightboxComponent = `
      <AnimatePresence>
        {lightboxIndex !== null && selectedProjectForPhotos?.images && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
              className="absolute top-4 right-4 text-white hover:text-emerald-400 z-[110] bg-black/50 p-2 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="absolute top-4 right-16 text-white text-sm font-semibold bg-black/50 px-3 py-1.5 rounded-md z-[110]">
              {lightboxIndex + 1} / {selectedProjectForPhotos.images.length}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : selectedProjectForPhotos.images!.length - 1));
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-emerald-400 z-[110] bg-black/50 hover:bg-black/80 p-3 rounded-full hidden sm:block transition-all"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! < selectedProjectForPhotos.images!.length - 1 ? prev! + 1 : 0));
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-emerald-400 z-[110] bg-black/50 hover:bg-black/80 p-3 rounded-full hidden sm:block transition-all"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              src={selectedProjectForPhotos.images[lightboxIndex]}
              alt={\`รูปภาพเต็ม \${lightboxIndex + 1}\`}
              className="max-w-full max-h-[90vh] object-contain select-none"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
            />
            
            {/* Mobile controls */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-6 sm:hidden z-[110]">
               <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : selectedProjectForPhotos.images!.length - 1));
                }}
                className="text-white hover:text-emerald-400 bg-black/60 hover:bg-black/80 p-3 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
               <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev! < selectedProjectForPhotos.images!.length - 1 ? prev! + 1 : 0));
                }}
                className="text-white hover:text-emerald-400 bg-black/60 hover:bg-black/80 p-3 rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌿 FOOTER BRAND STAMP */}
`;

if (!code.includes('className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90')) {
  code = code.replace(
    /\{\/\* 🌿 FOOTER BRAND STAMP \*\/\}/,
    lightboxComponent
  );
}

fs.writeFileSync('src/components/PortfolioHome.tsx', code);
console.log("Done modifying lightbox");
