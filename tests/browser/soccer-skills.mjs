// Run separately from the browser-independent engine and UI tests.
// Each case starts with a clean browser context on the local game's actual URL.
import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright'
import { createServer } from 'vite'

const engines = { chromium, firefox, webkit }
const selected = (process.env.SOCCER_BROWSERS || 'chromium').split(',').map(value => value.trim())
const repeat = Number(process.env.SOCCER_CUP_REPEATS || 1)
assert.ok(Number.isSafeInteger(repeat) && repeat > 0, 'SOCCER_CUP_REPEATS must be a positive integer')
for (const name of selected) assert.ok(Object.hasOwn(engines, name), 'Unknown browser ' + name)

// Cover the actual tab order, usable touch area and return from a dismissed list.
// Checking the DOM order alone misses focus on the pitch underneath a panel.
async function checkDrillMenu(page, title) {
  assert.equal(await page.locator('#homeDialogTitle').innerText(), title)
  const details = await page.locator('#homeRecords').evaluate(sheet => {
    const complete = button => {
      const r = button.getBoundingClientRect()
      return r.width >= 43.9 && r.height >= 43.9 && r.top >= 0 && r.bottom <= innerHeight
        && r.left >= 0 && r.right <= innerWidth && button.scrollWidth <= button.clientWidth + 1
        && [[.5, .5], [.1, .2], [.9, .2], [.1, .8], [.9, .8]].every(([x, y]) =>
          button.contains(document.elementFromPoint(r.left + r.width * x, r.top + r.height * y)))
    }
    return {
      waiting: view === 'menu' && match === null && document.getElementById('homeScreen').inert,
      fits: sheet.scrollHeight <= sheet.clientHeight + 1 && complete(document.getElementById('closeHomeDialog')),
      choices: Array.from(sheet.querySelectorAll('button')).filter(complete).map(button => button.id),
    }
  })
  assert.deepEqual(details, { waiting: true, fits: true, choices: ['tryFinishing', 'tryRondo', 'tryCorners', 'tryFreeKicks'] })
  const active = () => page.evaluate(() => document.activeElement.id)
  assert.equal(await active(), 'tryFinishing')
  await page.keyboard.press('ArrowUp')
  assert.equal(await active(), 'tryFreeKicks')
  await page.keyboard.press('Tab')
  assert.equal(await active(), 'closeHomeDialog')
  await page.keyboard.press('Tab')
  assert.equal(await active(), 'tryFinishing')
}

// WebKit can paint a light native face even when computed styles say
// dark blue. Sample the text area of the closed select, clear of its
// border, arrow and focus outline.
async function checkLengthContrast(page, field) {
  const image = await field.screenshot({ scale: 'css' })
  const ratio = await page.evaluate(async data => {
    const control = new Image()
    control.src = 'data:image/png;base64,' + data
    await control.decode()
    const canvas = document.createElement('canvas')
    canvas.width = control.width
    canvas.height = control.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(control, 0, 0)
    const pixels = ctx.getImageData(6, 6, canvas.width - 32, canvas.height - 12).data
    const linear = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4
    const light = []
    for (let i = 0; i < pixels.length; i += 4) {
      light.push(.2126 * linear(pixels[i] / 255) + .7152 * linear(pixels[i + 1] / 255)
        + .0722 * linear(pixels[i + 2] / 255))
    }
    // Discard isolated pixels on either end of the luminance range.
    light.sort((a, b) => a - b)
    const at = p => light[Math.floor(p * light.length)]
    return (at(.98) + .05) / (at(.02) + .05)
  }, image.toString('base64'))
  assert.ok(ratio >= 4.5, 'Low match length contrast ' + ratio.toFixed(2))
}

async function checkTeamMenu(page) {
  const controls = await page.locator('#homeScreen').evaluate(root => {
    const action = el => {
      const r = el.getBoundingClientRect()
      const center = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
      return r.width >= 43.5 && r.height >= 43.5 && el.contains(center)
        && r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1
        && el.scrollWidth <= el.clientWidth + 2
    }
    return {
      title: root.querySelector('h1').textContent.trim(),
      back: root.querySelector('a').getAttribute('href'),
      missing: [...root.querySelectorAll('button,a')].filter(el => !action(el)).map(e => e.id || e.dataset.go),
      modes: [...root.querySelectorAll('[data-go]')].map(el => el.dataset.go),
    }
  })
  assert.equal(controls.title, 'Soccer Skills')
  assert.equal(controls.back, '../index.html')
  assert.deepEqual(controls.missing, [])
  assert.deepEqual(controls.modes, ['cup', 'practice', 'shootout', 'drill', 'multi'])
  assert.equal(await page.locator('#game').evaluate(el => el.inert), true)
  if (await page.evaluate(() => matchMedia('(hover:hover)').matches)) {
    const cup = page.locator('[data-go=cup]')
    await cup.hover()
    await page.waitForFunction(() =>
      getComputedStyle(document.querySelector('[data-go=cup]')).backgroundColor === 'rgb(228, 255, 129)')
  }
  const focused = () => page.evaluate(() => document.activeElement.id || document.activeElement.dataset.nation)
  const key = value => page.keyboard.press(value)
  await page.locator('#chooseCountry').focus()
  await key('ArrowLeft')
  assert.equal(await page.locator('#teamName').innerText(), 'Egypt')
  await key('ArrowRight')
  await key('Enter')
  assert.equal(await focused(), '0')
  await key('End')
  assert.equal(await focused(), '31')
  await key('Escape')
  assert.equal(await focused(), 'chooseCountry')
  await key('Enter')
  assert.equal(await focused(), '0')
  assert.equal(await page.locator('#nationGrid button[tabindex="0"]').count(), 1)
  await key('Tab')
  assert.equal(await focused(), 'closeHomeDialog')
  await key('Shift+Tab')
  assert.equal(await focused(), '0')
  await key('Escape')
  await page.locator('#openSettings').click()
  assert.equal(await focused(), 'closeHomeDialog')
  const length = page.locator('#settingsDuration')
  assert.equal(await length.inputValue(), 'regular')
  await key('Shift+Tab')
  assert.equal(await focused(), 'settingsDuration')
  await checkLengthContrast(page, length)
  await key('Tab')
  assert.equal(await focused(), 'closeHomeDialog')
  await length.selectOption('long')
  assert.match(await page.locator('#durationDetail').innerText(), /3:00/)
  const keycap = await page.locator('#homeSettings kbd').evaluate(el => {
    const css = getComputedStyle(el)
    return [css.color, css.backgroundColor]
  })
  assert.notEqual(...keycap)
  await key('m')
  assert.ok(!await page.locator('#settingsMap').isChecked() && !await page.locator('#mapToggle').isChecked())
  await key('m')
  assert.ok(await page.locator('#mapToggle').isChecked())
  await key('Escape')
  assert.equal(await focused(), 'openSettings')
  await page.locator('#openRecords').click()
  await checkDrillMenu(page, 'Personal bests')
  assert.equal(await page.locator('#homeBest').innerText(), '0')
  await key('Escape')
  assert.equal(await focused(), 'openRecords')
}

