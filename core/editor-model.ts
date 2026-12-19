export type EditorFormat = "vertical" | "horizontal" | "square";
export type EditorTemplate = "flash" | "editorial" | "impact";

export type EditorMedia = {
  id: string;
  uri: string;
  type: "image" | "video";
  name: string;
  duration?: number;
};

export type EditorRecipe = {
  id: string;
  hook: string;
  rhythm: string;
  transition: string;
  order: "original" | "energy-first" | "alternating";
  template: EditorTemplate;
  generatedAt: string;
};

export type EditorProject = {
  media: EditorMedia[];
  format: EditorFormat;
  duration: number;
  template: EditorTemplate;
  recipe: EditorRecipe;
  updatedAt: string;
};
