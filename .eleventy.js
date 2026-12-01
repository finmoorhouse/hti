const pluginTOC = require("eleventy-plugin-toc");
const wordStats = require("@photogabble/eleventy-plugin-word-stats");
const htmlShortcodes = require("./config/shortcodes.js");
const cloudImageShortcodes = require("./config/cloud-images.js");
const markdown = require("./config/markdown.js");

module.exports = function (config) {

  // Image shortcodes
  config.addLiquidShortcode("image", cloudImageShortcodes.cloudImage);
  config.addLiquidShortcode("cloudImage", cloudImageShortcodes.cloudImage);
  config.addLiquidFilter("bgsrcfilter", cloudImageShortcodes.cloudImageSrc);
  config.addPairedShortcode("bg", cloudImageShortcodes.cloudBG);
  config.addPairedShortcode("featured", cloudImageShortcodes.cloudFeaturedImage);
  
  // HTML shortcodes
  config.addPairedShortcode("aside", htmlShortcodes.aside);
  config.addShortcode("year", htmlShortcodes.dateToString);

  // Markdown
  config.setLibrary("md", markdown.markdownLib);

  // Plugins
  config.addPlugin(pluginTOC);
  config.addPlugin(wordStats);

  // Passthrough
  config.addPassthroughCopy("src/style/*.css");
  config.addPassthroughCopy({ "src/favicon": "/" });
  config.addPassthroughCopy("./src/admin");
  // KaTeX stylesheet + fonts, served from the same version that renders the maths
  config.addPassthroughCopy({
    "node_modules/katex/dist/katex.min.css": "katex/katex.min.css",
    "node_modules/katex/dist/fonts": "katex/fonts",
  });

  return {
    dir: {
      input: "./src",
      output: "./build",
    },
  };
};
