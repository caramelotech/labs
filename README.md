# Caramelo Labs

Site que reúne as notas de estudo de todos os labs da Caramelo Tech, como AI Labs, Java Labs e Web Dev Labs. É feito com Astro e Starlight.

Veja no ar: https://caramelotech.com.br/labs/

## Como funciona

Aqui fica só a **estrutura do site**. As notas ficam no repositório de cada lab, em Markdown puro.

```
labs (hub)                repositórios de conteúdo
├── astro.config.mjs               ai-labs/
├── labs.config.json  ←──────────  ├── notes/        ← só Markdown puro
├── scripts/                       │   ├── fundamentos/
│   └── fetch-content.mjs          │   └── ...
├── src/content/docs/              └── sidebar.json  ← seções da sidebar (opcional)
│   ├── index.mdx   (página inicial)
│   └── 404.mdx
└── .github/workflows/deploy.yml
```

No build, o script `scripts/fetch-content.mjs`:

1. Lê `labs.config.json` e clona cada repositório de conteúdo
2. Copia a pasta `notes/` de cada lab para `src/content/docs/<slug>/`
3. Injeta o frontmatter mínimo exigido pelo Starlight: o `title` vem do primeiro `# H1` de cada nota (que é removido do corpo, pois o Starlight renderiza o título), e o `editUrl` aponta para o arquivo no GitHub
4. Gera a sidebar a partir do `sidebar.json` de cada lab (ou automaticamente, se ausente)

O deploy roda a cada push neste repositório e também via `repository_dispatch` (evento `content-update`), disparado pelos repositórios de conteúdo quando as notas mudam.

## Adicionando um novo lab

1. No repositório de conteúdo, crie a pasta `notes/` com as notas em Markdown puro (primeira linha de cada nota deve ser um `# Título`)
2. Opcionalmente, crie um `sidebar.json` na raiz do repositório de conteúdo:

   ```json
   {
     "sections": [
       { "label": "Visão geral", "slug": "." },
       { "label": "Fundamentos", "directory": "fundamentos" },
       { "label": "Recursos", "slug": "recursos" }
     ]
   }
   ```

   - `directory` gera um grupo com todas as notas da subpasta
   - `slug` aponta para uma nota específica (`.` é o `notes/index.md` do lab)
   - Sem `sidebar.json`, a sidebar é gerada automaticamente pela estrutura de pastas

3. Registre o lab em `labs.config.json` neste repositório:

   ```json
   {
     "slug": "novo",
     "label": "Novo Lab",
     "repo": "caramelotech/novo-labs",
     "branch": "main",
     "notesDir": "notes",
     "area": "linguagens",
     "description": "O que a pessoa aprende, em uma frase."
   }
   ```

   O `slug` define o caminho na URL (`/labs/<slug>/`). Convenção: nome do repositório sem o sufixo `-labs` (ex: repo `ai-labs` → slug `ai` → `/labs/ai/`).

   A página inicial mostra o lab com a `description`, no grupo indicado em `area` (o `slug` de um item de `areas`, no mesmo arquivo). Sem `area`, ele aparece em "Mais labs".

4. No repositório de conteúdo, adicione o workflow `.github/workflows/notify-hub.yml` para rebuildar o site a cada push de notas (requer o secret `HUB_DISPATCH_TOKEN`, um fine-grained PAT com permissão `contents: read & write` neste repositório hub)

## Rodando localmente

```bash
npm install
npm run fetch          # clona os labs do GitHub e monta o conteúdo
npm run dev            # servidor em localhost:4321
```

Para desenvolver usando clones locais dos labs (irmãos desta pasta), use:

```bash
npm run fetch:local    # copia de ../<nome-do-repo> em vez de clonar
```

O conteúdo buscado (`src/content/docs/<lab>/`, `labs-sidebar.generated.json`, `.labs-cache/`) é ignorado pelo git - apenas `index.mdx` e `404.mdx` são versionados.

## Escrevendo notas (nos repositórios de conteúdo)

- Markdown puro, sem frontmatter
- A primeira linha da nota deve ser o título: `# Título da Nota`
- Prefixo numérico no nome do arquivo controla a ordem: `01-introducao.md`, `02-conceitos.md`
- Imagens ficam junto das notas (ex: `notes/secao/assets/img.png`) e são referenciadas com caminho relativo: `![alt](./assets/img.png)`
- Frontmatter continua sendo aceito, se a nota precisar de campos extras (ex: `description`, `tags`)

## Como contribuir

O [guia de contribuição](https://github.com/caramelotech/.github/blob/main/.github/CONTRIBUTING.md) da Caramelo Tech mostra o caminho do fork ao pull request.

Este repositório recebe mudanças no site. Para corrigir ou criar uma nota, abra o PR no repositório do lab, como o [ai-labs](https://github.com/caramelotech/ai-labs).

Antes de abrir o PR aqui, confira se o build passa:

```bash
npm run fetch && npm run build
```

## Licença

[MIT](LICENSE)

Um projeto [Caramelo Tech](https://caramelotech.com.br).
