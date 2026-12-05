
var SOURCES = [
  {
    id: "youtube",
    name: "YouTube Resmî",
    enabled: true,
    search: searchYouTube
  },
  {
    id: "archive",
    name: "Internet Archive",
    enabled: true,
    search: searchArchive
  }
];

function getStreams(tmdbId, mediaType, season, episode) {
  return Promise.all(
    SOURCES.filter(function(source) {
      return source.enabled;
    }).map(function(source) {
      return source.search(tmdbId, mediaType, season, episode)
        .catch(function(error) {
          console.log("[StreamPack] " + source.name + ": " + error);
          return [];
        });
    })
  ).then(function(results) {
    return results.reduce(function(all, streams) {
      return all.concat(streams || []);
    }, []);
  });
}

function searchYouTube(tmdbId, mediaType, season, episode) {
  return Promise.resolve([]);
}

function searchArchive(tmdbId, mediaType, season, episode) {
  var query = "mediatype:movies AND mediatype:movies";

  var url = "https://archive.org/advancedsearch.php?q=" +
    encodeURIComponent(query) +
    "&fl[]=identifier,title&rows=10&page=1&output=json";

  return fetch(url)
    .then(function(response) {
      if (!response.ok) throw new Error("Archive HTTP " + response.status);
      return response.json();
    })
    .then(function(data) {
      var docs = data && data.response && data.response.docs
        ? data.response.docs
        : [];

      return docs.map(function(item) {
        return {
          name: "CVN-StreamPack | Internet Archive",
          title: item.title || "Arşiv içeriği",
          url: "https://archive.org/details/" +
            encodeURIComponent(item.identifier),
          quality: "Archive",
          external: true
        };
      });
    });
}

module.exports = {
  getStreams: getStreams
};
