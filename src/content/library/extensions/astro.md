---
title: "Astro Integration"
pageTitle: "Fylgja Astro Integration"
description: "Astro integration that sets up Fylgja CSS, the Fylgja Markdown plugins and ready to use components in one step."
npm: "@fylgja/astro"
git: "https://github.com/fylgja/astro"
changelog: "https://github.com/fylgja/astro/blob/main/CHANGELOG.md"
sortOrder: 31
keywords: ["astro", "integration", "starter"]
faq:
  - question: Do I need to install @fylgja/base, @fylgja/tokens and
      @fylgja/utilities myself?
    answer: Yes. They are optional peer dependencies with no version range, so
      you pick the packages and the versions. The integration loads the
      stylesheet of each one it finds and skips the rest.
  - question: Does it work with the remark and rehype Markdown pipeline?
    answer: The Markdown plugins only support Sätteri, the processor Astro runs by
      default. On another processor they are skipped with a warning, and
      everything else the integration does still applies.
  - question: I already use @astrojs/mdx or @astrojs/sitemap, will they be added
      twice?
    answer: No. If you add mdx() or sitemap() to integrations yourself, the
      integration leaves them alone. Both are peer dependencies, so the version
      your project installs is the one that runs.
  - question: How do I override the Fylgja styles?
    answer: The stylesheets load in the theme, base, components and utilities
      cascade layers. Styles outside a layer always win, so your own CSS
      overrides Fylgja without matching its specificity. Use layer false to load
      them unlayered, or autoInclude false to load none of them.
---

The Fylgja Astro integration sets up an [Astro](https://astro.build) project for Fylgja CSS with a single entry in `integrations`.
It loads the Fylgja stylesheets you installed, adds the Fylgja Markdown plugins, and comes with Astro components built on the markup of [Fylgja UI](/ui/).

> [!note]
> This package is in beta. It works, and its test site covers every feature,
> but options and component props can still change before `1.0`.
> Pin the minor version if that matters to you.

## Installation

Install `@fylgja/astro` and the Fylgja packages you want styled:

```bash
npm install @fylgja/astro

# Optional peer dependencies
npm install @fylgja/tokens @fylgja/base @fylgja/utilities
```

## Usage

Add the integration to your Astro config:

```js
import { defineConfig } from "astro/config";
import fylgja from "@fylgja/astro";

export default defineConfig({
	integrations: [fylgja()],
});
```

That is the whole setup. Out of the box the integration:

- Loads the stylesheet of each Fylgja package you installed, in cascade layers.
- Adds the Fylgja Markdown plugins to the [Sätteri](https://github.com/bruits/satteri) processor.
- Turns on heading attributes and definition lists in Markdown.
- Sets light and dark code block themes as a default.
- Adds the MDX and sitemap integrations.

Your own config always wins.
Anything you set yourself, like code block themes or your own `mdx()` integration, is used instead of the default.

## Options

Every option takes `true`, `false`, or its own options object.

| Option        | Default | Description                                                         |
| ------------- | ------- | ------------------------------------------------------------------- |
| `markdown`    | `true`  | The Markdown plugins and features                                   |
| `mdx`         | `true`  | Adds `@astrojs/mdx`                                                 |
| `sitemap`     | `true`  | Adds `@astrojs/sitemap`, skipped when `site` is not set             |
| `search`      | off     | `{ pagefind: true }` runs Pagefind after the build                  |
| `autoInclude` | `true`  | Loads the stylesheet of each installed Fylgja package               |
| `layer`       | `true`  | Loads those stylesheets in the `theme`, `base`, `components` and `utilities` layers |

The Markdown plugins can each be turned off or configured under `markdown`:

| Option            | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `callouts`        | Turns `> [!note]` blockquotes into callouts                |
| `wrapTables`      | Wraps every table in a scroll container                    |
| `externalLinks`   | Adds `target` and `rel` to links that leave the site       |
| `imageAttributes` | Adds `{ #id .class }` support after an image               |

The callouts use the markup of [`@fylgja/callout`](/library/components/callout/), add it to `autoInclude` to style them.
Each plugin is a plain Sätteri plugin, also available on its own from `@fylgja/astro/markdown`.

```js
fylgja({
	markdown: {
		wrapTables: false,
	},
	sitemap: { changefreq: "weekly" },
});
```

The `search.pagefind` option needs the `pagefind` package. It indexes the built pages and makes Pagefind the default source of the `Search` component.

## Styling

By default the integration loads `@fylgja/tokens`, `@fylgja/base` and `@fylgja/utilities`, when installed.
Pass an array to pick the packages yourself, which is also how you add the [Fylgja components](/library/components/):

```js
fylgja({
	autoInclude: ["@fylgja/tokens", "@fylgja/base", "@fylgja/card", "@fylgja/utilities"],
});
```

Each package lands in its own cascade layer, so the order of the list does not matter:

| Layer        | Packages                       |
| ------------ | ------------------------------ |
| `theme`      | `@fylgja/tokens`               |
| `base`       | `@fylgja/base`                 |
| `components` | Every other Fylgja package     |
| `utilities`  | `@fylgja/utilities`            |

Styles outside a layer always win over styles in one, so your own CSS overrides Fylgja without having to match its specificity.

## Components

Import the components from the barrel, or one at a time:

```astro
---
import { Breadcrumbs, Tabs, ThemeToggle } from "@fylgja/astro/components";
import SkipLink from "@fylgja/astro/components/SkipLink.astro";
---

<Breadcrumbs schema />
<ThemeToggle variant="button" />
```

| Component     | Description                                                    | Fylgja UI                                       |
| ------------- | -------------------------------------------------------------- | ----------------------------------------------- |
| `Accordion`   | Details that open one at a time, and a FAQ                     | [Accordion](/ui/data-display/accordion/)        |
| `Breadcrumbs` | The trail to the current page, built from the URL              | [Breadcrumbs](/ui/navigation/breadcrumbs/)      |
| `Collection`  | Covers to sort, filter and page through in a lightbox          |                                                 |
| `Head`        | The whole `<head>` with the meta tags a page needs             |                                                 |
| `Menu`        | A dropdown of links and actions                                | [Menu](/ui/overlays/menu/)                      |
| `Modal`       | A dialog opened from a button                                  | [Modal](/ui/overlays/modal/)                    |
| `Offcanvas`   | A panel that slides in from the side                           | [Offcanvas](/ui/overlays/offcanvas/)            |
| `Pagination`  | Page links for a route that uses `paginate()`                  | [Pagination](/ui/navigation/pagination/)        |
| `Schema`      | A JSON-LD block for structured data                            |                                                 |
| `Search`      | A search dialog on a Pagefind index or a JSON index of your own |                                                 |
| `Share`       | The share sheet, with copy link and email                      | [Menu](/ui/overlays/menu/)                      |
| `SkipLink`    | A link past the navigation for keyboard users                  |                                                 |
| `Speculation` | Speculation rules, so the browser can prerender the next page  |                                                 |
| `Tabs`        | Tabs with a panel each, with keyboard support                  | [Tabs](/ui/navigation/tabs/)                    |
| `ThemeToggle` | Switch between light and dark, or follow the system            |                                                 |
| `Toc`         | A table of contents from the headings of a page                |                                                 |

The integration also ships a `Base` layout that renders `Head` and the `<main>` landmark, with slots for everything around it.

For every prop, the layout and the Markdown plugins in detail, see the [documentation on GitHub](https://github.com/fylgja/astro#documentation).
