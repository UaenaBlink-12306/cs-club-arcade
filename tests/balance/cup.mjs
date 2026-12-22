// Optional, deterministic Cup regulation trials. Use the same keys as a
// player. Read game state to decide when to act, never to move a player.
import assert from 'node:assert/strict'

const approaches = [
  { name: 'Direct', range: 134 },
  { name: 'Pass under pressure', range: 134, build: true },
  { name: 'Pass and pick the same side', range: 134, build: true, fixed: true },
  { name: 'Close finish', range: 79, build: true },
  { name: 'Near post', range: 115, near: true },
  { name: 'Early drive', range: 260, build: true },
]

function playRegulation(h, approach, keyEvent, field) {
  const { app, window } = h
  const { match: m, camera } = app
  const held = new Set()
  function move(...desired) {
    for (const key of held) {
      if (desired.includes(key)) continue
      window.handlers.keyup(keyEvent(key))
      held.delete(key)
    }
    for (const key of desired) {
      if (held.has(key)) continue
      window.handlers.keydown(keyEvent(key))
      held.add(key)
    }
  }
  function press(key) {
    window.handlers.keydown(keyEvent(key))
    window.handlers.keyup(keyEvent(key))
  }
  function act() {
    if (!camera.ready) camera.update(m.snapshot(), 0, false, true)
    const p = m.owner
    if (m.pendingKick || p?.team !== 0) return move()
    const goal = m.goalX(0)
    const range = Math.abs(goal - p.x)
    const blocked = approach.build && range > 185 && p.held > 0.36 &&
      m.players.some(q => q.team === 1 && !q.keeper &&
        (q.x - p.x) * m.direction(0) > 0 && Math.abs(q.y - p.y) < 30 &&
        Math.hypot(q.x - p.x, q.y - p.y) < 54)
    if ((m.setPiece && m.setPiece !== 'Penalty Kick') || p.keeper || blocked) {
      move()
      if (p.held > 0.15) press('e')
      return
    }
    if (p.held > 0.18 && ((range < approach.range && Math.abs(p.y - field.cy) < 138) ||
                          m.setPiece === 'Penalty Kick')) {
      const farIsUp = m.players[11].y >= field.cy
      if (approach.neutral) move()
      else move(!approach.fixed && farIsUp !== !!approach.near ? 'ArrowUp' : 'ArrowDown')
      press(' ')
      move()
      return
    }
    if (p.held <= 0.05) return
    const from = camera.project(p.x, p.y)
    const to = camera.project(goal, field.cy)
    const dx = to.x - from.x, dy = to.y - from.y
    const threshold = 0.31 * Math.hypot(dx, dy)
    const keys = []
    if (Math.abs(dx) > threshold) keys.push(dx < 0 ? 'ArrowLeft' : 'ArrowRight')
    if (Math.abs(dy) > threshold) keys.push(dy < 0 ? 'ArrowUp' : 'ArrowDown')
    move(...keys)
  }

  // Fix the landscape projection for each period. Skip presentation time.
  // Leave the defending side to ordinary idle defensive assistance.
  camera.resize(1100, 619, 1280)
  camera.ready = false
  for (let step = 0; step < 60 * 300 && m.phase !== 'full' && !m.penalties; step++) {
    if (m.phase === 'half') {
      move()
      m.resumeHalf()
      camera.ready = false
    }
    if (m.phase === 'restart') {
      m.takeRestart()
      move()
    }
    if (m.phase === 'goal' || m.phase === 'replay') {
      move()
      m.skipReplay()
      camera.ready = false
      continue
    }
    if (step % 4 === 0) act()
    m.step(1 / 60, app.input())
    if (step % 60 === 0) {
      assert.ok(Number.isFinite(m.ball.x + m.ball.y + m.ball.z))
      assert.ok(m.players.every(player => Number.isFinite(player.x + player.y)))
    }
  }
  move()
  assert.ok(m.minute >= 90, approach.name + ' stalled in ' + m.phase + ' at ' + m.minute)
  return m
}

export function addCupResult(row, m) {
  const [ours, theirs] = m.score
  row[ours > theirs ? 'wins' : ours === theirs ? 'draws' : 'losses']++
  row.goals += ours
  row.conceded += theirs
  row.shots += m.shots[0]
  // The keeper can collect a loose deflection without saving a shot.
  row.saved += m.report.saves[1]
}

export function compareCupApproaches(h, keyEvent, field, nations, count, level) {
  const difficulty = level ?? 'standard'
  assert.ok(['assisted', 'standard', 'expert'].includes(difficulty), 'Choose assisted, standard or expert')
  const trials = level === undefined ? approaches : [
    ...approaches,
    { name: 'Direct with Space', range: 134, neutral: true },
    { name: 'Pass and use Space', range: 134, neutral: true, build: true },
  ]
  assert.ok(Number.isSafeInteger(count) && count >= 1 && count <= nations.length,
    'Choose a whole number of teams from 1 through ' + nations.length)
  const results = trials.map(({ name }) => ({
    difficulty, approach: name, wins: 0, draws: 0, losses: 0, goals: 0, conceded: 0, shots: 0, saved: 0,
  }))
  for (let i = 0; i < count; i++) {
    if (i) h.click('next')
    for (const [j, approach] of trials.entries()) {
      h.chooseMode('cup')
      if (i === 0 && j === 0 && level !== undefined) {
        const radio = h.elements.get('level-' + difficulty)
        radio.checked = true
        radio.onchange()
      }
      h.click('startMatch')
      h.flushUntilMatch()
      assert.equal(h.app.match.home.code, nations[i].code)
      assert.equal(h.app.match.level, difficulty)
      const m = playRegulation(h, approach, keyEvent, field)
      addCupResult(results[j], m)
      h.chooseMode('menu')
    }
  }
  return results
}
