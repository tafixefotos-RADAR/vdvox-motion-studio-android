export type EditorFormat = "vertical" | "horizontal" | "square";
export type EditorTemplate = "flash" | "editorial" | "impact";

export type EditorMedia = {
  id: string;
  uri: string;
  type: "image" | "video";
  name: string;
  duration?: number;
  rotation?: 0 | 90 | 180 | 270;
  fit?: "cover" | "contain";
};

export type EditorTrack = {
  uri: string;
  name: string;
  mimeType?: string;
  duration?: number;
  volume: number;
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
  intro: string;
  transition: string;
  track?: EditorTrack;
  originalAudioVolume: number;
  updatedAt: string;
};
