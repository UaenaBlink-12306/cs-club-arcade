# Football QA coverage and remaining gaps

## Aiming and flight · 22 December 2026

[Current controls and flight rules](RULES.md#open-play-and-controls--22-december-2026) describe how to vary power and height. The [refinement report](REFINEMENT_REPORT.md) and [development log](../DEVELOPMENT_LOG.md) describe earlier releases. Older test records below refer to the previous targeting system.

Run the following from the repository root with the project dependencies installed.

| Command | What it checks |
| --- | --- |
| `npm run lint` | Repository lint rules |
| `npm run build` | Type checking, production build and asset copy |
| `npm test` | Engine, UI and arcade tests, including the served and standalone game copies |
| `npm run test:soccer-browser` | Live game on a temporary local Vite port using Playwright Chromium |
| `SOCCER_BROWSERS=chromium,firefox,webkit npm run test:soccer-browser` | Full browser coverage with all three engines installed |

The browser command also accepts `SOCCER_CHROMIUM_PATH`, `SOCCER_FIREFOX_PATH` and `SOCCER_WEBKIT_PATH` for installed compatible executables. It uses fresh contexts. The automated touch checks are emulated. For a physical phone, try a whole match with a rotation, drag, cancelled tap and two-finger loft.

In Cup and Practice, hold a drag from the carrier to a teammate, open grass and the net. Check for a single straight white stroke with rounded ends. Its tip should stay under the pointer even as the receiver moves. Check for unwanted labels, receiver arrows, power bars, forecast paths and extra goal frames. On cancellation, turnover, release and rotation the old line must disappear. To save the browser test’s pass and shot screenshots, set `SOCCER_AIM_SCREENSHOTS` to a directory.

Compare strokes of the same length at shallow and steep angles. On a shirt, compare boots, waist and head. In a side view, move the end of a short stroke above the line toward the middle of the net. Watch the flight from the side and in portrait. Repeat soft and hard kicks and compare their spread across attempts. Check that a placed shot dips to the chosen height. A render or a pause must leave the launch unchanged.

Check the opening pass in both orientations. Watch the space between the ball and its shadow grow, then shrink. The receiver should take a thigh touch and be able to pass again immediately. Compare a driven pass with Loft over the same marker. Repeat with both local players, both halves, Rondo, a short corner, a free kick, a goal kick and a pass into space. A ball still rising through a player's torso should be stopped. A player a stride to one side should miss it.

Try a close block with a defender facing away from an incoming shot. Repeat with a pass through the same gap and a short pass to a teammate. The ball should meet the defender above the grass, stay visible as it comes down and move round the foot on a turn. Pass again immediately, then repeat after a short dribble. Check a replay of a goal on the break for a continuous path from boot to block to the next kick. A free kick that hits the jumping wall should still rebound.

For a quick shot, compare Space, G and L, a computer strike and a penalty. Include a strike at the foot of a post, a chip and a placed finish. Check whether the ball visibly rises above the shadow. Compare the selected point with the whole-ball crossing using complete frame steps through the wind-up. Stopping the clock exactly at boot contact removes part of the first frame of real flight. Verify the shot can be caught, blocked and parried and that subsequent passes and headers follow their own trajectories.

In open space near goal, aim at the grass with a drag. Repeat with C and the direction away from goal. Look for separation from the shadow and a dip back down at the line. Move the target up a little at a time. The flight should rise smoothly without an early bounce. Compare 30, 60 and 120 Hz, then try aiming high a stride out. The forecast should show the limited height the ball can actually reach. Check a defender can stop a low finish and a keeper can catch it and distribute normally.

On a slow display watch the first three Finishing kicks, including the fast close-range attempt. Look for separate visible positions in flight and verify that power, the target and points agree with normal speed. Resize during a kick. Confirm no old pitch is visible after a new attempt, a context restoration or leaving and returning. In shootouts check a keeper can still move during flight.

During the Cup test, check Regular on a fresh launch, all three lengths, switching ends, a tap on the opening midfielder, Loft, pause and the local clock. In the Corners drill check five attackers, seven outfield defenders and the keeper in view. Confirm the separate first three runs have individual markers. Play through a headed goal and a layoff. Test a real match corner too, including the short option, a defensive clearance and a second ball.

In midfield, compare passing straight to the striker as soon as the first touch settles and waiting another half second. Watch the extra midfielders screen different forward runs and leave the pressing pair free. Check an early pass, a blocked central ball and a loft over a closing opponent. Change ends, control a defender, then try the same pass in local play. Look for sliding feet when two players cross, or a camera lurch when a receiver stops.

Sprint between two defenders and cut back twice. Watch for the same defender to close the path to goal and the same teammate to stay deeper when the distances are close. Repeat with a stop, a shot, a turnover and a manual switch onto either defender. The player under direct control should respond immediately. A teammate with a clear route to tackle should take over. Compare both ends and the three simulation rates.

On both touchlines, check that one player comes short and the thrower stays on the line. Watch both arms follow the throw down. Test a short delivery to a free player, a defender moving across the drop and a long throw. Check the actual first touch, the type of restart and whether a late challenge still draws a foul.

For free kicks, compare central shooting range, wide service, a short indirect kick and a restart near the taker’s own goal. Test both flanks and both halves. Check for a short teammate, a wall covering the near side on a central kick, a keeper offset towards the other side and at least three onside pairs in the area. On a deep restart the team should spread out. On an indirect near the six-yard box, check that any defender within the restart distance is on the goal line between the posts. Cycle across the outfield defenders, move one and check their teammates hold. Confirm the referee still enforces the distance, second touch and offside at contact.

During a free kick, find the short teammate from the first playable frame. Check that the ball, wall, three marked runners and both posts are clear for attacking kicks. Tap the shirt in solo play. Try dragging onto the shirt, pointing at another player or either post, cancelling, pausing, rotating and resuming. E, F and K should all play short for the taker. Check the taker moves into onside support after receipt, goalkeepers stay back, and a pass through the wall can be intercepted. Watch for an abrupt pan as the camera returns to the player on the ball.

Watch the streak behind a quick pass, a loft, a low dipping finish and a high corner. Compare it with the ball's last movement above the shadow. It should climb on the way up and drop on the way down, fade towards its end and stay short near the goal. On a header, it should start again from the forehead and follow the new direction. Pause in flight and repeat in a goal replay. Check both orientations at small and large sizes. Verify the centre of the ball and the crossing point are unchanged.

On a high-density phone, send a high free kick from the wing. The pitch and the posts should stay still while every runner and marker moves. Compare the ball to its moving shadow from launch to contact. Use a short pass on the next attempt and watch the camera follow play. Turn the screen mid-kick, pause and resume, then try a central shot. Check for a stale field, missing players or a delayed touch.

On a central free kick, wait one second before releasing. Check that three pairs move at different times while the wall stays put. Leave a gap in the wall against a computer taker. Compare the shot, a direct kick in the final seconds, and an indirect kick near the goal line. Play short and try an immediate return, then repeat with a brief delay. Watch one defender press and another cover the return. Manually pull that marker away and check that control stays with the chosen player during both passes. Compare goals, catches and blocks at 30, 60 and 120 Hz.

Take a deep free kick at midfield and another near your own goal. Watch the midfield offer angles, the forwards split and the opposition step up. Tap an advancing winger and repeat with Shift plus E, F or K. A held direction should pick a lane without pulling the receiver away from the ball. Check the release and a fresh direction. Try a headed pass, move the marker, let the opponent win it and tap a midfielder for a driven alternative. Look for free space around the highest part of a long diagonal pass, clear of the scoreboard and header buttons. Test a goalkeeper taking the kick, a short press of the ordinary pass key and a switch of ends.

For a free kick in your own area, check that both backs open up in front of the keeper and that no opponent steps into the area before contact. Try a kick near the touchline and one by the keeper. Tap each supporting player as the run begins and after it ends. At 333×505 and 320×240 check that the instructions and map leave the shirts clear. When defending against a computer taker, cover the short option and watch for a pass out wide. On the final play expect a long kick.

For a wide free kick, watch three runners move in stages and markers follow without encroaching. Tap the net at each post before crossing. Check the ring, change your mind and confirm the ball stays put. Tap each runner or use Shift with the pass key and a direction across the pitch. Change your aim again in flight. Try a direct shot and a short pass after tapping the net. Neither should carry the header into a later play. Check both orientations, both local teams and the ordinary short key. Try an early ball and one after a second. Aim back across goal, lay off, pull a marker away or move in front to intercept. Check the first contact and any goal replay. The posts should stay put through the header and the ball should clear the controls. In the last seconds check for time to meet the cross.

Strike at a wall, around the uncovered side and over it. A player who has walked away must not block from their old spot. Compare the compressed knees, two-footed takeoff, tucked arms, contact and landing in live play and a replay. Watch a block leave the wall as a loose ball. Check the keeper can legally take the deflection, either side can chase the rebound, offside still applies and the restart taker may play again.

### Quick check for a rotated phone

1. Start in landscape. Choose **Skill drills → Corners**. Set **Header** to **Near post** on the first ball.
2. Turn the phone upright. Confirm that the header still says **Near post**, all three runs are marked and the keeper and 12 outfield players are in the box. Tap **1 Near**. The first drill setup should produce a headed goal for 100 points.
3. The choice should reset to **Automatic**. Select **Lay off**, turn back to landscape, check the same group again and tap **2 Centre**. The headed pass should take the total to 200.
4. Pause and resume. Verify that the third delivery is available and the score stays at 200. In a match the defenders, keeper and timing vary, so a similar delivery can be intercepted.

The final production-build check used 844×390 and 390×844 at 2× in all three desktop engines. It verified all four steps, including 200 points and three available runs on the third ball after resuming. Actual device rotation and OS interruptions still need testing.

## Historical coverage · November 2026

Updated: 2026-11-16. Gameplay baseline: [cb0fd47](https://github.com/UaenaBlink-12306/cs-club-arcade/commit/cb0fd47c59e1924ba615f6ab8b8c6ca87778fee5).
Live game: https://cs-club-arcade.vercel.app/soccer-skills/index.html

This is a coverage record, not a claim of complete correctness or reference fidelity. Native observations below were reported by the parent reviewer; the agent recording this note did not repeat them. Later documentation-only commits do not change the gameplay baseline.

## Native-browser observations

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
| Natural tied Cup → shootout in a native browser | Two event-harness Cup runs reached 0–0 without assigning scores, positions, possession or clock values, then completed shootouts and exercised win/loss progression. The policy read game state and steered at 60 Hz; it is not a fixed native input recipe. | Stop repeated blind attempts to force a draw. Use an instrumented, supported browser-input test that plays through regulation, or a human play session. Identify instrumentation and any fixtures explicitly. |
| Player-awarded corners and ordinary in-match penalties reached naturally | Focused synthetic fixtures cover rules, ownership, controls and transitions. Native natural occurrence has not been verified. | Retain the fixture tests; capture a practical normal-input reproduction if one is found, or arrange human play. Do not relabel fixture coverage as naturally reached coverage. |
| Uninterrupted held-pointer turnover/recovery | Harness checks passed capture retention, stationary release producing no stale kick, and fresh aim producing one kick. Some checks use assigned-possession fixtures; additional runs reached actual AI loss/recovery through state-aware input. | Use a supported API with independent pointer down/move/up while time advances, or a human test. The current native API provides atomic drags/timed clicks and cannot establish this continuous-gesture behavior. No state injection for native natural-play claims. |
| Physical mobile/touch | Narrow desktop layout and synthetic pointer/touch-event checks only. | Test on physical touch hardware, including cancellation, recovery and responsive layouts. Desktop zoom is not physical-touch evidence. |
| Live reference gameplay/fidelity | Poki Soccer Skills 2 World Cup and the authorized Champions League fallback both showed black game surfaces in the reviewer's native browser, including after one World Cup reload. No reference gameplay was observed. Official descriptions describe drag to move, release to kick, and drag intensity affecting speed/power. | Obtain a working reference session or review the user's recording with explicit evidence limits. Do not claim live-observed reference behavior or verified fidelity from descriptions or black surfaces. |

## Reporting discipline

Label evidence as native browser, physical device, event harness, or synthetic fixture. State when an input policy reads state or reacts frame by frame. Unit/geometry assertions do not prove native text layout, animation quality or device behavior. Preserve these gaps until the specified evidence is obtained; do not add speculative gameplay changes merely to close a QA checklist.

## Local browser regression checks · 14 December 2026

The checks below are for the local working tree. The earlier coverage notes above describe the November build. No production deployment is implied. Run the default engine and UI harness with `npm test`. A separate browser check uses the project's pinned Playwright development dependency, starts a loopback-only Vite server and closes the server and browsers on exit.

```sh
npm ci
npx playwright install chromium
npm run test:soccer-browser
```

For the three-engine check and the intermittent WebKit Cup regression, use the following commands on a machine with the required Playwright system libraries.

```sh
npx playwright install chromium firefox webkit
SOCCER_BROWSERS=chromium,firefox,webkit npm run test:soccer-browser
SOCCER_BROWSERS=webkit SOCCER_CUP_REPEATS=24 npm run test:soccer-browser
```

The optional `SOCCER_CHROMIUM_PATH`, `SOCCER_FIREFOX_PATH` and `SOCCER_WEBKIT_PATH` environment variables select compatible browser executables. The repeat count includes the standard 844×390 case. Each attempt opens a fresh browser context. The check selects Japan through the 32-country picker, immediately enters the Cup and verifies the fixture. Each engine also plays through kick-off, a keyboard pass, pause and resume at 844×390, 1280×720, 390×844 and 333×505. It checks for idle pitch repaints, reduced motion in one portrait run, page crashes, script errors, console warnings and HTTP error responses. It reads the actual simulation for timing and pass confirmation. No clock, player or score values are assigned.

On 14 December, the Linux WebKit 26.5 page process intermittently exited when an animated button filter disappeared during the roster-to-Cup transition in a touch-enabled 844×390 viewport. Replacing the filter transition retained hover brightness. Twenty-four consecutive isolated attempts passed on the updated build. The original failure was intermittent, so this is evidence for the mitigation, not a guarantee across all WebKit versions.

The earlier held-pointer gap now has Chromium evidence. A 1024×620 mouse case and a 390×844 emulated-touch case each reached a real turnover and recovery in practice. An observer sampled ownership and capture on animation callbacks. The owner was never reassigned by the test. Capture persisted, stationary release produced zero kicks, and new movement and release produced exactly one. This remains desktop automation. Physical touch testing is outstanding.

### Cup and pressure checks · 14 December 2026

The December local build has additional browser evidence for two of the November gaps. On Linux Firefox 153 at 1024×624, a Playwright test selected Japan, entered the Cup against Norway and played through both halves. It read live positions and the score every 47 ms plus browser overhead. It used ordinary movement keys, E, Space, replay controls and dialog buttons. While level it looked for passes. While behind it approached goal and tried a placed shot inside 145 field units. The test assigned no match state. It is a feedback-driven playtest, so fixed timings alone cannot reproduce the result.

- At about 28 minutes Japan was awarded a top-left corner. The notice named Japan, the ball became a stationary corner and E released a pass. Norway took a corner in the second half. Four Japan free kicks, two advantage recalls and both attacking directions were observed.
- A 2–2 draw after 90 minutes went directly to a shootout. The script alternated its aim across the goal, used directional keeper input on opposing kicks and continued through all ten result transitions. Norway won 5–4 on penalties. The results page received keyboard focus and the Cup returned to the first round. The last shot was counted once. No script errors or console warnings were reported.
- Chromium testing of stationary midfield and boundary challenges used both emulated touch and real browser mouse events on the local build. Scripted input reached tackles after ordinary kick-off passes. This is independent of synthetic challenge fixtures that start at chosen coordinates.

A regulation penalty awarded through ordinary browser play, physical mobile input and live reference footage remain separate gaps. Successful shootout kicks do not establish the first of those.

### Touch passing · 14 December 2026

The browser check now taps Loft during open play on touch-enabled viewports and verifies a subsequent E pass rises above ground. It also checks a hidden button at kick-off, correct focus restoration, at least a 44-pixel target, and clearing after use. In desktop Chromium, two additional practice cases at 333×505 and 844×390 use independent emulated contacts. The first finger passes to a teammate and starts the next drag. The second taps Loft before the first releases. The check observes pointer capture, intended receiver and ball height. It reads the on-screen foot positions to steer each gesture. The test never assigns match state.

For a physical-device check, try the same sequence with a second finger, then tap Loft twice before another pass, aim a shot with Loft armed and cancel an active gesture by rotating the display. Check that a tap alone does not kick the ball and the next possession always starts with Loft off.

### Visible shootout targets · 14 December 2026

The optional browser run now checks the shootout in each of its four viewports. It measures the progress panel against the projected goal, back of the net, taker and keeper. It aims a high shot at the upper side of the real goal by dragging, checks placement during the hold, releases and goes through Next Kick to verify the keeper view and both attempt rows. It observes live geometry, without writing in-game positions or results.

The wider layout check included 27 kicker and seven keeper views per browser. The original panel intersected the padded projected net in 20 of 34 Chromium views. The revised layout had zero intersections in 102 Chromium, Firefox and WebKit checks. The 568-pixel landscape view and windows just taller than wide are especially useful retests. The normal engine suite also checks the opposite end, pointer cancellation when rotating, and attempts that progress to sudden death. These controls have not been checked on physical touchscreen hardware.

### Two-player guidance · 14 December 2026

The browser run uses P1's normal G kick-off shot to reach P2's catch. It checks the shot key, the single distant readout, the rendered player badge boxes and the scoreboard before and after the save, then uses K to return to the outfield. For a manual check, try the lateral movement keys before each kick. The readout updates during movement. The path returns near goal or during the wind-up. The second net should only appear when guidance is needed off screen.

The layout comparison sampled the same six phases at eight Chromium sizes and four sizes each in Firefox and WebKit. With the new placement strip, none of the 96 midfield or keeper views covered a controlled-player label. Bounds were measured in CSS pixels using the current canvas transform, including edge arrows. The separate approach runs cover both goals and both orientations in combination. Individual playthroughs do not guarantee a shot for each player.

### Six-shot finishing · 14 December 2026

The browser check opens Skill drills with the chosen team, selects Finishing, uses right arrow and Space on the first target, awaits the crossing and the second setup, pauses, restarts and checks that the score resets. It then returns to the menu to exercise shootout practice. The engine and input harness runs all six shots in both orientations with simulated pointer, pen, touch and keyboard events. It also covers height, contact timing, rotation, feedback, session-only scores, invalid storage and sharing a page with the other modes.

For a manual check, start the first drag on the ball and move to the stripe on the right side of the net. Hold for a moment, then release. Check the timing from wind-up through the crossing. On the third attempt, lead the moving band and watch where it stops when the ball crosses. Compare this with shooting only at the centre. Finish the set, retry and then reload. A lower score must leave the previous best intact. Rotate the screen during a drag and confirm that you can start a fresh aim without losing an attempt. Try a miss over the crossbar as well as an in-goal miss of the band. The two misses should give different feedback and scores.

### Settled and moving aims

The first two targets redraw on input, including key release and pointer cancellation. The browser smoke test waits on the first target, checks the pitch paint count stays constant and verifies that holding a direction wakes it. The Node tests also exercise a final movement delivered at pointer release, focus changes, visibility, pixel density, interruption of capture, the switch to moving targets and the fallback without an extra drawing surface.

For a visual check hold an aim on the third target. The ball, dotted path and projected crossing should stay still as the band passes behind them. Change the placement, release, then repeat after switching orientation. The shot and actual contact must animate through the entire goal. A paused or completed drill should leave no additional pitch surface alive. A denied allocation should simply use the ordinary match painter. Instrumented pixel comparisons use repeated readbacks, which themselves change rendering cost. Measure frame timing in a separate run.

### Team selector, settings and local audio · 14 December 2026

Start from the arcade and use **Arcade** to go back. Enter the game again, use left arrow to wrap to Egypt and right arrow to return to Uzbekistan. Open **All countries**, go to the last row, cancel and reopen. Focus should start on Uzbekistan. Use arrow keys or scroll to the United States and select it. After playing and leaving a mode, focus should return to its launch control.

The browser regression checks button sizes, keyboard selection, visible focus targets, cancelling a change, the map switch in both views, and an empty personal record. The unit suite checks the two copies of the HTML and all locally linked assets. It also exercises horizontal swipes, blocked audio, muted settings, declined storage, score loading and cue counts across pause, resume and replay.

For an audio check, mute the parent arcade in a fresh profile, enter Soccer Skills and launch a drill. Enable sound from the selector, return to the drill and shoot. Expect the strike at foot contact and a distinct note when the ball crosses the line. Resume from pause without hearing the strike twice. Check the parent arcade still has its original preference. Match both settings dialogs and the M shortcut. Check the disabled sound control and play a full shot with Web Audio unavailable.

The local acceptance matrix includes 25 sizes per engine, from 256×320 and 320×240 up to 1920×1080. At the two smallest sizes some controls are below 44 CSS pixels. Portrait art and landscape art use different crops. Inspect the striker's face, title, team labels and 2×2 mode buttons. When fonts or images cannot load, verify that every action still has a readable name. Real phone touch latency, speaker balance and assistive-technology announcements require separate device checks.

### Cup finishing and keeper cover · 14 December 2026

An optional test compares six keyboard approaches to the same opening-round draws. From the repository root, start with two countries (12 regulation matches).

```sh
SOCCER_CUP_TEAMS=2 node --test --test-isolation=none --test-name-pattern='^Cup balance across' tests/soccer-skills.test.mjs
```

Use a whole number from 1 to 32 for the first countries in roster order. Each approach gets one match for each country. The first two use a straight run or a pass around a close blocker and shoot away from the keeper at a distance under 134 field units. Compare the third, which forces the same side, and the fourth, which takes the ball closer before shooting. The last two test the near post at 115 and an early drive at 260.

The player has exact knowledge of positions, controls the attack every four ticks at 60 Hz and leaves defending to the usual idle assistance. It runs the game's keyboard handlers, uses the landscape view, skips replays and ends before any shootout. The table counts goals, shots and opposing saves over the whole sample. A draw means tied at the end of regulation. Compare the same number of teams across revisions. These trials are useful for finding a repeatable exploit, and cannot measure real human skill or difficulty.

For a manual check, run at an angle with a defender in front. Try again with a defender at the same distance behind. Watch the keeper take more space in the second situation. Compare a near-post shot with a finish across the goal. Also try a wider drag toward the far corner. Keepers use the carrier and nearest defender to choose a position, face the same reaction delay after contact and can be caught out of position.

## Score, direction and pause · 14 December 2026

- Start a Cup match and rotate during the opening message. The arrow, written direction, half and clock should agree. Try a country with a long name in a 320 px wide window. Check both kit colours and the team codes. Repeat after switching ends. Practice has no half and Shootout uses the penalty score.
- With the stationary kick-off focused, Tab to Pause and Shift+Tab back. Check that the focus ring is visible. Press E, then Tab during the wind-up. Check that the pitch keeps focus. Repeat while running and after the opposition takes over. Switch defenders and resume with Escape.
- At 390×844 and 844×390 start a pass drag over the score. Pointer input should reach the pitch. Tap near each edge of the 44 px Pause button. Resume. The browser test exercises rotation, focus, hit targets and the pitch under the score.
- In a local game press F and follow the shot estimate on both sides of the pitch. At 568×320, 844×390 and desktop size the right edge of the estimate must clear Pause. Test a keeper catch and the return pass too.
- Keep watching P2 after that F pass. As the player re-enters from above, the single edge indicator should give way to a side label near the shirt when the scoreboard blocks the ordinary overhead arrow. The label should return overhead when clear, without obscuring the ball. Repeat near the edges in portrait and with the map enabled and disabled.

## Cup difficulty · 14 December 2026

Run the same selection of teams on each level. Including the level explicitly adds two tests of Space without any sideways aim. Omit the level to run only the original six Standard approaches.

```sh
for level in assisted standard expert
do
    SOCCER_CUP_LEVEL=$level SOCCER_CUP_TEAMS=2 node --test --test-isolation=none --test-name-pattern='^Cup balance across' tests/soccer-skills.test.mjs
done
```

- Open Cup in a fresh profile. Check Standard is marked and the group has focus. Use arrow keys to choose a level, then Tab, Shift+Tab and Enter on Start Match. Check tapping each end of each choice, including on a short landscape screen. Reload and verify that the last selected level is marked. Declining storage should still leave the current session playable.
- On Assisted, get near goal with a runner and release the key that moves across the goal. Look for **SPACE · AUTO** and the path to the side away from the keeper. Check a finish, then try holding the opposite side before Space. The indicated target should change. Repeat after switching ends and with the pitch rotated. Verify that a deliberate drag, a distant strike, a free kick and a penalty still follow the usual controls.
- Check Pause, restart and the next round. The displayed level must match the setting in play. On Expert, watch the closest defender after a pass, then compare the keeper on a close finish. Choose Practice, Shootout, Skill drills and local play. None should use the Cup setting. Return to the draw to ensure the preference is intact.

## Ball visibility · 14 December 2026

- Select Uzbekistan and open Cup. In portrait, compare the stationary ball with the centre spot after pressing E. Follow the receiver, hold W until clear of the circle and press Shift+E. Look for a solid ball in open view, a hollow rim as the runner screens it, and a grounded shadow under the loft. Check the return to the normal ball on release. Compare both teams in local play.
- Repeat at 333×505, 390×844, 568×320, 844×390 and on a desktop, including a high-density display. Watch the ball at the penalty spot while aiming, the keeper’s hands after a save, the first bounce and the goal replay. Check both attack directions. The ball must stay on the trajectory indicated by the original controls and should never become a second independent marker.
- The regression suite measures the projected radius at six sizes and two densities. It exercises a real pass and run in two portrait windows. There is still one physical ball and one shadow. The extra outline follows the exact projected centre when a player's mesh covers it.

### Goal guide and action captions · 14 December 2026

- Run toward goal from each wing in Practice. Drag toward the small goal when the full frame extends beyond the screen. Aim low, then above the crossbar. Look for posts, dot and forecast that stay visible together. A goalward drag that misses the frame should still give direction and power. A pass to a teammate should name the receiver.
- In the Cup, use a direction across goal with Space and try Assisted with no direction. Check that the keyboard readout sits near the score where possible. Look for an unbroken forecast at the moment you need to choose a side. Confirm that a local player sees the correct key and team colour.
- On a touch display, run through the middle. Loft should stay at its usual edge. Play out to the wing near the button. It should move clear of the runner and stay in the new position while clear. Verify at least 44 CSS pixels in both dimensions, including after half-time and rotation. Hold a pass with one finger and tap Loft with another.
- Include 256×320 and 320×240 as stress cases, plus a portrait phone, a landscape phone and a desktop. Check for the two-line fallback on a tight angle. Check that a goal kick, keeper countdown, shootout or paused game never leaves a stale forecast on the pitch.

### Shooting on the run · 14 December 2026

- In Expert Cup, choose England, pass with E, then move the receiver toward Argentina's goal. About 130 units out, start a drag on the carrier. Aim just inside a post, a third of the way up. Take 100–300 ms for the stroke. Repeat on the far side and after half-time. Keep your endpoint on the original screen point. The posts should stay steady as the runner approaches. Watch the defenders continue moving and the match clock tick.
- In portrait and landscape, start farther out so the full goal is partly outside the view. Try the same gesture on the miniature. When both are visible, try both. Place a ball wide and then one high. Change corners before lifting. The last position and forecast should win, even when the final move arrives with pointerup. A forecast describes an unobstructed flight.
- Hold the drag longer to keep dribbling. Watch the view pick the runner up smoothly and check ball clearance at each touchline. Pass to a moving teammate, lead the next runner and hold through a turnover. A release with no fresh movement after regaining the ball must do nothing. Try cancelling, pausing, rotating and resuming during a stroke.
- Check a normal free kick and a corner. Confirm the wall and opponents can still challenge at the restart. Check a throw-in, keeper hold, penalty shootout, finishing drill and local match for their usual camera and controls. Include touch, mouse and pen, both halves and 30, 60 and 120 Hz where available.

### Tournament draw and actual results · 14 December 2026

- Choose United States. Confirm the quarterfinal is against Uzbekistan. Look for seven pairs in the draw, four with named countries and three still to be decided. No scores should show yet. Try Switzerland and a short name. Repeat in a 390×844 portrait, a short landscape and on desktop. Rotate a phone while a list is open. The controls must remain usable while scrolling.
- From the selected difficulty press Shift+Tab to reach **All countries**, then Enter. Confirm 32 countries, eight finalists and one chosen team. Close with Space and move back once more. Open **Finalists & ratings** by touch and keyboard. Check the eight names, next opponent and numbers against the home selector. Recheck when the flag sprite or fonts are unavailable. Verify all three difficulty choices, Start and Change Team.
- Win the quarterfinal on penalties, restart the semifinal from Pause, win and reach the final. Verify one result per completed round, each against the team you faced. Look for the regulation draw and separate shootout tally, including a shootout in the final. No score should appear for a computer-only pairing. The championship screen should focus the winner, show the original trophy and put the results before both optional lists.
- Lose in the semifinal or final, including on penalties. Verify **Last Cup** describes the previous match and the new bracket is unplayed. Try again and check that the previous loss disappears. Try Play Another Cup, Change Team, local multiplayer, practice and returning from the menu. No previous result should appear in a fresh draw.
- In the automated browser checks, use the real pop-out lists and the game’s native tab order. The engine and UI tests cover restart, both shootout outcomes, immutable earlier results, clearing the draw and all 32 opponent paths.

### Expert Cup saves · 14 December 2026

- Play on Expert at both ends. Aim a long shot at a post, then try a quick finish from inside the box. Confirm the keeper sets before the shot, reacts after contact and can still be beaten. Try aiming above the bar and well outside the post.
- Watch the rolling ball, a chest-height catch and a high tip in portrait and landscape. The feet should lift on a jump and the shadow stay on the pitch. Watch the ball gather into the hands, including after pausing. Try distributing immediately. A parried ball can stay in play. A high tip over the bar should give one save and a corner.
- Check the polite goalkeeper status for the defending country and action. Pause, resume, wait for the five-second warning, distribute, and verify the previous message clears. A corner or goal kick should show its own prompt.
- Compare team and period reversals at 30, 60 and 120 Hz. Include the reaction delay, limits on speed, near post, wide, clean catch, high parry, blocked shot, advantage, goal, restart and shootout. Check first touch and replay timing against the actual point of contact.
- Compare flight and contact with Assisted and Standard using identical strikes. Check the existing local keeper movement, practice, finishing targets and shootout commitments separately.

### Precise keyboard shots and goal-face flight · 22 December 2026

- In open play with an outfield player in Practice or the Cup, hold C without a direction. Check the white line and the aiming directions in the pause instructions at each end. Repeat after rotating the screen. Verify that Space still works without C and a directional Space shot can be taken on the run.
- Hold C, then aim across goal using WASD or arrows. Stop adjusting that axis and press toward the other end to raise the shot. Use the opposite direction to lower it. In each half check that the player plants their feet while defenders and the clock continue. Release C near a post. Try a quick Space shot and an E pass while holding C. A key repeat or late release must never add a second kick.
- Aim wide or high. Move the tip back inside the frame and release C. Check the crossing against the selected point with an unobstructed lane at 30, 60 and 120 Hz. Repeat with a marker and keeper in the way.

- Lose the ball, leave the window, pause, resize, switch to a touch drag or return to the menu while aiming. Releasing C afterwards must do nothing. Check C at a central direct free kick in Cup, Practice and the Free kicks drill. It should leave other restarts, keepers, shootouts, other drills and shared-keyboard games alone. Check Ctrl+C and Command+C.
- At 320×240 and in narrow portrait, compare one high and one low shot at the same width. The white line should respond immediately to changes of height and disappear on release.

### Half-time and result reports · 14 December 2026

- Start a Cup match and a local game. Check that the first-half score has complete names and both sides agree with the HUD. Rotate before resuming. Compare the next attacking ends with the second-half HUD. Use Shift+Tab from Resume or Continue to enter the report. Try Home, End, arrow keys and touch scrolling. The static pitch must stay out of the tab order. Tab back to the correct action. Check first-screen actions at 256×320, 320×240, 333×505, 390×844, 844×390, 768×1024 and 1280×720.
- Finish a practice session with no play, after receiving a pass, after an interception and after a goal. Confirm that an ordinary pass caught by a keeper earns no shot save. Compare with a shot caught or parried, a headed self-control and a completed cross. A pass can count as completed only once. Check the goals, shirt, minute and score after each goal, including a penalty on the whistle. Compare the tally after replay and skip. Disallowed direct goals, offside and recalled advantage must not add a goal.
- On narrow screens use Goals or Kicks to find the event list and Stats to return. If all details already fit, the jump should disappear. Recheck after rotating, text enlargement, a delayed font and blocked team graphics. Test long country names and a double-digit score. The two primary actions for local and shootout practice should each be at least 44 CSS pixels tall. Check keyboard focus and hit the centre of each visible action.
- Complete a Cup shootout with a draw in regular time. Verify that the separate score, kick order, early clincher, untaken kick and sudden-death rows agree with the live kick history. A shootout must leave regular-time goals, shots and saves unchanged. Replay shootout training and start a rematch. Check no stale rows, scroll or direction carry over.

### Keeper blocks and follow-up shots · 14 December 2026

- In Expert Cup compare a hard near-post drive from inside the area, a drive from outside the area and a raised effort toward the bar. Check the keeper can catch, block into play, turn behind and tip high. Follow the ball to the next touch. It should stay loose until someone reaches it or it crosses a boundary.
- Watch both active players in Local. A block back into the pitch should allow an idle player on either side to contest it. Try a deliberate switch, then take control. A ball tipped over should keep the previous selection behaviour.
- Try to score from a rebound and then have a second shot saved. A follow-up counts as a second shot. Check the correct goal scorer or second save. A glove block earns no pass completion or hand countdown.
- Compare an onside runner, the same runner beyond the second-last opponent at the shot, and a defender clearing. Play the offside rebound and check the indirect kick belongs to the defending side. A player away from the action should not be penalised for the position alone.
- With sound on, listen for one short glove contact. Pause and resume within a save. The cue should not repeat. Repeat while muted. Check the recovery message credits the correct team or local player. The live status should clear when possession changes, play pauses or the announcement expires.
- Run the automated tests matching `Rebounds` together with the catch, full-stretch, offside, extended-penalty and shootout tests. Repeat in both directions, both halves and at 30, 60 and 120 Hz.

### Cup defending · 15 December 2026

- Receive the ball near the area with a marker to one side. Try a quick shot, then hold the shot for a third of a second. Repeat to both posts, high and low. A shot through the marker can be blocked. The open post, early release and pass away from pressure should remain viable.
- Watch the path before contact in both halves. The nearest marker should round the shoulder without snapping to the ball or turning every frame in response to a competing defender. Two players in similar positions should generally keep their roles. Try a change of possession, a marker recovering from a tackle, and a new passing lane.
- Confirm that the receiving player is protected from a tackle for the normal interval. Try a lateral pass, a loft, a dribble along the end line and a dead ball. Check stationary pressure, normal restart distances and the second-touch rule. Try a wide player or a run starting near midfield.
- Compare all three levels from the same position. Assisted gives a receiver more room, Standard closes at a greater distance and Expert presses from farthest away. After standing still for 700 ms with a defender already approaching, release a shot. Check that the defender continues the challenge and can still win the ball. Compare both posts from the same start.
- Run past a defender. Check that the returning player runs around you instead of straight through your back. Pass on the ground as a defender approaches from behind and make sure the passer still has room to finish the motion. Actual late challenges must still draw a whistle or advantage.
- Repeat at 30, 60 and 120 Hz using the tests named `Cup marker`, `Expert marker`, `Returning defenders`, `Cup pressure` and `Close screening`. Compare the same unopposed shot, with the same power and origin, against the isolated goalkeeper tests. Recheck local play, training, a directed corner, a lofted pass, a turnover and a cut inside.

### Outfield shot blocks · 14 December 2026

- Strike the ball at a close defender in both halves and from each team. Check the team code, or P1 and P2 in Local, the possession marker and the live status. Only one shot and one interception should count. Check a higher shot, a header, a teammate in the way, a pass, a keeper catching or parrying, and a whistle for offside or recalled advantage.
- Watch a quick change from shot to block to pass with normal motion. Sample the rendered foreground and background throughout. Text contrast should stay above 4.5 to 1 throughout the change. Repeat with reduced motion, a narrow portrait view and a short landscape view. Check the minimap, player tags, aim strip and Loft button.
- Use the tests matching `Outfield blocks` to vary the simulation frequency and number of steps per paint. With sound enabled, listen for one strike followed by one impact even when no frame contains the flight. Try pause and resume, mute and unmute, two blocks by the same side, restarts and a new game. No old sound or action should return.

### Deliberate shots on the move · 15 December 2026

- Dribble near either end, start a drag on the carrier and take 300, 500, 600 and 800 ms to reach each post. Test the real goal and the small goal at low and high points in both orientations. Check the release against the forecast at the last position the browser delivered. Include small corrections, a last-moment change of side, deliberate misses and a short pause over a post.
- Try a slight nudge before starting, a quarter-second pause halfway to goal and a slow swipe with just five motion events. In a settled view the posts should stay steady. Include a 1.05 second shot, a held run and a turn across goal. On a busy display, wait until the kick finishes winding up before checking its path.
- The runner and marker keep moving during a shot. A defender can take the ball before release or block the ball after contact. During a slow drag onto the small goal, watch the ball and runner pass in front of it. The guide must remain in place until the camera returns to following the ball. The camera can return early near a screen edge.
- Hold a short direction, then turn a gradual swipe into a held direction. The camera should resume following the carrier without forcing a kick. Try passing to a teammate, turning away, changing possession, pausing, rotating and cancelling a touch. In a crowded view, the receiver under your pointer can take priority over a shot.
- Run the tests matching `short drag shots`, `a quick stroke`, `holding a selected height`, `a short running direction`, `a runner catching` and `holding a run past`. Include the high-frequency pen case with eight events per update. The script checks the two halves, the selected point, the forecast and the final kick at 30, 60 and 120 Hz.

### Passing drill · 15 December 2026

Use the **Passing** switch on the first Finishing setup, or **Personal bests → Passing**. Wait on the initial frame. Nothing should count down or animate. In the browser suite, the first pass to 2 is worth 3 points. A subsequent pass to 4 with Loft must arrive in the engine as a lofted ball to that receiver. An intercepted ball can still be a correctly aimed pass.

Check the four station numbers clockwise in both orientations. Tap a shirt, number or star. Drag from the carrier with another finger on Loft, test cancellation and change orientation before release. Press 1–4 or aim a return with E and movement, including Shift with a number when the key produces a symbol. Check losing possession during a hold, lifting a short pass too high, getting a cross-circle pass through, pressing after 15 and 30 seconds, and the last pass into stoppage. Pause during a wind-up and verify restart and retry preserve the discipline. Verify a single best per completed round, separate records for passing and shooting, blocked storage and malformed values.

Automated coverage includes 30, 60 and 120 Hz callers, the six-player render sample, compact screens, badge input, pressing, interceptions, tackles, scoring, clock rounding, medal thresholds, lost possession, restart and the result. Browser automation includes real keyboard and pointer actions, simulated mobile taps and full rounds. Device emulation does not establish physical touch, mobile GPU performance or assistive technology announcements on hardware.

### Match length · 15 December 2026

In a fresh tab with site storage cleared for this test, check that the Cup, Local and Settings start at four minutes. Select each duration from each page, verify the other two, then reload. Check the selected difficulty, sound, map, records and team. Repeat with storage unavailable, an older preference object without a length and a value outside the available choices. Check that the active match keeps its own length while the next one uses the saved choice.

Time a half at 30, 60 and 120 Hz using the match-length tests. Quick, Regular and Long allow 75, 120 and 180 seconds per half. Waiting for the first kick, pause, break, goal, replay and restart notices do not advance the clock. Other live set pieces do. Verify the clock and half-time report agree, ends change, the next half begins at 45 and a tied Cup match goes to penalties at 90. Check the pause panel and rematch. Confirm Practice and shootouts have no timed halves, and both drills keep their own rules.

In portrait and short landscape, change match length on the Cup bracket and both local player selections. Check focus, keyboard and touch, including switching back and forth with difficulty. The large start action and adjacent options should each have a usable 44 px target, even if scrolling to a row is necessary. Repeat without fonts.

### Corner routines · 15 December 2026

Try either team from all four corners and switch halves. Look for five attacking players, seven outfield defenders and a keeper in the area. Wait several seconds before taking the kick. Check legal spacing, the location of the ball and the short option. Move a defender, pause, resume and switch again. An untouched taker stays inside the corner arc until release.

Press the normal pass key with no direction, toward each post and backward. Repeat with F and K in two-player mode. Drag to each of the three forward runners and then the short player. Hold the kick direction through launch. The selected receiver should run for the ball. Release that direction and press again to steer. Check that the opponent can move a marker. Try a direct shot and a free loft into space as well.

After a clearance from a corner, dribble towards the opposite box. Watch the pair left behind. One can press the outlet while the other stays between the runner and the goal. Try a short corner, a low pass into midfield and a loft over the nearest defender. In local play switch onto the deeper player, send them wide and stop. Check that your choice holds. Try another restart and watch the normal marking assignments return.

Watch headers, keeper catches, low receptions and unsuccessful deliveries. Confirm there are genuine misses or interceptions and no repeated kick on contact. A headed goal should count one pass, one shot and a goal in the report. The replay starts after the players take up their positions. Verify the no-second-touch and offside rules. Run tests matching `Corner groups`, `Corner runners`, `Corner choices`, `Corner keyboard` and the existing restart checks.

For a corner following a keeper close-up, check both ends in portrait and landscape. The flag, goal, all four receiving options and the players in the box should be visible as soon as the setup appears. Check the score, Pause, local P1/P2 labels and pitch map. The view should hold through the cross, then follow the ball as it leaves the area. Repeat with the map off, during a resize and after pausing.

In a solo match try 1–4, the number pad, tabbing from Pause to the buttons, and tapping a shirt, its lime number or the matching button. Check the preview before committing. A near, central or far choice must lift toward that runner. The short pass should stay low. Verify that pressing twice, cancelling a touch or releasing after losing focus cannot launch an extra kick. The buttons should be absent during the opponent’s corner and during shared-keyboard play. Run tests matching `Corner view`, `Corner inputs` and `Corner choices cancel`.

### Directed headers · 15 December 2026

1. In solo play choose a far-post header and cross to the near post by key, shirt, button and drag. Verify the ring and the intended runner are independent. Change the target in flight. Try both halves, flanks and phone orientations. Check a net tap that starts during the wind-up and ends after release.
2. Try Space with movement across goal, diagonally toward goal or diagonally away. Reverse the key order. Release the keys and run again. Verify that the original delivery and contact remain physical. Try E to lay off, then switch back. Check a low pass, a short corner, a direct shot and a regular loft from open play.
3. In Local aim a G header and L clearance in different directions at the same time. Try F and K for a headed pass. Confirm that only the player reaching the ball can act. Check an interception, an unmarked finish, pressure, a missed delivery, a header into a save and a headed goal in the replay and match report.
4. Repeat a corner without touching any header control. Check automatic glances, defensive clearances and low control. Rotate, pause, cancel a pointer and leave the page during aiming. Verify that stale taps are ignored and that the choice clears before the next delivery. Check that aiming on a very short screen keeps the goal, the arriving ball and all header buttons visible.

### Corner drill · 15 December 2026

- Enter from Skill drills, Finishing, Passing and Personal bests. Leave the first setup alone and check that both the clock and renderer settle. Open Pause, change orientation and resume. Check that a chosen header stays selected, the correct end is framed, all three runs have both a marker and a control and the menu still responds.
- On the first set, select Near post and cross to 1. Try a centre header on the same ball after restarting. On the second attempt, select Lay off and cross to 2. Watch for a real teammate receiving it. Try the other runs, missed contests, a touch cancellation and changing a header mid-cross. Check the points at first contact, at the end of the flight and during feedback. No attempt should count twice.
- Use a keyboard alone, tap a shirt and a badge and drag from the flag. Check both ends, both flags and all three sets. Verify that changing the requested aim cannot change who wins the ball. Compare match and drill flights with the same starting players, seed, direction and header.
- Pause and restart before a complete set, then finish six. Check goals and lay-offs, medal, six scores and keyboard focus. Retry, return to the selector, reopen records and confirm that all three personal bests remain independent. Repeat with unavailable and invalid storage. Return to a Cup corner and check that all four options and normal movement are available.

### Reading the Cup keeper · 15 December 2026

1. On Standard or Assisted, approach the box from either wing. Stop, aim across goal with C or drag onto the net, then aim the other way. The keeper should face the carrier, set their feet as they slow down and take small lateral steps when they move. Switching the aim must never draw a dive before contact.
2. Compare a quick finish inside the area with a placed drive from distance. Try a low shot, a rising drive near the post, a high shot just under the bar and a clear miss. A full stretch can concede a corner. Follow the flight of any parry. Pause after a catch, resume and watch for the release countdown.
3. Repeat after changing ends, in portrait and landscape, and check goal replays. Watch the boots during a shuffle and the gloves where the keeper meets the ball. Confirm the status text identifies the team and distinguishes a catch, a parry and a high tip. Check for stale messages on pause, a restart and the next kick.
4. Repeat the controlled tests named `Cup keeper`, `Cup stance`, `Cup saves` and `full-stretch`. Compare both directions and 30, 60 and 120 simulation updates per second. Keep the separate Expert, Local, heading, penalty, shootout and set-piece cases.

### Wide first touches · 15 December 2026

1. In the second half at 390×844, attack down the screen. Cut toward goal from the left wing. Look for Loft across the pitch at the same height. Start a shot at the runner’s boots and release toward each post. With the map enabled, both posts should be clear before you start.
2. Run to either corner and cut back. Check both the ball and the runner during the pan. Turn the phone sideways and try near the bottom edge. Loft can move up that side. Aim while holding a second finger on Loft, then cancel and repeat with a single thumb. The button should stay under a held finger.
3. Tap Loft, pass and receive again. Check that the next pass starts low and that the button can still make room on a new wide run. Test a mouse after touch input and activate Loft from keyboard focus. Check that the positions in the passing drill are unchanged.

### The last play · 15 December 2026

1. Start a shot just before the break and before full time. Compare a goal, an ordinary catch, a parry, a block and a miss. Check the clock, score, replay and save totals. Try a late equaliser in the Cup and confirm the shootout starts after the replay. Local play can end in a draw.
2. Let time expire on a corner. Check that the countdown changes from six to five, pause, turn the device, resume and take the kick. Repeat without taking the kick. The period should end after six seconds of active play with no delivery. Try each player in Local and both sides of the pitch.
3. Direct a header at goal, then try a layoff or short corner. Check the two-second shot cue on reception and verify it clears on a shot. Try another pass, a defensive clearance, an offside receiver and a ball out off the goalkeeper. None should lead to a fresh corner.
4. Check that a foul before time can still be recalled when the keeper saves the advantage shot. Compare a direct free kick with a penalty. Then check a simple dribble and low pass far from goal, an untimed Practice, a skill drill and a shootout.

### Pitch rendering at high density · 15 December 2026

1. Compare the pitch in a 390×844 window and a 1280×720 window at twice the pixel density. Check that the same turf markings show through the lighting. Dribble across midfield and turn toward the end line in both halves. Look at the first and last frames of both nets and all the corner flags, including a goal replay.
2. Hold at a corner and rotate the window in each direction. Deliver the ball, direct a header and watch the camera move back. Test the same views in Local. Check for stale backgrounds, transparent areas at the edges or any blurring of markings and players. Compare the scoreboard and controls before and after rotation.
3. From the pitch, try each skill drill and return to the menu. Check that changing size or restoring the drawing context refreshes the frame, that the match light cache is released and the drills keep their own backgrounds. Compare repeated runs with the same window and device pixel ratio, after fonts have loaded. Record frame intervals alongside time spent in the drawing script.

### Expert approach and dives · 15 December 2026

1. Select Expert and bring the ball to either side outside the area. Watch the keeper as the first defender closes a route to goal. Hold the ball still and then move across the pitch. The keeper should make room for the defender to cover one post and return to the angle as the play moves.
2. Try the same approach twice with opposite C placements. Repeat with a drag and a quick shot. The keeper should take up a position from the same approach, hold that choice during the kick and wait 200 ms after contact before tracking the flight. Other players can still make contact.
3. Try a low diagonal drive and a high straight shot. Look for the keeper to stay higher on the diagonal and drop back on the straight ball. Check the ball, hands, save and rebound at both ends. A quick placed finish from closer in can still get past the keeper. Check the replay, pause and match report after each type of outcome.
4. Repeat a corner, a headed shot, a direct free kick and a shootout. Check that the new positioning applies only to open play in Expert Cup and leaves the two other levels, Local, Practice and all three drills unchanged.
5. On Expert, line up just outside the box with a defender closing from the inside shoulder. Aim high at the near post. Compare the keeper’s stance and how soon they extend with the same shot on a breakaway. Test a first touch and a quick turn. The stance should fade with cover and reset at restarts. Use the tests named `covered drive` and `marked drive` to compare first touches, opposite ends, teams, timing, physical contact and replay.

### Contested corners and replays · 15 December 2026

1. Choose Corners under Skill drills. Try each run, including one with very little space. Watch the runner and marker turn to the cross, dip, lift, reach with different legs and then land. Check the ball, both kits, the shadow and the marker at the near and far posts. Only the player who reaches the ball can redirect it.
2. In a match take a short corner. Neither player should start a jump. Cross on the next corner, then change direction to steer a player away in time to pull out. Try steering a header with both teams in Local. Pause just before contact and resume. Check the selected player, ball, height and direction.
3. Score from a cross and watch the slow replay. The incoming and outgoing paths should meet on the forehead. Check that the direction does not change before impact. Try a clearance, a lay-off, a save and a loose ball. The previous jump must disappear on a new restart or kick-off.
4. Repeat at the other end and in portrait. Look closely as the selection triangle and ball pass one another. The triangle should rise with the player without painting over the ball. In Local check both player labels and both goal areas.

### Drill selection · 15 December 2026

1. Open **Skill drills** and then **Personal bests** from the trophy. At 320×240, 256×320, 390×844 and 844×390 check all four choices and Close without scrolling. Repeat after earning medals. Check the corners of each playable row and open a drill from its number.
2. Confirm that the country stays selected. Use Up, Down, Home, End, Tab and Shift+Tab. Press Escape or tap the backdrop. Reopen, choose Corners, pause and return to the team menu. Focus should go back to whichever button opened the list.
3. Check the accessible description for each drill at a short height. It should include the goal of the drill, best score and medal thresholds. A played drill should have a single title. Check one point below each medal and verify that earning it moves the prompt to the next goal.
4. Repeat with blocked storage. Opening the list and exiting a partial run must leave all scores unchanged. The best complete run must remain visible as a session score. Verify that the Finishing and Passing toolbar switches still work before the first attempt.

### Following a goal · 15 December 2026

1. Score at both ends, first from open play and then from either flag. Wait at the flag for a few seconds before one kick. The replay should start with the taker in view, show the full wind-up and keep the ball, both posts and the finish inside the picture. Check the jumpers at contact.
2. Repeat on a narrow phone, a short landscape screen and a large monitor. Rotate during playback. Check the score, replay caption and Skip button against the path of the ball. Look for sudden jumps near the finish.
3. Move focus away from the window. Verify that the replay pauses in place. Resume, then Skip. Check the next kick-off, focus and score. Let a second replay end by itself. Both routes should preserve the recorded goal exactly once.

### Visibility behind the net · 15 December 2026

1. Watch a high drive and a headed goal in Cup and Local. As the ball crosses a post or the bar in the picture, look for a clear dark rim around the ball. The rest of the frame and net should stay in front of the players. A player screening a shot should still be visible inside the ball outline.
2. Verify that the selection triangles and P1/P2 labels disappear during playback. Check blur, resume and Skip. The ball, net and players should stay in the same order. The players should have their usual markers again at kick-off.
3. Repeat on a high-density phone. Look at both the static and moving camera sections. Check player movement, shadows, the score and the timer. Rotate during a hold and verify the field updates. Repeat with temporary canvas storage unavailable. Graphics should keep working.

### Header after a save · 15 December 2026

1. Test a high tip, a low parry and a rising ball dropping near an outfield player. Only show choices to a team that could get there. A tip out for a corner must leave the save feedback visible. Check the spoken save in Local for both keepers.
2. After a playable parry, use the attacker's shot key to head for goal and the defender's shot key to clear. Pass should find an outlet. Repeat at both ends and with a runner in an offside position. An offside touch still awards the defence a free kick.
3. Tap an inside corner of the net. Hold the tap briefly as the camera follows the save and release before header contact. Confirm the choice stays on that initial point. A cancelled or late gesture must leave the next possession alone. Pause, rotate and repeat on a small landscape screen. Check the goal, pause button and score remain clear of header buttons.
4. Repeat an ordinary pass, high cross and short corner. Check the rebound panel position and instruction clear with the flight. The regression tests include `rebound header`, `Rebound controls` and `Local tipped shots`.

### Corner marking and passing keys

1. Play corners from each flag, in both halves. Check Near, Centre and Far have bars. A longer bar means more starting distance from the runner to the assigned marker. Confirm the accessible names describe the space, including which route has the most. Keep Short separate. No controls should appear for a computer corner.
2. In Local check the key labels as each team. Follow each combination as shown. It must select that run, even after turning the screen before the kick. Move the defending player, pause and resume. The bars should still reflect the initial setup. The short pass, direct shot, header and clearance controls must still work.
3. Test a small landscape layout, portrait, forced colours and system fonts. Confirm all labels, bars, players and goal remain visible at the kick, including when the corner follows a keeper close-up. Check that changing the run does not change the chosen header. Compare identical deliveries in Corners training. Check that the bars clear on release and refresh on a new attempt.

### Expert saves at the instant of contact

1. With the shooter under pressure, hold the ball outside the area for the keeper to set. Try a high drive toward the near post, a shot at full extension and a low shot across the keeper. Check both teams and ends. Confirm a clean gather starts at the contact point and credits one save. A tip over the bar gives the attacking side a corner. A low parry stays live until recovery or a restart.
2. Repeat at 30, 60 and 120 simulation updates per second. Check the wind-up takes 140 ms, the keeper waits 200 ms after launch before reacting, and contact occurs before the whole ball goes out. A rising glove can meet a ball partway through the step. Judge the grasp at that instant even when the keeper continues to move.
3. Check that a late challenge with advantage recalled gives a free kick without an extra save. Make sure an ordinary save announces the right team and action. Recheck headers, lay-offs, both penalties, the three Cup levels and Local. The regression cases include `Expert glove meets`, `Expert catch needs` and `A set Expert keeper can hold`.
4. In both halves, try a close outfield block on either team at 30 steps per second with a display update only every 12 steps. Verify the strike and block are both audible once, then try pause, resume and mute. The next pass should sound ordinary.

### The first pass and a moving receiver

1. Enter Practice and Cup at 256×320, 333×505, 390×844, 320×240, 844×390 and on desktop. Check both ends. The taker, ball and a teammate should be clear of the HUD and map, even during the welcome message. Let it expire and check the view stays still.
2. Tap the midfielder's shirt or drag from the ball to that shirt. Both should select that midfielder ahead of a player further down the same line. Check the pass on the ground, contact, switch of control and report. Follow with an open-play pass while moving, then try Loft or Shift. Put an opponent in the lane to check interception.
3. Try a hold over 400 ms, a drag away and back, pause, a turnover, a canceled touch, a resize and a tap on the mini-map. None should send an unintended pass. Keep testing regular drags into space, shots, both halves, headers, corner buttons, defender switching, Rondo, penalties and a shared keyboard match.

### Receiving an open-play loft

1. In Practice pass from the centre with **E**. As the midfielder settles, use **Shift + E**. While the pass rises, try **E** for a lay-off, or a direction with **Space**. Repeat after rotating the display. Check that the action ends with this delivery. A ground pass should offer no header.
2. Try **Loft** and a shirt tap just a few strides away. The receiver should have a chance to play the pass. Use a stronger drag to invite a header. Check that a run away leaves the ball travelling freely, a defender in the lane can cut it out and an offside receiver still concedes the free kick.
3. Compare the point and height of contact at 30, 60 and 120 updates per second, with and without an aim. A soft chip may reach the chest. A controlled first touch must not add a completed pass to oneself.
4. Test near and distant headers on all three Cup levels. Verify keepers wait for ball movement and can set for a long header. Repeat from a corner and a live rebound. Check **Passing** drills, keeper distribution and an open-space pass keep their own flight.

### Open-play aerial movement

1. Cross to a named player in both halves, once unmarked and once with a defender close. Check the rising knee, trailing leg and arms as the players go up for a high ball. Follow the ball through the turn and landing. A low nod or chest control should keep the player near the ground.
2. Switch to a player moving out of range or steer the receiver away early. The player should abandon the jump. A late change while already airborne should still end in a landing. Restart, pause and repeat at the other end.
3. Replay a headed goal. Watch the ball reverse at the forehead, including on a standing touch after a canceled jump. Verify that goal replays at corners retain the original timing and the keeper remains in view.

### Support for an open-play cross

1. In Practice, pass from kick-off to a wide forward. Take the ball down the line, staying outside the width of the two posts. Repeat from each wing, in both halves and with each Local team. Look for a cutback runner and another arriving on the far side. Check that a defender can track each, a player can press, and neither human loses control.
2. Try **Shift + E** or **Shift + F/K** from wide near the area. Look for an onside target, then release movement and choose a header or a layoff. Try the same with **Loft** and a tap, then a stronger drag. Close defenders can block a cross, head clear or pressure a header. A rising chip should clear a defender a full stride away.
3. Check a central pass, a ground cutback, a pass to a visible shirt, a through ball, a keeper and each corner option. Those commands keep their own targeting. Run back inside while holding possession and check the two wide runs end. Check a deliberately offside receiver and a runner caught by the line at contact.

### Choosing a header before a cross

1. Stop wide of the box in Cup or Practice. Tap Loft. With the net visible, check the short prompt. Tap low near one post, then high near the other. The ring should move and the carrier should keep the ball. Try both halves in short landscape and portrait.
2. Tap a teammate or drag to that shirt. Repeat with Shift held and a mouse, and with E. A header should keep the spot if the attacker wins it. Change the spot on release or choose a layoff in flight. Check that the ball travels identically before contact with the header aimed or left automatic.
3. Try a direct shot, a pass back to midfield, a turnover and another possession. Repeat after cancelling, rotating, pausing and switching modes. No old target should return. Recheck corner lanes, rebounds, shootouts and the three drills.
4. When two players overlap, tap each shirt near its centre. A tap on the defender must not select the attacker behind it. A browser rounding the attacker's exact location down to a whole pixel should still accept the forward's visible shirt.

### Returning to a Cup

1. Win a quarterfinal and reload before Continue. Check the selected team, Resume Cup, focus, score and opponent. Close with Escape, return and start the semifinal. Win it on penalties. Repeat from the draw and after the next kick-off.
2. In All countries find your saved team, play another nation's Cup and return. Read the previous scores. Try a new Cup and leave its quarterfinal. Confirm the original final is still available. A new quarterfinal victory should start a new path.
3. Finish or lose a resumed Cup. Only the completed or eliminated run should disappear. Check that practice, local matches, shootout, medals and settings are independent.
4. Repeat with blocked or full storage, malformed data and an older tab. Playing must still work. Check the warning, scroll position, Tab and Shift+Tab at phone and desktop sizes. Check both flags and score lines in the resume dialog. At very short heights the detailed scores are available in the draw.

### Grandstands on a moving camera

1. Play on both wings in each half. Look behind the goal from a corner and follow an open-play cross, a replay and the half-time shot. Compare at standard and high pixel density. Check the shirt colors, aisles and raised flags.
2. Repeat without offscreen canvas support and after a canvas restore. The direct drawing path should work with the same crowd and no gameplay change.
3. Return to the menu, restart and enter practice. Confirm the sheets do not accumulate, that there is no extra wait on the first cross, and that drills and standalone shootouts need no sheets.

### Reading a drive near the penalty area

1. On Standard and Assisted, hold the ball just outside the area with a defender on your inside shoulder. Check the keeper sets gradually. Compare both goals in both halves and repeat with the other side shooting.
2. From the same approach, vary the queued height and side. The keeper must hold the same line before launch and wait for the visible ball before moving to intercept. High and low shots should use the same reaction interval.
3. Shoot on the first touch, beat the marker or play the extra pass. Compare with an uncontested chance, a corner header and a shootout. Repeat Expert, Practice and Local to check their existing rules.
4. Carry the ball towards the edge of the box. When the keeper and marker favour the same post, compare an early finish across the keeper with a long hold of C. Watch the marker close the gap at a running pace, shorten the final stride and turn only after the shot goes by.
5. Vary the aim and shot height after the same approach. The marker’s position should match up to the strike. Play sideways from the same spot, check for a rising pass, then return the ball and try a first-time shot.
6. On Standard and Expert let one defender cover the near post, then take time to place a drive across goal. Look for the keeper to shuffle away from the covered side and shorten the last step. The defender should hold the lane. Try the same approach with the other side covered, then with two markers in balance. Try again with the marker behind you or recovering from a tackle.
7. From the same start, shoot straight away or play a pass with E. Repeat the pass with a tap while the teammate is visible. When the ball comes back, the keeper should read the new approach. Repeat at both ends on Assisted and in a two-player match to check those keepers retain their usual positioning.

### Loft from the wing

1. In Practice or Cup, carry the ball wide of the penalty area. Arm Loft on touch or hold Shift. The runner should be visible without extra arrows or a predicted path.
2. Tap the net to choose a heading target and tap the runner. Repeat from the same positions with E. Compare the receiver, power and aim. Tap a different player to switch recipients. A drag should still use your chosen strength.
3. Cancel, pause, switch possession and try a corner. The line should clear. Repeat with a defender covering the runner and compare first touches at different distances.

### Tapping a player

- At kick-off in Cup and Practice, tap the midfielder’s shirt. Compare a tap on another teammate, E, a drag and a cancelled gesture.
- In open play, switch Loft on and tap the net. Tap a runner’s shirt to cross. Verify the chosen teammate and heading direction. Pause, lose possession or switch Loft off. Check for stale input.
- Try both playing directions. The map should leave the shirts clear. In Local, check that F and K still pass and the players’ labels stay clear of the scoreboard.

### Passing near the pitch map

1. Try a short landscape view and a narrow portrait view. Carry the ball towards the box until a supporting player comes up the right. Let their shirt move through the old map position. Check the map moves away or disappears before you tap the shirt. The named pass should still leave the ground.
2. Let the player run out of that space. The map can stay where it moved. Watch for overlap with a post, the ball, the active player, Loft or a header button. Rotate the display and try the other end of the pitch.
3. Tap the visible map itself and cancel a drag. Neither should send a pass to a player underneath. Check that switching M off immediately clears the map area. Switch back on and repeat in Practice. In Local verify both controlled players stay clear.


### Free kicks drill · 15 December 2026

1. Open **Skill drills** with the keyboard. Press End, Enter and wait 15 seconds. Confirm the ball stays still while the runners move, with no countdown until contact. Hold C, aim across goal and towards the attacking end, then release. Try again after a pause, blur, resize and pointer cancellation.
2. On a wide kick, compare an early cross with one after **Ready to cross**. Tap the goal to steer a header, adjust your aim, then tap a runner. Try Shift + E, a direction and Space in flight, a short E pass and a direct drag onto the net.
3. Shoot first on an indirect kick and check the second-touch rule. Play the short pass and try an immediate shot, a return to the taker and a rebound. Check the switch of ends after three chances. Time out with possession and try a last-second shot. Pause during review. No input should affect the next kick.
4. Confirm goals earn 100, saves 50 and blocks 25. Combine a block and a goal in one chance. Check only the best outcome counts, the six scores add up, the tip matches the action taken, and keyboard focus reaches **Try again**. Restart should preserve the current set and **Try again** should cycle through three sets.
5. Check records in a fresh session, with a previous high score and with unavailable or malformed storage. Abandon a partial set. Cup progress and all other personal bests should stay unchanged. Try each layout from the drill chooser with normal and reduced motion.

### Blocks and deflections · 15 December 2026

1. After receiving a pass, face a close marker and shoot hard. Compare hitting the player squarely with clipping the outside of a shoulder. Watch for “Blocked by” and a change of possession on the first, “Deflected by” and a live ball on the second. In Local check P1 and P2. Listen for one strike and one impact. Pause during the rebound and resume.
2. Try both ends in both halves. Follow the original shooter and the nearest defender to a loose ball. A recovery should clear the deflection cue, credit no pass and let the winner play immediately. A player offside when the shot was struck can still be penalised. Test a late challenge with a pending advantage.
3. Watch the keeper collect a ball turned back towards the net. Check the original shot counts once, with a save only for stopping a ball heading into the goal. A deflection across the line outside the goal should give the attackers a corner. Check the crowded box and heading controls after the restart.
4. Check the scoring shirt on the report for a shot going in off a defender. A shot already on target stays with the shooter. A shot going wide that is redirected into goal should be an own goal. Confirm the score changes once. Repeat on narrow portrait and landscape screens at different frame rates.

### Waiting to take a kick · 15 December 2026

1. In Cup, wait six seconds over a kick-off. Toggle the map off and on. Pause, resume, rotate and tap a teammate. The map and pass target must stay in their visible positions, and the player should start the wind-up on the next frame. Repeat with a drag, a cancelled drag and E.
2. Take a corner after a long wait. Focus the near option, hover a different lane and change the selected header. Check the route, selected target, highlighted option, ball and first step of the runners. Try the tap and keyboard controls. Check the kick still works after a display density change and after the drawing context is restored.
3. At a direct, indirect, wide and deep free kick, let the runs finish. Confirm the runners, defenders and camera settle before the pitch stops redrawing. Compare a quick restart with one after six seconds. Test C and a direction for a direct shot, E for a short routine and Shift+E on a wide kick. Check the wall jump, pass and cross from first touch.
4. Compare behaviour during an opponent restart and a local match where one person moves a defender. A waiting taker must never freeze a live run or another player's controls. Check the ball and wind-up on both slower and high-refresh screens.

### Receiving the ball in the keeper’s hands · 16 December 2026

1. Send in a near-post corner and a wide free kick in Practice, Cup and Local. Watch a caught header in both halves. The ball should meet the keeper at its incoming height and move into the hands over the next 180 ms. Check at normal speed, frame by frame and in a replay that includes the save.
2. Try a lofted pass into the area, a ball at a stationary opponent’s feet, a penalty and a shootout save. The gather should start at contact, even if the keeper stayed on the line. Check the change of ends and the next shootout kick for stale positions.
3. After one catch, pass immediately. After another, hold and kick long. The physical ball stays playable throughout the gather. Both kicks should leave the boot on time and rise. Also check a deflected shot, a tip over the bar and a teammate’s deliberate back-pass. Neither a loose ball nor a keeper playing with their feet should stick to the gloves.

### Shot speed and second chances · 17 December 2026

1. In Practice, send a soft shot at a standing keeper and compare a close-range drive at the same spot. Look for a clean gather on the first and a ball moving back out on the second. Repeat a hard drive from much farther out. Compare the speed at contact after air resistance and any bounce.
2. In Cup and Local, strike across the keeper. Compare a catch with both hands behind the ball, a low parry through the box and a fingertip touch over the bar. Check the last touch, one save, no hand timer after a spill, offside on the follow-up and the right corner taker. Repeat at the other end.
3. Try a fast cross and a deliberate pass back. A keeper can push the cross away without earning a shot save. The pass back stays out of the hands.
4. Save a regulation penalty, chase the loose ball and try another shot. In a shootout check that a fast save can rebound through the result animation, pause freezes it and nobody can follow in. The kick should count once, the next ball should start on the spot and regulation statistics should stay unchanged.

### Hard outfield blocks · 17 December 2026

1. Face a close marker and aim at their legs. Compare a soft shot with a full drive against the same player. Check for one shot and an interception. The soft ball can settle, while the hard one should leave a loose rebound. See which side wins it.
2. Repeat the hard shot at an angle, with the defender backing up, stepping in and moving across the shot. Watch the deflection direction, team notice and second touch. A player who arrives after the ball has already passed should get no credit.
3. Shoot through a teammate, then repeat with the teammate offside. Verify the last touch, restart, goal credit and whether another attacker was offside when the first teammate redirected the ball. A defensive deflection should retain the original line.
4. Compare both ends, a jumping wall, a shot after a foul and a last chance before half time. A deflection can change the ball’s direction. It must never create an additional shot, a completed pass or another goal on its own.

### Keeper reach and recovery · 17 December 2026

1. Drive a ball down the middle, then send a softer ball along the same line. Pause at contact. The keeper should get a hand to both, draw in the catch and leave the rebound free. Check the ball stays between the gloves through the recovery. Distribute immediately, then repeat after holding.
2. Try a high drive, a shot just outside the keeper's reach and a low strike from close range. Change ends and repeat. A clean goal must clear the gloves. Changing the aim during preparation should give the keeper no advance knowledge of the destination.
3. Score on a follow-up to a hard save. Look for a turn at the glove in the replay. Check the same action at 30, 60 and 120 display frames per second and with reduced motion. The live simulation should keep the same clock and the score should count once.
4. Compare regulation and shootout attempts, a corner headed straight at the keeper and a deliberate backpass. The animation cannot give the keeper permission to handle a ball. Check that taking the next kick or starting a new period clears the previous reach.

### Upper-body blocks · 17 December 2026

1. Place one runner between the shooter and the net. Repeat a rising strike through the shirt, across a shoulder, at head height and just over the head. Check both teams and a moving blocker. The ball must clear the last attempt. A soft chest contact can settle. A firm hit leaves a playable rebound.
2. Watch boots, shoulders and ball on an angled deflection in play and again in a goal replay. Compare both ends at 30, 60 and 120 Hz. The body should give at the impact and recover. No extra pass or shot should be counted.
3. Direct a wide free kick onto the middle run. Check the scorer and the Header label on a goal that nicks the head of a jumping defender. Compare a redirected miss scored as an own goal. Verify a new restart clears all previous contact poses.
4. Try all the indirect free kicks with a high finish after the layoff. On a far-post corner, compare automatic direction with a high header across goal. A defender can block one of these. Check the timed run and all three target lanes remain playable.

### Hurried interceptions · 17 December 2026

1. Play a firm pass with a marker directly in front of the passer, then put the marker just outside the path. Check a true block before the passer has finished the kick. On a near miss the ball should reach the intended player. Repeat on both sides, in Local and with a different teammate in the way.
2. Give a marker time to move with a straight pass, then run toward it and across it. Compare the catch at the foot with a faster glance or a sideways deflection. Watch rising passes at shin, chest and head height. Check the point of contact and the planted foot at 30, 60 and 120 Hz.
3. Chase a loose ball with either team. Check “Loose ball!” and the recovery message. A ricochet should not count as a shot, save or completed pass. Interception credit belongs to a recovery by the opposition. Test an offside attacker, an earlier foul under advantage, a deflected own goal and a pass at the whistle.

### Receiving in stride · 17 December 2026

1. In Practice press **E**, wait for the midfielder, then press **Shift + E**. Watch the first touch and the fullback running toward the dropping ball. Compare with a loft to a marked striker. A defender can get there first. Check both the raised boot and the single headed contact in a replay.
2. In local play use **F** or **K** from kick-off. Turn sharply after receiving. Try a return pass and a shot as the ball arrives. The ball should move around the player and leave the boot once. An immediate pass should still be possible while the receiving leg is raised.
3. Run across a pass from either side. A pass beyond the boot should roll through. The leg should settle over a stride without a capture, shot or completed pass. Repeat with 30, 60 and 120 updates per second.
4. On a portrait phone, drag partway toward a teammate from midfield, then repeat well beyond them toward the net. Verify a pass and a shot respectively. On a short landscape phone, check that the local aiming readout stays clear of Pause while the camera catches up.

### Keeper at the penalty-area line · 17 December 2026

1. In Local take the keeper up to the edge of the box. Play a slow ball towards them, then drive one in. Look for a catch or a live parry as the ball reaches the line. Repeat on each side of the area and with the keeper reaching back from outside. Check the ball against the line during the gather and when running out to distribute.
2. Play the same balls straight at a keeper beyond the area. A low ball can meet a boot. A rising shot can hit the chest or glance off the head. A drive outside the area should rebound without a hand save or the release countdown. Look for the first touch and follow-through in a replay.
3. Return a kick and a throw-in directly to the keeper. Compare with a header back to the keeper and an accidental deflection. The keeper may handle the last two in the area. Collecting a pass should leave the match report’s shot saves unchanged.
4. With the ball in hand, run along the line and try both an immediate pass and a late release. Repeat on the other end after half-time. Check that holding past eight seconds still gives a corner. In a shootout the caught ball should stay with the keeper while the result is shown.

### Closing a passing lane · 17 December 2026

1. In Local, pass across midfield with a defender a step off the route. Stay beside the lane, run away, step across and then run across too early. Watch the defender’s nearer boot lift. Only a player who reaches the ball should take control. Check the same sequence after switching ends.
2. Compare a short pass across the defender’s feet with a longer pass that drops to thigh height. A defender already in line can meet the shorter pass before the passer finishes the kick. A firm ball can still glance off the player and stay live. Check the toe, ball and shadow through contact and the turn on the next touch.
3. From a central free kick, play a quick one-two. Repeat with a pause before the return. The marker should have time to move into the lane on the slower play. Steer that marker away and try the delayed pass again.
4. Review an interception leading to a goal. The ball should meet the same foot in the replay. Check the pass attempt, completion, interception and foul totals. Try both touch orientations with motion reduced and a keyboard on a wide screen.

### Following a rebound · 17 December 2026

1. Shoot hard and straight from close range. Watch the ball leave the gloves. When it hits the shooter during the follow-through, it should bounce from the leg and stay in play. If the keeper gathers it, check for one attempt and one save.
2. Drive across the keeper with a runner approaching. Repeat from both ends. Try running across the return, pursuing it from behind and staying outside its path. Either side can win the ball. Follow a low touch into a quick shot or clearance.
3. Shoot through two defenders. A fast deflection can glance off both. A player standing to one side should stay clear. Check the last touch for a corner, an on-target goal and a redirected miss. The same shot should only earn one interception.
4. Watch a replay that includes the rebound. Check where the ball meets a glove, a leg and the receiving foot. Confirm that an offside runner still gets whistled after a save, and that a shootout kick ends at the save.

### Bringing down a header · 17 December 2026

1. Loft a pass into midfield. Run across the pitch or check back just as the ball comes down. Repeat with a tap and with both Local teams. Watch the ball leave the forehead along the run. The possession ring should wait for the next touch.
2. Head into a marker and then away from them. Check the near leg as the ball drops, including a runner still landing. The marker can win the first ball. The player who nudges it down gets no extra completed pass for taking the next touch.
3. Near each touchline, release movement with a defender in front. Check that the automatic touch looks for space on the pitch. Change ends and repeat. Compare live play and replay around the header and the first touch.
4. In each Corner drill set, choose the free run and a lay-off. A teammate should come to the ball. Check the result if a defender wins it, if it runs loose, and if the pass connects. Try a headed shot from the same flag and check that the keeper can catch or parry it.

### Turning with the ball · 17 December 2026

1. Hold a forward run, reverse and release. Repeat with a sharp turn just as the pass arrives. The runner should react immediately and the ball should take a short arc around the boot. Try both teams and repeat near a touchline.
2. Start a pass and a shot at different points in the turn. Check that the kick starts where the ball was, leaves in the chosen direction and counts once. Watch a replay through a cut, then pause and resume during a kick.
3. Catch a slow shot, turn back toward goal and release a pass across the field. Compare with an immediate pass. Check the gloves, the pass target and the timer. Play a deliberate kicked return to the keeper. Reverse while dribbling and check that no hand clock starts.

### Tackles in stride · 17 December 2026

1. Dribble straight at an opponent. Look for the nearest boot to meet the ball on a clean tackle. Check that the ball stays on the same side at first and rolls round with the winner when they turn. Compare the same moment in a goal replay.
2. Turn or play a pass across the pitch just as the defender starts to reach. Try starting the pass later. The carrier can escape until contact. A pass already in flight can still be intercepted. A missed challenge should leave time to run past.
3. In Local, steer the defender away as the challenge begins. Repeat on the other side with a step toward the ball. Hold the ball by both corner flags. The defender should come around the shoulder. Turn upfield after winning it and watch the line.
4. After a catch keep the keeper stationary. An opponent should still have to wait for release. Compare with a loose ball left by a stationary forward inside the area, which the keeper can claim.

### Controlling the drop · 17 December 2026

1. From a throw-in, aim for a marked teammate. Let the receiver move, then repeat while steering away. Check the landing point, who gets a boot there, and whether a nearby opponent can take the loose ball. Try both touchlines.
2. Float a midfield free kick to a teammate. The receiver should watch it, lift a leg as it drops and bring the ball down or miss if you run away. Switch sides and try a first-time pass. Check the pass count after a teammate controls the ball and after an interception.
3. Cross from both corner flags. Look for the planned runs and head one at goal. On another cross, pull the runner out of the jump. A defender can take a touch, the ball can skip through or someone can meet it after a bounce. A distant runner should never gain possession. Compare the boots and ball around the first touch in a goal replay.

### Chest control and deflections · 17 December 2026

1. Send a rising pass at a teammate, then at a defender. Try a slower pass, a hard drive and a ball just wide of the shoulder. Watch for control at the shirt, a loose rebound or a clean miss. Repeat with a falling ball that reaches a leg.
2. Play a quick return as soon as the receiver controls the ball. Check the start of the kick and count one completed pass. Deflect the next hard pass. Either team can recover it. The deflection alone earns neither a completion nor an interception.
3. Press the keeper during a clearance. A rising ball can strike a forehead in its path. Steer wide of the flight, then try aiming a deliberate header as the clearance drops. Compare the moving player and the ball on both sides of impact in a replay.

### Following a low block · 17 December 2026

1. Shoot low across the path of a running defender. Try the same ball across a teammate and a pass across a player cutting in from either side. Watch the reaching leg on the last step, throughout contact and as the rebound runs away. It should meet the same ball in replay. Check that the planted leg keeps its stride.
2. Aim over the player. A clearly high shot should leave the legs running normally. Drop a hard cross just in front of a marker. The thigh can rise as the ball drops. A glancing touch should leave the ball available to both teams.
3. At 30 frames per second, repeat a short hard pass into a crowd. Watch for contact before the rebound. If a different player already has possession, or play has restarted, the view should show that new state immediately. Repeat at normal speed and pause on either side of the block.

### Repeated finishes · 17 December 2026

1. In Standard or Expert Cup play, approach the box from an angle and place two drives across goal. Both must stay in flight long enough for the keeper to see them. Approach again. Watch for a small step toward the far post. Try the same sequence at the near post. Repeat from the other wing after half-time.
2. Change the third aim at the last moment. Check that the keeper starts from the same spot with either aim. A switch can leave the keeper wrong-footed. The next approach should start from the usual angle. Try a close-range finish, a central shot, an early block and a direct free kick.
3. At contact, compare a quick drive with a slower ball into the body. Check the glove and the rebound, then review the save count. Start a new match. Confirm that neither keeper carries the previous pattern over and that Assisted, Local and practice still use their usual positioning.

### Height at the crossbar · 17 December 2026

1. Aim just below the bar, at its lower edge and just over it in Finishing and from a central free kick. A shot needs space for the entire ball to cross. Try both goals. The forecast assumes a clear path.
2. Repeat in open play. Check a high fingertip save from a wide angle and a lower, slower drive into the body. Check that a block, tip or parry sends the ball away from that contact and the original placement no longer steers the result. After a miss, take a short goal kick and watch the new flight.

### Goal kicks after a wide shot · 17 December 2026

1. Send the ball wide near a corner flag. Wait for the goal kick. Check that the view moves towards the keeper while the ball is out, then stays still with the keeper and ball in the clear. Repeat at both ends, including when the computer takes it.
2. Skip the notice early by key and by touch. Immediately aim and pass. Check the direction of the first touch. Try Local on a short phone, rotate during the notice and try again with reduced motion. Check pause freezes the view. One instruction should name the kick when you take it and the opponent’s restart should still be announced.

### First touch from a long drive · 17 December 2026

1. Try an early shot from the other half. Aim through a space beside a defender. A rolling ball outside the reach of the leg should carry on. Try again with a player running across the ball. A player who traps it can return it immediately from the point of contact.
2. Try a firm drive into a defender and a slow ball that rises into the shirt. Check the change of direction on the fast hit and the first controlled touch on the soft one. In a replay, watch the path at the leg or shirt and a quick return. Repeat towards the other end. Confirm that a keeper who gets to the slow ball can still hold it.

### Feedback on a change of play · 17 December 2026

1. Pass straight to the opposition. At the first touch check that the pass confirmation ends. Try a short one-two with your own team. A successful pass may keep its confirmation briefly through the first touch. Repeating it should not keep the notice up indefinitely.
2. Give the computer keeper a slow shot and watch for the outlet. Both the visible save message and the keeper status should clear when play resumes. Do the same with a user keeper and confirm the pass message takes over. Repeat in Local with both teams, check the player labels and then try a tip, a parry, a block and a header.

### A high diving save · 17 December 2026

1. In a Cup game with a defender nearby, aim high to one side. Watch the keeper spring and extend the upper hand to a fast shot. The opposite arm balances the dive. On a high shot within catching reach, look for both hands coming together. Repeat from the opposite side and after the break.
2. Try the same finish from a little further back. A ball that stays beyond reach should clear the gloves in midair. For shots that do make contact, compare the live view with the replay. The ball should change direction at the glove. Try a low save and a quick return too.
3. In the Cup, try the descending shot from 295 units out, across by 39 and at a height of 39 with 40% power. On Standard and Assisted, without time to set both feet, the keeper should touch the ball above the head just before the ball leaves reach. Raise the finish to 40.5. The ball should pass over the glove. Switch teams and ends and run at 30, 60, 120 and 240 updates per second. The replay of the tip should put the ball at the same glove as the live save.

### Pace at a low save · 17 December 2026

1. Use the clear central Expert Cup setup, aim 23 units to one side and send a low drive at full power. At a range of 186, the moving glove should parry it at just over 450 pitch units per second. At 187, the keeper should catch it just under 450. Compare both teams and ends. Each counts as one save. Check the ball against the hands in live play and replay.
2. Let a keeper retreat while a shot bounces. The arrival speed should include the loss at the bounce. Try a closing keeper who meets a descending shot just before it lands. The downward speed still counts on that save. Repeat with an earlier drive wide of the hand. Check for daylight in the replay, and no save on the report. Run these examples at 30, 60 and 120 updates per second.

### Finish the play when the ball goes out · 17 December 2026

1. Tip a shot over. Watch the keeper release the reaching hand and land while the corner notice is on screen. Switch tabs halfway through the notice and resume. The ball, keeper and timer should pick up where you left them. Skip a second notice. Check for the same restart team, time, flag and save count.
2. Try a shot just outside either post and one dropping onto the net. Watch the ball slow against the side or roof. A direct throw into goal stays inside the net with no score. A low miss can bounce off the boards. A high miss can disappear into the stands.
3. Let a cross go over a line. Airborne players land and those still preparing to jump relax. Check a wall, a block and a throw too. Try both ends at 30, 60 and 120 updates per second. Verify the ball at the restart spot and the clock and first touch with both the automatic setup and the setup button.

### Cover the familiar post · 17 December 2026

In a Standard or Expert Cup, bring the ball in from the wing twice, settle near the edge of the box and drive toward the same post. Let the keeper see both shots. On the third approach check the keeper’s first step before the kick, then the glove and deflection. Try a higher finish and a switch across goal. The same visible approach should draw the same early step even with a different aim. The keeper can commit to the wrong side. Try both teams after half-time. An immediate block, a central approach, a set piece and an Assisted game should not trigger this particular adjustment.

### Watch the byline while choosing the restart · 17 December 2026

Tip the ball over for a corner and send it wide for a goal kick. Check both ends. In landscape the notice should be on the opposite side of the screen. In portrait look for it at the other end, clear of the attack direction. The button should stay put as the camera tracks the ball. Rotate, pause, resume, activate the button early and wait for the automatic restart. Check the team or local player on short screens, the longer instructions where space allows, and the visible 44-pixel button. Try a throw and an offside decision next. The usual notices and restart controls should still appear.

### Follow the finish · 17 December 2026

Score high into the side and low down the middle. Look from both ends in play and replay. The ball should continue beyond the line, push the net locally, stay inside and settle. The posts should stay fixed. Check a delayed corner header, an own goal, a wide shot and a tip over the bar. Pause during a celebration, resume, skip and allow an automatic kickoff. Expect one goal and the correct next team. In a narrow view the goal call and attack direction should leave the ball visible.

### Read the first marker · 17 December 2026

In a Standard or Expert Cup dribble toward the edge of the area on one side. Place two clear shots at the near post. On the next similar run watch the first defender move across as the ball settles. Shoot while moving, cut back to a supporting player, and try aiming across the marker. The defender should take the same approach for either aim until the shot leaves the boot. Check the opposite wing after halftime. Try Assisted, Practice and Local for the usual behaviour.

### Shot after a missed tackle · 17 December 2026

Beat the first challenge near goal. Shoot across the marker before they recover. Try hitting the planted leg and then leaving a little more room outside it. A shot against the leg should change direction and lose speed. The player should finish their step and have to wait before trying to win the ball again. On replay, watch which boot makes contact. Try a high effort and a ball beside the shoulder. Check both teams and halves.

### Second touch after a header · 17 December 2026

1. In a corner drill or match, lay the ball back across a marker. A player in the way can cushion the ball at chest height or glance it away with their head. Check that only one player gets to aim the header.
2. Compare a short layoff with a longer one. Look for the ball clearing the nearest marker when there is room. A player under the landing point can still get there first.
3. Try heading down into space. Keep running and look for a second touch. From a final corner, time the two-second finishing opportunity from the teammate's control.

### A pass into a player still recovering · 17 December 2026

After a challenge or quick turnover, play a pass across the opponent's planted leg. Check for a change of direction and a slower loose ball. A player still recovering should get no automatic control, pass completion or tackle credit. Play wider and check that the ball stays on course. Try a similar rebound after the goalkeeper has parried. The original save should count once.

### Ball behind a player · 17 December 2026

Watch a crowded corner, midfield chest control and a save at the near post. Follow the ball live and in replay. The thin ring should identify the ball when a shirt or two legs obscure most of it. Look for a second ring, a displaced centre or a lingering mark on open grass. Try landscape and portrait with the same team colours.

### Keeper against a dribble · 17 December 2026

In Practice, carry the ball straight into the goalkeeper with no other defender in reach. Look for the gloves lowering to meet the exposed ball, one tackle and the keeper's pass out. Repeat with a wide run, a turn away and an early shot or pass. Try Local in both directions. There should be no player pulled out of the way for a distant pickup, no extra save on the dribble and no early change of possession during a protected touch. Check that the gloves and ball meet at the same time in a recorded sequence.

### First strides under pressure · 17 December 2026

Receive just in front of a marker. Carry straight past the near boot, then mirror the approach. Check that the player follows the input, with the ball rolling towards the open side and back into stride. Try stopping, cutting across, passing or shooting during the roll. Watch the ball in replay. A defender behind the carrier or a clear lane should leave the dribble alone.

### First touch at the keeper · 17 December 2026

Take a rebound just ahead of a keeper in the area. Try an immediate shot, a short pass, a turn away and a direct run. The players should slow down as they meet. The opponent should be able to win an exposed ball once the initial control finishes. Look for an early turnover, players going through one another, a gap between the gloves and the ball at the gather, or a penalty on a keeper who should have held position. Check a diagonal exit in both directions. A keeper beaten by a turn should have room to recover.

### Crossing a supporting run · 17 December 2026

Dribble past a team-mate at midfield and near either sideline. Try it in both directions and in both halves. The runner should step clear without stopping the carrier or crossing the line. Look for a pass while they move. Stop, cut and try a shot instead. Watch the same movement on replay. Check that the team-mate takes up their position again after possession changes and the player on the other keyboard can still defend.

### Contact on the run · 17 December 2026

Pick up a loose ball, give it time to settle and run straight for several steps. The boots should take turns brushing the near side of the ball. Watch at walking pace, on a bend, in a quick cut and as the player slows or strikes it. The planted foot should stay on the turf. On a sharp turn, allow a gap while the ball rolls round. Check a slow replay and the same sequence in the opposite half. Compare a team-mate running without the ball and a keeper carrying in the hands.

### Marking the first touch · 17 December 2026

In Local, receive and run straight past a defender holding position. Try it in midfield and on both touchlines. The defender should take short steps on the side that has room. The carrier should keep the chosen direction. Reverse the run, rush the carrier with the other keyboard, then try a quick shot and a pass. Look for a planted foot as the defender stops. Check replay at half a step and confirm that normal tackles return when protection expires. A keeper in the area and a planted free-kick wall should keep their usual behaviour.

In Local, carry the ball into a second player after first-touch protection expires. If the defender misses the tackle but the ball strikes their boot, watch for a short rebound and a free ball between the players. A direct charge should send it back. Come in just off the line of the run to send it sideways. Let each player recover one. Try both ends, both halves and a deflection over the touchline. Check the last touch, throw-in, pass count and saves. An early pass or turn should still get through. Replay a quick recovery and check that the ball is free on the blocking foot even if the same runner wins it again.

### Local setup · 20 December 2026

From Multiplayer, use only Tab, Enter, the arrow keys and letters to choose teams. Try typing “fra” and “jap” in the two country lists. Make sure Escape can dismiss a native list and takes you back to Multiplayer from a button. Try the longest names, the same colour on both sides, the first and last countries, and a match with forced colours. Check both shirt colours, markers and all three ratings. A team already in use should be unavailable.

Start from the smallest landscape window. Check that every control can come into view with focus and the start button stays available. Scroll through the keys, return to the menu and reopen. The heading should be focused at the top. Change the length, start, try a pass and a shot for each side, check the switch of ends, finish and start a rematch. Try entering the Cup next and check the shared length.

### Seeing a save at lower frame rates · 20 December 2026

Watch a low drive hit both gloves and a higher shot turn over the bar. Compare with a slow shot held close to the chest. Try a shot or hard pass against a planted leg, a shirt or a forehead, and a close dribble that comes straight back to the runner. Watch at 60, 30, 24 and 20 frames per second, and after a short stall. The ball should touch the player before the rebound. Look for a jump on the next frame, a second copy of the ball, or a player far away who stops for that frame.

A new owner, a second block, a restart or an interruption can take priority over a skipped frame. Pause just after a save and resume. Check the actual owner, who can take the next kick, the direction of play, the clock and the save count. A shootout save finishes that kick. A parry in open play stays live.

### Goal frame and second balls · 20 December 2026

Use precise shots from both ends. Move a little at a time near the inside of a post or the underside of the bar. Check the marker, shot height and words for a clear goal, a glancing goal, a return and a clear miss. Try a short shot that cannot reach the selected height. Test the same shots in portrait and landscape. At a lower frame rate, look for the ball on the upright before the rebound or goal and listen for one contact. Pause, resume and play the replay. Check that the event is counted only once.

Put a player in the path before the frame. Then move them to where the return lands. Check a catch, a high tip, a block, a headed finish, a clearance and a lay-off. Move a step late so the ball drops below heading reach. Repeat with an offside attacker and a restart taker. Check scorer, save count, possession, restart and the side that can attack the return.

Try a direct inswinging corner from both flags. Vary the keeper's starting position. Play a shot at the whistle, a penalty after time expires, a shootout kick and a Finishing target. Compare a ball that clips the frame on its way in with one that returns to the pitch.

### Keeper on the last penalty · 20 December 2026

In Local play, compare a penalty taken with a minute left and one that extends a half. Test both teams attacking either end. Keep the keeper in the centre for a central shot, then move along the line to meet a wider shot. Repeat with a soft attempt and a full-power strike. Check the keeper's gloves, hand possession, rebound direction, save count and the result board. At the whistle, let the ball come back to the taker. They can stop it but they cannot kick again.

Pause after the first touch and resume. Check the action, clock and save feedback. Try an effort that the keeper can only tip. Check a return off the bar, a high clearance and an effort that goes in. Only the goal gets a replay. The last shot cannot earn both a goal and a save. Verify the next half, the normal full-time result and a Cup tie leading to the first shootout kick. Try a late free kick, a corner and a normal shootout to check the other rules.

### Saves at the whistle · 20 December 2026

Finish either half with a soft shot into the keeper's hands. Try one a fraction earlier and another just before half-time with the ball still in flight. Check the gloves take the ball, both arms fold smoothly, the catch settles against the body and the result follows. A catch that has already settled should go straight to the panel. Pause on contact and resume.

Check a turning keeper, a low ball, a high cross, a shot from an angle and a header. A fast drive can rebound and still go in. In a tied Cup game the shootout starts after the reaction. The first kick should remain available and the last save should count only once.

At 45 minutes also check a loose ball collected after a free kick hits the wall. The gather should still be visible. The keeper should have no chance to release the ball and no extra save in the report.

### Following a runner with two fingers · 20 December 2026

On a touch screen in Practice, pass to a midfielder. Drag from them to a forward. Check the number next to **PASS TO**. Keep the first finger still, tap **Loft** with the other hand, wait a second and release while the camera moves. The number should follow that runner. Try lifting either finger first. An opponent can still win the ball.

Try another pass, then change the aim to the goal, switch Loft off, pause, cancel or let a defender take over. The previous selection should be gone. With a single finger a short touch follows the shirt and a long drag can still become a shot. Try a pass into space and a shot across the goal with no number in the guide. Repeat in portrait and landscape.

### Pitch lighting on slower displays · 20 December 2026

Play through a kickoff and a crowded corner on a high-density screen. Watch the light across the grass while the camera tracks the ball. Change orientation, pause, resume, open a skill drill and return to the match. The light should cover the new view without a border, a flash or a change in the detail of the ball and players.

For profiling, measure open play separately from a corner. Record the browser, size, pixel density, load, speed of the fixed light draw, total frame times and the slowest frames. The renderer may reuse a layer after repeated slow draws. Test losing the graphics context and verify that leaving the match releases the old layer.

### Second shots after a save · 20 December 2026

In a match with another attacker near the box, drive a shot at the keeper. As soon as it comes out, try a quick shot straight at the recovering keeper. Look for the ricochet from a boot, shin or shirt. Follow the rebound again. A slower second shot can also hit a foot before the keeper is ready to catch it.

Try placing the second attempt to either side. The keeper cannot use a full catching reach during recovery. A shot over a crouching keeper or around a planted leg can go in. Inspect the report. A blocked follow-up on target can add another save. A touch that fails to prevent a goal earns none. A pass off the keeper's leg also remains a pass.

Repeat from the other end and at a lower frame rate. Watch the first touch in the replay if the ball went in. On a penalty after time, a second deflection off the keeper should neither extend the clock nor give the taker another shot.

### Close passes at a keeper · 20 December 2026

In Local, get a defender and the keeper between the forward and the goal. Play to a free runner beside the keeper and then try to play through the keeper. If the ball meets the gloves first, a slower pass is gathered and a hard one is knocked loose. Try a sharp cutback from the byline. The ball should turn in front of the keeper and remain playable. Check the report for the pass. It should not award a shot or a save.

Send a teammate’s pass back to the keeper at a narrow angle. Look for a first touch at the feet and one completed pass. Repeat from the other end and at the edge of the penalty area. A player already past the keeper can still find the runner. Try a shot that clips a defender on the way in and check that the keeper can follow a high deflection.

### Match length in Settings · 20 December 2026

Start at the home screen and open Settings. Read the selected length before interacting with it, then Tab from Map to the field. The current value, arrow and focus outline must be visible in both light and dark browser themes. Try a 320×240 window and the change in layout between 365 and 366 pixels wide. In forced colours the system can draw the whole control.

Select Quick, Regular and Long. Check the half length and the match duration in the Cup and Multiplayer screens. Escape from Settings should return to its opener, and the saved length should survive reloading. The browser test samples the closed field from a screenshot because native controls sometimes paint different colours from their CSS.

### Cutbacks that reach the keeper between updates · 20 December 2026

In Local, bring an attacker to the byline, leave the goalkeeper behind the ball and drive a pass across the front of goal. Watch the hands, then the ball as it moves out. On a punch the ball should start from the glove. Try at normal, slow and high refresh rates and with the teams at opposite ends. The pass should stay a pass. Check for another player taking possession, and try pausing right after the rebound. The old contact should never pull a new ball back to the glove. Repeat with a low pass to the keeper and with a deliberate backpass.

### First Cup wins · 20 December 2026

Win three matches with one team. Try changing levels before the final, or winning a round on penalties. Go home or reload after the final result. Open the trophy icon for Personal bests and choose Cup wins. Check the three opponents and scores, separate shootout results and the difficulty of the final. Tab from the list to Drill bests. Check the four exercises and Escape back to the trophy icon. Skill drills should still open the four exercises directly.

A repeat with the same team should keep the first result. Win with another nation and verify both entries. Keep a third team's Cup in progress while viewing the records. Confirm that it still resumes in the right round. If local storage is unavailable, the win should be labelled for this session only. Check the 32-team list with the keyboard and with a finger, in a short window as well as portrait.

### Keeping the edges in view · 20 December 2026

Run along either touchline, play a diagonal pass from the far corner and switch ends. Rotate with the kick in flight. Check that a head, hand or stray boot entering the screen appears before its player is fully in view, and that neither the shadow nor the selection marker disappears at the edge. Look again in the replay. Move back into a crowded area. A ball behind a runner or keeper should keep its outline. Compare the same camera position at both phone orientations before timing open play and a corner separately.

### A loft from close range · 20 December 2026

In Local, hold Loft and play a firm pass to a shirt straight through a nearby marker. Repeat into space, across the front of the keeper and from the opposite side. The marker's shin or thigh can block the pass during the first step. On a higher approach a shoulder or forehead can also deflect it. No extra tackle, attempt or save should be added. A recovering player must leave a loose ball.

Try a softer chip at the same keeper, a deliberate return to the same team's keeper and a loft just clear of a defender. The first can be caught in the area. The return must stay out of the hands. A high enough pass should clear the head. Try both orientations and check for the actual touch before the ball rebounds.

### Heading into traffic · 20 December 2026

Have a nearby defender commit to a tackle and try a headed pass through them before they can turn. A direct hit should leave a loose ball. A higher one can clear the player. A recovering keeper's chest or leg can block a layoff without a catch or a credited save. Try a fresh header from the rebound, including one low in the corner. Check both posts, both ends and a replay. A defender waiting to recover must be able to challenge again once the recovery has finished.

### Contact at the instant of release · 20 December 2026

Put an opponent directly in the path of a hard shot at the kicking foot. Try again with the ball slightly to each side, with the defender stepping across the kick and during recovery. The harder the square contact the clearer the rebound. Do the same with a teammate and a low descending chip. Check that a ball already clear can continue, a loose ball can be played by either side, the contact appears in place on replay and the keeper can still collect a slow incoming shot. A back-pass inside the box and a ball outside the area must stay at the keeper's feet.

### Defending a long pass · 20 December 2026

In the Cup, drive a long pass from midfield to a forward coming back to meet it. Check the nearest available back starts moving after the kick, gets goal side and leaves cover between the runner and the keeper. Try it with a second striker making a run and then with a closer midfielder, a player recovering from upfield, a last defender and a receiver in an offside position. Change ends and difficulty. The reaction should be quicker on Expert. Keep the ball and player's path the same in Local and check both players can still change direction, aim and switch.

### Can the selected player head that pass? · 20 December 2026

Drive a long, high pass to a distant named receiver. When the descending ball will already be at the player's knees or boots, the header buttons should stay out of the way. Now put an opponent near the top of the arc. In Local, look for the keys of just the player who can reach it. Try a defensive header and a layoff. On the lowest drive that still reaches heading height, select the side as the ball leaves the foot. Confirm the choice sticks up to contact. Repeat just before the whistle, with the runner both onside and offside. The call and the time the game allows the ball to travel should be the same with or without a prompt.

### The striker comes short · 20 December 2026

In Practice, loft a ball to a teammate near the box. Try a short delivery, then one from much further back. Select each direction, tap the visible goal and try a layoff. Check that the choice stays active as the ball leaves the boot. A player coming back too far or very wide should see a direction prompt. A possible finish with the goal out of view should allow direction buttons. Change ends, change the width of the window, try a defender, use both sets of Local keys and repeat a corner and a wide free kick. Confirm that the actual point of contact still decides whether the header is a shot.

### Runs off the ball · 20 December 2026

In Cup and Local, play across midfield to a running teammate. Watch a defender and a winger away from play as the receiver takes possession. Check for a double step followed by a pause, including on a display faster than 60 Hz. Take control at the instant of reception, turn and play a return pass. Try again near a marker. The ball, both active players and nearby defenders must respond immediately. Repeat with a keeper save, a rebound and a dead ball to check that the correct contact or reset frame is still shown.

### Free kicks in the defending third · 20 December 2026

Use a direct and an indirect free kick from each side of the area. Try a forward pass with a stationary opponent to one side of its path. An outfield player should be able to accelerate into the lane and intercept. Compare the computer’s decision when the midfielder is unmarked but the path is exposed. It can lift over the opponent, play to a free defender or call the short option. Try a midfielder coming short at the top of the area and leave the lane open. Verify that the ball still goes forward. Repeat with a goalkeeper taking the free kick, a short option being marked and a final play needing a goal. Check both the first control and the next pass. Confirm that a human can still pick the riskier option.

### Can a covering player turn and still be selected? · 20 December 2026

In Local, play a firm pass through midfield and watch the opposing midfield line. A player moving back towards goal can slow down before pressing the new receiver. Take manual control of that player and run sideways while the ball is still settling. Expect an immediate change of direction. Repeat with the other team and after switching ends. In the Cup try a quick second pass past the nearest challenger. The player on the ball must still be able to pass on the first touch. Watch a loose rebound and a corner as well. Nobody in an aerial duel should have to wait for the end of the turn.

### Can I place a shot on the first touch and pass to a runner? · 21 December 2026

In a narrow side view, play an early pass towards the penalty area. Keep watching the ball and the player who will receive it. The camera should lead the play without losing either at contact. Start a stroke on that player and look for a small goal when the real one is beyond the screen. Aim near one corner, hold while the player takes a step and change height before releasing. Both the dot and the launch should respect the final position. Try a low shot next, then one just outside a post. A stroke straight onto a teammate should pass to that teammate. When the runner and guide are close, try both choices in a small landscape window. Repeat facing the other way and again in portrait. Try a short pass in midfield and confirm it stays a pass.

### Can a marker close down a shot without guessing the target? · 21 December 2026

In a Standard Cup match, carry the ball straight towards a defender until the defender has backed up for a moment and settled between you and the goal. With an open teammate nearby, try a first-time pass, a shot at the near shoulder and a shot around the other shoulder. The marker has time to take a step on the longer wind-up. Look for a real block or a boot reaching the ball. The ball must leave the boot normally if the defender arrives late. Try again on Expert and Assisted. A short pass is still a useful way out. On Assisted the defender keeps the extra space.

### Do both arms stay connected through the save? · 21 December 2026

Play a soft shot down the middle, a hard low shot across the keeper and a high shot towards the far post. Watch both elbows from the keeper’s first step until the keeper has gathered the ball or landed. Try the opposite end and look at the same motion in a replay. Neither glove should jump back to the shoulder as the keeper changes direction. For a catch, the ball should stay between the hands on the way into the chest. For a parry, the glove should meet it once and recover while the ball remains in play.

### Can the keeper follow a deflection? · 21 December 2026

Watch a looping shot that has clipped another player. If it comes down above the keeper, look for the hands to stay raised. Try a lower ball across the body, one tipped well over the goal and one too far to the side. On a miss it should still be clear why the keeper could not get a glove on the ball. In a replay the ball should touch the hand before a save, with the same separation on a miss. A slow ball can be caught. A hard one should remain free to play after the deflection unless it crosses a line.

### Can I wrong-foot a keeper? · 21 December 2026

In a Standard or Expert Cup, work the ball to the edge of the penalty area on the wing and place a low shot just inside the near post. Repeat twice if the attacks allow it. After the keeper has seen two clean drives that way, watch the stance on the next approach. Look to see whether the keeper guards that side as the striker enters the area. Try cutting inside, shooting across goal or aiming higher. Try again straight from a pass and again very close to goal. The keeper still needs time and a clear angle to commit. In a replay of a hard save the ball should meet the hands and stay live unless it crosses a line. A quick new shot at a better angle should still have a chance.

### Do the shirts, shadows and ball stay separate in a crowd? · 21 December 2026

Use a narrow phone and a wide view. Start a corner and aim for the group in the centre. Follow a runner passing in front of another one, then look at the boots and the edge of the shadows during the jump. The shirt, shorts and socks should have distinct edges. Each shadow should darken the grass once. There should be no triangles linking two limbs. Watch the ball move behind a body and come back into view. Compare with running in open play. Check for delays during the approach and at the header.

### Does the last step into the hands fit the flight? · 21 December 2026

Place a high drive from the edge of the area and follow it into a keeper who is set. Try again from just a little closer or farther back, then shoot low. Check the flight just before the gloves and the first few steps after a parry. It should keep moving without a pause, reach the hands at contact and leave the save playable. Try a catch, a switch across goal and a drive through a crowded box. The timing of a block, score, replay, whistle and change of possession should agree with the action. Compare a high-refresh screen with a slower device.

Use the same run and kick at 30, 60 and 120 Hz. Check the simulated ball, glove and whole team, then the drawn ball separately. A skipped draw may still show a longer step. Never move the save to compensate. Include a catch, a parry into space, a spill into a crowd, a tip out, a block, a miss and an offside recall. Compare the path after the touch and leave the suggested aim unchanged.

### Does the marker give away space as the striker plants? · 21 December 2026

Carry towards the edge of the penalty area from a wing on Standard. Look at the marker between you and the keeper. Try a shot straight away, then make another run and shoot across goal. A defender already close should hold ground or step between the two lines. A trailing defender still has to catch up. Try a quick pass back and across to a supporting runner. Try cutting inside the defender before aiming. Repeat from the other side, and on Expert, Assisted and Local. After a block check the ball and each defender separately. A covering teammate can take over the marking job while the first defender challenges for the ball.

### Where does the ball drop after a contested header? · 21 December 2026

Play a long pass from a free kick in your own half. Try the central forward with a defender behind them and another in front. Let the forward head it down with no direction held, then repeat while steering a step back or to the side. Look at the direction of the ball before anyone collects it. A free side can let the forward turn away from pressure. When both sides are crowded the defenders can still reach the knockdown first. Switch teams in Local and try stepping in as the ball descends. Repeat near either line. Check deliberate headed passes and shots separately. The initial jump and the race to recover the second ball have different winners on some plays.

### Stands at corners and in a replay · 21 December 2026

Take a corner at each flag. On a wide phone look along the nearest touchline. The rows should step away from the pitch, with each flight of stairs running between the spectators. Both ends of the stand should meet the next one. On a phone in portrait, look over the goal and along the advertising boards. Turn the phone as the ball leaves the corner. Make sure the ball, posts, runner targets and the keeper stay visible. Score from open play, replay the goal, then compare with a goal straight from a corner. In the low view the camera is in front of the crowd. In the wide view the crowd can still be seen below the goal. Check the high view at half-time and try again with off-screen canvases unavailable.

### Free kick on a slow screen · 21 December 2026

Enter the free kick drill and make a quick keyboard attempt straight into the wall. Watch the wall jump. Follow the ball and the runner on the camera move. If your side gets there first, shoot again before a defender takes it away. Repeat without shooting twice. Check the points, attempt counter and time available for the second touch. Pause during the run and turn the screen. Continue, then repeat in another drill and a match. On a slow display compare the whole sequence with the same kicks on a fast one. Look for duplicate shirts, missing shadows, a lost ball, soft text or a jump in the clock. Try with off-screen drawing disabled and after locking and unlocking the device.

### Running onto a save · 21 December 2026

Shoot hard from near the penalty spot with a defender catching up from the side. Release the defender's controls as the shot leaves the foot. If the keeper pushes the ball away, follow that defender. Look for a run around the shooter's shoulder or a clean challenge for a save coming straight back. A defender with a clear route should take it. Repeat with a friend steering deliberately through the shooter after the save while the ball is well away. A genuine late hit in the area should still give a penalty. Try the other goal, a header, a shot the keeper can hold and a rebound close enough to play. Check which team gets the ball, the number of saves, the offside decision and the restart.

### Covering after a pass · 21 December 2026

Play a firm pass through midfield with two opponents converging on the lane and another just behind the passer. Release the defending team's controls. The nearest players can still race to intercept. Look for the trailing player to slow and turn around the passer as they drop back into position. Try the same situation after switching ends and with a loft. In Local, select the trailing player and steer through the passer once the ball is well beyond reach. Check for the late free kick and the correct team. A defender who can still get to the ball must be able to make the challenge.

### Entering a game · 21 December 2026

Start Local, untimed practice, Cup and shootout practice. Check that the progress display moves over a still view of the teams and the correct team name. Rotate a phone while the card is open. Return to a backgrounded page. The pitch should fit the new view and the progress display can skip a step if the browser was busy. Make the first pass as soon as the pitch is active, by tapping the marked player in Cup or practice, or pressing F in Local. Check for the full wind-up before release, one airborne pass, and one completion. In shootout practice check the first penalty. Try pausing, returning to the menu and starting a different mode.

### An interception in midfield · 21 December 2026

In Local, play the first pass, wait for a defender to get across and drive the ball toward the center forward. When the other side wins it, check the runs of both back lines. The distant players should slow before turning, while the nearest defenders continue pressing. Immediately switch to a defender and steer across the pitch. Check that input takes over on the next step. Try both teams in each half. A clean early completion should still let the receiver turn and pass.

### The edge of the field during a turn · 21 December 2026

Use a phone in both orientations. Play the opening pass, turn across halfway and carry the ball toward the far side. Follow the circle at the edge of the screen. Look for a missing segment, flashing grass or an abrupt change of colour. Get a free kick and check the foul circle stays at the contact. Try a corner from each side. Check that the quarter circles are on the pitch and that the worn grass stays in front of the goal. Watch a low replay as it rotates. Repeat with a large window, a small window, a dense display and reduced motion. Compare a moving scene with a fixed corner setup.

### Holding off a defender during the first touch · 21 December 2026

Receive a pass just ahead of a defender who has planted both feet. Run across the line of the defender's boots. Look at the ball from the first point of contact through the next step. It should come closer to the receiver, then roll back out as the defender goes past. The runner should keep the selected direction and speed. Try it from either side, both at the foot and as the ball drops from the thigh. Watch both boots in the replay.

Shoot or pass while the ball is closest to the body. The wind-up should begin at the visible ball, including halfway through the turn, and the shot or pass should rise. Repeat after the first stride, in an open lane and just inside the touchline. The keeper can still meet an exposed ball. A defender can still tackle once the normal protection has expired. Look for a shortened first step that persists into the dribble, the ball jumping out just before a kick, or a foot snapping across the other leg.

### 167 · Following a rebound into the gloves

- In Local, drive a close shot straight at a keeper and have a runner hit the rebound at once. If the keeper is still recovering, the shot can hit a planted leg. A low ball off the attacker can come back slowly. Look for the keeper bending and collecting in two hands only after the recovery. Check the replay and the two original shot attempts. A late collection must not add a third save.
- Repeat from the opposite end. Place the second attempt wide of the keeper, or outside the penalty area. Watch for space between the departing ball and the gloves. A teammate's pass rebounding off the leg must not draw the same two-handed reach.

### Aiming from the flag · 21 December 2026

Try corners from both flags at 320×240, 844×390 and in portrait. Pause and resume before taking one. Check that the entire ball, the area for the header, both posts and the back of the net remain visible. Look for the numbers beside the players. On the smaller phone the far number can sit on the far side of the net. Tap a spot on the goal, then choose a run by number or the full-size button. The goal should stay put for a new tap across the net as the cross comes in. Check the chosen finish, a clearance and the move back into open play. Try a short ball and the opposite end, including an opponent corner and a shared keyboard match. The defending side must still be able to clear.

At the lower flag in Local, hold forward alone and watch for CENTRE. Add up or down and look for UPPER or LOWER. Let go of forward. The first choice should stay in place. Repeat at the other flag with the other team. On rotating to portrait use left and right. Check that the head-on finishing drill still places with left and right in landscape.

In practice, switch from Passing to Finishing to Corners at 844×390. The first exercise should keep all three numbers visible above the choice panel, even where the far-post player is tight against the goal. Tap each number on a fresh attempt. Check that it selects the same run as the matching full-width control and disappears as the ball leaves.

### Second thumb and the first step after a corner · 21 December 2026

Start Practice with touch in landscape and portrait. Pass from kick-off. With the new carrier, drag to a visible teammate and hold there while tapping Loft with a second thumb. The white line should stay under your first finger while the pass tracks the receiver. Lift both fingers. Check the receiver and the four available header choices while the ball rises. On a second attempt, keep the first finger down and move clearly to a different target. The choice should follow. Cancelling or losing possession must clear the first choice.

At a landscape corner, try the short option before trying a far-post cross. Watch the move from the flag toward open play, particularly when defending the left goal. The first turn should be gradual and the ball should remain visible. Check that a saved or clearing header can still lead to another attack, and try rotating and pausing at setup.

### A ricochet off the attacker before a gather · 21 December 2026

Play a hard shot that a keeper parries, then shoot again immediately from close range. Watch a low deflection off the keeper's leg that brushes an attacker on the way back. The loose ball and the attacker should meet at once. Follow the keeper's hands through the next frames. They should keep lowering, leave a gap as long as the ball is loose and meet it when the keeper is allowed to gather. Check the same play at 60, 120 and 144 Hz, then after a slow frame. The player should have a chance to follow up even when the keeper is reaching. Check a ball heading away, a hard return, a back-pass and one outside the penalty area. Check both ends, the replay and a new kick-off for a lingering bend. Only genuine saves should count.

### Holding the result of a corner · 21 December 2026

Start Corners on a phone. Aim near post and use the first run. Check that the cross and header play, the goal and 100 points appear and the picture stays on that finish for the full review. End the next attempt with a layoff. Pause while the result is visible, rotate the screen, then return. Check that the score and the corner both fit and match. Check all three numbers on the next setup, then finish the set and check the record. Try restarting during a result. Finally play a corner in Cup and make a short pass. The camera and both teams should follow the ball immediately.

### Stopping on a short corner · 21 December 2026

Try a short corner in Cup or Practice with the phone sideways. Use the flag on the near side. Let the receiver stop immediately. Watch the transition from the corner to open play and the next instant when the shooting angle widens. There should be no second snap. Try aiming at the far corner as the camera turns. The guide should still point under the finger, including if it shows a post in the way. Then try running up the wing, clearing with the other side, pausing, switching ends, turning the screen and starting a new free kick. Check that the previous corner has no effect on the new view.

### 173 · Rebounds off a reaching hand

Drive the same low shot at the inside and outside of each glove. Check a diving save early in the push and at full reach, then a fast ball skimming across the six-yard box. Take a little pace off and try again. In a close pair of deflections the angle should change progressively. The slower ball can stick if it is under the handling threshold when it arrives. Confirm that the fast ball is loose and that either side can play it, or the correct side takes the corner. Repeat at the other end and watch the replay. Check the score, the last touch and the number of saves. Recheck a two-handed hold, a tip over the bar, a first-time rebound and a shootout.

### Recovering a parry across goal · 21 December 2026

Drive a low shot toward the keeper’s outside hand. Release the defender controls and watch the player the game selects. On a close sideways save they should be able to run onto the ball just inside the line. They must take a real step before control and remain open to a challenge. Check the same return with the opposite team and after half-time. Change player manually, then try moving away or setting a touch target before the rebound. Keep the manual choice. A save already going over the bar or out for a corner stays loose. Check one save on the report and no change to the shootout.

### Recognising a save from the live region · 21 December 2026

In Cup, Practice and Local, send a measured shot down the middle to the other goalkeeper. When the ball stays in the hands, check the polite announcement names the defending country and says the goalkeeper caught it. A harder drive should produce a parry notice and a ball in play. Try both directions after the teams switch ends. Repeat the catch, pause, resume and play a pass before the countdown. Check that the status clears. Repeat and hold for three seconds to see the remaining five. The catch message must stay clear on ordinary collections, passes controlled with the feet, a whistle or a restart. Verify the usual countdown, shootout and final kick feedback. If available, check the announcements on a device with a screen reader enabled.

### Loft on two successive possessions · 21 December 2026

Open Cup on a touch screen. Pass from kick-off and wait for the receiver to settle. Tap **Loft** and press **E**. As the second pass rises the control should disappear. If your side receives it, **Loft** should return unselected. Tap again to prepare a new loft. Repeat in landscape. The browser check reads the flight, the layout and the pressed state together because the next player can receive a short ball before a slow test reads the button again.

### Returning to a saved Cup · 21 December 2026

Use a local profile with two wins. Open All countries and pick the country with the save. Tap Resume Cup once. When the choices appear, check that Continue Cup has focus. Rotate, try the keyboard both ways through the controls and reopen the final. Return and start a fresh quarterfinal. Leave before playing. Check the original final is still available. In Personal bests, read the medal scores, switch to Cup wins and back and press Escape. Focus should return to Personal bests. Repeat after a reload. The browser test supplies its own profile and leaves the player's real results alone.

### Which keeper plays count as saves · 21 December 2026

In the optional Cup finishing trials above, **saved** counts the opposing goalkeeper’s shots saved. Compare that column with **Shots saved** on the full-time report. A hard shot parried wide counts once. A soft shot the keeper holds also counts once. Catching an ordinary pass or collecting a loose ball after a defender has already taken it off target does not add a save. The keeper on your team has a separate total.

### From a kick-off to the gloves · 21 December 2026

The exercise under **Judge the pace at the keeper** in the [playing guide](RULES.md#playing-a-rebound) uses an unmodified Practice game. The automated version keeps both teams in their normal positions and changes the length of the drag on the same opening run. It covers desktop mouse input, portrait touch and landscape touch. Both saves count once. A held ball should still be in the keeper's hands six ticks later. A parry should have moved away and be playable.

Run the keeper comparison and the save tally check from the repository root.

```sh
node --test --test-isolation=none --test-name-pattern='^Practice from kick-off lets|^Cup finishing trials count' tests/soccer-skills.test.mjs
```
