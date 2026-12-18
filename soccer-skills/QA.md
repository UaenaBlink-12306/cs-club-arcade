# Soccer Skills verification

[Play in the club arcade](https://cs-club-arcade.vercel.app/soccer-skills/index.html)

## White aiming line, drag elevation and 2026 tournament · 2026-12-18

### Checks for this version

Run the following from the repository root. The two source copies and the built game should be byte-identical.

```sh
npm test
npm run lint
npm run build
git diff --check
cmp public/soccer-skills/index.html soccer-skills/index.html
cmp public/soccer-skills/index.html dist/soccer-skills/index.html
```

The game tests load the script in the shipped HTML. In particular, the input tests drive its canvas event handlers through the wind-up and actual ball contact. Tournament tests cover each route to the final and third-place play-off, the 90, 105 and 120 minute boundaries, shootouts, conduct, head-to-head ties and restoration of a saved run. They compare the Round of 32 with an independent digest of [FIFA’s 495 Annexe C rows](https://digitalhub.fifa.com/m/636f5c9c6f29771f/original/FWC2026_regulations_EN.pdf).

### Repeatable play checks

1. Open Soccer Skills from the arcade. Open **Choose country**, scroll to the bottom and choose a team. Its flag should appear beside its name and on the match scoreboard.
2. At kick-off in practice, drag to a midfielder’s boots. Slide up to the head and back down without releasing. Only one straight white line should appear. Its tip should follow the gesture without a target ring, name, angle or predicted path. Release at the boots to play low. Repeat at head height and watch the ball rise away from its shadow. The line should disappear as soon as the drag ends.
3. Start one drag on the player’s shirt and another on open grass. Check that the line follows the pointer in the first case and the same displacement from the player in the second. Try a short pass, a high pass over a defender and a shot toward each corner. Cancellation, pause, a handoff and release should all clear the line.
4. Start a fresh Cup and play three fixtures. After each matchday the number of results across the draw should be 24, 48 and 72. Reload after a match and select **Resume Cup**. The opponent, scores and bracket should be unchanged. Check the top eight under **Best thirds** against the 32 highlighted qualifiers under **All groups**.
5. Check a group draw, a knockout tie, a semifinal loss and elimination. A group draw awards one point, a knockout tie allows extra time, and a semifinal loss leads to the third-place play-off. Eliminated teams can still view all 104 results.

### Checking short passes and live movement

- At kick-off, alternate between starting on the ball and on the taker’s shoulder. Both starts should let you point directly at the same midfielder. A tap or small wobble on the shirt should leave the ball stationary.
- In landscape, stop the line partway toward the supporting midfielder. Lift the tip through the angle to their upper body, move sideways a couple of pixels, then lower it again. The same player should receive the pass at either height. A separate diagonal flick directly toward the deeper defender should reach that defender.
- Start on open grass near the goal and drag across the net while the white tip points into open grass. The kick should follow the tip. Aim the tip at the bottom and top of the net on the next two attempts for a low and a high shot.
- On a phone in portrait, point straight down onto a receiver. Check the boots, shirt, head and just above the head. Raising the line across the player should never cut a lob back to a ground ball. Aiming back at the boots should take out the lift.
- The automated checks also cover a moving receiver between simulation steps, renewed possession, dribbling during a camera pan, and the actual vertical speed at ball contact. Browser checks used real pointer events in headless Chromium, Firefox and WebKit on Linux. Touch input was emulated.

### Earlier checks from 2026-12-14

- The canvas checks compare a stationary kick-off with a held drag at several heights. One white stroke is the only additional drawing. Shots, passes, shootouts, wind-up and ball flight are checked for extra guides and captions.
- Side-by-side checks against `99765cf` compared 22,047 drag inputs across nine screen sizes and both halves. The target, power and launch velocity matched the previous version for all 9,659 ground kicks and 12,388 lifted kicks.
- With the frame clock paused at kick-off, Chromium, Firefox and WebKit reproduced ground passes, chips and lobs using the same line. Pixel comparisons with idle play found no changes outside the line.
- Compared with commit `6d922d8`, the pitch width across the horizontal centre of the kick-off view increased by 54% at 1280×720, 48% at 2180×1312 and 41% at 390×844. The count of fully visible players at 1280×720 rose from five to twelve.
- Chromium, Firefox and WebKit on Linux opened the game from the arcade, displayed all 53 SVG flags, and completed a drag-only lofted pass. The flag check sampled rendered pixels for every country. Physical Windows hardware was unavailable.
- Chromium touch emulation covered reversing the height during one drag, cancelling, then releasing at five sizes from 333×505 to 1280×720. Both low and high releases sent one pass. Cancellation left the ball with the original player.
- Screen-space aiming checks covered both halves, 216 short-line cases, 24,840 goal targets while approaching the net and 12,480 ball flights. Static placement checks included the 2180×1312 capture size. A separate free-kick fixture varied the height of the same shot against a four-player wall. Contacts, saves and high misses were observed.
- In both halves, a browser-driven free kick at the same corner was blocked at 0°, cleared the wall and scored at 19°, then went over the bar at 24°. These angles describe one fixed position. The result depends on range and power. Chromium at 1280×720, Firefox at 844×390 and WebKit at 390×844 all reproduced those outcomes.
- A 40,000-tournament simulation covered every combination of eight qualifying third-place groups. Separate browser runs used prescribed scores to exercise the winner, group elimination and bronze screens, including extra time, reload and a fresh draw.
- At 1366×768 and 2180×1312, raising a long pass to head height and releasing once resulted in one completed pass and zero shots. This includes the receiver cushioning the ball with a header.
- A Chromium run played all eight matches as Argentina with an accelerated clock. A driver read player and goal positions to aim and used only drag and release during play. The game determined the scores. Reloading after the group stage and quarterfinal preserved all 72 and 100 results respectively. The final against France ended on the trophy screen with all 104 results recorded and the completed save cleared. Automated aiming verifies progression but cannot measure human difficulty.

### Prior versions

The dated observations below use the builds and camera framing available on those dates. Their absolute mouse coordinates and older knockout-only Cup progression are historical.


## Ball physics and movement · 2026-12-13

The soccer tests exercise the embedded game code and its event handlers. They include first touches, foot placement, support-leg and arm lengths, kick timing, moving blocks, keeper catches and parries, frame ricochets, whole-ball crossings and replay interpolation. They also check goal framing, restart guidance, overlap between the aim labels and the goal, audio timing and the mute setting.

### Browser playthroughs

Headless Chromium 156.0.8078.79 loaded the built arcade. Following the Soccer Skills link opened the team screen. Keyboard checks covered starting Practice, passing, running, shooting and pausing. Separate runs checked the roster, local two-player match, Cup entry, shootout shooting and goalkeeper turns, and return to the arcade. The layout checks used 1366×768, 844×390, 667×375, 568×320, 390×844, 333×505 and 320×568 CSS pixels.

For a scoring check, start Practice with Uzbekistan. Pass back to number 7, take a diagonal run and release into the far upper corner. Watch for a 1–0 score, a net response, replay and the opponent's restart. Pause, change sound, resume and reload the menu to check persistence. All five recorded runs scored and restarted at 1–0. They used a controlled browser clock, mouse input in Chromium, Firefox 153.0 and WebKit 26.5 at 1366×768 and Chromium touch emulation at 390×844 and 333×505. The script used ordinary game inputs and left positions, possession, scores and match time under game control. No page errors or console warnings appeared in the scoring runs.

**Touch cancellation and rotation.** In Chromium touch emulation, cancel a held kick-off drag at 390×844. Then hold another drag, switch to 844×390 and release. Both gestures left the ball on the spot. A fresh pass back in portrait reached number 7. Canceling a run, pausing, changing orientation again and resuming kept the pass count at one and the shot count at zero.

**Quick keeper distribution.** In a local two-player match at 1024×640, press G at the first kick-off. On the frame when the second player's keeper catches the shot, press K, repeat K and press L. Pause after 64 ms, wait 350 ms and resume. The ball stayed at the catch point on the input frame. The pause froze the queue and the single pass left the keeper 240 ms of match time after the catch. The Chromium check read the hand owner each frame near the save and compared the rendered ball coordinates before and after the key press.

**Defending a counterattack.** A separate 1180×757 Chromium run used the fixed keyboard inputs from the marking regression test. In Practice, tap E, hold A from 0.784 to 4.984 seconds and hold W during the final second of that run. Tap E again at 9.234 and 12.984 seconds. The opponent won the ball on the wing and intercepted the next pass. Both times, a home outfielder recovered and became the active player before the next E press. The game was still live at 16 seconds with three home passes, no fouls and a 0–0 score. A controlled browser clock set the timings. Read-only samples checked active players, possession and match statistics.

**In-match penalty.** An engine simulation helped find a fixed keyboard sequence. A separate Chromium run at 1024×640 used local two-player mode with Uzbekistan and Croatia. At kick-off, press F and hold A for 6.6 seconds. Release A and hold Left for 400 ms. After two tackles, a challenge from behind inside the area awarded Uzbekistan a penalty and gave the second player control of Croatia's keeper. Release Left and let the spot kick set up for two seconds. Hold W and Down for 200 ms, press G, release W and release Down 225 ms later. The shot scored once and Croatia took the next kick-off at 1–0.

Two more runs used the same shot with a different keeper movement. Holding Up until 225 ms after G took the keeper past the ball and the shot went in. Releasing Up 60 ms after G put the keeper in position to catch it. The score stayed 0–0, and a single K pass was intercepted in open play. The browser clock controlled input timing. Read-only checks sampled the active players, tackles, foul decision, restart, possession, shots, saves and score.

**Cup through penalties.** Two automated Chromium runs at 1024×640 started with Uzbekistan against Norway. Both used keyboard and mouse events with a controlled browser clock. Every 100 ms of browser time, the script read the score, possession, clock and projected positions to choose inputs. It never set a player position, score, possession or match time. In both runs a stationary receiver lost the opening pass to a real tackle three seconds after kick-off.

- The first run aimed precisely into the far upper corner on each approach. It reached full time, a win and the semifinal bracket. That level of precision can score consistently and does not represent typical human accuracy.
- The second run used low keyboard shots when ahead and tried to keep possession when level late in the match. The teams drew 3–3 with 12 saves in regulation. In the shootout the script alternated upward and downward aim on home kicks. Norway won 4–3 after nine attempts. The result kept the two scores separate and returned to the Cup bracket.

**Uninterrupted possession change.** A fixed mouse sequence reproduced a tackle and recovery through normal play in Chromium at 1366×768. Use Practice with Uzbekistan and the default opponent. Times below are simulated browser milliseconds.

1. At kick-off, press at (683, 407), move to (1237, 365), wait 100 ms and release. Wait 650 ms.
2. Press at (683, 403), move to (483, 348) and hold. At 3900 ms the original receiver was running. At 4730 ms an opponent had tackled the receiver. At 6910 ms another home player had recovered the ball. Pointer capture survived the handoffs.
3. Releasing at the same point gave no kick. Repeating the sequence with a final move to (635, 468) before release queued exactly one pass, which an opponent intercepted.

An event harness helped find the gesture. The browser runs used separate mouse down, move and up events. Read-only samples checked possession, pointer capture, tackle count and kick counters. Neither run adjusted game state or changed the input based on those samples.

**Woodwork and parries.** Repeat step 1 above at 1366×768, then press at (683, 403) and move to (486, 376). Each row starts a new match. The release coordinates use CSS pixels from the top left of the game.

| Time held | Release at | Observed result |
| --- | --- | --- |
| 4250 ms | (332, 709) | The ball hit the post at 0–0, then crossed for 1–0. The score persisted through replay. |
| 4250 ms | (328, 521) | A high shot went in off the crossbar. Replay ended with a 1–0 restart. |
| 3033 ms | (60, 613) | The keeper parried behind the goal and the attacking side got a corner at 0–0. |

The first two mouse runs used the projected goal to choose the release point. A simulation of alternative shots in copies of the current position identified the parry. A second browser run used only the fixed coordinates and timing above. After the corner announcement and automatic setup, dragging from (490, 653) to (712, 31) and releasing after 90 ms delivered a lofted cross. Read-only samples verified one opposition save, the home restart and the ball in open flight.

A second Chromium run of the shot off the post logged Web Audio source starts while leaving playback enabled. It recorded two kicks (the opening pass and shot), one post impact, one net sound and one crowd response. The net sound was scheduled 175 ms after the goal decision. No additional sources started during replay. These observations cover audio scheduling and sample data, leaving speaker output untested.

### Additional simulation checks

- A seeded stress run compared shot predictions with loose-ball simulation using 60,000 placements at 30, 60, 120 and 240 steps per second. The range included both goals, both posts, the bar and its joins. Players were disabled to isolate unopposed trajectories. All 240,000 comparisons agreed on scoring and frame contact. At 60 Hz, 25,754 shots contacted the frame and 5,310 of those scored. The sample deliberately favoured edge cases. It cannot estimate a player's scoring rate.
- A separate scripted replay sweep checked 47,208 projected frames across 14 viewport shapes, both goals, both wings and three frame rates. The ball and sampled goal-frame corners stayed inside the tested screen bounds.
- In 396 isolated keeper scenarios at 60 Hz, the sweep measured the head, pelvis, hands and ankles at each step. A catch kept the ball within 0.04 pitch units of the midpoint of the gloves. Peak joint movement between frames stayed below 6.3 pitch units across the sampled approaches, catches, parries and misses.
- An isolated steering sweep covered 9,408 combinations of field position, bearing and range. A further 20,000 seeded approaches varied the angles and step rates near the boundaries. Defenders reached the tackle window in both sweeps. The regression tests also exercise live possession and first-touch protection.
- The most sensitive cases have focused regression tests in `tests/soccer-skills.test.mjs`, including a ball curling out and back inside in a single step and a slow bar-to-post rebound.

### Limits

The match uses a 60 Hz simulation. Alternate step rates test the physics functions. Headless rendering and emulated touch leave physical touchscreen feel, real-device frame pacing and speaker quality for hardware checks.

## Earlier desktop observations · 2026-11-16

The following observations apply to [cb0fd47](https://github.com/UaenaBlink-12306/cs-club-arcade/commit/cb0fd47c59e1924ba615f6ab8b8c6ca87778fee5).

The reviewer used a desktop browser, including repeated tests at an actual **333×505 CSS viewport** (500×757 content at 150% browser zoom). This is a real narrow layout viewport, not mobile-device or touch emulation.

Observed through normal UI and gameplay:

- Solo/local play, keyboard actions, atomic pointer drags, passes and shots.
- Replay Skip and automatic replay exit focus; pause, resume, restart and quit.
- Halftime/full-time layouts with long country names.
- Shootout Practice shooting, goalkeeper controls, results and reset.
- Complete natural Cup victories, quarterfinal → semifinal → final transitions, and Play Another Cup reset.
- Naturally occurring direct free kicks; goal kicks in earlier local play.
- A natural opponent throw-in announcement that was readable after cb0fd47, followed by automatic AI continuation.

These observations cover the sampled runs, not every team, viewport, restart owner or outcome.

## Remaining gaps and next evidence

| Gap | Existing evidence | Next acceptable evidence |
| --- | --- | --- |
| Physical mobile/touch | Narrow desktop layouts, Chromium touch emulation and synthetic pointer tests. | Test on physical touch hardware, including cancellation, recovery and responsive layouts. Desktop zoom is not physical-touch evidence. |
| Live reference gameplay/fidelity | Poki Soccer Skills 2 World Cup and the authorized Champions League fallback both showed black game surfaces in the reviewer's native browser, including after one World Cup reload. No reference gameplay was observed. Official descriptions describe drag to move, release to kick, and drag intensity affecting speed/power. | Obtain a working reference session or review the user's recording with explicit evidence limits. Do not claim live-observed reference behavior or verified fidelity from descriptions or black surfaces. |

## Reporting discipline

Label evidence as native browser, physical device, event harness, or synthetic fixture. State when an input policy reads state or reacts frame by frame. Unit/geometry assertions do not prove native text layout, animation quality or device behavior. Preserve these gaps until the specified evidence is obtained; do not add speculative gameplay changes merely to close a QA checklist.
