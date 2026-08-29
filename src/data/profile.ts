import type { EducationItem } from "@/types/portfolio";

export const profile = {
  country: "brazil",
} as const;

export const educationItems: readonly EducationItem[] = [
  {
    id: "university",
    icon: "university",
    institution: "University of the People",
    status: "current",
  },
  {
    id: "programming",
    icon: "code",
    institution: "Escola Padre Alberto Neto",
    location: "Queluz, Portugal",
  },
  {
    id: "highSchool",
    icon: "school",
  },
] as const;