// Verify the actual hit area, including the edges, and the gesture surface.
// The score is informational. A player can start a drag anywhere under it.
async function checkMatchHeader(page, width, height) {
  const pause = page.locator('#menuBtn')
  for (const [w, h] of [[height, width], [width, height]]) {
    await page.setViewportSize({ width: w, height: h })
    await page.waitForFunction(rotated => camera.portrait === rotated, h > w)
    const state = await page.evaluate(() => {
      const box = id => document.getElementById(id).getBoundingClientRect()
      const button = box('menuBtn')
      const score = box('matchScoreboard')
      const arrow = box('attackDirection')
      const x = button.x + button.width / 2, y = button.y + button.height / 2
      const edges = [[0, 20], [0, -20], [-20, 0], [20, 0], [-18, -18], [18, 18]]
      return {
        hit: edges.every(([dx, dy]) => document.elementFromPoint(x + dx, y + dy)?.closest('#menuBtn')),
        room: button.width >= 44 && button.height >= 44 &&
          score.right < button.left && (arrow.right < button.left || arrow.top >= button.bottom),
        surface: document.elementFromPoint(score.x + score.width / 2, score.y + score.height / 2)?.id,
        period: document.getElementById('matchPeriod').textContent,
        attack: document.getElementById('attackDirection').textContent,
        intro: document.getElementById('toast').textContent,
        minute: match.minute,
      }
    })
    assert.ok(state.hit && state.room, 'pause control covered or too small')
    assert.equal(state.surface, 'game')
    assert.equal(state.period, '1H')
    assert.equal(state.minute, 0)
    assert.ok(state.attack.includes(h > w ? '↑' : '←'))
    if (state.intro.includes('Attack the ')) assert.ok(state.intro.includes(h > w ? 'top goal!' : 'left goal!'))
  }
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'menuBtn')
  await page.keyboard.press('Shift+Tab')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'game')
  await pause.click({ position: { x: 4, y: 22 } })
  await page.locator('#pause').waitFor()
  await page.locator('#resumePause').click()
  await page.waitForFunction(() => document.activeElement.id === 'game')
}

async function checkCupDraw(page, width) {
  const progress = page.getByRole('list', { name: 'Tournament progress' })
  const draw = page.getByRole('region', { name: 'Cup draw and results' })
  assert.equal(await progress.getByRole('listitem').count(), 3)
  assert.equal(await draw.locator('.bracket-match').count(), 7)
  assert.equal(await draw.locator('.bracket-slot.selected').innerText(), width === 844 || width <= 360 ? 'JPN' : 'Japan')
  const room = await draw.evaluate(root => {
    const rect = root.getBoundingClientRect()
    return {
      overflow: root.scrollWidth - root.clientWidth,
      remaining: rect.bottom - root.querySelector('.cup-progress').getBoundingClientRect().bottom,
    }
  })
  assert.ok(room.overflow <= 1 && room.remaining >= -1)
  const countries = page.locator('#cupCountries')
  const ratings = page.locator('#cupRatings')
  assert.ok(!await countries.evaluate(el => el.open) && !await ratings.evaluate(el => el.open))
  // Starting on difficulty, both lists can be reached without a pointer.
  await page.keyboard.press('Shift+Tab')
  assert.ok(await countries.locator('summary').evaluate(el => el === document.activeElement))
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => {
    const first = document.querySelector('.world-country')
    const area = document.querySelector('#cupContent')
    return first.clientHeight && first.getBoundingClientRect().bottom <= area.getBoundingClientRect().bottom + 1
  })
  assert.equal(await countries.locator('.world-country').count(), 32)
  assert.equal(await countries.locator('.world-country.finalist').count(), 8)
  assert.equal(await countries.locator('.world-country.chosen b').innerText(), 'Japan')
  await page.keyboard.press('Space')
  await page.keyboard.press('Shift+Tab')
  assert.ok(await ratings.locator('summary').evaluate(el => el === document.activeElement))
  if (width < 900) await ratings.locator('summary').tap()
  else await page.keyboard.press('Space')
  await ratings.locator('.country-row.chosen').waitFor()
  assert.equal(await ratings.locator('.country-row').count(), 8)
  assert.equal(await ratings.locator('.country-row.chosen b').innerText(), 'Japan')
  await ratings.locator('summary').press('Enter')
  assert.ok(!await ratings.evaluate(el => el.open))
  await page.locator('#level-standard').focus()
}

async function checkCupLevel(page, width, height) {
  const focused = () => page.evaluate(() => document.activeElement.id)
  assert.equal(await focused(), 'level-standard')
  const group = page.getByRole('group', { name: 'Cup difficulty' })
  const fields = group.getByRole('radio')
  assert.equal(await fields.count(), 3)
  for (const field of await fields.all()) {
    const r = await field.boundingBox()
    assert.ok(r && r.width >= 44 && r.height >= 44)
    assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.width <= width && r.y + r.height <= height)
  }
  const level = width === 390 ? 'assisted' : width === 844 ? 'expert' : 'standard'
  if (level === 'assisted') await page.keyboard.press('ArrowLeft')
  if (level === 'expert') await page.locator('#level-expert').tap()
  assert.ok(await page.locator('#level-' + level).isChecked())
  if (level === 'assisted') assert.match(await page.locator('#cupLevelMessage').innerText(), /Space/)
  return level
}

