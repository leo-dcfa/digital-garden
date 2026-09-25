import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Perpetually Incomplete",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "garden.azl.au",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      // Same families, axes and weights as azl.au (Fraunces needs opsz for its display cut)
      typography: {
        header: {
          name: "Fraunces",
          weights: [400, 500],
          includeItalic: true,
          opticalSize: "9..144",
        },
        body: {
          name: "DM Sans",
          weights: [400, 500, 600],
          includeItalic: true,
          opticalSize: "9..40",
        },
        code: { name: "JetBrains Mono", weights: [400, 600] },
      },
      colors: {
        lightMode: {
          light: "#FAF8F5", // cream — page background
          lightgray: "#E2E3E3", // azl.au --line (rgba(11,37,69,0.1) on cream) — borders, dividers
          gray: "#94A3B8", // muted slate
          darkgray: "#4A5568", // slate — body copy
          dark: "#1A202C", // midnight — headings
          secondary: "#1E5AA8", // blue-700 — primary accent / links
          tertiary: "#3B82C4", // blue-500 — link hover / accents
          highlight: "rgba(30, 90, 168, 0.08)", // soft blue wiki-link bg
          textHighlight: "#D4A85388", // gold marker
        },
        darkMode: {
          light: "#0B2545", // blue-900 — page background (azl.au dark sections)
          lightgray: "#233B58", // rgba(255,255,255,0.1) on blue-900 — borders, dividers
          gray: "#919DAB", // rgba(255,255,255,0.55) on blue-900 — muted text
          darkgray: "#CFE0F2", // azl.au terminal-card text — body copy
          dark: "#FFFFFF", // headings
          secondary: "#5BA3D9", // blue-300 — links
          tertiary: "#D4A853", // gold — link hover
          highlight: "rgba(91, 163, 217, 0.12)",
          textHighlight: "#D4A85388",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      // Code blocks are always dark blue-900 cards (the azl.au terminal card), so both modes use a dark theme
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-dark",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
