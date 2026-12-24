import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { findLab } from "./labs";

// "Concorrência" sozinho não diz o assunto no Google nem numa aba do navegador:
// notas passam a "Concorrência - Java Labs".
export const onRequest = defineRouteMiddleware((context) => {
  const { id, entry, head } = context.locals.starlightRoute;
  const lab = findLab(id);
  if (!lab || id === lab.slug) return;

  const { title } = entry.data;
  const withLab = `${title} - ${lab.label}`;
  for (const tag of head) {
    if (tag.tag === "title") tag.content = tag.content?.replace(title, () => withLab);
    if (tag.attrs?.property === "og:title") tag.attrs.content = withLab;
  }
});