// Tap the shirt directly. Neither the pitch nor the map should suggest
// a receiver. Leave the desktop on the keyboard path.
// Read the finished canvas, including camera projection, CSS scaling and
// any painting after the gesture. Sample the interior of the stroke.
async function checkWhiteLine(page, scene) {
  await page.waitForFunction(() => {
    if (!drag?.armed || !match.owner) return false
    const at = camera.project(match.owner.x, match.owner.y)
    const sx = canvas.width / W, sy = canvas.height / H
    const sample = document.createElement('canvas')
    sample.width = canvas.width
    sample.height = canvas.height
    const read = sample.getContext('2d', { willReadFrequently: true })
    read.drawImage(canvas, 0, 0)
    for (let i = 2; i <= 9; i++) {
      const x = Math.floor((at.x + (drag.last.x - at.x) * i / 10) * sx)
      const y = Math.floor((at.y + (drag.last.y - at.y) * i / 10) * sy)
      const pixels = read.getImageData(x - 1, y - 1, 3, 3).data
      let white = false
      for (let j = 0; j < pixels.length; j += 4) {
        if (Math.min(pixels[j], pixels[j + 1], pixels[j + 2]) >= 247) white = true
      }
      if (!white) return false
    }
    return aimPanelRects.length === 0
  }, null, { timeout: 4000 })
  if (process.env.SOCCER_AIM_SCREENSHOTS) {
    const { width, height } = page.viewportSize()
    await page.screenshot({ path: `${process.env.SOCCER_AIM_SCREENSHOTS}/${scene}-${width}x${height}.png` })
  }
}

async function checkFirstPass(page, width) {
  await page.waitForFunction(() => match?.setPiece === 'Kick-off' && camera.ready)
  const cue = await page.evaluate(() => {
    const p = match.players[6], shirt = camera.project(p.x, p.y, 14)
    const rect = canvas.getBoundingClientRect(), unit = rect.width / W
    const x = rect.left + shirt.x * unit, y = rect.top + shirt.y * unit
    const map = lastRadarRect
    return {
      id: p.id,
      onPitch: document.elementFromPoint(x, y) === canvas,
      clear: !map || x < map.left || x > map.right || y < map.top || y > map.bottom,
      x, y,
    }
  })
  assert.ok(cue.onPitch && cue.clear, 'the midfielder must be reachable by tapping the shirt')
  if (width < 900) await page.touchscreen.tap(cue.x, cue.y)
  else await page.keyboard.press('e')
  await page.waitForFunction(id => match.passes[0] === 1 && match.minute > 0 &&
    match.report.completed[0] === 1 && match.owner?.id === id, cue.id)
}

async function checkCornerShape(page) {
  // A goal alone could still pass with the other players missing.
  const shape = await page.evaluate(() => {
    const box = match.players.filter(p => match.inPenalty(p, 1))
    const attackers = box.filter(p => p.team === 0)
    const markers = box.filter(p => p.team === 1 && !p.keeper)
    const visible = box.every(p => [0, 26].every(z => {
      const point = camera.project(p.x, p.y, z)
      return point.x > 0 && point.x < W && point.y > 0 && point.y < H
    }))
    const pairs = match.plan.targets
    return {
      attackers: attackers.length,
      defenders: markers.length,
      keepers: box.filter(p => p.team === 1 && p.keeper).length,
      runs: new Set(pairs.map(t => t.runner)).size,
      marks: new Set(pairs.map(t => t.mark)).size,
      paired: pairs.every(t => attackers.some(p => p.id === t.runner) && markers.some(p => p.id === t.mark)),
      visible,
    }
  })
  assert.deepEqual(shape, { attackers: 5, defenders: 7, keepers: 1, runs: 3, marks: 3, paired: true, visible: true })
}

