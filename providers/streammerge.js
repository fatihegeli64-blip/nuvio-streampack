
function getStreams(tmdbId, mediaType, season, episode) {
  console.log("[StreamMerge TR] Starting", {
    tmdbId: tmdbId,
    mediaType: mediaType,
    season: season,
    episode: episode
  });

  // İlk sürüm: güvenli bağlantı testi.
  // Yetkili kaynak entegrasyonları sonraki aşamada eklenecek.
  return Promise.resolve([]);
}

module.exports = { getStreams };

