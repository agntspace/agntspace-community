import { defineConfig } from "vitepress";

export default defineConfig({
  title: "AgntSpace Docs",
  description: "Author guides and reference for the AgntSpace community — skills, plugins, vault templates.",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", href: "/favicon.png" }],
    ["meta", { name: "theme-color", content: "#6366f1" }],
  ],

  themeConfig: {
    nav: [
      { text: "Authoring", link: "/authoring/skills" },
      { text: "Reference", link: "/reference/plugin-api" },
      { text: "agntspace.com", link: "https://agntspace.com" },
    ],

    sidebar: {
      "/authoring/": [
        {
          text: "Authoring",
          items: [
            { text: "Skills", link: "/authoring/skills" },
            { text: "Plugins", link: "/authoring/plugins" },
            { text: "Vault templates", link: "/authoring/vault-templates" },
          ],
        },
      ],
      "/reference/": [
        {
          text: "Reference",
          items: [
            { text: "Plugin API", link: "/reference/plugin-api" },
            { text: "Hook bus", link: "/reference/hooks" },
            { text: "Contract actions", link: "/reference/contract-actions" },
            { text: "API stability policy", link: "/reference/api-stability" },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/agntspace/agntspace-community" },
    ],

    footer: {
      message: "Maintained by Archer Futura Technologies AB.",
      copyright: "© 2026 Archer Futura Technologies AB",
    },

    search: {
      provider: "local",
    },

    editLink: {
      pattern: "https://github.com/agntspace/agntspace-community/edit/main/docs-site/:path",
      text: "Edit this page on GitHub",
    },
  },
});