async function checkCup(browser, url, width, height, reduced, play) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: width < 900,
    deviceScaleFactor: width < 500 ? 2 : 1,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  })
  const issues = []
  page.setDefaultTimeout(10000)
  page.on('pageerror', error => issues.push(error.message))
  page.on('crash', () => issues.push('page process exited'))
  page.on('console', event => {
    if (['error', 'warning'].includes(event.type())) issues.push(event.text())
  })
  page.on('response', response => {
    if (response.status() >= 400) issues.push(response.status() + ' ' + response.url())
  })
  try {
    // Count actual paints without changing the match, input or animation clock.
    await page.addInitScript(() => {
      const fill = CanvasRenderingContext2D.prototype.fill
      window.pitchFills = 0
      CanvasRenderingContext2D.prototype.fill = function (...args) {
        if (this.canvas.id === 'game') window.pitchFills++
        return fill.apply(this, args)
      }
      const original = CanvasRenderingContext2D.prototype.setTransform
      window.pitchPaints = 0
      CanvasRenderingContext2D.prototype.setTransform = function (...args) {
        if (this.canvas.id === 'game') window.pitchPaints++
        return original.apply(this, args)
      }
    })
    await page.goto(url)
    await page.locator('#menu').waitFor()
    await page.evaluate(() => document.fonts.ready.then(() => true))
    const titleFace = await page.evaluate(() =>
      [...document.fonts].filter(face => face.family === 'ClubDisplay').map(face => face.status))
    assert.deepEqual(titleFace, ['loaded'], 'the menu should use a single loaded title face')
    await page.waitForTimeout(250)
    // Force a composite before choosing a country. Keep the next clicks close
    // together to exercise button hover and dismissal in a touch viewport.
    await page.screenshot()
    if (play) {
      // WebKit may deliver pageshow and the initial ResizeObserver after
      // load. Observe two frames after compositing, then measure settled idle.
      const paints = await page.evaluate(() => new Promise(resolve => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(window.pitchPaints)))
      }))
      assert.ok(paints > 0, 'menu did not prepare the pitch surface')
      assert.equal(await page.evaluate(() => window.pitchFills), 0, 'painted behind an opaque menu')
      assert.equal(await page.locator('#menu').evaluate(el => getComputedStyle(el).animationName), 'none')
      await page.waitForTimeout(400)
      assert.equal(await page.evaluate(() => window.pitchPaints), paints, 'idle menu kept painting')
      await checkTeamMenu(page)
    }
    await page.locator('#chooseCountry').click()
    await page.locator('#nationGrid').waitFor()
    assert.equal(await page.locator('[data-nation]').count(), 32)
    await page.getByRole('button', { name: 'Choose Japan', exact: true }).click()
    assert.equal(await page.locator('#teamName').innerText(), 'Japan')
    await page.locator('[data-go=cup]').click()
    await page.locator('#trophy').waitFor()
    await page.locator('#startMatch').waitFor()
    assert.match(await page.locator('#fixture').innerText(), /Japan/)
    if (play) {
      await page.waitForFunction(() => window.pitchFills > 0)
      await checkCupDraw(page, width)
      const level = await checkCupLevel(page, width, height)
      const length = page.locator('#cupDuration')
      assert.equal(await length.inputValue(), 'long')
      const duration = width === 390 ? 'quick' : width === 844 ? 'long' : 'regular'
      const expected = { quick: 75, regular: 120, long: 180 }[duration]
      const lengthBox = await length.boundingBox()
      assert.ok(lengthBox.width >= 44 && lengthBox.height >= 44)
      await length.selectOption(duration)
      assert.equal(await page.locator('#cupTime').innerText(), { quick: '2½ min', regular: '4 min', long: '6 min' }[duration])
      const start = page.locator('#startMatch')
      await start.hover()
      const button = await start.evaluate(node => {
        const style = getComputedStyle(node)
        return { transition: style.transitionProperty, transform: style.transform }
      })
      assert.doesNotMatch(button.transition, /(^|,\s*)(filter|all)\b/)
      if (reduced) assert.equal(button.transform, 'none')
      await start.click()
      await page.locator('#kickoffCue').waitFor()
      await page.waitForFunction(() => document.activeElement.id === 'game')
      assert.equal(await page.evaluate(() => match.level), level)
      await checkMatchHeader(page, width, height)
      const loft = page.locator('#loftToggle')
      assert.ok(!await loft.isVisible(), 'kick-off uses the normal pass arc without the extra Loft control')
      await checkFirstPass(page, width)
      if (width < 900) {
        // Read the target together. Every round trip here leaves the
        // receiver standing still with defenders closing down the ball.
        const { rect, left, shownLane, reachable } = await loft.evaluate(button => {
          const { x, y, width, height } = button.getBoundingClientRect()
          return {
            rect: { x, y, width, height }, left: match.direction(0) < 0,
            shownLane: button.dataset.lane,
            reachable: button.contains(document.elementFromPoint(x + width / 2, y + height / 2)),
          }
        })
        const lane = height > width ? (left ? 'left' : 'middle') : (left ? 'right' : 'left')
        assert.ok(reachable)
        assert.equal(shownLane, lane)
        if (lane === 'middle') assert.ok(rect.y + rect.height < height * .7)
        else if (lane === 'left') assert.ok(rect.x + rect.width < width / 2)
        else assert.ok(rect.x > width / 2)
        assert.ok(rect.width >= 44 && rect.height >= 44)
        assert.ok(rect.x >= 0 && rect.y >= 0 && rect.x + rect.width <= width && rect.y + rect.height <= height)
        await page.touchscreen.tap(rect.x + rect.width / 2, rect.y + rect.height / 2)
        assert.deepEqual(await page.evaluate(() => [
          document.getElementById('loftToggle').getAttribute('aria-pressed'), document.activeElement.id,
        ]), ['true', 'game'])
        await page.keyboard.press('e')
        // The receiver may have a fresh Loft button by the next browser call.
        // Sample the first airborne frame before checking whether Loft cleared.
        const release = await page.waitForFunction(() => {
          if (!(match.passes[0] === 2 && match.ball.z > 5)) return null
          const button = document.getElementById('loftToggle')
          return {
            owner: match.ball.owner, armed: loftPossession,
            visible: button.getClientRects().length > 0, pressed: button.getAttribute('aria-pressed'),
          }
        })
        const inFlight = await release.jsonValue()
        await release.dispose()
        assert.deepEqual(inFlight, { owner: null, armed: null, visible: false, pressed: 'false' },
          'Loft must clear when the pass leaves the player')
      } else {
        assert.ok(!await loft.isVisible(), 'no extra button on a mouse-only display')
      }
      await page.keyboard.press('Escape')
      await page.locator('#pause').waitFor()
      assert.ok((await page.locator('#pauseLevel').innerText()).toLowerCase().includes(level))
      assert.equal(await page.evaluate(() => match.halfSeconds), expected)
      assert.ok((await page.locator('#pauseLength').innerText()).includes({ quick: '1:15', regular: '2:00', long: '3:00' }[duration]))
      const freeze = await page.evaluate(() => match.elapsed)
      await page.waitForTimeout(220)
      assert.equal(await page.evaluate(() => match.elapsed), freeze)
      await page.locator('#resumePause').click()
      await page.waitForFunction(t => match.elapsed > t && document.activeElement.id === 'game', freeze)
      await page.keyboard.press('Escape')
      await page.locator('#pause [data-go=menu]').click()
      assert.equal(await page.evaluate(() => document.activeElement.dataset.go), 'cup')
      await checkLocalTurn(page, duration)
      await checkPracticeReport(page)
      await checkFinishing(page)
      await checkShootout(page)
    } else {
      await page.waitForTimeout(240)
      await page.screenshot()
    }
    assert.deepEqual(issues, [])
  } finally {
    await page.close()
  }
}

