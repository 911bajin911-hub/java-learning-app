export interface Section {
  id: string;
  title: string;
  content: string; // Markdown format
}

export interface Chapter {
  id: number;
  title: string;
  phase: 1 | 2 | 3;
  description: string;
  sections: Section[];
}
