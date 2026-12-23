'use strict';

function average(game) {
  return Math.round(game.scores.reduce(function (sum, item) {
    return sum + item.score * (item.source === 'IGN' ? 10 : 1);
  }, 0) / game.scores.length * 10) / 10;
}

function selectGames(games, query, filter, sort, ratings) {
  var needle = query.trim().toLocaleLowerCase('de');
  var result = games.filter(function (game) {
    if (!game.name.toLocaleLowerCase('de').includes(needle)) return false;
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

if (typeof module !== 'undefined') module.exports = { average: average, selectGames: selectGames };

if (typeof document !== 'undefined') {
  var $ = function (id) { return document.getElementById(id); };
  var format = function (number) { return number.toLocaleString('de-DE', { maximumFractionDigits: 1 }); };
  var key = 'marcel-platin-v1';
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
    $('modal').showModal();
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
      save();
      updatePersonal();
    });
    if (kind === 'diff') input.addEventListener('change', function () {
      if ($('sort').value === 'difficulty') renderGrid();
      renderHard();
    });
    wrapper.append(caption, input);
    return wrapper;
  }

  function card(game) {
    var article = node('article', 'card');
    var button = detailButton(game, 'cover');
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
    body.append(scores, bar, node('p', 'avg', 'Durchschnitt ' + format(average(game)) + ' / 100'));
    var mine = node('div', 'mine');
    var entry = ratings[game.name] || {};
    mine.append(slider(game, 'rating', '⭐ Deine Bewertung', 0, 10, 0.5, entry.rating || 0),
      slider(game, 'diff', '💀 Platin-Schwierigkeit', 1, 10, 1, entry.diff == null ? game.difficulty : entry.diff));
    body.append(mine);
    article.append(button, body);
    return article;
  }

  function renderGrid() {
    var games = selectGames(GAMES, $('q').value, $('filter').value, $('sort').value, ratings);
    $('grid').replaceChildren.apply($('grid'), games.map(card));
    $('count').textContent = games.length + ' von ' + GAMES.length + ' Spielen';
    $('empty').hidden = games.length > 0;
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

  $('q').addEventListener('input', renderGrid);
  $('filter').addEventListener('change', renderGrid);
  $('sort').addEventListener('change', renderGrid);
  $('close').addEventListener('click', function () { $('modal').close(); });
  $('modal').addEventListener('click', function (event) {
    if (event.target === $('modal')) {
      var bounds = $('modal').getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) $('modal').close();
    }
  });
  addEventListener('scroll', function () { $('top').hidden = scrollY < 700; }, { passive: true });
  $('top').addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
  renderOverview();
  renderGrid();
  updatePersonal();
}
