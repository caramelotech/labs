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
      // Tamanho natural, com rolagem lateral no CSS: encolher para caber deixava
      // o texto com 4 px no celular.
      mermaidConfig: {
        flowchart: { useMaxWidth: false },
        sequence: { useMaxWidth: false },
        state: { useMaxWidth: false },
        er: { useMaxWidth: false },
      },
    }),
    starlight({
      title: "Caramelo Labs",
      logo: {
        light: "./src/assets/simbolo.svg",
        dark: "./src/assets/simbolo-escuro.svg",
      },
      customCss: ["./src/styles/tokens.css", "./src/styles/custom.css"],
      head: [
        { tag: "script", content: syncBrandTheme },
        {
          tag: "meta",
          attrs: { property: "og:image", content: "https://caramelotech.com.br/labs/og.png" },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content: "Caramelo Labs: aprenda tecnologia fazendo. Ao lado, o mascote da Caramelo Tech.",
          },
        },
      ],
      routeMiddleware: "./src/routeData.ts",
      components: {
        Footer: "./src/components/Footer.astro",
        PageTitle: "./src/components/PageTitle.astro",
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
