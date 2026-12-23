'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const games = require('../games.js');
const { average, selectGames } = require('../app.js');

test('Sammlung und Kennzahlen bleiben konsistent', () => {
  assert.equal(games.length, 40);
  assert.equal(new Set(games.map(g => g.id)).size, games.length);
  assert.equal(games.reduce((sum, g) => sum + g.hours, 0), 2349);
  assert.equal(average(games[0]), 97.3);
});

test('Suche und Filter werden gemeinsam angewendet', () => {
  assert.equal(selectGames(games, 'elden', 'souls', 'name', {}).length, 2);
  assert.equal(selectGames(games, 'elden', 'rare', 'name', {}).length, 0);
  assert.equal(selectGames(games, '', 'full', 'avg', {}).length, 29);
  assert.equal(selectGames(games, '', 'rare', 'avg', {}).length, 20);
  assert.equal(selectGames(games, '', '2025', 'avg', {}).length, 18);
});

test('Sortierung verwendet persönliche Schwierigkeit und verändert die Quelle nicht', () => {
  const before = games.map(g => g.id);
  const target = games[0];
  const result = selectGames(games, '', 'all', 'difficulty', { [target.name]: { diff: 10 } });
  assert.equal(result[0].id, target.id);
  assert.deepEqual(games.map(g => g.id), before);
  const scores = selectGames(games, '', 'all', 'avg', {}).map(average);
  assert.ok(scores.every((score, i) => i === 0 || scores[i - 1] >= score));
});


test('Suche findet Namen mit Akzenten und unterschiedlicher Großschreibung', () => {
  assert.equal(selectGames(games, 'yotei', 'all', 'name', {}).length, 1);
  assert.equal(selectGames(games, '  RAGNARÖK  ', 'all', 'name', {}).length, 1);
});


test('Statistikgruppen enthalten alle Spiele und summieren Spielzeit', () => {
  const { chartGroups } = require('../app.js');
  const genres = chartGroups(games, 'genre', {});
  assert.equal(genres.reduce((sum, group) => sum + group.value, 0), games.length);
  assert.equal(genres.reduce((sum, group) => sum + group.games.length, 0), games.length);
  const hours = chartGroups(games, 'hours', {});
  assert.equal(hours.reduce((sum, group) => sum + group.value, 0), 2349);
  const years = chartGroups(games, 'year', {});
  assert.equal(years.reduce((sum, group) => sum + group.value, 0), games.length);
});
