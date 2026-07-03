const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

const hookRegex = /const \[projects, setProjects\] = useState<PortfolioProject\[\]>\(\(\) => {[\s\S]*?}\);/;

const replacement = `const [projects, setProjects] = useState<PortfolioProject[]>(() => {
    const saved = localStorage.getItem("surapa_projects_v5");
    return saved ? JSON.parse(saved) : INITIAL_SURAPA_PROJECTS;
  });

  // Force reset if needed
  useEffect(() => {
    const currentVersion = localStorage.getItem("surapa_version");
    if (currentVersion !== "v5") {
      setProjects(INITIAL_SURAPA_PROJECTS);
      localStorage.setItem("surapa_projects_v5", JSON.stringify(INITIAL_SURAPA_PROJECTS));
      localStorage.setItem("surapa_version", "v5");
    }
  }, []);`;

code = code.replace(hookRegex, replacement);

fs.writeFileSync('src/components/PortfolioHome.tsx', code);
