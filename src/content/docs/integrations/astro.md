---
title: "Astro Integration"
description: "Set up Fylgja CSS in an Astro project with the official integration, including styles, Markdown plugins and components."
faq:
  - question: Do I need the integration to use Fylgja CSS with Astro?
    answer: No. Fylgja CSS is plain CSS, so you can import it in any Astro
      project. The integration saves you the setup and adds the Markdown
      plugins and components on top.
  - question: Do I need to install Fylgja Base and Tokens separately?
    answer: Yes, they're optional peer dependencies. Full details are on the
      Astro Integration page.
---

For projects built with [Astro](https://astro.build), we offer an official integration that sets up Fylgja CSS in one step.

Add it to `integrations` and it loads the Fylgja stylesheets you installed in cascade layers, so your own CSS always wins.
It also adds the Fylgja Markdown plugins, like callouts and wrapped tables, and the MDX and sitemap integrations.

On top of that it ships Astro components built on the markup of [Fylgja UI](/ui/), such as Tabs, Breadcrumbs, a Theme Toggle and a complete `<head>` with all the meta tags a page needs.

This very site is built with it.

For detailed installation and usage instructions, please see the official documentation for the integration.

[Read more about the Astro Integration](/library/extensions/astro/)