// A saved kick-off changes the active team without predicting their next shot.
// Test the rendered badges in the canvas coordinate space at both pixel ratios.
async function checkLocalTurn(page, duration) {
  await page.locator('[data-go=multi]').click()
  await page.waitForFunction(() => document.activeElement.id === 'localTitle')
  const initial = await page.evaluate(() => {
    const sel = side => document.getElementById('local' + side + 'Select')
    const controls = [...document.querySelectorAll('#local button, #local select')]
    const launch = document.getElementById('startLocal').getBoundingClientRect()
    return {
      teams: [sel('Home').value, sel('Away').value],
      usable: controls.every(button => {
        const r = button.getBoundingClientRect()
        return r.width >= 43.9 && r.height >= 43.9 && r.left >= 0 && r.right <= innerWidth
      }),
      ready: launch.bottom <= innerHeight && launch.top >= 0,
    }
  })
  assert.ok(initial.usable && initial.ready)
  const home = page.locator('#localHomeSelect')
  const away = page.locator('#localAwaySelect')
  await page.locator('#localHomeNext').focus()
  await page.keyboard.press('Enter')
  const next = await home.inputValue()
  assert.ok(!initial.teams.includes(next))
  const excluded = await away.evaluate(list => Array.from(list.options)
    .filter(option => option.disabled).map(option => option.value))
  assert.deepEqual(excluded, [next])
  await page.locator('#localHomePrev').click()
  assert.deepEqual([await home.inputValue(), await away.inputValue()], initial.teams)
  const length = page.locator('#localDuration')
  assert.equal(await length.inputValue(), duration)
  await length.selectOption('regular')
  await page.locator('#startLocal').click()
  await page.locator('#kickoffCue').waitFor()
  assert.equal(await page.evaluate(() => match.halfSeconds), 120)
  async function check(team) {
    await page.waitForFunction(team => match.owner?.team === team && localTagRects.length > 0, team)
    const result = await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const clear = (a, b) => a.right <= b.left || a.left >= b.right || a.top >= b.bottom || a.bottom <= b.top
      const canvasBounds = canvas.getBoundingClientRect()
      const unit = W / canvasBounds.width
      const overlays = ['matchScoreboard', 'menuBtn', 'attackDirection'].map(id => {
        const box = document.getElementById(id).getBoundingClientRect()
        return {
          left: (box.left - canvasBounds.left) * unit, right: (box.right - canvasBounds.left) * unit,
          top: (box.top - canvasBounds.top) * unit, bottom: (box.bottom - canvasBounds.top) * unit,
        }
      })
      return {
        label: localShotPreview()?.controlLabel,
        panels: aimPanelRects.length,
        hasTag: localTagRects.length > 0,
        clear: localTagRects.every(rect => overlays.every(block => clear(rect, block))),
      }
    })
    assert.match(result.label, team ? /^P2 L · / : /^P1 G · /)
    assert.equal(result.panels, 0, 'local control must not display shot advice')
    assert.ok(result.hasTag && result.clear, 'a player badge covered the score or pause control')
  }
  await check(0)
  await page.keyboard.press('g')
  await page.waitForFunction(() => match.handOwner === 11)
  await check(1)
  await page.keyboard.press('k')
  await page.waitForFunction(() => match.passes[1] === 1 && match.owner?.team === 1 && !match.owner.keeper)
  await page.keyboard.press('Escape')
  await page.locator('#pause [data-go=menu]').click()
}

// Reach the result with a real kick and the ordinary pause menu. The report
// gets keyboard focus before the action row and is the only scrolling area.
async function checkPracticeReport(page) {
  await page.locator('[data-go=practice]').click()
  await page.locator('#kickoffCue').waitFor()
  await page.keyboard.press('e')
  await page.waitForFunction(() => match.passes[0] === 1 && match.report.completed[0] === 1)
  await page.keyboard.press('Escape')
  await page.locator('#finishPractice').click()
  const report = page.getByRole('region', { name: 'Match report', exact: true })
  const action = page.locator('#continueCup')
  await report.waitFor()
  await page.waitForFunction(() => document.activeElement.id === 'continueCup')
  await page.waitForFunction(() => document.getElementById('full').getAnimations().length === 0)
  assert.equal(await action.innerText(), 'BACK TO TEAMS')
  assert.equal(await page.locator('#resultGoals').innerText(), '0 – 0')
  assert.equal(await report.getByRole('row', { name: /Passes/ }).locator('td').first().innerText(), '1/1')
  assert.match(await report.innerText(), /No goals/)
  assert.equal(await page.locator('#game').evaluate(el => el.inert), true)
  const layout = await report.evaluate(el => {
    const { top, bottom } = el.getBoundingClientRect()
    const button = document.getElementById('continueCup')
    const b = button.getBoundingClientRect()
    const score = document.getElementById('resultGoals').getBoundingClientRect()
    return {
      visible: b.width >= 44 && b.height >= 44 && b.bottom <= innerHeight &&
        button.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)),
      separate: score.bottom <= top && top < bottom && bottom <= b.top,
      fits: el.scrollWidth <= el.clientWidth + 1,
    }
  })
  assert.deepEqual(layout, { visible: true, separate: true, fits: true })
  const jump = page.locator('#resultJump')
  if (await jump.isVisible()) {
    await jump.click()
    const visible = await report.evaluate(el => {
      const title = el.querySelector('h3').getBoundingClientRect()
      const box = el.getBoundingClientRect()
      return title.top >= box.top - 1 && title.bottom <= box.bottom + 1
    })
    assert.ok(visible, 'the goal jump must bring its heading into view')
  }
  await report.focus()
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'continueCup')
  await page.keyboard.press('Enter')
  await page.locator('#menu').waitFor()
  assert.equal(await page.evaluate(() => document.activeElement.dataset.go), 'practice')
}

