const site = require("../src/_data/site.js");

// schema.org JSON-LD, so search engines understand the site as a podcast.
// https://developers.google.com/search/docs/appearance/structured-data

const series = {
  "@type": "PodcastSeries",
  name: site.title,
  url: `${site.url}/`,
  description: site.description,
  webFeed: site.feed,
};

function toJsonLd(data) {
  // Escape "<" so content can never close the surrounding <script> tag.
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c"
  );
}

function podcastSeriesSchema() {
  return toJsonLd(series);
}

function podcastEpisodeSchema(title, number, audio, url, date, image, description) {
  return toJsonLd({
    "@type": "PodcastEpisode",
    name: title,
    url: `${site.url}${url}`,
    episodeNumber: String(Number(number)),
    ...(description && { description }),
    ...(date && { datePublished: new Date(date).toISOString().slice(0, 10) }),
    ...(image && { image }),
    ...(audio && {
      associatedMedia: { "@type": "MediaObject", contentUrl: audio },
    }),
    partOfSeries: series,
  });
}

module.exports = { podcastSeriesSchema, podcastEpisodeSchema };
