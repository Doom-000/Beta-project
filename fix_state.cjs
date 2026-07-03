const fs = require('fs');
let code = fs.readFileSync('src/components/PortfolioHome.tsx', 'utf-8');

// Find the projects useState
const hookRegex = /const \[projects, setProjects\] = useState<Project\[\]>\(\(\) => {[\s\S]*?}\);/;

const replacement = `const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem("surapa_projects_v5");
    if (saved) return JSON.parse(saved);
    return INITIAL_SURAPA_PROJECTS;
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
