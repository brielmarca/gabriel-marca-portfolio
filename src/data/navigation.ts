import type { NavigationLink } from "@/types/portfolio";

export const navigationLinks = [
  { id: "home", href: "#home" },
  { id: "projects", href: "#projects" },
  { id: "about", href: "#about" },
  { id: "community", href: "#community" },
  { id: "skills", href: "#skills" },
  { id: "education", href: "#education" },
  { id: "contact", href: "#contact" },
] as const satisfies readonly NavigationLink[];