async function checkFinishing(page) {
  await page.locator('[data-go=drill]').click()
  await checkDrillMenu(page, 'Skill drills')
  await page.keyboard.press('Enter')
  await page.locator('#drillCue').waitFor()
  assert.ok(!await page.locator('#matchScoreboard').isVisible())
  const paints = await page.evaluate(() => new Promise(resolve => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve(window.pitchPaints)))
  }))
  await page.waitForTimeout(220)
  assert.equal(await page.evaluate(() => window.pitchPaints), paints, 'the first target repainted at rest')
  await page.keyboard.down('ArrowRight')
  await page.waitForFunction(count => window.pitchPaints > count, paints)
  await page.keyboard.press('Space')
  await page.keyboard.up('ArrowRight')
  await page.waitForFunction(() => match.attempts?.length === 1)
  assert.equal(await page.evaluate(() => match.attempts[0].points), 100)
  await page.waitForFunction(() => match.stage === 'aim' && match.index === 1)
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('#pauseHeading').innerText(), 'Drill paused')
  await page.locator('#restartMatch').click()
  await page.waitForFunction(() => match.index === 0 && match.points === 0 && view === 'match')
  await page.locator('#switchDrill').click()
  await page.waitForFunction(() => match.rondo && match.stage === 'ready' && camera.ready)
  const stationary = await page.evaluate(() => window.pitchPaints)
  await page.waitForTimeout(180)
  assert.equal(await page.evaluate(() => window.pitchPaints), stationary, 'waiting for a first pass should sleep')
  await page.keyboard.press('2')
  await page.waitForFunction(() => match.completed === 1)
  assert.equal(await page.locator('#drillPoints').innerText(), '3 pts')
  assert.equal(await page.locator('#switchDrill').isVisible(), false)
  await page.locator('#loftToggle').click()
  const opposite = await page.evaluate(() => {
    const p = match.runners[3]
    const pos = camera.project(p.x, p.y, 10)
    const rect = canvas.getBoundingClientRect()
    return { x: rect.left + pos.x * rect.width / W, y: rect.top + pos.y * rect.height / H }
  })
  await page.mouse.click(opposite.x, opposite.y)
  await page.waitForFunction(() => match.attempts.length === 2)
  assert.deepEqual(await page.evaluate(() => {
    const pass = match.attempts[1]
    return [pass.from, pass.to, pass.loft]
  }), [1, 3, true])
  assert.equal(await page.locator('#loftToggle').getAttribute('aria-pressed'), 'false')
  await page.keyboard.press('Escape')
  await page.locator('#restartMatch').click()
  await page.waitForFunction(() => match.rondo && match.points === 0 && match.stage === 'ready')
  await page.locator('#switchDrill').click()
  await page.waitForFunction(() => match.index === 0 && match.stage === 'aim')
  await page.locator('#switchCorner').click()
  await page.waitForFunction(() =>
    match.cornerDrill && match.available && !frameQueued && cornerMarkers().length === 3)
  assert.ok(!await page.locator('#cornerShort').isVisible())
  assert.ok(!await page.locator('#matchScoreboard').isVisible())
  const waiting = await page.evaluate(() => window.pitchPaints)
  await page.waitForTimeout(180)
  assert.equal(await page.evaluate(() => window.pitchPaints), waiting, 'an untouched corner should sleep')
  await checkCornerShape(page)
  assert.equal(await page.locator('#cornerCall').innerText(), 'Aim near post')
  await page.locator('#headerPick').selectOption('near')
  await page.keyboard.press('1')
  await page.waitForFunction(() => match.impact?.goal)
  assert.equal(await page.locator('#cornerPoints').innerText(), '100 pts')
  await page.waitForFunction(() => match.available && match.index === 1)
  assert.equal(await page.locator('#headerPick').inputValue(), 'auto')
  await checkCornerShape(page)
  assert.equal(await page.locator('#cornerCall').innerText(), 'Lay off')
  await page.locator('#headerPick').selectOption('pass')
  await page.locator('#cornerCentre').click()
  await page.waitForFunction(() => match.impact?.assist)
  assert.equal(await page.locator('#cornerPoints').innerText(), '200 pts')
  await page.keyboard.press('Escape')
  await page.locator('#restartMatch').click()
  await page.waitForFunction(() => match.cornerDrill && match.index === 0 && match.points === 0 && match.available)
  await page.keyboard.press('Escape')
  await page.locator('#pause [data-go=menu]').click()
  assert.equal(await page.evaluate(() => document.activeElement.dataset.go), 'drill')
  await page.keyboard.press('Enter')
  await page.keyboard.press('End')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => match?.cornerDrill && match.available)
  assert.equal(await page.evaluate(() => match.points), 0)
  await page.keyboard.press('Escape')
  await page.locator('#pause [data-go=menu]').click()
  await page.keyboard.press('Enter')
  await page.keyboard.press('End')
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => match?.freeKickDrill && match.elapsed > .3 && camera.ready)
  assert.equal(await page.locator('#cornerCall').innerText(), 'Beat the wall')
  await page.keyboard.down('c')
  await page.waitForFunction(() => placingShot())
  await page.keyboard.up('c')
  await page.waitForFunction(() => match.attempts.length === 1)
  await page.waitForFunction(() => match.index === 1 && match.style === 'wide')
  assert.equal(await page.locator('#cornerCall').innerText(), 'Find a header')
  await page.keyboard.press('Escape')
  assert.ok(!await page.locator('#finishPractice').isVisible())
  await page.locator('#restartMatch').click()
  await page.waitForFunction(() => match.freeKickDrill && match.index === 0 && match.points === 0)
  await page.keyboard.press('Escape')
  await page.locator('#pause [data-go=menu]').click()
  assert.equal(await page.evaluate(() => document.activeElement.dataset.go), 'drill')
}

