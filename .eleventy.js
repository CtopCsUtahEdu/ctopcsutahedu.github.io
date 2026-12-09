const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", contents => yaml.load(contents));
  eleventyConfig.addPassthroughCopy({ "src/assets": "/assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "/CNAME" });
  // Retain the paths emitted by the previous Pelican build for bookmarks and embeds.
  eleventyConfig.addPassthroughCopy({ "src/assets/images": "/images" });
  eleventyConfig.addPassthroughCopy({ "src/assets/papers": "/papers" });
  eleventyConfig.addPassthroughCopy({ "src/css": "/css" });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      // GitHub Pages publishes /docs on the publish branch.
      output: "docs"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
