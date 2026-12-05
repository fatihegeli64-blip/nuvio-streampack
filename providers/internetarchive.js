
function getStreams(tmdbId, mediaType, season, episode) {
  var query = mediaType === "movie"
    ? "mediatype:movies"
    : "mediatype:movies";

  var url = "https://archive.org/advancedsearch.php?q=" +
    encodeURIComponent(query) +
    "&fl[]=identifier,title&rows=10&page=1&output=json";

  return fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      console.log("[StreamPack] Archive results:", data.response.numFound);
      return [];
    })
    .catch(function(error) {
      console.log("[StreamPack] Error:", error);
      return [];
    });
}

module.exports = { getStreams };
