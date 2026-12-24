import config from "../labs.config.json";

/** Lab dono da página, pelo primeiro trecho do id ("java/spring/01-intro" → java). */
export function findLab(pageId: string) {
  return config.labs.find((lab) => lab.slug === pageId.split("/")[0]);
}
