import fs from "node:fs";
import path from "node:path";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import eleventyNavigationPlugin from "@11ty/eleventy-navigation";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    sharpOptions: { animated: true },
    // Cap output size: without this every image ships at its original
    // resolution (e.g. a 6000px phone photo). Widths larger than the source
    // are skipped. A plain `width=500` on an <img> still overrides this.
    widths: [800, 1600],
    htmlOptions: {
      imgAttributes: {
        // Content column is 75% of the viewport (90% on phones); the browser
        // picks the 800 or 1600 version based on this and screen density.
        sizes: "(max-width: 600px) 90vw, 75vw",
        decoding: "async",
      },
    },
  });
  eleventyConfig.addPlugin(eleventyNavigationPlugin);

  eleventyConfig.addPassthroughCopy({
    "./public/": "/",
    // Tarot web component from the tarot-elements npm package: the script and
    // its cards/ folder of images must stay side by side.
    "./node_modules/tarot-elements/dist/": "tarot/",
    // Home page map: MapLibre (ES module + its worker) and the PMTiles
    // protocol script, served from /vendor/ so map.js can import them.
    "./node_modules/maplibre-gl/dist/maplibre-gl.mjs": "vendor/maplibre/maplibre-gl.mjs",
    "./node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs": "vendor/maplibre/maplibre-gl-worker.mjs",
    "./node_modules/maplibre-gl/dist/maplibre-gl.css": "vendor/maplibre/maplibre-gl.css",
    "./node_modules/pmtiles/dist/pmtiles.js": "vendor/pmtiles/pmtiles.js",
  });

  // Local-dev only: if tarot-elements is `npm link`ed to a working copy,
  // rebuild/reload when its bundle changes (run `npm run watch` there). The
  // watcher ignores node_modules, so watch the symlink's real location. With
  // a normal install this just points inside node_modules and does nothing.
  try {
    eleventyConfig.addWatchTarget(
      path.join(fs.realpathSync("./node_modules/tarot-elements"), "dist/"),
    );
  } catch {
    // tarot-elements isn't installed; nothing to watch
  }

  // Professional posts for the home page (oldest first; the template reverses
  // it). Respects eleventyExcludeFromCollections. Hobby posts (games, tarot)
  // live on the Hobbies page instead.
  const hobbyTags = ["tarot", "games"];
  eleventyConfig.addCollection("allPosts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("content/posts/**/*.md")
      .filter((item) => !(item.data.tags ?? []).some((t) => hobbyTags.includes(t))),
  );

  // Game posts for the Hobbies page (oldest first; the template reverses it).
  eleventyConfig.addCollection("gamePosts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("content/posts/**/*.md")
      .filter((item) => (item.data.tags ?? []).includes("games")),
  );

  // Projects page entries, one file each in content/projects/, sorted by
  // their `order` field. Files with a `link` point off-site and set
  // `permalink: false`; the rest get their own page.
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("content/projects/*.md")
      .sort((a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity)),
  );
}

export const config = {
  templateFormats: ["md", "njk", "html"],
};
