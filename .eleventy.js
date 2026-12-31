export default function (eleventyConfig) {
  const configuredPathPrefix = process.env.ELEVENTY_PATH_PREFIX || "/";

  const normalizePathPrefix = (value) => {
    if (!value || value === "/") return "";
    const withLeadingSlash = value.startsWith("/") ? value : `/${value}`;
    return withLeadingSlash.endsWith("/")
      ? withLeadingSlash.slice(0, -1)
      : withLeadingSlash;
  };

  const normalizedPathPrefix = normalizePathPrefix(configuredPathPrefix);
  const pathPrefixWithoutLeadingSlash = normalizedPathPrefix.replace(/^\//, "");

  // Prefix root-relative links in generated HTML for subpath deployments (e.g. GitHub Pages project sites)
  eleventyConfig.addTransform("prefix-root-relative-urls", function (content, outputPath) {
    if (!outputPath || !outputPath.endsWith(".html") || !normalizedPathPrefix) {
      return content;
    }

    return content.replace(/(href|src)=(['"])\/(?!\/)([^"']*)\2/g, (match, attr, quote, path) => {
      const pathname = path.split(/[?#]/)[0];
      if (
        pathname === pathPrefixWithoutLeadingSlash ||
        pathname.startsWith(`${pathPrefixWithoutLeadingSlash}/`)
      ) {
        return `${attr}=${quote}/${path}${quote}`;
      }

      return `${attr}=${quote}${normalizedPathPrefix}/${path}${quote}`;
    });
  });

  // Footer year; the monthly publication commit rebuilds the site on January 1st
  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());

  // Copy assets to output
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("favicon.ico");

  // Copy images from _data/media URLs are already referenced
  eleventyConfig.addPassthroughCopy({ "assets/images": "assets/images" });

  // Add collections
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("posts/*.md")
      .filter(post => post.data.published === true) // Only include if explicitly published: false
      .sort((a, b) => {
        return new Date(b.data.date) - new Date(a.data.date);
      });
  });

  eleventyConfig.addCollection("pages", function (collectionApi) {
    return collectionApi.getFilteredByGlob("pages/*.md");
  });

  // Add date filters
  eleventyConfig.addFilter("readableDate", (dateObj) => {
    return new Date(dateObj).toLocaleDateString('de-DE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  });

  eleventyConfig.addFilter("htmlDateString", (dateObj) => {
    return new Date(dateObj).toISOString().split('T')[0];
  });

  // Add excerpt filter
  eleventyConfig.addFilter("excerpt", (content) => {
    const excerpt = content.substring(0, 200);
    return excerpt + (content.length > 200 ? '...' : '');
  });

  // Add basename filter for getting filename from URL
  eleventyConfig.addFilter("basename", (url) => {
    if (!url) return '';
    const parts = url.split('/');
    return parts[parts.length - 1];
  });

  // Add find filter for array searching
  eleventyConfig.addFilter("find", (array, id) => {
    if (!array || !Array.isArray(array)) return null;
    return array.find(item => item.id === id);
  });

  // Add limit filter for limiting array length
  eleventyConfig.addFilter("limit", (array, limit) => {
    if (!array || !Array.isArray(array)) return [];
    return array.slice(0, limit);
  });

  // Watch for CSS changes
  eleventyConfig.addWatchTarget("assets/css/");

  // Watch for JS changes
  eleventyConfig.addWatchTarget("assets/js/");

  return {
    pathPrefix: configuredPathPrefix,
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
}
