'use strict';

function average(game) {
  return Math.round(game.scores.reduce(function (sum, item) {
    return sum + item.score * (item.source === 'IGN' ? 10 : 1);
  }, 0) / game.scores.length * 10) / 10;
}

function normalizeSearch(value) {
  return value.toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
}

var searchNames = new WeakMap();

function searchableName(game) {
  if (!searchNames.has(game)) searchNames.set(game, normalizeSearch(game.name));
  return searchNames.get(game);
}

function syncCards(container, games, cache, createCard) {
  games.forEach(function (game, index) {
    var element = cache.get(game.id);
    if (!element) {
      element = createCard(game);
      cache.set(game.id, element);
    }
    var current = container.children[index] || null;
    if (current !== element) container.insertBefore(element, current);
  });
  while (container.children.length > games.length) container.lastElementChild.remove();
}

function relatedGames(game, games, limit) {
  return games.filter(function (other) { return other.id !== game.id; })
    .sort(function (a, b) {
      var aMatch = Number(a.genre === game.genre) + Number(Boolean(a.souls && game.souls));
      var bMatch = Number(b.genre === game.genre) + Number(Boolean(b.souls && game.souls));
      return bMatch - aMatch || average(b) - average(a) || a.name.localeCompare(b.name, 'de');
    }).slice(0, limit);
}

function pickDiscover(games, previousId, random) {
  var choices = games.filter(function (game) { return game.id !== previousId; });
  if (!choices.length) choices = games;
  return choices.length ? choices[Math.min(choices.length - 1, Math.floor(random() * choices.length))] : null;
}

function selectGames(games, query, filter, sort, ratings) {
  var needle = normalizeSearch(query.trim());
  var result = games.filter(function (game) {
    if (!searchableName(game).includes(needle)) return false;
    if (filter === 'full') return game.progress === 100;
    if (filter === 'souls') return game.souls;
    if (filter === 'rare') return game.rarity < 5;
    if (filter === '2025') return game.date.endsWith('2025');
    return true;
  });
  function difficulty(game) {
    return ratings[game.name] && ratings[game.name].diff != null
      ? ratings[game.name].diff : game.difficulty;
  }
  return result.sort(function (a, b) {
    var difference;
    if (sort === 'name') return a.name.localeCompare(b.name, 'de');
    if (sort === 'rarity') difference = a.rarity - b.rarity;
    else if (sort === 'difficulty') difference = difficulty(b) - difficulty(a);
    else if (sort === 'progress') difference = b.progress - a.progress;
    else if (sort === 'hours') difference = b.hours - a.hours;
    else difference = average(b) - average(a);
    return difference || a.name.localeCompare(b.name, 'de');
  });
}

function chartGroups(games, mode, ratings) {
  var groups = new Map();
  games.forEach(function (game) {
    var label;
    if (mode === 'year') label = game.date.slice(-4);
    else if (mode === 'difficulty') {
      var difficulty = (ratings[game.name] || {}).diff || game.difficulty;
      label = difficulty <= 3 ? '1–3 · Leicht' : difficulty <= 6 ? '4–6 · Mittel' : difficulty <= 8 ? '7–8 · Schwer' : '9–10 · Sehr schwer';
    } else label = game.genre;
    if (!groups.has(label)) groups.set(label, { label: label, value: 0, games: [] });
    var group = groups.get(label);
    group.games.push(game);
    group.value += mode === 'hours' ? game.hours : 1;
  });
  var result = Array.from(groups.values());
  if (mode === 'year' || mode === 'difficulty') return result.sort(function (a, b) { return a.label.localeCompare(b.label, 'de'); });
  result.sort(function (a, b) { return b.value - a.value || a.label.localeCompare(b.label, 'de'); });
  if (result.length <= 8) return result;
  var rest = result.slice(7);
  return result.slice(0, 7).concat([{
    label: 'Weitere Genres',
    value: rest.reduce(function (sum, group) { return sum + group.value; }, 0),
    games: [].concat.apply([], rest.map(function (group) { return group.games; }))
  }]);
}

