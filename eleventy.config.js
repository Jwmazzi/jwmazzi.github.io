import fs from "node:fs";
import path from "node:path";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import eleventyNavigationPlugin from "@11ty/eleventy-navigation";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    sharpOptions: { animated: true },
  });
  eleventyConfig.addPlugin(eleventyNavigationPlugin);

  eleventyConfig.addPassthroughCopy({
    "./public/": "/",
    // Tarot web component from the tarot-elements npm package: the script and
    // its cards/ folder of images must stay side by side.
    "./node_modules/tarot-elements/dist/": "tarot/",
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

  // All posts for the home page's left column (oldest first; the template
  // reverses it). Respects eleventyExcludeFromCollections. Daily tarot draws
  // are excluded here; they have their own collection via the "tarot" tag.
  eleventyConfig.addCollection("allPosts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("content/posts/**/*.md")
      .filter((item) => !(item.data.tags ?? []).includes("tarot")),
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
