
var SOURCES = [
  {
    id: "internetarchive",
    name: "Internet Archive",
    enabled: true,
    search: searchInternetArchive
  }
];

function getStreams(tmdbId, mediaType, season, episode) {
  var activeSources = SOURCES.filter(function(source) {
    return source.enabled;
  });

  return Promise.all(
    activeSources.map(function(source) {
      return source.search(tmdbId, mediaType, season, episode)
        .catch(function(error) {
          console.log("[StreamPack] " + source.name + ":", error);
          return [];
        });
    })
  ).then(function(results) {
    return results.reduce(function(all, streams) {
      return all.concat(streams);
    }, []);
  });
}

function searchInternetArchive(tmdbId, mediaType, season, episode) {
  var query = "mediatype:movies";

  var url =
    "https://archive.org/advancedsearch.php?q=" +
    encodeURIComponent(query) +
    "&fl[]=identifier,title&rows=5&page=1&output=json";

  return fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      console.log(
        "[StreamPack] Internet Archive results:",
        data.response.numFound
      );

      return [];
    });
}

module.exports = {
  getStreams: getStreams
};
