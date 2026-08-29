import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: readonly SkillCategory[] = [
  {
    code: "01",
    icon: "backend",
    items: [
      { icon: "springBoot", color: "#6DB33F" },
      { icon: "nodeJs", color: "#5FA04E" },
      { icon: "express", color: "#AEBBD0" },
      { icon: "restApi", color: "#74C7F8" },
      { icon: "businessLogic", color: "#BB86FC" },
    ],
  },
  {
    code: "02",
    icon: "frontend",
    items: [
      { icon: "react", color: "#61DAFB" },
      { icon: "html5", color: "#E34F26" },
      { icon: "css3", color: "#1572B6" },
      { icon: "tailwindCss", color: "#06B6D4" },
      { icon: "vite", color: "#A855F7" },
      { icon: "responsiveDesign", color: "#74C7F8" },
    ],
  },
  {
    code: "03",
    icon: "databases",
    items: [
      { icon: "postgresql", color: "#4169E1", group: "technologies" },
      { icon: "mysql", color: "#4479A1", group: "technologies" },
      { icon: "mariadb", color: "#C0765A", group: "technologies" },
      { icon: "mongodb", color: "#47A248", group: "technologies" },
      { icon: "redis", color: "#DC382D", group: "technologies" },
      { icon: "supabase", color: "#3FCF8E", group: "technologies" },
      { icon: "sqlite", color: "#5DADE2", group: "technologies" },
      { icon: "prisma", color: "#AEBBD0", group: "technologies" },
      { icon: "dataModeling", color: "#BB86FC", group: "engineeringConcepts" },
      { icon: "databaseIndexing", color: "#74C7F8", group: "engineeringConcepts" },
      { icon: "queryOptimization", color: "#F59E0B", group: "engineeringConcepts" },
      { icon: "transactions", color: "#22C55E", group: "engineeringConcepts" },
      { icon: "databaseMigrations", color: "#A78BFA", group: "engineeringConcepts" },
      { icon: "backupStrategy", color: "#38BDF8", group: "engineeringConcepts" },
    ],
  },
  {
    code: "04",
    icon: "infrastructure",
    items: [
      { icon: "docker", color: "#2496ED" },
      { icon: "dockerCompose", color: "#74C7F8" },
      { icon: "linux", color: "#F4C430" },
      { icon: "vps", color: "#74C7F8" },
      { icon: "nginx", color: "#009639" },
      { icon: "cloudflare", color: "#F38020" },
      { icon: "cloudflarePages", color: "#74C7F8" },
      { icon: "productionDeployment", color: "#BB86FC" },
      { icon: "logging", color: "#AEBBD0" },
      { icon: "errorTracking", color: "#F87171" },
      { icon: "caching", color: "#F59E0B" },
      { icon: "cdn", color: "#74C7F8" },
    ],
  },
  {
    code: "05",
    icon: "security",
    items: [
      { icon: "authenticationAuthorization", color: "#BB86FC" },
      { icon: "jwt", color: "#D63AFF" },
      { icon: "springSecurity", color: "#6DB33F" },
      { icon: "roleBasedAccess", color: "#74C7F8" },
      { icon: "mfa", color: "#BB86FC" },
      { icon: "rateLimiting", color: "#F59E0B" },
      { icon: "cors", color: "#F59E0B" },
      { icon: "https", color: "#22C55E" },
      { icon: "secureCredentials", color: "#BB86FC" },
      { icon: "environmentVariables", color: "#74C7F8" },
    ],
  },
  {
    code: "06",
    icon: "languages",
    items: [
      { icon: "java", color: "#E76F00" },
      { icon: "javascript", color: "#F7DF1E" },
      { icon: "typescript", color: "#3178C6" },
      { icon: "python", color: "#3776AB" },
      { icon: "php", color: "#777BB4" },
      { icon: "c", color: "#A8B9CC" },
      { icon: "cplusplus", color: "#00599C" },
      { icon: "csharp", color: "#9B4F96" },
    ],
  },
  {
    code: "07",
    icon: "tools",
    items: [
      { icon: "git", color: "#F05032" },
      { icon: "github", color: "#AEBBD0" },
      { icon: "intellijIdea", color: "#FE315D" },
      { icon: "visualStudioCode", color: "#007ACC" },
      { icon: "postman", color: "#FF6C37" },
      { icon: "opencode", color: "#AEBBD0" },
    ],
  },
];

export const coreSkillCategories: readonly SkillCategory[] = [
  {
    code: "01",
    icon: "backend",
    items: [
      { icon: "java", color: "#E76F00" },
      { icon: "springBoot", color: "#6DB33F" },
      { icon: "restApi", color: "#74C7F8" },
    ],
  },
  {
    code: "02",
    icon: "frontend",
    items: [
      { icon: "react", color: "#61DAFB" },
      { icon: "typescript", color: "#3178C6" },
    ],
  },
  {
    code: "03",
    icon: "databases",
    items: [
      { icon: "postgresql", color: "#4169E1" },
    ],
  },
  {
    code: "04",
    icon: "infrastructure",
    items: [
      { icon: "docker", color: "#2496ED" },
      { icon: "linux", color: "#F4C430" },
      { icon: "git", color: "#F05032" },
    ],
  },
  {
    code: "05",
    icon: "security",
    items: [
      { icon: "authenticationAuthorization", color: "#BB86FC" },
      { icon: "springSecurity", color: "#6DB33F" },
      { icon: "https", color: "#22C55E" },
    ],
  },
];
