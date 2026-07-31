const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveNextEpisode } = require('../nextEpisode');

test('selects the next released episode even when videos are unordered', () => {
  const meta = {
    videos: [
      { id: 'tt123:2:1', season: 2, episode: 1, released: '2026-01-01' },
      { id: 'tt123:1:3', season: 1, episode: 3, released: '2026-01-01' },
      { id: 'tt123:1:2', season: 1, episode: 2, released: '2026-01-01' },
    ],
  };

  assert.deepEqual(resolveNextEpisode(meta, { season: 1, episode: 1 }, 'tt123', Date.parse('2026-07-01')), {
    id: 'tt123:1:2',
    season: 1,
    episode: 2,
  });
});

test('rolls over to the first episode in the next season', () => {
  const meta = {
    videos: [
      { id: 'tt123:1:8', season: 1, episode: 8 },
      { id: 'tt123:2:1', season: 2, episode: 1 },
    ],
  };

  assert.equal(resolveNextEpisode(meta, { season: 1, episode: 8 }, 'tt123').id, 'tt123:2:1');
});

test('ignores unreleased episodes', () => {
  const meta = {
    videos: [
      { id: 'tt123:1:2', season: 1, episode: 2, released: '2026-08-01' },
    ],
  };

  assert.equal(resolveNextEpisode(meta, { season: 1, episode: 1 }, 'tt123', Date.parse('2026-07-01')), null);
});

test('falls back to episode data encoded in the video id', () => {
  const meta = { videos: [{ id: 'tt123:3:4' }] };

  assert.deepEqual(resolveNextEpisode(meta, { season: 3, episode: 3 }, 'tt123'), {
    id: 'tt123:3:4',
    season: 3,
    episode: 4,
  });
});