// Measure DOM and canvas in CSS pixels. All aiming and keeping actions use
// ordinary input, including the change of role after the first attempt.
async function checkShootout(page) {
  await page.locator('[data-go=shootout]').click()
  const panel = page.locator('#shootoutInfo')
  async function layout() {
    await panel.waitFor()
    assert.equal(await panel.locator('.kick-dot').count(), 10)
    const data = await page.evaluate(() => {
      const { goal, taker, keeper } = match.penalties
      const info = document.getElementById('shootoutInfo').getBoundingClientRect()
      const rect = canvas.getBoundingClientRect()
      const project = (x, y, z = 0) => {
        const q = camera.project(x, y, z)
        return [rect.left + q.x * rect.width / W, rect.top + q.y * rect.width / W]
      }
      const corners = []
      for (const x of [goal, goal + Math.sign(goal - 550) * 32]) {
        for (const y of [FIELD.cy - FIELD.goalHalf, FIELD.cy + FIELD.goalHalf]) {
          for (const z of [0, 44]) corners.push(project(x, y, z))
        }
      }
      const players = [taker, keeper].map(id => match.players[id])
      const bodies = players.map(q => [project(q.x, q.y), project(q.x, q.y, 34)])
      const clear = [corners, ...bodies].every(points => {
        const xs = points.map(p => p[0]), ys = points.map(p => p[1])
        return Math.min(...xs) > info.right + 5 || Math.max(...xs) < info.left - 5 ||
          Math.min(...ys) > info.bottom + 5 || Math.max(...ys) < info.top - 5
      })
      const visible = corners.every(([x, y]) => x > 5 && y > 5 && x < innerWidth - 5 && y < innerHeight - 5)
      return { clear, visible, from: bodies[0][0], to: project(goal, FIELD.cy - 40, RULES.radius + RULES.heightScale * 43) }
    })
    assert.ok(data.clear && data.visible, 'the ledger must leave the taker, keeper and full net visible')
    return data
  }
  const { from, to } = await layout()
  await page.mouse.move(...from)
  await page.mouse.down()
  await page.mouse.move(...to, { steps: 3 })
  await page.waitForFunction(() => drag?.armed)
  const aim = () => page.evaluate(() => {
    const action = pointerAim(drag)
    return { height: action.target.goalZ, guide: Boolean(goalAimGuide(match.owner, action)) }
  })
  await checkWhiteLine(page, 'goal')
  const shot = await aim()
  assert.ok(Math.abs(shot.height - 43) < 4, 'a high drag should aim near the crossbar')
  assert.equal(shot.guide, false, 'do not duplicate the visible goal')
  await page.waitForTimeout(200)
  assert.deepEqual(await aim(), shot, 'placement moved under a held pointer')
  await page.mouse.up()
  await page.locator('#nextPenalty').click()
  await layout()
  assert.match(await panel.innerText(), /YOUR KEEPER/)
}

// Chromium exposes independent contacts, so we can test the primary drag and
// a second thumb together. Read projected feet to steer normal input. Do not
// move the actors or set the score, clock, ownership or pending kick.
async function checkTwoFingerPass(browser, url, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
  const issues = []
  page.on('pageerror', error => issues.push(error.message))
  page.on('console', event => {
    if (['warning', 'error'].includes(event.type())) issues.push(event.text())
  })
  page.setDefaultTimeout(8000)
  try {
    const session = await page.context().newCDPSession(page)
    const touch = (type, ...touchPoints) => session.send('Input.dispatchTouchEvent', { type, touchPoints })
    const hold = async player => {
      const [from, to] = await page.evaluate(id => {
        const rect = canvas.getBoundingClientRect()
        return [match.owner, match.players[id]].map(p => {
          const q = camera.project(p.x, p.y)
          return { id: 1, x: Math.round(q.x * rect.width / W + rect.left), y: Math.round(q.y * rect.height / H + rect.top) }
        })
      }, player)
      await touch('touchStart', from)
      await touch('touchMove', to)
      return to
    }
    await page.goto(url)
    await page.locator('[data-go=practice]').tap()
    await page.waitForFunction(() => view === 'match' && match?.setPiece === 'Kick-off')
    await hold(6)
    await checkWhiteLine(page, 'pass')
    await touch('touchEnd')
    await page.waitForFunction(() => match.owner?.id === 6 && match.passes[0] === 1)
    const loft = page.locator('#loftToggle')
    const rect = await loft.boundingBox()
    const to = await hold(9)
    await touch('touchStart', to, { id: 2, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 })
    await page.waitForFunction(() => document.getElementById('loftToggle').getAttribute('aria-pressed') === 'true')
    assert.ok(await page.evaluate(() => drag && canvas.hasPointerCapture(drag.id)))
    await touch('touchEnd')
    // The receiver can head the ball on before a second browser command.
    // Sample the first airborne pass and its controls in the same frame.
    const sample = await page.waitForFunction(() => {
      if (match.passes[0] !== 2 || match.ball.z <= 5) return false
      const buttons = Array.from(document.querySelectorAll('#headerActions button'))
      return {
        receiver: match.flight?.receiverId,
        buttons: buttons.map(el => el.textContent),
        reachable: buttons.every(el => {
          const r = el.getBoundingClientRect()
          return r.width >= 44 && r.height >= 44 &&
            document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === el
        }),
      }
    })
    const delivery = await sample.jsonValue()
    await sample.dispose()
    assert.equal(delivery.receiver, 9)
    assert.deepEqual(delivery.buttons, height > width
      ? ['Left', 'Centre', 'Right', 'Lay off']
      : ['Up', 'Centre', 'Down', 'Lay off'])
    assert.ok(delivery.reachable, 'all four header choices should be available during a high pass')
    assert.equal(await loft.getAttribute('aria-pressed'), 'false')
    await page.waitForFunction(() => !match.headingSource())
    assert.ok(!await page.locator('#headerActions').isVisible())
    assert.deepEqual(issues, [])
  } finally {
    await page.close()
  }
}

