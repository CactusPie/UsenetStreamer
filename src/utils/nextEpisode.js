function readEpisode(video) {
  if (video?.season === undefined || video?.season === null
      || video?.episode === undefined || video?.episode === null) {
    const parts = String(video?.id || '').split(':');
    if (parts.length < 3) return null;
    const idSeason = Number(parts[parts.length - 2]);
    const idEpisode = Number(parts[parts.length - 1]);
    return Number.isFinite(idSeason) && Number.isFinite(idEpisode)
      ? { season: idSeason, episode: idEpisode }
      : null;
  }

  const season = Number(video?.season);
  const episode = Number(video?.episode);
  if (Number.isFinite(season) && Number.isFinite(episode)) {
    return { season, episode };
  }
  return null;
}

function resolveNextEpisode(meta, currentEpisode, baseIdentifier, now = Date.now()) {
  if (!currentEpisode || !Array.isArray(meta?.videos)) return null;

  const currentSeason = Number(currentEpisode.season);
  const currentNumber = Number(currentEpisode.episode);
  if (!Number.isFinite(currentSeason) || !Number.isFinite(currentNumber)) return null;

  let next = null;
  for (const video of meta.videos) {
    const parsed = readEpisode(video);
    if (!parsed) continue;
    if (parsed.season < currentSeason || (parsed.season === currentSeason && parsed.episode <= currentNumber)) continue;

    const releasedAt = Date.parse(video?.released || video?.releaseInfo || '');
    if (Number.isFinite(releasedAt) && releasedAt > now) continue;

    if (!next || parsed.season < next.season || (parsed.season === next.season && parsed.episode < next.episode)) {
      next = {
        season: parsed.season,
        episode: parsed.episode,
        id: String(video?.id || `${baseIdentifier}:${parsed.season}:${parsed.episode}`),
      };
    }
  }

  return next;
}

module.exports = { resolveNextEpisode };
