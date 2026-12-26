function sortByDate(a, b) {
  return new Date(a.data.date).getTime() - new Date(b.data.date).getTime();
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });

  eleventyConfig.addCollection("highlights", (collectionApi) =>
    collectionApi.getFilteredByTag("highlights").sort(sortByDate)
  );

  eleventyConfig.addCollection("featuredHighlights", (collectionApi) =>
    collectionApi
      .getFilteredByTag("highlights")
      .filter((item) => item.data.featured)
      .sort(sortByDate)
  );

  eleventyConfig.addCollection("seasonPages", (collectionApi) =>
    collectionApi
      .getFilteredByTag("seasons")
      .sort((a, b) => a.data.seasonOrder - b.data.seasonOrder)
  );

  eleventyConfig.addFilter("dateDisplay", (date) =>
    new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(new Date(date))
  );

  return {
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
    dir: {
      input: "src",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