// Start at the same boundary as returning from another visit. The engine
// suite separately earns this slot with goals and a completed shootout.
async function checkSavedCup(browser, url) {
  // Start with a returning player's saved results on the first visit.
  const key = 'cs-club-arcade:soccer-skills:cup:v1'
  const book = JSON.stringify({ ARG: [
    { awayCode: 'COL', score: [2, 2], penalties: [5, 4] },
    { awayCode: 'EGY', score: [3, 2], penalties: null },
  ] })
  const page = await browser.newPage({
    storageState: {
      cookies: [],
      origins: [{ origin: new URL(url).origin, localStorage: [{ name: key, value: book }] }],
    },
    viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce',
  })
  const issues = []
  page.on('pageerror', error => issues.push(error.message))
  page.on('console', event => {
    if (['error', 'warning'].includes(event.type())) issues.push(event.text())
  })
  page.setDefaultTimeout(12000)
  const focus = () => page.evaluate(() => document.activeElement.id || document.activeElement.dataset.go)
  try {
    await page.goto(url)
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.locator('#teamName').textContent(), 'Argentina')
    await page.locator('#chooseCountry').tap()
    await page.getByRole('button', { name: 'Choose Argentina, saved Cup' }).tap()
    await page.locator('#countryChooser').waitFor({ state: 'hidden' })
    const cup = page.locator('[data-go=cup]')
    assert.equal(await cup.textContent(), 'Resume Cup')
    // A touchscreen tap can return before the browser dispatches the click.
    // Wait for the destination, then check which control actually received focus.
    await cup.tap()
    await page.locator('#homeCup').waitFor()
    assert.equal(await focus(), 'resumeCup')
    assert.equal(await page.locator('#savedStage').innerText(), 'FINAL')
    assert.match(await page.locator('#savedResults').innerText(), /ARG 2–2 COL · Pens 5–4\s+ARG 3–2 EGY/)
    await page.keyboard.press('Tab')
    assert.equal(await focus(), 'newCup')
    await page.keyboard.press('Tab')
    assert.equal(await focus(), 'closeHomeDialog')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focus(), 'newCup')
    await page.keyboard.press('Escape')
    assert.equal(await focus(), 'cup')
    await page.keyboard.press('Enter')
    for (const [width, height] of [[390, 844], [320, 240], [333, 505], [844, 390], [1280, 720]]) {
      await page.setViewportSize({ width, height })
      await page.waitForFunction(([w, h]) => innerWidth === w && innerHeight === h, [width, height])
      assert.ok(await page.locator('#homeCup button').evaluateAll(buttons => buttons.length === 2 && buttons.every(b => {
        const r = b.getBoundingClientRect()
        return r.width >= 43.9 && r.height >= 43.9 && r.x >= 0 && r.right <= innerWidth
          && r.y >= 0 && r.bottom <= innerHeight && b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2))
      })), 'reachable saved Cup choices at ' + width + '×' + height)
    }
    await page.keyboard.press('Enter')
    await page.locator('#trophy').waitFor()
    assert.equal(await page.locator('#roundName').innerText(), 'FINAL')
    assert.match(await page.locator('#cupBracket').innerText(), /Pens 5–4/i)
    await page.locator('[data-go=team]').click()
    await cup.tap()
    await page.locator('#newCup').tap()
    await page.locator('#trophy').waitFor()
    assert.equal(await page.locator('#roundName').innerText(), 'QUARTERFINAL')
    assert.equal(await page.locator('#cupBracket .slot-score').count(), 0)
    assert.equal(await page.evaluate(name => localStorage.getItem(name), key), book)

    // Earned medals add check marks and three-digit scores. Check the
    // actual labels as well as the tap points on the narrowest rows.
    await page.evaluate(() => {
      for (const name of ['finishing', 'rondo', 'corners', 'free-kicks'])
        localStorage.setItem('cs-club-arcade:soccer-skills:' + name + ':v1', '600')
    })
    await page.reload()
    await page.evaluate(() => document.fonts.ready)
    for (const [width, height] of [[256, 320], [256, 371], [320, 240], [390, 844]]) {
      await page.setViewportSize({ width, height })
      await page.locator('#openRecords').tap()
      await page.locator('#homeRecords').waitFor()
      await checkDrillMenu(page, 'Personal bests')
      assert.ok(await page.locator('#homeRecords .earned b').evaluateAll(labels =>
        labels.length === 12 && labels.every(label => {
          const box = label.getBoundingClientRect()
          const row = label.closest('button').getBoundingClientRect()
          return box.right <= row.right && box.bottom <= row.bottom
        })), 'earned medals fit at ' + width + '×' + height)
      await page.keyboard.press('Escape')
    }
    // A title with another country has a separate place in Personal
    // bests. It must not cover a drill or replace the active Cup.
    const titleKey = 'cs-club-arcade:soccer-skills:titles:v1'
    const record = JSON.stringify({ UZB: { level: 'expert', games: [
      { awayCode: 'NOR', score: [2, 1], penalties: null },
      { awayCode: 'SWE', score: [4, 3], penalties: null },
      { awayCode: 'MAR', score: [1, 1], penalties: [3, 0] },
    ] } })
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [titleKey, record])
    for (const [width, height] of [[320, 240], [390, 844]]) {
      await page.setViewportSize({ width, height })
      await page.locator('#openRecords').tap()
      await page.locator('#homeRecords').waitFor()
      assert.equal(await focus(), 'tryFinishing')
      await page.getByRole('button', { name: /Cup wins/ }).tap()
      await page.locator('#homeTitles').waitFor()
      assert.equal(await focus(), 'homeTitles')
      assert.equal(await page.locator('#titleCount').innerText(), '1 / 32')
      assert.match(await page.locator('#titleList').innerText(), /Expert final[\s\S]+UZB 1–1 MAR\s+Pens 3–0/)
      await page.keyboard.press('Tab')
      assert.equal(await focus(), 'switchRecords')
      await page.keyboard.press('Enter')
      assert.equal(await focus(), 'tryFinishing')
      await page.keyboard.press('Escape')
      assert.equal(await focus(), 'openRecords')
    }
    assert.equal(await page.evaluate(name => localStorage.getItem(name), titleKey), record)
    assert.equal(await page.evaluate(name => localStorage.getItem(name), key), book)
    assert.deepEqual(issues, [])
  } finally {
    await page.close()
  }
}

const server = await createServer({
  configFile: false,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 0, hmr: false, open: false },
  optimizeDeps: { noDiscovery: true },
})
try {
  await server.listen()
  const url = new URL('/soccer-skills/index.html', server.resolvedUrls.local[0]).href
  for (const name of selected) {
    const executablePath = process.env['SOCCER_' + name.toUpperCase() + '_PATH']
    const browser = await engines[name].launch({ headless: true, executablePath })
    try {
      await checkSavedCup(browser, url)
      console.log(name, 'saved Cup passed')
      for (let i = 1; i < repeat; i++) {
        await checkCup(browser, url, 844, 390, false, false)
      }
      for (const [width, height, reduced] of [[844, 390, false], [1280, 720, false], [390, 844, true], [333, 505, false]]) {
        await checkCup(browser, url, width, height, reduced, true)
        console.log(name, browser.version(), width + '×' + height, reduced ? 'reduced' : 'normal', 'passed')
      }
      if (name === 'chromium') {
        for (const [width, height] of [[333, 505], [844, 390]]) {
          await checkTwoFingerPass(browser, url, width, height)
          console.log(name, width + '×' + height, 'two-finger pass passed')
        }
      }
      console.log(name, repeat, 'landscape Cup ' + (repeat === 1 ? 'entry' : 'entries') + ' passed')
    } finally {
      await browser.close()
    }
  }
} finally {
  await server.close()
}
