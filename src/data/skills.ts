import { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "CORE LANGUAGES",
    dotColor: "#38bdf8", // Sky blue
    items: [
      { name: "TypeScript", iconName: "SiTypescript", color: "#3178C6" },
      { name: "JavaScript", iconName: "SiJavascript", color: "#F7DF1E" },
      { name: "Python", iconName: "SiPython", color: "#3776AB" },
      { name: "C++", iconName: "SiCplusplus", color: "#00599C" },
      { name: "SQL", iconName: "SiPostgresql", color: "#4169E1" },
      { name: "HTML5", iconName: "SiHtml5", color: "#E34F26" },
      { name: "CSS3", iconName: "SiCss", color: "#1572B6" },
    ],
  },
  {
    id: "backend",
    title: "BACKEND & SYSTEMS",
    dotColor: "#a855f7", // Purple
    items: [
      { name: "Node.js", iconName: "SiNodedotjs", color: "#339933" },
      { name: "Express", iconName: "SiExpress" },
      { name: "FastAPI", iconName: "SiFastapi", color: "#009688" },
      { name: "Socket.IO", iconName: "TbWaveSine", color: "#019EF7" },
      { name: "REST APIs", iconName: "TbApi", color: "#38bdf8" },
      { name: "Microservices", iconName: "TbTopologyComplex", color: "#a855f7" },
      { name: "System Design", iconName: "TbCpu", color: "#22d3ee" },
    ],
  },
  {
    id: "databases",
    title: "DATABASES",
    dotColor: "#f43f5e", // Rose/Red
    items: [
      { name: "MongoDB", iconName: "SiMongodb", color: "#47A248" },
      { name: "PostgreSQL / SQL", iconName: "SiPostgresql", color: "#4169E1" },
      { name: "MySQL", iconName: "SiMysql", color: "#4479A1" },
    ],
  },
  {
    id: "ai-algorithms",
    title: "AI & PATHFINDING ALGORITHMS",
    dotColor: "#f59e0b", // Amber
    items: [
      { name: "A* Search", iconName: "Bot", color: "#22d3ee" },
      { name: "Dijkstra", iconName: "Cpu", color: "#38bdf8" },
      { name: "BFS Search", iconName: "Network", color: "#4ade80" },
      { name: "RLHF / LLMs", iconName: "BrainCircuit", color: "#f59e0b" },
      { name: "Model Eval", iconName: "ShieldCheck", color: "#10b981" },
      { name: "Graph Theory", iconName: "Network", color: "#a855f7" },
      { name: "Dynamic Prog", iconName: "Cpu", color: "#c084fc" },
      { name: "Codeforces CP", iconName: "Trophy", color: "#eab308" },
    ],
  },
  {
    id: "frameworks",
    title: "FRAMEWORKS",
    dotColor: "#10b981", // Emerald
    items: [
      { name: "Next.js", iconName: "SiNextdotjs" },
      { name: "React", iconName: "SiReact", color: "#61DAFB" },
    ],
  },
  {
    id: "tools",
    title: "DEVOPS & TOOLS",
    dotColor: "#06b6d4", // Cyan
    items: [
      { name: "Docker", iconName: "SiDocker", color: "#2496ED" },
      { name: "Linux", iconName: "SiLinux", color: "#FCC624" },
      { name: "Git", iconName: "SiGit", color: "#F05032" },
      { name: "GitHub", iconName: "SiGithub" },
      { name: "GitLab", iconName: "SiGitlab", color: "#FC6D26" },
      { name: "Postman", iconName: "SiPostman", color: "#FF6C37" },
      { name: "VS Code", iconName: "TbBrandVscode", color: "#007ACC" },
    ],
  },
];
