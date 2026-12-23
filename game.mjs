export const ROUNDS = 5, CAP = 8, SCORE_LIMIT = 100;
export const BOT_ROSTER = ['Léa', 'Hugo', 'Chloé', 'Théo', 'Jade', 'Lucas', 'Manon', 'Enzo'];
export const BOT_LEVELS = ['relaxed', 'clever', 'strategist'];
export const BOT_LEVEL_LABELS = {
  relaxed: 'Décontracté',
  clever: 'Malin',
  strategist: 'Stratège',
};
export const BOT_DELAYS = {
  select: [1500, 2500],
  pose: [1100, 1450],
};
export const BOT_SPEEDS = {
  slow: 1.35,
  normal: 1,
  fast: 0.55,
};
export const BOT_SPEED_LABELS = {
  slow: 'Détente',
  normal: 'Normal',
  fast: 'Rapide',
};

const closeLimit = (s) => (s.ruleVersion >= 6 ? 9 : CAP);
const fail = (msg) => {
  throw Error(msg);
};
const sum = (a) => a.reduce((acc, n) => acc + n, 0);

function random(n) {
  const a = new Uint32Array(1);
  const lim = 2 ** 32 - (2 ** 32 % n);
  do {
    crypto.getRandomValues(a);
  } while (a[0] >= lim);
  return a[0] % n;
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = random(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function botDelay(phaseTurn, rng = Math.random, speed = 'normal') {
  const [min, max] = phaseTurn === 'confirm' ? BOT_DELAYS.pose : BOT_DELAYS.select;
  const mult = BOT_SPEEDS[speed] || 1;
  return Math.round((min + rng() * (max - min)) * mult);
}

export function makeDeck(version) {
  return version >= 5
    ? [0, 0, ...Array.from({ length: 52 }, (_, i) => 1 + Math.floor(i / 4))]
    : Array.from({ length: 60 }, (_, i) => i % 10);
}

export function newRoom() {
  return {
    ruleVersion: 8,
    phase: 'lobby',
    players: [],
    round: 0,
    version: 0,
    updated: Date.now(),
    history: [],
    roundReady: [],
    botSpeed: 'normal',
    botAdapt: 0,
  };
}

function start(s) {
  s.round++;
  s.phase = 'play';
  s.deck = shuffle(makeDeck(s.ruleVersion));
  s.discard = [];
  s.turnLog = [];
  s.justDrew = false;
  s.plan = null;
  s.drawSource = null;
  s.roundReady = [];
  // Re-shuffle play styles for unlocked bots every round so no character ever has a fixed style.
  const unlockedBots = s.players.filter((p) => p.bot && !p.botLevelLocked);
  if (unlockedBots.length) {
    const pool = [];
    while (pool.length < unlockedBots.length) pool.push(...shuffle(BOT_LEVELS.slice()));
    unlockedBots.forEach((p, idx) => {
      p.botLevel = pool[idx];
    });
  }
  s.players.forEach((p) => {
    p.hand = s.deck.splice(s.ruleVersion >= 2 ? -5 : -4);
    p.drawn = null;
    p.botStatus = null;
  });
  s.discard.push(s.deck.pop());
  s.turn = (s.round - 1) % s.players.length;
  s.closer = null;
  s.remaining = null;
  s.moves = 0;
  s.phaseTurn = s.ruleVersion >= 4 ? 'select' : s.ruleVersion === 2 ? 'pose' : 'draw';
  s.message = 'À ' + s.players[s.turn].name + ' de jouer.';
}

export function validCombination(cards, max = 13, fiveOnly = false) {
  if (!Array.isArray(cards) || cards.length === 0 || cards.some((v) => !Number.isInteger(v) || v < 0 || v > max)) {
    return false;
  }
  if (cards.length === 1) return true;
  if (cards.length <= 4 && cards.every((v) => v === cards[0])) return true;
  const sorted = cards.slice().sort((a, b) => a - b);
  return (fiveOnly ? cards.length === 5 : cards.length >= 3) && sorted.every((v, i) => !i || v === sorted[i - 1] + 1);
}

function take(s) {
  if (!s.deck.length) {
    if (s.discard.length <= 1) fail('Pioche vide.');
    s.deck = shuffle(s.discard.splice(0, s.discard.length - 1));
  }
  return s.deck.pop();
}

function computeWinners(values, closer, won) {
  if (closer !== null && won) return [closer];
  const candidates = values
    .map((value, index) => ({ index, value }))
    .filter((x) => (closer === null ? true : x.index !== closer));
  if (!candidates.length) return [];
  const minVal = Math.min(...candidates.map((x) => x.value));
  return candidates.filter((x) => x.value === minVal).map((x) => x.index);
}

function finish(s) {
  const values = s.players.map((p) => sum(p.hand));
  const c = s.closer;
  const won = c !== null && values.every((v, i) => i === c || v > values[c]);
  const failed = c !== null && !won;
  const tied = failed && values.some((v, i) => i !== c && v === values[c]);
  const auto = c === null;
  const winners = computeWinners(values, c, won);

  s.players.forEach((p) => {
    p.botStatus = null;
  });
  s.roundReady = [];

  const rows = s.players.map((p, i) => {
    let points;
    if (s.ruleVersion >= 8) {
      if (auto) points = values[i];
      else if (won) points = i === c ? 0 : values[i];
      else points = i === c ? 25 : 0;
    } else if (i === c) {
      points = s.ruleVersion >= 6 ? (won ? 0 : 25) : won ? Math.max(0, values[i] - 3) : values[i] + 12;
    } else {
      points = values[i];
    }

    p.score += points;
    const reset = s.ruleVersion >= 6 && p.score === 90;
    if (reset) p.score = 45;
    return {
      index: i,
      name: p.name,
      avatar: p.avatar || 'zeros-' + i,
      isBot: !!p.bot,
      botLevel: p.bot ? p.botLevel || 'clever' : null,
      isCloser: i === c,
      isWinner: winners.includes(i),
      hand: p.hand.slice(),
      value: values[i],
      points,
      total: p.score,
      reset,
    };
  });

  // Sort round rows cleanly: winners first, then lowest points, then lowest hand value, then original seat.
  const rankedRows = rows
    .slice()
    .sort((a, b) => Number(b.isWinner) - Number(a.isWinner) || a.points - b.points || a.value - b.value || a.index - b.index);
  rankedRows.forEach((r, idx) => {
    r.rank = idx + 1;
  });

  s.history.push({
    round: s.round,
    closer: c === null ? null : s.players[c].name,
    closerIndex: c,
    won,
    tied,
    auto,
    winners,
    rows,
  });

  s.phase = (s.ruleVersion >= 7 ? s.players.some((p) => p.score >= SCORE_LIMIT) : s.round >= ROUNDS)
    ? 'finished'
    : 'roundEnd';

  if (auto) {
    s.message = 'Fin automatique après 80 tours : chacun marque la valeur de sa main.';
  } else if (won) {
    s.message = s.players[c].name + ' remporte son annonce : 0 point pour lui, les autres marquent leur main.';
  } else if (tied) {
    s.message =
      s.players[c].name + ' est égalé ou battu : +25 points pour l’annonceur, 0 pour tous les autres joueurs.';
  } else {
    s.message =
      s.players[c].name + ' est battu par une main plus faible : +25 points pour l’annonceur, 0 pour tous les autres joueurs.';
  }
  s.phaseTurn = null;
}

function logPose(s, i, cards) {
  const log = s.turnLog ?? (s.turnLog = []);
  log.push({ player: i, cards: cards.slice(), turn: s.moves + 1 });
  if (log.length > 2) log.splice(0, log.length - 2);
}

function advance(s) {
  s.moves++;
  if (s.players[s.turn]) s.players[s.turn].botStatus = null;
  if (s.closer !== null) {
    s.remaining--;
    if (s.remaining === 0) return finish(s);
  } else if (s.moves >= 80) {
    return finish(s);
  }
  s.turn = (s.turn + 1) % s.players.length;
  s.phaseTurn = s.ruleVersion >= 4 ? 'select' : s.ruleVersion === 2 ? 'pose' : 'draw';
  s.message = 'À ' + s.players[s.turn].name + ' de jouer.';
}

const AVATAR_RE = /^(zeros|crew|champions|elements|heros)-(?:[0-9]|1[0-9])$/;
const reactions = ['👍', '😂', '😱', '😎', '😤', '👏', '🤔', '❤️'];

function pickBotAvatar(s) {
  const used = new Set(s.players.map((p) => p.avatar));
  const families = ['zeros', 'crew', 'champions', 'elements', 'heros'];
  const all = [];
  for (const fam of families) {
    for (let i = 0; i < 20; i++) {
      const id = `${fam}-${i}`;
      if (!used.has(id)) all.push(id);
    }
  }
  if (all.length) return all[random(all.length)];
  return 'crew-' + (s.players.length % 20);
}

function pickBotName(s) {
  const used = new Set(s.players.map((p) => p.name.toLowerCase()));
  const avail = BOT_ROSTER.filter((name) => !used.has(name.toLowerCase()));
  if (avail.length) return avail[random(avail.length)];
  let n = 1;
  while (used.has(`bot ${n}`)) n++;
  return `Bot ${n}`;
}

function pickBotLevel(s) {
  const counts = new Map(BOT_LEVELS.map((lvl) => [lvl, 0]));
  for (const p of s.players) {
    if (p.bot && counts.has(p.botLevel)) counts.set(p.botLevel, counts.get(p.botLevel) + 1);
  }
  const minCount = Math.min(...counts.values());
  const candidates = BOT_LEVELS.filter((lvl) => counts.get(lvl) === minCount);
  return candidates[random(candidates.length)];
}

function clampAdapt(n, lo = -2, hi = 2) {
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : 0;
}

function computeBotAdapt(s, botIndex) {
  const bot = s.players[botIndex];
  const base = clampAdapt(Number(s.botAdapt || 0), -2, 2);
  const humanScores = s.players.filter((p) => !p.bot).map((p) => p.score);
  if (!humanScores.length || !bot) return base;
  const minHuman = Math.min(...humanScores);
  const maxHuman = Math.max(...humanScores);
  let delta = 0;
  // Leading bot softens slightly so comebacks stay possible (never cheats on cards).
  if (minHuman - bot.score >= 30) delta -= 1.6;
  else if (minHuman - bot.score >= 15) delta -= 0.9;
  // If a human is clearly struggling far behind, give a small breather.
  if (maxHuman - bot.score >= 25) delta -= 0.6;
  // If a human is clearly ahead, bots play a touch sharper to keep tension.
  if (bot.score - minHuman >= 20) delta += 0.8;
  return clampAdapt(base + delta, -2.5, 1.5);
}

export function action(s, a) {
  const { type, token } = a;
  let i = s.players.findIndex((p) => p.token === token);

  if (type === 'join') {
    if (s.phase !== 'lobby') fail('La partie a déjà commencé.');
    if (s.players.length >= 6) fail('Salon complet.');
    if (typeof a.name !== 'string' || !a.name.trim() || a.name.trim().length > 22) {
      fail('Pseudo de 1 à 22 caractères.');
    }
    if (s.players.some((p) => p.name.toLowerCase() === a.name.trim().toLowerCase())) {
      fail('Ce pseudo est déjà utilisé.');
    }
    const t = crypto.randomUUID() + crypto.randomUUID();
    if (a.avatar !== undefined && (typeof a.avatar !== 'string' || !AVATAR_RE.test(a.avatar))) {
      fail('Personnage invalide.');
    }
    if (s.players.length === 0 && a.adapt !== undefined) {
      s.botAdapt = Math.round(clampAdapt(Number(a.adapt), -2, 2));
    }
    s.players.push({
      name: a.name.trim(),
      token: t,
      score: 0,
      hand: [],
      drawn: null,
      avatar: a.avatar || 'zeros-' + s.players.length,
      bot: false,
      botLevel: null,
      botStatus: null,
    });
    return { token: t };
  }

  if (i < 0) fail('Session inconnue. Rejoins un nouveau salon.');
  if (type === 'state') return {};

  if (type === 'react') {
    if (!reactions.includes(a.emoji)) fail('Réaction invalide.');
    const now = Date.now(),
      p = s.players[i];
    if (now - (p.lastReaction || 0) < 1500) fail('Attends un instant.');
    p.lastReaction = now;
    s.reaction = { seq: (s.reaction?.seq || 0) + 1, player: i, emoji: a.emoji, at: now };
    return {};
  }

  if (type === 'avatar') {
    if (s.phase !== 'lobby') fail('Change de personnage dans le salon.');
    if (typeof a.avatar !== 'string' || !AVATAR_RE.test(a.avatar)) fail('Personnage invalide.');
    s.players[i].avatar = a.avatar;
    return {};
  }

  if (type === 'add-bot') {
    if (i !== 0) fail('Seul l’hôte peut ajouter un bot.');
    if (s.phase !== 'lobby') fail('Les bots s’ajoutent dans le salon.');
    if (s.players.length >= 6) fail('Salon complet.');
    const explicit = a.level !== undefined && a.level !== 'random';
    const level = explicit ? a.level : pickBotLevel(s);
    if (!BOT_LEVELS.includes(level)) fail('Niveau de bot invalide.');
    const botPlayer = {
      name: pickBotName(s),
      token: 'bot-' + crypto.randomUUID(),
      score: 0,
      hand: [],
      drawn: null,
      avatar: pickBotAvatar(s),
      bot: true,
      botLevel: level,
      botLevelLocked: explicit,
      botStatus: null,
    };
    s.players.push(botPlayer);
    return {};
  }

  if (type === 'remove-bot') {
    if (i !== 0) fail('Seul l’hôte peut retirer un bot.');
    if (s.phase !== 'lobby') fail('Les bots se retirent dans le salon.');
    let target = Number.isInteger(a.index) ? a.index : -1;
    if (target < 0) {
      for (let idx = s.players.length - 1; idx >= 0; idx--) {
        if (s.players[idx].bot) {
          target = idx;
          break;
        }
      }
    }
    if (target < 0 || target >= s.players.length || !s.players[target].bot) {
      fail('Bot introuvable.');
    }
    s.players.splice(target, 1);
    return {};
  }

  if (type === 'set-bot-speed') {
    if (i !== 0) fail('Seul l’hôte peut régler la vitesse des bots.');
    if (!Object.prototype.hasOwnProperty.call(BOT_SPEEDS, a.speed)) fail('Vitesse invalide.');
    s.botSpeed = a.speed;
    return {};
  }

  if (type === 'ready') {
    if (s.phase !== 'roundEnd') fail('Action disponible uniquement en fin de manche.');
    if (s.players[i].bot) fail('Un bot est déjà prêt.');
    const ready = Array.isArray(s.roundReady) ? s.roundReady : (s.roundReady = []);
    if (!ready.includes(i)) ready.push(i);
    ready.sort((x, y) => x - y);
    return {};
  }

  if (type === 'start') {
    if (i !== 0 || s.phase !== 'lobby' || s.players.length < 2) {
      fail('Il faut au moins deux joueurs et l’accord de l’hôte.');
    }
    s.ruleVersion = 8;
    start(s);
    return {};
  }

  if (type === 'restart') {
    if (i !== 0 || s.phase !== 'finished' || s.players.length < 2) {
      fail('Seul l’hôte peut relancer une partie terminée.');
    }
    if (a.version !== s.version) fail('La partie a évolué. Réessaie.');
    const humans = s.players.filter((p) => !p.bot);
    if (humans.length && s.players.some((p) => p.bot)) {
      const bestScore = Math.min(...s.players.map((p) => p.score));
      const humanWon = humans.some((p) => p.score === bestScore);
      s.botAdapt = Math.round(clampAdapt((s.botAdapt || 0) + (humanWon ? 1 : -1), -2, 2));
    }
    s.players.forEach((p) => {
      p.score = 0;
    });
    s.round = 0;
    s.history = [];
    s.roundReady = [];
    s.ruleVersion = 8;
    start(s);
    return {};
  }

  if (type === 'next') {
    if (i !== 0 || s.phase !== 'roundEnd') fail('Seul l’hôte peut lancer la prochaine manche.');
    start(s);
    return {};
  }

  if (s.phase !== 'play' || i !== s.turn) fail('Ce n’est pas ton tour.');
  if (a.version !== s.version) fail('La partie a évolué. Réessaie.');
  const p = s.players[i];

  if (type === 'close') {
    if (
      s.phaseTurn !== (s.ruleVersion >= 4 ? 'select' : s.ruleVersion === 2 ? 'pose' : 'draw') ||
      s.closer !== null ||
      sum(p.hand) > closeLimit(s)
    ) {
      fail('Clôture impossible.');
    }
    s.closer = i;
    if (s.ruleVersion >= 4) {
      s.remaining = 0;
      finish(s);
      return {};
    }
    s.remaining = s.players.length;
    advance(s);
    return {};
  }

  if (s.ruleVersion >= 4) {
    if (type === 'draw') {
      if (s.phaseTurn !== 'select') fail('Tu as déjà choisi une carte.');
      if (
        !Array.isArray(a.indices) ||
        !a.indices.length ||
        a.indices.length > p.hand.length ||
        new Set(a.indices).size !== a.indices.length ||
        a.indices.some((x) => !Number.isInteger(x) || x < 0 || x >= p.hand.length)
      ) {
        fail('Choisis tes cartes avant de piocher.');
      }
      if (!validCombination(a.indices.map((x) => p.hand[x]), s.ruleVersion >= 5 ? 13 : 9, s.ruleVersion >= 6)) {
        fail('Combinaison invalide.');
      }
      if (!['deck', 'discard'].includes(a.source)) fail('Source invalide.');
      if (a.source === 'discard' && !s.discard.length) fail('Défausse vide.');
      const drawn = a.source === 'discard' ? s.discard.pop() : take(s);
      s.plan = a.indices.slice();
      s.drawSource = a.source;
      p.drawn = drawn;
      s.phaseTurn = 'confirm';
      s.message = 'À ' + p.name + ' de confirmer sa pose.';
      return {};
    }
    if (type === 'cancel-draw') {
      if (s.phaseTurn !== 'confirm' || !Array.isArray(s.plan) || p.drawn === null) {
        fail('Aucune pioche à annuler.');
      }
      if (s.drawSource !== 'discard') {
        fail('Impossible d’annuler après avoir vu la pioche cachée.');
      }
      s.discard.push(p.drawn);
      p.drawn = null;
      s.plan = null;
      s.drawSource = null;
      s.phaseTurn = 'select';
      s.message = 'À ' + p.name + ' de jouer.';
      return {};
    }
    if (type === 'pose') {
      if (s.phaseTurn !== 'confirm' || !Array.isArray(s.plan) || p.drawn === null) {
        fail('Sélectionne tes cartes et pioche avant de poser.');
      }
      const cards = s.plan.map((x) => p.hand[x]),
        chosen = new Set(s.plan);
      if (a.bonus === true && s.drawSource !== 'deck') {
        fail('Seule une carte tirée de la pioche cachée peut être posée en plus.');
      }
      if (a.bonus === true && p.drawn !== cards.at(-1)) {
        fail('La carte piochée ne correspond pas à la dernière carte choisie.');
      }
      p.hand = p.hand.filter((_, idx) => !chosen.has(idx));
      if (a.bonus === true) cards.push(p.drawn);
      else p.hand.push(p.drawn);
      p.drawn = null;
      s.plan = null;
      s.drawSource = null;
      s.discard.push(...cards);
      logPose(s, i, cards);
      advance(s);
      return {};
    }
    fail('Action inconnue.');
  }

  if (s.ruleVersion >= 2) {
    if (type === 'pose') {
      if (s.phaseTurn !== 'pose') fail('Tu as déjà posé.');
      if (
        !Array.isArray(a.indices) ||
        a.indices.length < 1 ||
        a.indices.length > p.hand.length ||
        new Set(a.indices).size !== a.indices.length ||
        a.indices.some((x) => !Number.isInteger(x) || x < 0 || x >= p.hand.length)
      ) {
        fail('Sélection invalide.');
      }
      const cards = a.indices.map((x) => p.hand[x]);
      if (!validCombination(cards, 9)) {
        fail('Choisis une carte, 2 à 4 identiques ou une suite de 3 cartes ou plus.');
      }
      const chosen = new Set(a.indices);
      if (a.bonus === true) {
        const drawnIndex = p.hand.length - 1;
        if (
          s.ruleVersion !== 3 ||
          !s.justDrew ||
          s.drawSource !== 'deck' ||
          chosen.has(drawnIndex) ||
          p.hand[drawnIndex] !== cards.at(-1)
        ) {
          fail('La carte piochée doit correspondre à la dernière carte posée.');
        }
        cards.push(p.hand[drawnIndex]);
        chosen.add(drawnIndex);
      }
      s.justDrew = false;
      s.drawSource = null;
      p.hand = p.hand.filter((_, idx) => !chosen.has(idx));
      s.discard.push(...cards);
      logPose(s, i, cards);
      if (s.ruleVersion === 3) {
        advance(s);
        return {};
      }
      s.phaseTurn = 'draw';
      s.message = 'À ' + p.name + ' de choisir une carte.';
      return {};
    }
    if (type === 'draw') {
      if (s.phaseTurn !== 'draw') fail(s.ruleVersion === 3 ? 'Tu as déjà pioché.' : 'Pose d’abord tes cartes.');
      if (!['deck', 'discard'].includes(a.source)) fail('Source invalide.');
      if (a.source === 'discard' && !s.discard.length) fail('Défausse vide.');
      p.hand.push(a.source === 'discard' ? s.discard.pop() : take(s));
      if (s.ruleVersion === 3) {
        s.justDrew = true;
        s.drawSource = a.source;
        s.phaseTurn = 'pose';
        s.message = 'À ' + p.name + ' de poser ses cartes.';
        return {};
      }
      advance(s);
      return {};
    }
    fail('Action inconnue.');
  }

  if (type === 'draw') {
    if (s.phaseTurn !== 'draw') fail('Tu as déjà pioché.');
    if (!['deck', 'discard'].includes(a.source)) fail('Source invalide.');
    if (a.source === 'discard') {
      if (!s.discard.length) fail('Défausse vide.');
      p.drawn = s.discard.pop();
    } else {
      p.drawn = take(s);
    }
    s.phaseTurn = 'choose';
    return {};
  }
  if (type === 'swap') {
    if (s.phaseTurn !== 'choose' || !Number.isInteger(a.index) || a.index < 0 || a.index >= 4) {
      fail('Carte invalide.');
    }
    logPose(s, i, [p.hand[a.index]]);
    s.discard.push(p.hand[a.index]);
    p.hand[a.index] = p.drawn;
    p.drawn = null;
    advance(s);
    return {};
  }
  if (type === 'pass') {
    if (s.phaseTurn !== 'choose') fail('Pioche d’abord.');
    logPose(s, i, [p.drawn]);
    s.discard.push(p.drawn);
    p.drawn = null;
    advance(s);
    return {};
  }
  fail('Action inconnue.');
}

function enumerateValidCombos(hand) {
  const combos = [];
  // Singles
  for (let i = 0; i < hand.length; i++) combos.push([i]);
  // Sets (pairs, triples, quads)
  const byVal = new Map();
  hand.forEach((v, idx) => {
    if (!byVal.has(v)) byVal.set(v, []);
    byVal.get(v).push(idx);
  });
  for (const idxs of byVal.values()) {
    if (idxs.length >= 2) {
      for (let mask = 3; mask < 1 << Math.min(4, idxs.length); mask++) {
        const subset = [];
        for (let b = 0; b < Math.min(4, idxs.length); b++) {
          if (mask & (1 << b)) subset.push(idxs[b]);
        }
        if (subset.length >= 2) combos.push(subset);
      }
    }
  }
  // Strict 5-card straight
  if (hand.length === 5 && validCombination(hand, 13, true)) {
    const sortedIdxs = hand.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v).map((x) => x.i);
    combos.push(sortedIdxs);
  }
  return combos;
}

export function chooseBotSelect(s, botIndex, rng = Math.random) {
  const p = s.players[botIndex];
  const level = p.botLevel || 'clever';
  const adapt = computeBotAdapt(s, botIndex);
  const total = sum(p.hand);
  const canClose = s.phase === 'play' && s.turn === botIndex && s.phaseTurn === 'select' && s.closer === null && total <= closeLimit(s);

  if (canClose) {
    // Occasional hesitant or bold close when balancing favors comebacks (never cheats on hands).
    if (adapt <= -1.2 && total <= 8 && s.moves >= 4 && rng() < 0.28) {
      return { type: 'close' };
    }
    const skipEasyClose = adapt <= -0.6 && total <= 5 && rng() < 0.22;
    if (!skipEasyClose) {
      if (level === 'relaxed') {
        if (total <= 5 || (total <= 7 && rng() < 0.65) || (total <= 9 && s.moves >= 8 && rng() < 0.45)) {
          return { type: 'close' };
        }
      } else if (level === 'clever') {
        if (total <= 6 || (total <= 8 && s.moves >= 5) || (total <= 9 && s.moves >= 9)) {
          return { type: 'close' };
        }
      } else {
        const oppPressure = s.moves / Math.max(1, s.players.length);
        if (total <= 4 || (total <= 6 && oppPressure >= 1.5) || (total <= 8 && oppPressure >= 2.5) || (total === 9 && oppPressure >= 4)) {
          return { type: 'close' };
        }
      }
    }
  }

  const top = s.discard.length ? s.discard.at(-1) : null;
  const combos = enumerateValidCombos(p.hand);

  const baseNoise = level === 'relaxed' ? 2.4 : level === 'clever' ? 0.35 : 0;
  const noiseAmp = Math.max(0, baseNoise + (adapt < 0 ? -adapt * 1.15 : -adapt * 0.25));

  let best = null;
  for (const indices of combos) {
    const dropped = indices.map((idx) => p.hand[idx]);
    const droppedSum = sum(dropped);
    const remaining = p.hand.filter((_, idx) => !indices.includes(idx));
    const remSum = sum(remaining);

    // Choose whether taking discard is better than deck (~5.8 average card in 54-card deck).
    // Never pick up high discard cards (>= 7) just because droppedSum is large.
    let takeDiscard = false;
    if (top !== null) {
      const makesPair = remaining.includes(top);
      if (level === 'relaxed') {
        takeDiscard = top <= 3 || (top <= 4 && droppedSum >= 8 && rng() < 0.5);
      } else if (level === 'clever') {
        takeDiscard = top <= 4 || (makesPair && top <= 6) || (top <= 5 && top + 1.5 < droppedSum);
      } else {
        const deckExp = 5.8 - (dropped.at(-1) >= 1 && dropped.at(-1) <= 13 ? 0.45 : 0.15);
        takeDiscard = top <= 3 || (makesPair && top <= 6 && droppedSum >= top) || (top <= 4 && top < deckExp - 1.1);
      }
    }

    const expectedDrawn = takeDiscard ? top : level === 'strategist' ? 5.6 : 5.8;
    let score = -(remSum + expectedDrawn);

    // Tie-break: strategist prefers keeping 0s and pairs.
    if (level === 'strategist') {
      const remCounts = new Map();
      remaining.forEach((v) => remCounts.set(v, (remCounts.get(v) || 0) + 1));
      for (const c of remCounts.values()) {
        if (c >= 2) score += c * 0.7;
      }
      if (dropped.includes(0) && remSum > 0) score -= 2.5;
    }
    if (noiseAmp > 0) {
      score += rng() * noiseAmp;
    }

    if (!best || score > best.score) {
      best = {
        score,
        action: { type: 'draw', indices, source: takeDiscard ? 'discard' : 'deck' },
      };
    }
  }

  return best ? best.action : { type: 'draw', indices: [0], source: 'deck' };
}

export function chooseBotPose(s, botIndex, rng = Math.random) {
  const p = s.players[botIndex];
  const level = p.botLevel || 'clever';
  const adapt = computeBotAdapt(s, botIndex);
  const lastChosenVal = Array.isArray(s.plan) && s.plan.length ? p.hand[s.plan.at(-1)] : null;
  const canBonus = s.drawSource === 'deck' && p.drawn !== null && p.drawn === lastChosenVal;
  const baseChance = level === 'relaxed' ? 0.75 : 1;
  const bonusChance = adapt < 0 ? Math.max(0.55, baseChance + adapt * 0.12) : baseChance;
  const bonus = canBonus && (bonusChance >= 1 || rng() < bonusChance);
  return { type: 'pose', bonus };
}

export function view(s, token) {
  const i = s.players.findIndex((p) => p.token === token);
  if (i < 0) fail('Session inconnue.');
  const p = s.players[i];
  const lastOpponent = (s.turnLog ?? []).slice(-2).reverse().find((x) => x.player !== i);
  return {
    ruleVersion: s.ruleVersion || 1,
    phase: s.phase,
    round: s.round,
    rounds: s.ruleVersion >= 7 ? null : ROUNDS,
    scoreLimit: s.ruleVersion >= 7 ? SCORE_LIMIT : null,
    version: s.version,
    you: i,
    host: i === 0,
    players: s.players.map((q, j) => ({
      name: q.name,
      score: q.score,
      index: j,
      count: q.hand.length,
      avatar: q.avatar || 'zeros-' + j,
      bot: !!q.bot,
      botLevel: q.bot ? q.botLevel || 'clever' : null,
      botStatus: q.bot && s.phase === 'play' && s.turn === j ? q.botStatus || null : null,
      ready: q.bot ? true : Array.isArray(s.roundReady) && s.roundReady.includes(j),
    })),
    roundReady: Array.isArray(s.roundReady) ? s.roundReady.slice() : [],
    botSpeed: BOT_SPEEDS[s.botSpeed] ? s.botSpeed : 'normal',
    reaction: s.reaction || null,
    hand: p.hand,
    drawn: p.drawn,
    drawSource: s.turn === i ? s.drawSource ?? null : null,
    plan: s.ruleVersion >= 4 && s.turn === i && s.phaseTurn === 'confirm' ? s.plan : null,
    drawnIndex: s.ruleVersion === 3 && s.turn === i && s.phaseTurn === 'pose' && s.justDrew ? p.hand.length - 1 : null,
    total: sum(p.hand),
    turn: s.turn,
    phaseTurn: s.phaseTurn,
    closer: s.closer,
    remaining: s.remaining,
    top: s.discard?.at(-1) ?? null,
    deckCount: s.deck?.length ?? 0,
    canClose:
      s.phase === 'play' &&
      s.turn === i &&
      s.phaseTurn === (s.ruleVersion >= 4 ? 'select' : s.ruleVersion === 2 ? 'pose' : 'draw') &&
      s.closer === null &&
      sum(p.hand) <= closeLimit(s),
    message: s.message,
    history: s.history,
    turnLog: lastOpponent ? [lastOpponent] : [],
  };
}
