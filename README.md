# AAMC wiki v2
Built using Astro and the Starlight framework.

```
.
├── public/
├── src/
│   ├── assets/
│   ├── content/
│   │   └── docs/
│   │       ├── guides/
│   │       │   ├── faq/
│   │       │   │   └── issue1.md
│   │       │   ├── about-amethyst.md
│   │       │   ├── contribute.md
│   │       │   ├── ...
│   │       ├── reference/
│   │       │   └── example.md
│   │       └── index.mdx
│   ├── components/
│   │   └── Footer.astro
│   ├── styles/
│   │   └── custom.css
│   └── content.config.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Adding to the website

### Set up the project

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Open the local address shown by Astro in your terminal. The preview updates when you save a file.

### Add a documentation page

Documentation pages live in `src/content/docs/`. Markdown (`.md`) and MDX (`.mdx`) files can be used.

For example, to add `/guides/my-new-guide/`:

1. Create `src/content/docs/guides/my-new-guide.md`.
2. Add the frontmatter and page content:

```md
---
title: My new guide
description: A short description of this guide
---

# My new guide

Write the page content using Markdown here.
```

The file name determines the URL relative to `src/content/docs/`. You can organize related pages in subfolders.

To include the page in the sidebar, add an item to the `sidebar` array in `astro.config.mjs`:

```js
{ label: 'My new guide', slug: 'guides/my-new-guide' },
```

Each sidebar entry uses the path without the file extension and usually starts with the folder name.

### Add an image

For images that Astro processes as imports, place the file in `src/assets/` and reference it from an MDX file:

```mdx
import screenshot from '../../assets/my-screenshot.png';

<img src={screenshot.src} alt="Description of the screenshot" />
```

Paths are relative to the page. To serve an image without processing, place it in `public/` and reference it from the root:

```md
![Description of the image](/my-image.png)
```

Always provide useful alt text.

### Add or change a component

Reusable Astro components belong in `src/components/`. Import them into an `.astro` or `.mdx` page and place the component in the page markup.

For example:

```mdx
import Callout from '../../components/Callout.astro';

<Callout>Important information goes here.</Callout>
```

The import path is relative to the page file.

### Add or change styles

Add global website styles to `src/styles/custom.css`. This file is registered in `astro.config.mjs`, so changes apply to the Starlight site.

Keep page-specific component styles in the component's `<style>` block when possible.

### Check your changes

Before submitting a change, verify it locally and create a production build:

```sh
npm run dev
npm run build
npm run preview
```

Fix any build errors before opening a pull request.