if (typeof module !== 'undefined') module.exports = { average: average, selectGames: selectGames, chartGroups: chartGroups, syncCards: syncCards, relatedGames: relatedGames, pickDiscover: pickDiscover };

if (typeof document !== 'undefined') {
  var $ = function (id) { return document.getElementById(id); };
  var format = function (number) { return number.toLocaleString(window.siteLocale || 'de-DE', { maximumFractionDigits: 1 }); };
  var key = 'marcel-platin-v1';
  var favoriteKey = 'marcel-platin-favorites-v1';
  var favorites = new Set();
  var visibleLimit = 12;
  var cardCache = new Map();
  var saveTimer = null;
  var lastDiscovered = null;
  try {
    var savedFavorites = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
    if (Array.isArray(savedFavorites)) savedFavorites.forEach(function (id) {
      if (GAMES.some(function (game) { return game.id === id; })) favorites.add(id);
    });
  } catch (error) { /* Storage can be unavailable. */ }
  var ratings = {};
  try {
    var saved = JSON.parse(localStorage.getItem(key) || '{}');
    GAMES.forEach(function (game) {
      var entry = saved && saved[game.name];
      if (!entry || typeof entry !== 'object') return;
      var clean = {};
      if (typeof entry.rating === 'number' && entry.rating >= 0 && entry.rating <= 10) clean.rating = entry.rating;
      if (typeof entry.diff === 'number' && entry.diff >= 1 && entry.diff <= 10) clean.diff = entry.diff;
      ratings[game.name] = clean;
    });
  } catch (error) { /* Storage may be unavailable or contain older invalid data. */ }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(ratings)); }
    catch (error) { $('storage-note').textContent = 'Bewertungen konnten in diesem Browser nicht gespeichert werden.'; }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { saveTimer = null; save(); }, 250);
  }

  function flushSave() {
    if (saveTimer !== null) {
      clearTimeout(saveTimer);
      saveTimer = null;
      save();
    }
  }

  addEventListener('pagehide', flushSave);

  function toggleFavorite(game) {
    if (favorites.has(game.id)) favorites.delete(game.id);
    else favorites.add(game.id);
    try { localStorage.setItem(favoriteKey, JSON.stringify(Array.from(favorites))); }
    catch (error) { $('storage-note').textContent = 'Favoriten konnten in diesem Browser nicht gespeichert werden.'; }
    updatePersonal();
    if ($('filter').value === 'favorites') {
      renderGrid();
      $('filter').focus();
    } else {
      document.querySelectorAll('[data-favorite="' + game.id + '"]').forEach(function (button) {
        var active = favorites.has(game.id);
        button.textContent = active ? '★ Favorit' : '☆ Als Favorit speichern';
        button.setAttribute('aria-pressed', String(active));
      });
    }
  }

  function favoriteButton(game) {
    var button = node('button', 'favorite');
    button.type = 'button';
    button.dataset.favorite = game.id;
    function update() {
      var active = favorites.has(game.id);
      button.textContent = active ? '★ Favorit' : '☆ Als Favorit speichern';
      button.setAttribute('aria-pressed', String(active));
    }
    update();
    button.addEventListener('click', function () { toggleFavorite(game); update(); });
    return button;
  }

  function node(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function cover(game, lazy) {
    var img = node('img');
    img.src = game.cover;
    img.alt = 'Cover von ' + game.name;
    if (lazy) img.loading = 'lazy';
    return img;
  }

  function updatePersonal() {
    var values = GAMES.map(function (game) { return (ratings[game.name] || {}).rating || 0; })
      .filter(function (value) { return value > 0; });
    $('myavg').textContent = values.length
      ? format(values.reduce(function (a, b) { return a + b; }, 0) / values.length) + ' / 10' : '–';
    $('mycount').textContent = values.length + ' / ' + GAMES.length + ' bewertet';
    $('rating-progress').max = GAMES.length;
    $('rating-progress').value = values.length;
    $('favorite-count').textContent = favorites.size + ' / ' + GAMES.length + ' Favoriten';
  }

  function detail(game) {
    var body = $('detail');
    body.replaceChildren();
    body.append(cover(game, false));
    var title = node('h2', '', game.name);
    title.id = 'modal-title';
    body.append(title, node('p', 'meta', game.genre + ' · ' + game.year), node('p', '', game.description));
    [
      ['Kritiker-Durchschnitt', format(average(game)) + ' / 100'],
      ['Metacritic / OpenCritic / IGN', game.scores.map(function (s) { return format(s.score); }).join(' · ')],
      ['Spielzeit', format(game.hours) + ' Std.'],
      ['Fortschritt', format(game.progress) + ' %'],
      ['Platin erspielt', game.date],
      ['Seltenheit', format(game.rarity) + ' %']
    ].forEach(function (pair) {
      var row = node('div', 'row');
      row.append(node('span', '', pair[0]), node('strong', '', pair[1]));
      body.append(row);
    });
    body.append(favoriteButton(game));
    var suggestions = relatedGames(game, GAMES, 3);
    if (suggestions.length) {
      var related = node('div', 'related-games');
      related.append(node('h3', '', 'Ähnliche Spiele'));
      suggestions.forEach(function (item) {
        var link = detailButton(item, 'action');
        link.textContent = item.name;
        related.append(link);
      });
      body.append(related);
    }
    var next = node('button', 'action', '🎲 Nächstes Spiel entdecken');
    next.type = 'button';
    next.addEventListener('click', discoverGame);
    body.append(next);
    if (!$('modal').open) $('modal').showModal();
    else $('close').focus();
  }

  function detailButton(game, className) {
    var button = node('button', className);
    button.type = 'button';
    button.setAttribute('aria-label', 'Details zu ' + game.name);
    button.addEventListener('click', function () { detail(game); });
    return button;
  }

  function slider(game, kind, label, min, max, step, initial) {
    var wrapper = node('label', 'slider');
    var caption = node('span', '', label + ' ');
    var output = node('output');
    var input = node('input');
    input.type = 'range';
    input.min = min;
    input.max = max;
    input.step = step;
    input.value = initial;
    output.textContent = kind === 'rating' && Number(initial) === 0 ? '–' : format(Number(initial));
    caption.append(output, document.createTextNode(' / 10'));
    input.addEventListener('input', function () {
      var value = Number(input.value);
      output.textContent = kind === 'rating' && value === 0 ? '–' : format(value);
      ratings[game.name] = ratings[game.name] || {};
      ratings[game.name][kind] = value;
      scheduleSave();
      updatePersonal();
    });
    input.addEventListener('change', flushSave);
    if (kind === 'diff') input.addEventListener('change', function () {
      if ($('sort').value === 'difficulty') renderGrid();
      renderHard();
      renderComparison();
      if ($('stats-dropdown').open) renderChart();
    });
    wrapper.append(caption, input);
    return wrapper;
  }

  function card(game) {
    var article = node('article', 'card');
    var button = detailButton(game, game.id === '08' ? 'cover wide-cover' : 'cover');
    button.append(cover(game, true), node('span', 'badge', '🏆 Platin · ' + format(game.progress) + ' %'));
    var body = node('div', 'body');
    var title = node('h3');
    var nameButton = detailButton(game, 'text-button');
    nameButton.textContent = game.name;
    title.append(nameButton);
    body.append(title, node('p', 'meta', game.genre + ' · ' + game.year + ' · 🏆 ' + game.date + ' · 💎 ' + format(game.rarity) + ' %'));
    body.append(node('p', 'trophies', '🥇 ' + game.trophies[0] + '  🥈 ' + game.trophies[1] + '  🥉 ' + game.trophies[2] + ' · ⏱ ' + format(game.hours) + ' Std.'));
    var scores = node('div', 'scores');
    game.scores.forEach(function (score) {
      var link = node('a');
      link.href = score.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.append(node('span', '', score.source), node('strong', '', format(score.score)),
        node('small', '', score.source === 'IGN' ? '/10' : '/100'));
      scores.append(link);
    });
    var bar = node('div', 'bar');
    var fill = node('i');
    fill.style.width = average(game) + '%';
    bar.append(fill);
    var actions = node('div', 'card-actions');
    var compare = node('button', 'action', '⚖️ Vergleichen');
    compare.type = 'button';
    compare.addEventListener('click', function () {
      $('compare-a').value = game.id;
      if ($('compare-b').value === game.id) $('compare-b').value = GAMES.find(function (item) { return item.id !== game.id; }).id;
      renderComparison();
      $('vergleich').scrollIntoView({ behavior: 'smooth' });
      $('compare-a').focus({ preventScroll: true });
    });
    actions.append(favoriteButton(game), compare);
    body.append(scores, bar, node('p', 'avg', 'Durchschnitt ' + format(average(game)) + ' / 100'), actions);
    var mine = node('div', 'mine');
    var entry = ratings[game.name] || {};
    mine.append(slider(game, 'rating', '⭐ Deine Bewertung', 0, 10, 0.5, entry.rating || 0),
      slider(game, 'diff', '💀 Platin-Schwierigkeit', 1, 10, 1, entry.diff == null ? game.difficulty : entry.diff));
    var personal = node('details', 'personal-settings');
    personal.append(node('summary', '', 'Eigene Bewertung & Schwierigkeit'), mine);
    body.append(personal);
    article.append(button, body);
    return article;
  }

  function renderGrid() {
    var filter = $('filter').value;
    var games = selectGames(GAMES, $('q').value, filter === 'favorites' ? 'all' : filter, $('sort').value, ratings);
    if (filter === 'favorites') games = games.filter(function (game) { return favorites.has(game.id); });
    var visible = games.slice(0, visibleLimit);
    syncCards($('grid'), visible, cardCache, card);
    $('count').textContent = visible.length + ' von ' + games.length + ' Spielen';
    $('empty').hidden = games.length > 0;
    $('more').hidden = visible.length >= games.length;
    $('more').textContent = 'Weitere ' + Math.min(12, games.length - visible.length) + ' Spiele anzeigen';
  }

  function renderChart() {
    var mode = $('chart-mode').value;
    var groups = chartGroups(GAMES, mode, ratings);
    var bars = $('chart-bars');
    var list = $('chart-games');
    bars.replaceChildren();
    list.replaceChildren();
    $('chart-note').textContent = mode === 'hours'
      ? 'Spielstunden der Platin-Spiele. Wähle einen Balken für die Spiele dieser Gruppe.'
      : 'Anzahl der Platin-Spiele. Wähle einen Balken für die Spiele dieser Gruppe.';
    var max = Math.max.apply(null, groups.map(function (group) { return group.value; })) || 1;
    var selected = null;
    groups.forEach(function (group) {
      var button = node('button', 'chart-bar');
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      var track = node('span', 'chart-track');
      var fill = node('span', 'chart-fill');
      fill.style.width = group.value / max * 100 + '%';
      track.append(fill);
      button.append(node('span', 'chart-label', group.label), track,
        node('strong', '', format(group.value) + (mode === 'hours' ? ' Std.' : '')));
      button.addEventListener('click', function () {
        var repeat = selected === button;
        bars.querySelectorAll('button').forEach(function (item) { item.setAttribute('aria-pressed', 'false'); });
        list.replaceChildren();
        selected = repeat ? null : button;
        if (repeat) return;
        button.setAttribute('aria-pressed', 'true');
        list.append(node('h3', '', group.label));
        var games = node('div', 'chart-game-list');
        group.games.forEach(function (game) {
          var link = detailButton(game, 'action');
          link.textContent = game.name;
          games.append(link);
        });
        list.append(games);
      });
      bars.append(button);
    });
  }

  function renderComparison() {
    var first = GAMES.find(function (game) { return game.id === $('compare-a').value; });
    var second = GAMES.find(function (game) { return game.id === $('compare-b').value; });
    var area = $('comparison');
    area.replaceChildren();
    if (!first || !second) return;
    if (first.id === second.id) {
      area.append(node('p', 'meta', 'Bitte wähle zwei unterschiedliche Spiele.'));
      return;
    }
    var headings = node('div', 'compare-covers');
    [first, second].forEach(function (game) {
      var item = node('div', 'compare-game');
      item.append(cover(game, true), node('strong', '', game.name));
      headings.append(item);
    });
    area.append(headings);
    var metrics = [
      ['Kritiker-Durchschnitt', function (g) { return format(average(g)) + ' / 100'; }],
      ['Spielzeit', function (g) { return format(g.hours) + ' Std.'; }],
      ['Schwierigkeit', function (g) { return format((ratings[g.name] || {}).diff || g.difficulty) + ' / 10'; }],
      ['Seltenheit', function (g) { return format(g.rarity) + ' %'; }],
      ['Fortschritt', function (g) { return format(g.progress) + ' %'; }],
      ['Platin-Datum', function (g) { return g.date; }]
    ];
    metrics.forEach(function (metric) {
      var row = node('div', 'compare-row');
      row.append(node('strong', '', metric[1](first)), node('span', '', metric[0]), node('strong', '', metric[1](second)));
      area.append(row);
    });
  }

  function setupComparison() {
    var sorted = selectGames(GAMES, '', 'all', 'name', ratings);
    ['compare-a', 'compare-b'].forEach(function (id) {
      sorted.forEach(function (game) {
        var option = node('option', '', game.name);
        option.value = game.id;
        $(id).append(option);
      });
      $(id).addEventListener('change', renderComparison);
    });
    $('compare-a').value = GAMES[0].id;
    $('compare-b').value = GAMES[1].id;
    $('swap').addEventListener('click', function () {
      var previous = $('compare-a').value;
      $('compare-a').value = $('compare-b').value;
      $('compare-b').value = previous;
      renderComparison();
    });
    renderComparison();
  }

  function renderHard() {
    var list = $('hard');
    list.replaceChildren();
    selectGames(GAMES, '', 'all', 'difficulty', ratings).slice(0, 10).forEach(function (game) {
      var item = node('li');
      var button = detailButton(game, 'rank-button');
      button.append(cover(game, true), node('strong', '', game.name),
        node('span', '', ((ratings[game.name] || {}).diff || game.difficulty) + ' / 10'));
      item.append(button);
      list.append(item);
    });
  }

  function renderOverview() {
    var ranked = selectGames(GAMES, '', 'all', 'avg', ratings);
    var totalHours = GAMES.reduce(function (sum, game) { return sum + game.hours; }, 0);
    var mean = ranked.reduce(function (sum, game) { return sum + average(game); }, 0) / ranked.length;
    [[GAMES.length, 'Platin'], ['2.670', 'Trophäen gesamt'], ['5.861 Std.', 'Spielzeit gesamt (120 Spiele)'],
      [format(totalHours) + ' Std.', 'Platin-Spiele'], [format(mean), 'Ø Bewertung / 100']].forEach(function (pair) {
      var stat = node('div', 'stat');
      stat.append(node('strong', '', pair[0]), node('span', '', pair[1]));
      $('stats').append(stat);
    });
    [1, 0, 2].forEach(function (index) {
      var game = ranked[index];
      var button = detailButton(game, 'pod');
      button.append(node('span', '', ['🥇', '🥈', '🥉'][index]), cover(game, true),
        node('strong', '', game.name), node('span', '', format(average(game)) + ' / 100'),
        node('b', '', String(index + 1)));
      $('podium').append(button);
    });
    function ranking(id, games, value) {
      games.slice(0, 10).forEach(function (game) {
        var item = node('li');
        var button = detailButton(game, 'rank-button');
        button.append(cover(game, true), node('strong', '', game.name), node('span', '', value(game)));
        item.append(button);
        $(id).append(item);
      });
    }
    ranking('ranking', ranked, function (game) { return format(average(game)); });
    ranking('rare', selectGames(GAMES, '', 'all', 'rarity', ratings), function (game) { return format(game.rarity) + ' %'; });
    renderHard();
    [70, 80, 90, 100].forEach(function (upper, index) {
      var lower = index === 0 ? 0 : upper - 10;
      var count = GAMES.filter(function (game) {
        var score = average(game);
        return score >= lower && (upper === 100 ? score <= upper : score < upper);
      }).length;
      var row = node('div', 'row');
      var bar = node('div', 'bar');
      var fill = node('i');
      fill.style.width = count / GAMES.length * 100 + '%';
      bar.append(fill);
      row.append(node('span', '', index === 0 ? 'Unter 70' : lower + '–' + (upper === 100 ? '100' : upper - 1)), bar, node('strong', '', String(count)));
      $('distribution').append(row);
    });
    var years = {};
    GAMES.forEach(function (game) {
      var year = game.date.slice(-4);
      years[year] = (years[year] || 0) + 1;
    });
    var max = Math.max.apply(null, Object.values(years));
    Object.keys(years).sort().forEach(function (year) {
      var row = node('div', 'row');
      var bar = node('div', 'bar');
      var fill = node('i');
      fill.style.width = years[year] / max * 100 + '%';
      bar.append(fill);
      row.append(node('span', '', year), bar, node('strong', '', years[year] + '× Platin'));
      $('years').append(row);
    });
  }

  function resetPage() { visibleLimit = 12; renderGrid(); }
  $('q').addEventListener('input', resetPage);
  $('filter').addEventListener('change', resetPage);
  $('sort').addEventListener('change', resetPage);
  $('more').addEventListener('click', function () { visibleLimit += 12; renderGrid(); });
  $('reset').addEventListener('click', function () {
    $('q').value = ''; $('filter').value = 'all'; resetPage();
  });
  function discoverGame() {
    var game = pickDiscover(GAMES, lastDiscovered, Math.random);
    if (!game) return;
    lastDiscovered = game.id;
    detail(game);
  }
  $('discover').addEventListener('click', discoverGame);
  $('close').addEventListener('click', function () { $('modal').close(); });
  $('modal').addEventListener('click', function (event) {
    if (event.target === $('modal')) {
      var bounds = $('modal').getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) $('modal').close();
    }
  });
  addEventListener('scroll', function () { $('top').hidden = scrollY < 700; }, { passive: true });
  $('top').addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
  $('stats-link').addEventListener('click', function () { $('stats-dropdown').open = true; });
  $('stats-dropdown').addEventListener('toggle', function () {
    if ($('stats-dropdown').open) renderChart();
  });
  $('chart-mode').addEventListener('change', renderChart);
  document.addEventListener('site-language-change', function () {
    cardCache.clear();
    $('grid').replaceChildren();
    ['stats', 'podium', 'ranking', 'rare', 'hard', 'distribution', 'years'].forEach(function (id) { $(id).replaceChildren(); });
    renderOverview();
    renderGrid();
    renderComparison();
    if ($('stats-dropdown').open) renderChart();
    updatePersonal();
  });
  renderOverview();
  setupComparison();
  renderGrid();
  updatePersonal();
}
