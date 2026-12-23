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


test('Entdeckung vermeidet direkte Wiederholungen und empfiehlt passende Spiele', () => {
  const { pickDiscover, relatedGames } = require('../app.js');
  assert.equal(pickDiscover([], null, () => 0), null);
  assert.notEqual(pickDiscover(games, games[0].id, () => 0).id, games[0].id);
  const related = relatedGames(games[0], games, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every(game => game.id !== games[0].id));
});

test('Karten werden wiederverwendet und nur bei Bedarf verschoben', () => {
  const { syncCards } = require('../app.js');
  const children = [];
  let created = 0;
  let moves = 0;
  const container = {
    children,
    insertBefore(element, before) {
      moves++;
      const old = children.indexOf(element);
      if (old >= 0) children.splice(old, 1);
      const index = before ? children.indexOf(before) : children.length;
      children.splice(index, 0, element);
    },
    get lastElementChild() { return children[children.length - 1]; }
  };
  const make = game => {
    created++;
    return { id: game.id, remove() { children.splice(children.indexOf(this), 1); } };
  };
  const cache = new Map();
  syncCards(container, games.slice(0, 2), cache, make);
  syncCards(container, games.slice(0, 3), cache, make);
  assert.equal(created, 3);
  assert.equal(moves, 3);
  syncCards(container, [games[2], games[0]], cache, make);
  assert.deepEqual(children.map(item => item.id), [games[2].id, games[0].id]);
  assert.equal(created, 3);
});
