import type { EditorMedia, EditorRecipe, EditorTemplate } from "./editor-model";

const HOOKS = ["MOMENTOS QUE FICAM", "A JOGADA EM FOCO", "ENERGIA EM MOVIMENTO", "O JOGO ACONTECE AQUI"];
const RHYTHMS = ["cortes progressivos", "pulsação rápida", "respiração editorial", "impacto por blocos"];
const TRANSITIONS = ["impacto", "whip", "dissolve", "zoom"];
const ORDERS: EditorRecipe["order"][] = ["original", "energy-first", "alternating"];
const TEMPLATES: EditorTemplate[] = ["flash", "editorial", "impact"];

function fingerprint(recipe: EditorRecipe) {
  return [recipe.hook, recipe.rhythm, recipe.transition, recipe.order, recipe.template].join("|");
}

export function createVariationRecipe(media: EditorMedia[], preferredTemplate: EditorTemplate, history: EditorRecipe[] = []): EditorRecipe {
  const used = new Set(history.map(fingerprint));
  const seed = media.reduce((value, item) => value + item.name.length + (item.duration ?? 0), media.length);
  const candidates: EditorRecipe[] = [];

  for (let offset = 0; offset < 24; offset += 1) {
    const index = seed + offset;
    const candidate: EditorRecipe = {
      id: `recipe-${Date.now()}-${offset}`,
      hook: HOOKS[index % HOOKS.length],
      rhythm: RHYTHMS[(index + 1) % RHYTHMS.length],
      transition: TRANSITIONS[(index + 2) % TRANSITIONS.length],
      order: ORDERS[(index + 3) % ORDERS.length],
      template: offset === 0 ? preferredTemplate : TEMPLATES[index % TEMPLATES.length],
      generatedAt: new Date().toISOString(),
    };
    candidates.push(candidate);
    if (!used.has(fingerprint(candidate))) return candidate;
  }

  return candidates[0];
}

export function recipeSummary(recipe: EditorRecipe) {
  return `${recipe.hook} · ${recipe.rhythm} · ${recipe.transition}`;
}
