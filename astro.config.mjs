import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import mermaid from "astro-mermaid";
import { existsSync, readFileSync } from "node:fs";

// Sidebar gerada por scripts/fetch-content.mjs a partir de labs.config.json
// e dos sidebar.json dos repositórios de conteúdo. Sem o arquivo (fetch não
// executado), o Starlight gera a sidebar automaticamente.
const sidebarFile = new URL("./labs-sidebar.generated.json", import.meta.url);
const sidebar = existsSync(sidebarFile)
  ? JSON.parse(readFileSync(sidebarFile, "utf8"))
  : undefined;

// tokens.css marca o tema com data-tema; o Starlight, com data-theme. Espelhar o
// atributo faz as cores da marca seguirem o seletor, e não só o sistema.
const syncBrandTheme = `(() => {
  const root = document.documentElement;
  const sync = () => {
    root.dataset.tema = root.dataset.theme === "light" ? "claro" : "escuro";
  };
  new MutationObserver(sync).observe(root, { attributeFilter: ["data-theme"] });
  sync();
})();`;

export default defineConfig({
  site: "https://caramelotech.com.br",
  base: "/labs",
  integrations: [
    mermaid({
      theme: "forest",
      autoTheme: true,
    }),
    starlight({
      title: "Caramelo Tech",
      customCss: ["./src/styles/tokens.css", "./src/styles/custom.css"],
      head: [{ tag: "script", content: syncBrandTheme }],
      components: {
        Sidebar: "./src/components/Sidebar.astro",
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/caramelotech",
        },
        {
          icon: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/company/caramelotech/",
        },
        {
          icon: "instagram",
          label: "Instagram",
          href: "https://www.instagram.com/caramelo_tech/",
        },
      ],
      defaultLocale: "root",
      locales: {
        root: { label: "Português", lang: "pt-BR" },
      },
      sidebar,
    }),
  ],
});
