export interface PortfolioProject {
  id: string;
  title: string;
  imageUrl: string | null;
  link: string | null;
  technologies: string[];
  priority: number | null;
  summary: string | null;
  role: string | null;
  outcome: string | null;
}
