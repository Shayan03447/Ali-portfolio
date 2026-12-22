import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { Plugin } from "vite";
import { PurgeCSS } from "purgecss";
import { transform } from "esbuild";
import postcss from "postcss";

/**
 * Production CSS pipeline.
 *
 * In development the page loads the theme's stylesheets from /public one by one, exactly as
 * index.html lists them. For a production build this plugin replaces that list with ONE file:
 * the same stylesheets in the same order, with unused rules removed (PurgeCSS), minified
 * (esbuild) and content-hashed so browsers can cache it for a year.
 *
 * Why: main.css is a full theme (~890 KB) and blocked first paint; most of it is never used.
 *
 * If a style goes missing after a build, the class is added at runtime and PurgeCSS couldn't
 * see it in the source: add it to SAFELIST below.
 */

// Every <link rel="stylesheet" href="/assets/css/...css" /> in index.html, in order.
const LINK_RE = /<link rel="stylesheet" href="(\/assets\/css\/[^"]+\.css)" \/>[ \t]*\r?\n?[ \t]*/g;

// Files PurgeCSS reads to learn which selectors are used.
const CONTENT_GLOBS = [
  "index.html",
  "src/**/*.{ts,tsx}",
  "public/assets/scripts/**/*.js",
];

// Classes added by JavaScript at runtime (or built from strings), which a source scan can miss.
const SAFELIST = {
  standard: [
    "show",
    "active",
    "collapsed",
    "collapsing",
    "fade",
    "header-sticky",
    "back-to-top-btn-show",
    "odometer-animated",
    "postbox-scroll-zoom-ready",
    "at-word-span",
    "at-letter-span",
    "char",
    "split-word",
    "split-char",
    "pin-spacer",
  ],
  // Whole families: counter digits, popup plugin, details-page gallery cells, GSAP helpers.
  greedy: [/odometer/, /^mfp-/, /^sec-3-portfolio-details-3__cell--/, /^gsap/, /^is-/, /^has-/],
};

// Default PurgeCSS splitting, plus tokens that keep "/", ":" and brackets (border-dark/01, md:x).
const extractor = (content: string): string[] => {
  const plain = content.match(/[A-Za-z0-9_-]+/g) ?? [];
  const rich = content.match(/[A-Za-z0-9_\-:/.%[\]#!]+/g) ?? [];
  return [...plain, ...rich];
};

/** Every token in the content files, as PurgeCSS would see it. */
const usedTokens = (root: string): Set<string> => {
  const files: string[] = [path.join(root, "index.html")];
  const walk = (dir: string, exts: RegExp) => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, exts);
      else if (exts.test(e.name)) files.push(p);
    }
  };
  walk(path.join(root, "src"), /\.(ts|tsx)$/);
  walk(path.join(root, "public", "assets", "scripts"), /\.js$/);
  const tokens = new Set<string>();
  for (const f of files) for (const t of extractor(fs.readFileSync(f, "utf8"))) tokens.add(t);
  return tokens;
};

/**
 * PurgeCSS mishandles :where() / :is() / :not() / :has(): it drops rules such as
 * `:where(h1, .as-heading):not(:where(.reveal-text))` even when every class is used, and trims
 * element lists inside :where(). Mark those rules "ignore" so they pass through untouched, but
 * only when every class they name is used on the site (unused theme rules still go).
 */
const protectFunctionalPseudos = (css: string, tokens: Set<string>): string => {
  const ast = postcss.parse(css);
  ast.walkRules((rule) => {
    if (!/:(where|is|not|has)\(/.test(rule.selector)) return;
    const classes = [...rule.selector.matchAll(/\.((?:\\.|[A-Za-z0-9_-])+)/g)].map((m) => m[1].replace(/\\/g, ""));
    if (classes.every((c) => tokens.has(c))) rule.prepend(postcss.comment({ text: "purgecss ignore current" }));
  });
  return ast.toString();
};

/** Remove things that must not be bundled: the duplicate Google Fonts @import and source maps. */
const clean = (css: string) =>
  css
    .replace(/@import\s+url\(\s*['"]?https:\/\/fonts\.googleapis\.com[^)]*\)\s*;?/g, "")
    .replace(/\/\*#\s*sourceMappingURL=[^*]*\*\//g, "");

export default function siteCss(): Plugin {
  let root = "";
  let outDir = "";
  let fileName = "";
  let source = "";

  return {
    name: "site-css-bundle",
    apply: "build",

    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },

    async buildStart() {
      const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
      const hrefs = [...html.matchAll(LINK_RE)].map((m) => m[1]);
      if (hrefs.length === 0) this.error("site-css-bundle: no stylesheet links found in index.html");

      const raw = protectFunctionalPseudos(
        hrefs
          .map((href) => `/* ${href} */\n` + clean(fs.readFileSync(path.join(root, "public", href), "utf8")))
          .join("\n"),
        usedTokens(root),
      );

      const [purged] = await new PurgeCSS().purge({
        content: CONTENT_GLOBS.map((g) => path.join(root, g).replace(/\\/g, "/")),
        css: [{ raw }],
        safelist: SAFELIST,
        defaultExtractor: extractor,
        // Keep every @font-face, @keyframes and CSS variable: cheap, and some are used from JS.
        fontFace: false,
        keyframes: false,
        variables: false,
      });

      const { code } = await transform(purged.css, { loader: "css", minify: true });
      source = code;
      const hash = crypto.createHash("sha256").update(source).digest("hex").slice(0, 10);
      // Next to main.css, so its relative url(../imgs/...) paths still resolve.
      fileName = `assets/css/site-${hash}.css`;

      const kb = (n: number) => `${(n / 1024).toFixed(0)} KB`;
      this.info?.(`CSS: ${hrefs.length} files, ${kb(raw.length)} -> ${kb(source.length)} (${fileName})`);
    },

    transformIndexHtml: {
      order: "post",
      handler(html) {
        let first = true;
        return html.replace(LINK_RE, () => {
          if (!first) return "";
          first = false;
          return `<link rel="stylesheet" href="/${fileName}" />\n    `;
        });
      },
    },

    generateBundle() {
      this.emitFile({ type: "asset", fileName, source });
    },

    // The theme ships source maps for its stylesheets; they are only for editing, not the site.
    closeBundle() {
      const cssDir = path.join(outDir, "assets", "css");
      if (!fs.existsSync(cssDir)) return;
      const walk = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const p = path.join(dir, entry.name);
          if (entry.isDirectory()) walk(p);
          else if (entry.name.endsWith(".map")) fs.rmSync(p);
        }
      };
      walk(cssDir);
    },
  };
}
