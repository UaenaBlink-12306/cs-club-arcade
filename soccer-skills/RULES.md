# Soccer Skills rules and controls

The arcade uses a scaled pitch and simplified football laws. The last rules audit compared it with the 2026/27 IFAB Laws on 2026-11-12. The playable source is `public/soccer-skills/index.html`. Keep `soccer-skills/index.html` identical.

## Drag controls and the 2026 Cup · 2026-12-14

### Playing with a single drag

Hold and drag to run. Keep the line in front of your player and release once to kick. You can start anywhere on the player, including the head, or steer from open grass. No modifier, second touch or height control is needed.

- **Ground pass.** Point the line at a teammate’s boots.
- **Chip or lob.** Bring the line up the same teammate’s body. Aim at the chest to chip and the head to clear a marker. Lower it before release to take the height back out. A shorter line also works when the angle to the player’s upper body is distinct. When looking straight along the pass, drag onto the player to set the height precisely.
- **Pass into space.** Angle the line up the screen for more lift. A flatter line stays low. Length controls power. Aim beyond a teammate to put the ball ahead of a run.
- **Shoot.** Drag onto the goal or the smaller goal guide. Aim across the net to pick a side and move higher to raise the shot. Aiming above the bar can miss. In a side view you can also lift a short drive by angling above the line to the goal centre.

The solid curve previews the flight, the dashed line beneath it shows the ground path, and the meter shows launch angle and power. A dot marks the crest of a lofted pass. The ring is the intended target. A separate small ring shows an earlier bounce. The prediction uses the live gravity, air resistance and bounce model. A moving receiver can change the target until boot contact. Once the ball leaves the foot, defenders can block or head it away.

The wider view shows both wings earlier. The camera turns toward goal, keeps its angle steady during a continuous keyboard run and makes room for high balls and their shadows. Holding the pointer still keeps a selected receiver or goal point steady as the camera moves. Existing keyboard shortcuts and local two-player controls remain available.

### World Cup

A fresh draw shuffles 48 teams into 12 groups of four, with one team from each pot, one or two UEFA members per group and at most one from each other confederation. All groups, including the host teams, are randomized. The default field is the 48 tournament participants. If you pick Denmark, Italy, Poland, Serbia or Ukraine, your team takes a randomly selected European play-off berth. These five countries remain available from the earlier game.

1. **Group matches.** Play each opponent once. A win earns three points, a draw one and a loss zero. A draw after 90 minutes stands. After each matchday you can inspect all the other results under **All groups**. Each group opens into its six fixtures.
2. **Group ties.** Compare points, goal difference and goals scored in matches among the tied teams. Reapply those three tests to a remaining tied subset. If still level, compare overall goal difference, goals scored, conduct score and the 11 June 2026 world ranking. Expand **Team records and tiebreakers** to see the figures on any screen.
3. **Qualification.** The top two in each group advance. **Best thirds** ranks the 12 third-place teams by overall points, goal difference, goals scored, conduct and world ranking. The first eight join the other 24 qualifiers. The line under eighth place marks the cutoff.
4. **Knockouts.** The actual set of qualifying groups selects the Round of 32 opponents from the 495 allocations in Annexe C. The winners go on to the Round of 16, quarterfinals, semifinals and final. Semifinal losers meet for third place. Ties go to two 15-minute periods of extra time, then a shootout if still level.
5. **Results and saves.** The game simulates other matches using the draw seed and team ratings. It finishes the bracket after elimination so all 104 results are available. Each completed match saves your unfinished Cup locally if browser storage is available. Reopen the game and choose **Resume Cup**. The selector starts on the most recent unfinished run. Select another country to find its separate run.

The game uses an accelerated clock and simplified discipline. Both sides in a live match get zero card deductions. Simulated fixtures can incur conduct deductions of 1, 3, 4 or 5 points per player or official. Higher conduct scores win. All teams have distinct ranking positions.

See [FIFA World Cup 2026 regulations, articles 12–14 and Annexe C](https://digitalhub.fifa.com/m/636f5c9c6f29771f/original/FWC2026_regulations_EN.pdf) and the [June ranking archive](https://inside.fifa.com/fifa-world-ranking/men?dateId=FRS_Male_Football_20260401). The game embeds the flags as SVG symbols from [flag-icons 7.8.0](https://github.com/lipis/flag-icons/tree/v7.8.0) with its MIT notice. The artwork does not depend on platform emoji fonts.


## Ball flight and player motion · 2026-12-13

- **Place a shot.** Hold and drag to run. Near goal, drag onto the face of the goal or the smaller GOAL AIM guide. Aim low for a drive or just inside an upper corner for a curling shot. The dot marks the predicted crossing if no one intervenes. Release when the SHOT indicator shows the intended height and power. Aiming directly at a teammate keeps the pass option.
- **Read the bounce.** The launch angle compensates for the bend before the ball leaves the foot. After launch, air resistance, gravity, spin and the turf determine its path. Bounces lose height and pace. Rolling resistance brings the ball to a stop.
- **Play the rebound.** Round uprights, the bar and their joins can deflect the ball back into play or into goal. A frame hit alone does not count as a second player touch. The original offside phase survives a ricochet. A body block counts for restart ownership. Opponents can contest a parry while the keeper recovers.
- **Watch the feet.** The dribble moves ahead on alternating strides. The carrier leans through turns, plants a supporting boot and follows through with the striking leg. For a stationary restart, the taker lines up behind the spot. Arm and leg joints bend within their reach. Keepers track the ball and gather it from the point of contact.
- **Beat the press.** A receiver has a short settling window. If the receiver stops, the closest automatic defender works around the shielding hip and steps toward the ball. Move or pass before the challenge arrives. A keeper holding the ball in their hands stays protected.
- **Watch the finish.** The entire ball must cross the line between the posts and under the bar. The crossing velocity drives the net, including side and roof impacts. The replay follows the recorded contacts. The sound toggle in team selection and pause shares the arcade mute setting.

The physics use arcade units. Outfield contact uses a low control radius and simplified moving volumes for the torso and head. Keeper reach depends on the save and its timing. These approximations support responsive control. The rendered player mesh is more detailed than the collision model.

## Implemented rules

- **Kick-off:** explicit `setPiece='Kick-off'` and restart guard. The ball stays on the centre mark and the taker cannot dribble. Other players remain in their own half, and opponents outside the centre circle, until contact. Apply at start, second half and after every goal; the conceding team restarts. Mouse/touch aim and release, solo E/Space and each local player's pass/shot keys work. Solo opposition takes its own AI kick; a human-controlled taker never auto-kicks. The opening match clock starts with the kick. [Law 8](https://www.theifab.com/laws/latest/the-start-and-restart-of-play/)
- **Goal kicks:** ball in the goal area; every opponent is placed outside the complete penalty area and constrained there through wind-up. Teammates may stay and receive inside. The restriction ends at contact/launch, without waiting for the ball to leave the area. Early entry is prevented by positioning correction before interaction or contact, including human input. There is no blanket ten-yard radius. [Law 16](https://www.theifab.com/laws/latest/the-goal-kick/)
- **Corners:** nearest corner, ball within its arc, opponents held at least the scaled required distance from the arc until contact. [Law 17](https://www.theifab.com/laws/latest/the-corner-kick/)
- **Throw-ins:** correct last-touch ownership, crossing location, taker on the touchline, inward delivery and opponent spacing. A held/overhead pose replaces a foot strike. Direct throws into the opposing goal become goal kicks; direct throws into one's own goal become corners. [Law 15](https://www.theifab.com/laws/latest/the-throw-in/)
- **Boundary decisions:** whole-ball crossing, with a shared physical/drawing radius; earliest crossed boundary wins on diagonal exits. Goal mouth and crossbar clearance account for the ball's radius and rendered height scale. [Law 9](https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/), [Law 10](https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/)
- **Contact fouls:** fast closing contact from behind when the ball is out of reach, a late collision with the recent passer after the ball has gone, and charging a keeper holding the ball are whistled. Detection uses actual motion and contact geometry, not a random foul roll. Stationary proximity, retreating opponents and ball-side tackles are not automatically offences. The victim and contact location are recorded, a brief reaction pose identifies the player, and the stoppage names the reason. AI defenders approach around a shielded ball to avoid repeatedly charging through players. These are simplified careless challenges; no severity/card classification is claimed. [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/)
- **Bounded advantage:** a moving attacker retaining possession after a careless rear challenge may continue for up to two seconds when there is a clear forward lane outside the offender’s penalty area. Controlled forward progress or a completed forward pass can realise the benefit; taking a new shot uses the opportunity even if it misses. Otherwise the original foul is recalled. The earlier late-challenge trial for an already-launched, clearly goal-bound shot is retained separately. These are explicit game approximations, not unrestricted referee judgement or card adjudication. [Law 5](https://www.theifab.com/laws/latest/the-referee/)
- **Direct free kicks:** contact fouls outside the offender's penalty area restart at the estimated contact position. Opponents respect the shared free-kick distance; a defending-area free kick also keeps them outside the box. Defenders on their own goal line between the posts may use the close-free-kick exception. The ball remains stationary until the normal kick input; direct opposing goals count, direct own goals do not. No dedicated three-player wall formation is offered. [Law 13](https://www.theifab.com/laws/latest/free-kicks/)
- **Post-match shootouts:** real stationary-ball aiming, timed contact, flight, keeper catches, misses and whole-ball goals. Home kicks use drag/release or keyboard aim and Space/E; on away kicks the player moves their keeper along the line. Five alternating kicks, early clinch and equal-attempt sudden death decide the cup tie. All eleven players take once before repeats. Waiting outfielders stay in the centre circle; the taking side's keeper waits outside the area on the goal line. Both teams use one goal. Shootout totals remain separate from the match score. [Law 10](https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/)
- **In-match penalties:** contact fouls inside or on the offender's penalty-area line move the ball to the shared penalty mark. The identified taker cannot dribble; the defending keeper stays on the goal line between the posts and can move laterally. Other players stay behind the spot and outside the box and arc until contact. Backward kicks are rejected; forward releases use actual ball flight, keeper saves and goal detection. Local players control their own taker/defending keeper; solo opposition takes its penalty automatically. The usual second-touch restriction remains. A penalty pending at half/full time is completed before the interval/final whistle; an extended-time goal gets its replay but no subsequent kickoff. No stochastic shootout shortcut determines an in-match penalty. [Law 14](https://www.theifab.com/laws/latest/the-penalty-kick/)
- **Second touch and indirect free kicks:** retain restart type/team/taker until another player touches. A second touch awards an indirect free kick, including special placement outside the attacking goal area. The taker's off-ball AI does not chase its untouched restart; a human can still incur the offence. Indirect kicks enforce spacing and cannot score directly. Direct own-goal restarts award corners. [Law 13](https://www.theifab.com/laws/latest/free-kicks/)
- **Offside involvement:** snapshot positions at pass contact against the ball, second-last opponent and halfway line. Penalise reception even after a return onside. Also penalise a close active challenge for a playable ball that affects a nearby opponent, or a clear goalkeeper-view obstruction during a goal-bound shot. These two involvement checks use conservative spatial/motion approximations, not full referee judgement. Mere position or passive proximity is insufficient. Direct goal kicks, corners and throw-ins remain exempt; a later teammate play creates a fresh phase. Controlled opposition possession resets it. Stoppages identify OFFSIDE, the reason and the offence location. [Law 11](https://www.theifab.com/laws/latest/offside/)
- **Goalkeeper possession.** Keepers can use their hands in their own penalty area for an opposing delivery or a deflection. Deliberate teammate passes, direct teammate throws and balls outside the area use foot control. Hand possession prevents tackling, constrains movement to the area and awards the nearest corner if held over eight seconds. A visible and accessible release countdown covers the final five seconds, clears on release/stoppage and freezes during pause. Foot-controlled deliveries do not start it. [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/)
- **Shootouts:** existing alternating five-kick sequence, early clinch and equal-attempt sudden death retained; track rotating eligible taker IDs so one player cannot repeat before all eleven have taken a kick. [Law 10](https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/)

## Shooting and chance creation

This pass fixes two reproduced shooting failures: a 150-pixel goal-directed drag previously queued a short pass because its endpoint stopped short of goal; and the keeper saved 25 of 27 controlled shots.

- Within 360 field units of goal, a sufficiently powered goal-directed drag now selects a shot by direction. The aiming ray intersects the projected goal line, so drag length controls power rather than whether the endpoint physically reaches the net. This also corrects wide-angle distortion from extending a short ground vector through the angled camera. The preview and release share the same target resolver; it does not clamp aim inside the posts. Explicit teammate targets remain passes.
- The meter shows the action, power and, for airborne deliveries, the launch angle. The camera smoothly looks toward the aim during preparation and flight while retaining the contact zoom lock. A short ball trail helps show flight direction.
- A shot takes 140 ms to prepare and a pass takes 75 ms. The kicker plants one foot and turns the ball into the contact position with the other. A keeper can queue either kick as soon as a save is made. On a moving-ball catch, the keeper finishes gathering the ball before striking it, with contact no earlier than 240 ms after the catch. Losing possession cancels preparation. Maximum shot launch speed is 550 field units per second.
- AI keepers react after 200 ms rather than immediately reading shot velocity, then move at a bounded speed. Normal hand reach is 14 field units, with a brief 18-unit visible dive window, replacing the previous instant 23-unit catch radius. Human-controlled local keepers remain responsive.
- For fast shots, a moving outfield player can control a low ball within 8 units. Higher shots can glance off the torso, shoulders or head. Contact is resolved in order with the keeper, goal frame and whole-ball crossing. Slower deliveries retain their receiving assist.
- Receivers get 0.8 seconds of settling protection. One defender presses while a second covers a passing lane. Once the carrier has held the ball for 1.75 seconds, a nearby defender facing a stationary ball can circle to the open shoulder and shorten the final step. A tackle still requires the defender to be within 25 units of the player and 18 of the ball. A failed attempt also incurs 0.6 seconds of recovery.

In an earlier shooting balance review, the same 27 shots (three ranges, three starting angles and three placements, power 0.85, isolated shooter and live AI keeper) changed from **2 goals / 25 saves** to **12 goals / 15 saves**. This is a scenario comparison, not a human scoring-rate claim. Additional tests cover wide misses, weak long shots being saved, and a powerful accurately placed long-range goal. Full-team input scenarios start at normal kickoff, pass to a teammate, hold a pointer to make an angled run, then release toward the far corner and verify the actual score/replay state.

## Pointer and pass controls

Physical pointer capture now survives possession loss, reception and selection changes. Running retains the held screen direction, mapped again for the new controlled player. A handoff reanchors the kick gesture at the last pointer position and disarms old kick intent. Move/drag again while continuing to hold to aim a fresh pass; simply releasing the old gesture does not shoot. This also handles loss and reacquisition of the same player between frames through the possession serial.

Drag length affects pass power, and a small receiving assist snaps a clearly aimed nearby teammate target. Teammate targets stay passes even near goal. Release queues exactly one ownership-bound kick. Pointer cancellation, capture loss, pause, blur and phase changes clear input safely; secondary pointers cannot steal an active gesture. Simulated mouse and scaled-touch handler sequences cover actual flight to a receiver from kickoff and open play.

## Geometry and deliberate limitations

`RULES` shares pitch marking dimensions, centre-circle distance, penalty/goal areas, corner arc, ball radius and crossbar dimensions with rendering. It uses the existing stylised field; it is not a survey-accurate full-size pitch. Player-centre positions approximate bodies for offside and spacing. A mobile minimum drawing size can exaggerate the ball's visual radius for legibility.

Remaining gaps, **not implemented**:

- Reckless/excessive-force classification, yellow/red cards, unrestricted advantage judgement, handball, holding, persistent misconduct, off-ball fouls beyond the brief late-challenge window, and substitutions. Current foul detection covers specific careless contact circumstances. Referee judgement is approximated by player-centre/contact-motion thresholds; not every physical offence or disciplinary sanction is modelled.
- Broader offside interference beyond the implemented close-challenge and keeper-view tests, body-part judging, exact simultaneous-offence ordering, off-field player provisions, and referee judgement of deliberate play beyond the modelled blocks and saves. Close challenges require a playable ball within 26 field units, active approach over 12 units/second and a nearby opponent. Keeper-view checks require an offside body within 60 units of the keeper, within 5 units of the eye-to-ball line, obstructing a goal-bound shot. These are deliberate approximations.
- Quick goal-kick exceptions for opponents unable to leave, referee sanctions for persistent encroachment and timed referee countdowns for delaying goal kicks/throw-ins. Players are placed legally before the restart instead.
- Fully adjudicated throw-in foot/hand faults. The animation enforces a fixed legal delivery location; it does not simulate an illegal throw as an available action.
- Detailed keeper hand-release/drop-kick animation, illegal deliberate handling and accidental double-kick interpretations. Forbidden catches are prevented by choosing foot control, rather than exposed as intentional misconduct.
- Penalty infringement and retake decisions, illegal feints, accidental double kicks and detailed keeper foot placement. Positioning prevents encroachment. In open play the keeper can catch a shot or push a hard drive away at full stretch. Shootouts allow rebounds off the frame but end an attempt on a catch. The taker cannot play a rebound. Shootouts reuse standing kicks and omit the run-up, coin tosses, substitutions and eligibility changes. The home side kicks first at the fixed second-half attacking goal. The opponent chooses a seeded target and power. Flight and keeper contact determine the result.
- Regulation real-time match duration and stoppage-time calculation. Practice remains untimed.

## Near-goal camera framing

Normal gameplay anticipates the attacking goal as the ball approaches shooting range (360 world units, fully engaged by 240). It fits the carrier, both posts, crossbar and back of the net using the actual perspective projection; central chances retain a tight crop, while wide positions ease wider only as required. Attack direction comes from current possession or an active shot and respects second-half end changes and local two-player possession.

Pan remains eased. Contextual widening is limited to 0.65 zoom units per second; ordinary zoom changes and narrowing retain the 0.16 limit. Wind-up/contact still freeze zoom. If a chance arrives suddenly, ball visibility takes priority while widening catches up, so the whole net may take a moment to enter the frame. Portrait end-line bounds reserve room for the elevated goal frame rather than clipping it under the HUD.

Four added checks cover both flanks/goals/halves, desktop and portrait, full goal and carrier bounds, approach camera movement, contact locking, immediate wide-position shots, and UI selection of the attacking goal without requiring a drag. Existing projected pointer, scoring and replay tests remain in place. These are projection/DOM checks, not a claim of independently verified live camera feel.

When the goal is still outside the usable viewport at shooting range, a compact **GOAL AIM** overlay supplies an immediate fallback. The two post dots lie exactly on the current projected rays to the real posts; their connecting segment is the aiming window. A green dot shows the current shot intersection, and an amber dot plus WIDE label identifies an attempt outside the posts. This is directional guidance, not a second goal or a guaranteed scoring zone; defenders and keepers still affect the shot. It disappears when the actual goal frame clears the HUD and screen edges, on loss of player possession, and outside live play.

Three additional checks exercise the very first SHOT-capable frame without any camera settlement; every SHOT frame across a 131-frame (2.18-second) held approach in both halves and desktop/portrait layouts; real pointer release and single contact; exact post-ray geometry and between-post targeting; wide attempts; local sides; and replay/throw-in/opponent-possession suppression. They evaluate the production event handlers and projection math in the DOM harness. The overlay's live visual legibility still needs independent browser review. This follow-up does not accelerate the camera or change shot/keeper physics.

## Shot contact and aiming follow-up

Fast low shots use the same eight-unit control radius for outfield players on both teams. Previously team-mates retained the nineteen-unit slow-ball receiving radius, which reproduced an immediate possession transfer beside the launch path during the contact frame. A directly intersecting team-mate or defender can still block the shot; this change adds no blanket launch immunity and leaves keeper handling and slow-pass control intact. This defect was reproduced in the current baseline; its introduction date has not been established.

Pointer shot/pass intent now persists from preview through queued wind-up and contact. A wide-angle SHOT could previously become a pass because the projected target beyond the goal line exceeded the engine's separate target-coordinate heuristic. Intent is explicit now. Very wide rays outside the supported goal-sector window still preview and release as passes; teammate-target assistance remains a pass. Green guidance means the aiming ray crosses between the posts, not that a goal is guaranteed.

Guidance markers have dark contrast discs and a thicker backing; the opaque label chooses the least-overlapping location among nearby candidates while post positions remain on their exact aiming rays.

Five additional checks cover near-launch team-mate capture at 30/60/120 Hz for both teams and halves; real body blocks by either team versus adjacent non-contact; pointer-generated goals, keeper saves, misses and completed teammate passes in both halves on desktop/portrait; wide-ray pass consistency; and guide label placement/contrast geometry. The two bug-specific tests fail on the prior source and pass after the fix. Live readability still needs independent browser review.

## Focused offside and goalkeeper audit

This iteration prioritises actual involvement before a touch. Offside decisions now pass through the normal indirect-free-kick flow with a visible OFFSIDE notice, offence marker and accessible explanation. The prior reception checks and restart exceptions remain. Tests cover both teams, both halves and 30/60/120 Hz; passive/retreating attackers, clear sight lines, wide/high balls and positions behind the keeper remain negative controls. An integration test runs a real shot into the obstruction decision, then sets up and takes the resulting free kick.

The keeper's eight-second sanction includes a visible and accessible warning during the final five seconds, consistent with [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/). Backpasses and direct teammate throws use feet automatically. A ricochet from a teammate’s body allows a catch. Deliberate illegal handling and disciplinary sanctions remain outside this model.

Cards and advantage were reviewed against [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/) and [Law 5](https://www.theifab.com/laws/latest/the-referee/). Cards remain deferred. The contact model classifies specific careless challenges, without reliable reckless/excessive-force or DOGSO classification. The bounded late-challenge shot trial below and the later retained-possession continuation are implemented. The pause-screen rules note reflects this scope.

All eight added checks pass alongside the previous suite. Six seeded AI matches reached full time (four results, two level matches entering shootouts) without a stuck state. Those samples generated no new involvement calls; the new rules are demonstrated by deterministic scenarios, not claimed as independently verified in live play.

## Honest shot forecast and limited advantage

Shot forecasts use the same launch, air resistance, gravity, turf bounces and whole-ball crossing calculation as live play. The dashed path and goal marker can report LOW, LOFTED, WIDE, OVER BAR, SHORT or TIGHT MARGIN. Frame contact adds POST, BAR or ANGLE. IN OFF indicates a predicted goal after a ricochet. The calculation includes the ball radius and the rendered height scale.

The **IF CLEAR** forecast runs during pointer preparation, wind-up and the opening part of flight. Camera movement after release cannot alter the chosen point. A defender or goalkeeper can still intervene. A direction-only shot stays low. Aiming on the goal face lets the player select elevation.

For a detected careless late challenge, a clearly goal-bound shot already in flight can continue under an explicit advantage signal. The original offence, location and restart are retained. A goal satisfies the advantage; otherwise its next touch, exit or two-second expiry recalls the original free kick or penalty exactly once. A shot already projected wide or high gets the foul immediately. Pause freezes the trial. This is intentionally limited to finishing an imminent existing shot: broader possession-based advantage, successive offences, disciplinary severity, cards and full simultaneous-offence judgement remain outside scope.

Eight added tests cover actual crossing coordinates/heights at matching 30/60/120 Hz steps, both teams/halves, post margins, airborne misses, moving-camera pointer release, a real defensive block despite an on-target forecast, and genuine late-challenge detection followed by goals, saves/blocks, recalls, timeout and accessible pause/restart flows. Six seeded AI matches reached full time without getting stuck; they produced no advantage trials, so new advantage behavior is evidenced by deterministic match scenarios rather than sampled natural AI play. Live visual legibility still requires independent browser QA.

The player-level shot/power HUD now renders after the players, with an opaque backing and a reserved gap around the selection arrow. It prefers an above-arrow position and falls back to the side at viewport edges. A desktop/portrait regression checks actual draw order, non-overlap, unchanged aim and resulting goal/miss outcomes; the goal-plane marker and simulation remain unchanged.

## Earlier verification · 2026-11

These dated notes describe earlier versions. See the current Cup format, camera and controls at the top of this file.

The simulation and DOM suite at this checkpoint had 246 checks. New coverage includes charging/late-contact fouls for both teams and halves, clean-tackle controls, 30/60/120 Hz contact classification, direct-kick positioning/scoring, penalty keeper/arc positioning, backward rejection, actual penalty flight, saves, second touches, pause/resume and interval/full-time completion. It retains all earlier restart, boundary, offside and input tests. Added UI sequences move an already-held pointer through recovery and camera movement before releasing once, and simulate an actual goal-line miss through automatic goal-kick setup and held-pointer contact in desktop/portrait viewports.

Six seeded full-match simulations still finish normally with goals, saves and interceptions. The suite also checks shooting outcomes at 30/60/120 Hz, near/mid/long-range placement, both ends and halves, projected mouse/touch sequences, cancelled input, planted contact, smooth goal framing and full-team scoring approaches. These small simulations do not establish human difficulty or visual polish.

This earlier review used a V8 DOM and canvas harness. See [QA.md](QA.md) for the latest browser and physics checks.


## Open-play passing follow-up (2026-11-11)

The reported 1180×757 two-drag sequence reproduced a pass returning to its original passer. Two additional isolated cases reproduced the same result: a short directional drag toward a distant teammate and releasing over a teammate after camera movement. Counting a pass event did not establish reception.

- Pointer targeting now hit-tests the teammate's current projected sprite, then the existing endpoint assist, then a narrow directional cone for teammates within 240 world units. The preview identifies the selected receiver with `PASS TO #`. A free-space drag remains possible.
- Directed teammate passes retain receiver identity through wind-up and aim at the receiver's position at contact. A power-dependent minimum delivery speed (208–310 world units/second over the allowed power range) prevents a short aiming gesture producing a ball slower than the chasing passer. Distance and drag power still affect delivery speed; this is assistance, not a guaranteed completion.
- An idle selected receiver moves to meet the travelling pass. Explicit movement input overrides this assistance immediately. The passer finishes the existing 480 ms release cooldown before off-ball AI chases again; it is not an extended collision exemption.
- AI contains a newly receiving opponent at 42 world units for 650 ms, then resumes its usual press. Existing 800 ms tackle protection is unchanged. Human defenders, flight interceptions, foul checks and restart rules remain active.
- The regression asserts actual recipient IDs for the reported two-drag sequence with all 22 players and AI at 30/60/120 Hz. It also covers 72 directional/power/frame-rate cases, desktop/portrait projected sprite targeting after camera movement, synthetic mouse/touch pointer events, held-pointer possession recovery, moving receivers during wind-up, explicit movement override, covered-lane interceptions and live pressure during a 150 ms return-pass gesture.
- Verification uses the production JavaScript with the repository's DOM/canvas event harness. It is not a rendered-browser or physical-touch test. Independent deployed play-testing is still needed, especially for subjective targeting and pressure balance. No guarantees are made that marked or late passes complete.


## Player animation follow-up (2026-11-11)

This pass changes presentation and recorded pose data. Movement response, possession, kick contact times, ball speed, receiver assistance and collision decisions are unchanged.

- Replaced the single sine-wave gait with a continuous contact/swing cycle: stance foot counter-travel, bent-knee clearance, ankle/toe articulation and soft return. The contact segment approximately cancels root travel at full running speed; it is procedural foot planting, not terrain-aware inverse kinematics.
- Added eased visual acceleration/braking lean, turn balance, hip/shoulder counter-rotation, reduced body bounce and opposing arm motion. Input movement still starts/stops immediately.
- Kick wind-up blends from the incoming running feet; the support stance braces, the striking boot reaches the held-ball offset at contact, and locomotion returns progressively after follow-through. Pass and shot delays remain 75 ms and 140 ms.
- First-touch arms and leg cushioning use smooth envelopes. Actual tackle attempts trigger a short reaching/brace pose; no new tackle outcomes or fouls were added.
- Keeper readiness fades with distance, reach uses the player's local frame, and save direction persists across camera/possession changes. A catch during a current dive preserves the pose envelope instead of restarting it. Keeper handling remains the existing simplified simulation.
- New pose channels are reset at kickoff and interpolated in replays. The mesh face count is unchanged for each player type; no external artwork, dependencies or extra mesh subdivisions were added.

Validation uses production JavaScript in the existing DOM/canvas event harness: continuous gait boundaries, near-stationary stance feet, run-to-kick continuity, contact boot position, lean settling, finite geometry across animation phases, replay channels and keeper direction. The existing passing/shot/ownership/rules/local-mode regressions remain required. Browser plugin and executor were unavailable; no screenshot, physical-touch, subjective smoothness or numerical frame-rate claim is made. Desktop/portrait visual review remains necessary.


## Save-view follow-up (2026-11-11)

- The conditional shot forecast is now a pre-contact aid: aiming and wind-up retain the trajectory and `IF CLEAR` labels, while actual ball contact clears them. Flight and save animations are no longer covered by the projected goal-plane caption.
- Shooting camera context relaxes over 700 ms after the shot/possession context ends. Both the target framing and portrait end-line bounds use that fade, including the clamp applied after zoom interpolation. This removes the discontinuous bounds change at a save; kickoff/reset clears the context immediately.
- A central-shot fixture at 500×757 reproduced a 155.12 CSS-pixel frame-to-frame camera displacement at the upper-goal save on the prior build. The same fixed-world-point projection moved at most 3.81 CSS pixels per frame after the change at 60 Hz. These are simulated projection measurements, not browser frame-rate measurements.
- Regression coverage exercises actual saves at both goals, both halves, 30/60/120 Hz and 1180×757/500×757 viewports. It checks forecast presence before contact, absence through flight/save, bounded camera shifts and continued keeper/head/ball visibility. Existing selection-marker, follow-through, aiming and passing tests remain required.
- Browser/physical-touch visual QA remains external to this environment. Independent review should check the released shot, keeper action and gradual return to normal framing.


## Aiming-label and replay continuity follow-up (2026-11-11)

- All aiming captions now share collision-aware placement. The player power/forecast panel, goal-plane forecast caption and off-screen goal-guide title avoid projected player bodies, expanded keeper arm/body bounds, the ball, selection markers and previously placed aiming panels. Placement stays within the viewport and searches nearby alternatives before side lanes. Projection rays, shot calculations and pointer controls are unchanged.
- A central-shot fixture reproduced the forecast caption intersecting the keeper at 500×757; an opposing-end 1180×757 case also overlapped. Both have zero caption/keeper intersection after the change. Moving-camera/keeper tests check both halves and three aiming offsets while preserving power and forecast visibility.
- Replay snapshots now include simulation time. Remaining-time animation channels (receiving, saving, tackling and foul reaction) reconstruct their onset when a new event occurs between snapshots. Previously, linearly interpolating zero to a newly active timer could produce a large pose before contact and then return toward neutral at the event itself. Ordinary decay still interpolates continuously.
- Replay possession/selection handoff at a reception now follows the inferred recorded contact time. Existing kick-contact handoff logic remains in place. Live possession and match physics are unchanged.
- Verification uses production JavaScript in the DOM/canvas harness, including label rectangles, recorded poses, actual pass reception, saved shots and replay markers. No rendered-browser, physical-touch or subjective visual continuity claim is made; those still require independent live review.


## Retained-possession advantage (2026-11-12)

Reviewed [Law 5 advantage](https://www.theifab.com/laws/latest/the-referee/) and [Law 12 challenge severity](https://www.theifab.com/laws/latest/fouls-and-misconduct/). The simulation supplies player-centre movement, ball distance and a few contact predicates; it has no reliable foot/stud contact, contact height or impact-force model. Normal movement speed alone is not evidence of recklessness. This iteration therefore adds a testable attacking continuation instead of arbitrary yellow/red cards.

Eligibility is deliberately conservative: the detected offence must be the existing careless rear challenge; the non-keeper victim must retain possession, move over 45 field units/second and face substantially forward; the position must be within 80 units of halfway or farther into attack; the next 60 units must be playable, with no other opponent in the forward 90×60-unit corridor. It is never substituted for a penalty that should be awarded immediately. These geometry thresholds are arcade heuristics, not thresholds in the Laws.

The trial lasts at most two simulation seconds. A carrier or receiving teammate realises benefit after at least 45 units of forward progress and without an opponent within 30 units in front or alongside. A pass in flight, a sideways touch and possession alone do not establish benefit. A newly released shot consumes the opportunity; missing that shot does not restore the original foul. An early interception, tackle, offside involvement, ball out, failed benefit or interval deadline recalls the original free kick at its stored location exactly once. Pause freezes the timer. A subsequent detected foul stops the trial; a penalty or more advanced same-team free kick is retained where applicable, and both detected offences are counted. Full simultaneous-offence and disciplinary judgement remains outside scope.

Visible play-on feedback and a mode-specific accessible explanation persist while the trial is active and clear after resolution. Existing held-pointer capture and pass targeting continue through the trial. The new integration test keeps a pointer held through the foul and verifies an actual completed forward pass, not just a pass notification.

Eight added tests cover real closing contact, both teams/halves, 30/60/120 Hz, immediate-whistle negative controls, actual teammate reception, recalls and original location, a subsequent penalty, a new shot that misses, pointer events, accessible status and pause/interval/reset. Six seeded AI-only matches reached full time without getting stuck; none triggered this conservative new trial, so its behavior is demonstrated by deterministic gameplay scenarios, not claimed as observed in sampled natural AI play.

Cards, reckless/excessive-force and DOGSO classification, broad possession advantage, handling faults and other documented rule gaps remain. This is not full IFAB compliance. Validation uses the production engine and DOM/canvas harness; physical held-mouse recovery, rendered-browser play and real touch remain unverified here. Independent live QA remains necessary.


## Physical shootout follow-up — 2026-11-12

Replaced the post-match left/centre/right result comparison with the match's actual penalty kick pipeline. The ball waits on the spot until a player releases their aim or presses Space/E. Direction and drag strength affect flight. WASD/arrows adjust keyboard aim along the projected goal mouth; on the opponent's attempt those controls or a held drag move the home keeper. The opponent prepares for at least 1.6 simulation seconds before its kick. AI keepers react after contact and use physical catch reach; placement can produce goals, saves or misses. This is an arcade balance, not a measured model of human reactions.

The shootout camera frames the taker and both posts at setup and does not chase the aiming pointer. This fixes an integration-test reproduction where the initial kick was off-screen, and a portrait case where camera settling changed the direction of a held gesture. Ball tracking resumes during flight. Existing kick and save poses remain visible for 0.85 seconds after the outcome before NEXT KICK / VIEW RESULT appears. The between-kick button prevents the next opponent kick beginning while the player is still reading the result. Canvas instructions and the HUD change between taking and keeping. Cancelled gestures never kick; pausing freezes preparation, contact, flight and the result beat.

A kick is counted once after a whole-ball boundary crossing, keeper catch or stopped ball. Regulation scores and shot/save statistics are not incremented by shootouts. The round label waits for both fifth attempts before showing sudden death. A single sudden-death goal cannot decide the match until the other side replies. Takers rotate through all eleven including the keeper before repeating. Cup wins still progress quarterfinal → semifinal → final; defeats return to the cup overview. Practice and local draws still finish without a shootout.

Verification: 220 simulation and DOM/canvas event-harness checks, including the existing passing, held-pointer recovery, animation, rules and local-mode regressions. Added physical goals/saves/misses for both teams and both goal ends at 30/60/120 Hz; real pointer sequences at desktop and 500×757 portrait sizes; stationary idle, power-dependent launch speeds, keyboard aim, keeper movement, cancellation/pause in each phase, taker rotation, early clinch, fifth-kick decisions, sudden death, and three shootout wins through the actual cup UI. The harness executes production code and records finite drawing commands; it is not a browser screenshot or physical-device test.

The reference metadata supports the existing quarterfinal-to-final format and drag-release controls ([Poki](https://poki.com/en/g/soccer-skills-2-world-cup)); it does not establish that the recording uses these exact shootout controls. No video-frame or live-browser visual verification was available in this execution environment. Separate run-ups, keeper parries, post rebounds and the complete infringement/retake matrix remain unimplemented. The ongoing uninterrupted-held-pointer recovery checks remain synthetic event coverage, not physical mouse/touch verification.


## Shootout commitment and passing follow-up — 2026-11-14

Source inspection distinguished two behaviors. The opponent shooter already sampled its target and power during attempt setup; no evidence was found that it changed those values in response to the human keeper. The opponent keeper did use the live ball trajectory after contact to choose its movement. That reactive tracking has been removed from shootouts only; ordinary match goalkeeping remains unchanged.

Each attempt now stores one frozen decision containing the opponent shot target, power and preparation time, and an independently sampled keeper target, movement speed and delay after contact. These are chosen before input for that attempt. The keeper starts centrally and then follows the committed left/centre/right target without re-aiming at the shot. Shot execution uses the stored target and power. Results still require physical catches or whole-ball boundary crossings; a correct guess does not directly award a save, and an incorrect guess does not directly award a goal. Completed attempt history retains its decision for regression inspection. Each new attempt gets a fresh plan; scores, taker rotation, early clinches and equal-attempt sudden death are unchanged.

Passing investigation reproduced a fresh movement delivered only in pointerup after possession recovery being discarded because the gesture remained disarmed. Release now accounts for movement since the last pointer event. A stationary old gesture remains inert, and cancellation still cannot kick. Another reproduction showed an arriving teammate pass snapping 28 field units across a receiver's feet. Genuine teammate receptions now settle the ball offset over 0.12 simulation seconds, using the same rule for both teams. Players can move or start a new pass immediately; a first-time kick blends from the actual received-ball offset, with the existing 0.075-second pass wind-up and unchanged launch physics. Direction and strength still come from the player's gesture.

Eight new checks cover immutable shooter decisions under opposite/late keeper movement at both ends and 30/60/120 Hz, identical committed keeper paths under opposite/late shot aims, fresh plans and retained history through sudden death, and non-guaranteed outcomes. A controlled 60-seed sample at fixed shot power and alternating placements produced 40 goals and 20 saves; this is a reproducible scenario sample, not a real-player success-rate estimate. Passing checks cover mouse/touch event sequences at desktop/portrait sizes and three simulation rates, final-event-only movement after held recovery, actual receiver possession, stale-release protection, consecutive passes, zero immediate first-touch displacement, and unchanged 75 ms contact timing/launch speed under human versus AI control.

These checks execute production simulation and DOM/canvas event handlers. They do not establish visual smoothness, physical-device behavior or actual browser shootout play. Independent live play-testing remains required.


## Kickoff spacing and addressed pass lanes — 2026-11-14

Reproduced on the prior production source: the generic attacking formation was clamped onto repeated kickoff depths, then normal support/chasing AI continued moving while the stationary taker waited. After ten simulated seconds, a teammate was about 20 field units from the centre mark. A separate pointer fixture reproduced an off-player drag aimed downfield selecting a different nearby teammate whose sprite happened to be under the cursor. A pass addressed to player 6 was also trapped by player 8 standing 15 units beside its path, because every teammate had the same 19-unit trapping reach.

Kickoffs now use distinct own-half defensive, midfield and wide positions. The non-taking striker is offset from the central midfielder instead of overlapping it. Off-ball AI holds this shape until kick contact, including through the wind-up; human-controlled non-takers may still move within restart restrictions. The taker, stationary centre ball, own-half positioning and opponent distance remain enforced until the ball is kicked. At release, normal movement and interception resume immediately. No extra after-contact immunity was introduced. Keyboard/AI kickoff pass selection considers the nearby support options rather than choosing a distant defender solely for open space.

Pass selection now gives the directional endpoint/alignment priority over incidental cursor overlap in another lane. A gesture originating near the carrier can still deliberately target a teammate's sprite after camera motion. Strong directional passes can address a farther teammate up to 430 field units away; ordinary short directional assistance retains its previous range. Direction, drag strength and the actual target preview remain under player control.

For an addressed pass, non-target AI teammates yield a narrow passing corridor instead of chasing or crossing it. They retain physical body collisions with swept contact checks, but no longer trap a pass from the larger receiving radius beside its lane. The designated receiver keeps normal receiving reach. Opponent interception reach is unchanged, and unaddressed passes retain ordinary teammate trapping. Controlled body-block and defender-interception scenarios still stop the ball; passes are not guaranteed to reach their target.

Eight added regression checks cover long idle waits and wind-up spacing, both teams/directions at 30/60/120 Hz, first/half-time/post-goal setup, automatic opposition kickoff timing, actual short/diagonal/backward/long reception against live AI, off-player drag ambiguity in desktop/portrait projections, nearby teammate trapping versus real body blocks/opponent interceptions, ordinary unaddressed passes, and live support-run lane clearance. Existing held-pointer recovery, first-touch, shootout commitment/scoring, cup, halftime and local-mode tests remain in the suite.

All verification here uses production simulation and DOM/canvas event handlers. No live browser, physical device or visual play-test is claimed; the available execution environment has no browser or shell executor.


## Accessible shootout practice and control clarity — 2026-11-16

The team selector now includes **SHOOTOUT PRACTICE** alongside ordinary practice, Cup and local multiplayer. It starts a complete physical shootout immediately, using the selected nation and the same opponent-decision, ball, keeper, five-kick, early-clinch and sudden-death logic as a tied Cup match. No regulation game, debug command or injected state is needed to enter. Practice results show the shootout score and offer PLAY AGAIN or BACK TO TEAMS; they never advance the Cup. Each new practice session changes its seeded plans at setup, independently of subsequent player input. Cup seeds and quarterfinal → semifinal → final progression are unchanged.

A compact shootout panel identifies the current role and round, shows the opponent preparation countdown, distinguishes aiming/contact/flight/result, and tracks scored, saved, missed and pending kicks. The last five attempt numbers are explicit in sudden death. The between-kick screen repeats the history and receives keyboard focus on NEXT KICK / VIEW RESULT. Completed fifth kicks retain their correct round label during the outcome beat. The existing physical kick, save and follow-through poses remain; this change does not introduce a separate running approach or change keeper/ball physics.

Pause now presents a short list of core actions. The complete existing accessible aiming and possession-recovery instructions remain in the expandable **More aiming & possession help** section; the canvas description is preserved. Shootouts and local play retain their appropriate controls. The pause card can scroll on shorter screens.

The existing general hint was suppressed by a later CSS rule, leaving stationary kickoffs without visible basic instructions. A separate unobtrusive cue now explains the required aim/release gesture, the correct local player keys, or the opposition restart. It remains during wind-up, clears at contact, and is hidden during pauses and interval screens. The ordinary general hint is not restored as a permanent overlay. The pass target line/ring and power/receiver feedback now persist through the existing 75 ms wind-up, clearing at contact, without changing target selection, ball speed, first-touch behavior or legitimate interception.

Eight new tests cover menu-only entry, desktop and portrait pointer shooting, role/countdown/history feedback, complete practice wins/losses and repeat/exit flows, selected nation, pause/restart/quit, cancellation, immutable decisions under varied aim, fifth-kick and sudden-death labels, contextual kickoff cues, concise/advanced accessible controls, and passing feedback through actual contact and reception. All verification here is production simulation plus DOM/canvas event-handler execution. It is not live browser gameplay, screenshot comparison, assistive-technology testing or physical-device verification; those tools remain unavailable in this environment.


### Shootout completion and result presentation

- Completed practice and Cup shootouts show an explicit won/lost outcome, including during the final kick's result beat. No next-kick or sudden-death instruction is shown after the winner is decided. An unresolved sixth-or-later reply remains sudden death even while one side temporarily leads.
- Result canvas descriptions announce both teams, the actual shootout score and the available result actions. They do not fall back to Cup kickoff controls. Play Again restores normal shootout instructions.
- The result title and subtitle share a normal-flow group. The score band, text and wrapping actions are in a scrollable result card, including narrow/short viewports.
- Regression coverage includes 4–3 after ten kicks, wins/losses, early clinches, live sudden-death replies, final-save feedback, result accessibility attributes and return to practice. Responsive tests validate DOM/CSS structure and UI state at 1180×757, 500×757, 320×568 and 757×360; no browser layout or screen-reader verification was available for this change.


### Team identification and off-screen control cues

- Original country-inspired outfield palettes now come from one shared renderer/HUD definition. If the selected shirts have less than 3:1 base-color luminance contrast, the away side deterministically wears the better-contrasting white/navy alternate. This is a visibility rule, not official kit data. All 992 distinct country pairings pass the contrast test; shaded rendering is not a pixel-level contrast guarantee.
- Scoreboard shirt/shorts swatches identify the actual rendered kits. Accessible labels include home/away, nation, outfield color, alternate status and goalkeeper color. Local setup uses the resolved colors and P1/P2 ownership. Keepers use distinct shirts with their team's chest band; their palettes are selected separately from the outfield contrast rule.
- A framed YOU edge arrow (cyan), or local P1/P2 arrows (cyan/orange), locates an off-screen controlled player. Its arrow points toward the projected selection marker after placement avoids the scoreboard, pause control, hints, shootout panel, goal-aim markers and other active aim labels. Two local cues avoid each other. When no unobstructed edge location exists, the cue is suppressed rather than covering controls.
- Edge indicators are limited to live controllable play, disappear when the selection is on-screen, and are hidden under pause, restart cards, goals/replay, halftime and results. A polite text status reports off-screen direction without announcing continuously changing coordinates.
- Tests cover palette/mesh/HUD consistency, halftime/restart stability, edge geometry at desktop/portrait/short widths, overlay avoidance, local ownership and non-mutation of match state. Engine, camera, on-screen selection markers and possession rings are unchanged. These are simulation/DOM/canvas-harness checks; no real-browser rendering, screen-reader or physical-device verification was available.


### Visible stationary-restart guidance

- The existing bottom contextual cue now covers human-owned kickoffs, direct/indirect free kicks, corners, throw-ins, goal kicks and normal match penalties. It names the restart and shows solo drag/release plus keyboard controls, or the correct local P1/P2 keys.
- Throw-ins advertise an inward throw and E/F/K, rather than a shot. Penalties advertise Space/G/L shooting. Indirect free kicks retain the reminder that another touch is needed.
- Guidance remains visible while waiting and through the kick/throw wind-up, then clears at contact. It hides for AI-owned restarts, restart setup cards, pause, goals/replay, halftime and results. Shootouts retain their separate guidance panel.
- The cue uses the existing unobtrusive placement and remains an obstacle for off-screen player indicators. No restart physics, rules, input handling, ownership or tournament behavior changed.
- Regression coverage exercises all seven restart types, both local owners and halves, solo human/AI ownership, keyboard release, mouse-event release at desktop/portrait dimensions, waiting, pause/resume, overlay suppression and edge-indicator avoidance. These are event/simulation/DOM-harness checks; no live browser or physical touch verification was available.


### Kit-aware match introductions

- Local kickoff/restart/rematch toasts use each nation's resolved outfield kit, including the alternate-kit designation, alongside its control-marker color. Marker color names and rendered colors share one definition with the local setup labels.
- Cup introductions also identify the selected nation's actual kit rather than saying the player is white. Local setup HTML uses neutral placeholders before the resolved labels are populated.
- Regression coverage captures the real loading-to-match toast before its timer expires for France/Croatia, clash-resolved France/Japan and Argentina/Uruguay, including restart and rematch. Cup introductions are checked for all 32 nations. No physics, camera, rules, controls, kit-resolution choices or tournament behavior changed.


### Shared bottom-message layout

- Toasts and stationary-restart guidance now occupy one responsive vertical flex stack. The restart cue stays below the toast; both children use normal flow and wrapping instead of independent bottom coordinates. Long country/kit introductions can grow in height without overlapping the action cue.
- An inactive toast takes no layout space. Existing 650/1600 ms toast timers and all restart lifetimes are unchanged. The stack respects the bottom safe area and uses compact spacing on narrow and short landscape viewports.
- Off-screen player indicators avoid the measured bounds of the entire stack, including the gap between its messages, as well as the existing individual obstacles.
- Regression coverage checks simultaneous real UI introduction/cue states, expiry/pause behavior, the CSS normal-flow contract, and obstacle/indicator geometry at 1180×757, 500×757, 320×568 and 757×360. Geometry uses explicit conservative wrapped-height fixtures, not a browser font-layout measurement. Actual rendered wrapping remains for independent live QA.


### Short portrait shootout aim visibility

- On portrait viewports up to 420 px wide and 640 px high, the progress panel becomes a shallower full-width strip below the scoreboard. Both five-attempt team histories remain visible side by side, with the round/role, action and countdown retained.
- Aim/power/accuracy captions now reserve the visible progress panel's measured DOM rectangle, converted into canvas coordinates with a small gap. This also protects feedback if text wraps taller than expected or browser zoom changes the layout. The shootout taker's body joins the keeper and ball as a hard label-avoidance area.
- Geometry regression reproduces the reported 333×505 overlap with the observed panel bounds, then checks captions against both the old tall panel and compact-panel fixtures at 333×505, 400×606 and 1180×757, at both goals. Keyboard preview, held pointer aiming, release, countdown, history and pause/resume are covered.
- Layout checks use the production projection/drawing code plus supplied DOM bounds and explicit compact-height fixtures. They are not independent native-browser/font-layout, physical-touch or screen-reader verification. No shot physics, camera, rules, shootout decisions or timing changed.


### Narrow halftime/result score-band separation

- The shared score band reserves an intrinsic-width center score track and explicit gaps from both team tracks. Team flags and names use inner grid cells; names can wrap within their own width rather than overflowing into the score.
- At widths up to 420 px, flags sit above the names, freeing the whole side-column width for country text. Names remain complete in the visual DOM and accessible halftime/result descriptions; no abbreviations are substituted.
- Regression coverage exercises United States/Uzbekistan, Uzbekistan/Norway and Switzerland/South Korea with 0–0, 12–10 and 123–104 at 333×505, 400×606 and 1180×757. It also follows the reported United States → Practice → Pause → Finish Practice menu path.
- Coverage includes shared CSS track/wrapping contracts, explicit score-width geometry fixtures and UI/accessibility text state. It does not constitute native-browser font-layout or screenshot verification. This is a CSS-only production change; game JavaScript, rules, physics, controls and timing are unchanged.


### Keyboard focus across automatic match transitions

- Focus is now assigned once when the match view changes. Returning to active play after automatic replay/restart completion or an explicit resume/skip restores the canvas. Ordinary sync/render updates do not steal deliberately moved focus.
- Replay focuses Skip; pause focuses Resume; halftime and between-kick shootout panels retain their action focus. Completed results focus Play Again, Rematch or Continue as appropriate. Unconditional canvas-focus calls that overrode resumed shootout menus or final result actions were removed.
- The pause button is disabled during goal/replay/restart phases where its action cannot pause. Normal keyboard navigation and button activation remain available in actual menus and overlays.
- Focus-aware event regressions model the Tab/replay boundary, automatic completion and Skip, then verify kickoff pass/shot, movement and clock progress at 333×505 and desktop in solo/local play. Additional cases cover halftime, automatic restarts, shootout next kick, pause/resume of a between-kick menu, finished shootout results and intentional menu navigation.
- The harness tracks the active element and explicitly models Tab/button default actions. It is not native-browser focus/AX verification or a physical-device test. Game engine, camera, rules, physics, shootout decisions and timing are unchanged.


### Winner-first Cup presentation

- Lift the Cup now opens a winner-only section before the roster: champion identity, the original gold trophy, and the actual final score/opponent. Finals won on penalties retain their drawn regulation score and show a separate penalty tally.
- The tournament scroll area resets to its top and focuses the champion heading with the final summary attached accessibly. Existing Play Another Cup / Change Team actions remain outside the scroll area.
- All 32 countries and the completed eight-team bracket remain below. The ordinary pre-match overview is unchanged; starting another Cup clears the display-only victory snapshot and restores quarterfinal presentation.
- UI regressions cover winner entry, scroll/focus, full retained roster/bracket, long country names, regular and shootout finals, another-Cup and change-team reset at 333×505, 400×606, desktop and short landscape dimensions. Responsive checks assert DOM order and winner-only layout contracts; native-browser first-viewport fit remains for independent live QA.
- Only presentation state retains a copy of the completed final before the match is released. Cup format, match engine, physics, controls and scoring rules are unchanged.


### Keyboard and pointer control clarity

- Solo pause help separates pointer aim-and-release from E's automatic teammate choice and Space's shot toward goal centre. Expanded accessible instructions explicitly state that these keyboard shortcuts do not use pointer aim.
- Tab (Q/O in local play) switches defenders while opponents have possession or the ball is loose. Help explains that kick contact transfers control to the receiver/chasing teammate while the old kicker follows through; the outlined marker and edge arrow identify the newly controlled player.
- Local help names each player's auto-pass, central goal-shot and defender-switch keys. Shootout aim instructions remain separate because keyboard arrows/WASD actually adjust the penalty target.
- Routine Pass!/Shot! feedback remains concise. No ownership, receiver selection, pointer recovery, engine, camera or physics changes.
- Regression coverage includes the E/W/Tab investigation, keeper kicks for both teams/halves, opponent-possession switching, updated visible/accessible instructions and pause/resume at 333×505 and desktop harness dimensions. Narrow layout checks assert wrapping and the existing scrollable pause container; native-browser wrapping/scroll reachability and physical-device play are not verified by this harness.


### Readable restart announcements

- Restart announcements use a definite card width (up to 420 CSS pixels, with 12-pixel viewport margins), instead of an auto-width box anchored near the touchline. The card stays centred in the area below the measured HUD and scrolls internally if text exceeds available height.
- Continue / Set Up is now a visible, keyboard-accessible action rather than screen-reader-only until focus. It invokes the existing setup handler; the existing automatic setup countdown remains unchanged.
- Shared styling covers throw-ins, corners, goal kicks, direct/indirect free kicks, offside and penalties. No camera, ownership, restart placement, timing, input, engine or physics changes.
- Regression checks cover 333×505, 400×606, desktop and short landscape CSS geometry contracts, varying HUD heights, both owners in solo/local modes, every restart type, visible action labels and automatic/manual setup transitions. Native browser glyph wrapping, clipping and physical-device play remain for independent verification.


### Compact in-play country identity

- At viewport widths up to 620 CSS pixels, the match HUD shows the existing three-letter nation codes instead of ellipsized country names. Wider layouts retain full visual names.
- Full country-name text remains in the accessibility tree at narrow widths; the duplicate visual code is aria-hidden and has the full name as its tooltip. Kit swatches and their home/away, country and local P1/P2 descriptions remain intact.
- CSS handles resize changes without match-state updates. Scores, clocks, pause clearance and halftime/result/champion names are unchanged.
- Regression checks cover all 32 countries in practice, Cup, shootout practice and local modes; long-name and Norway cases across 333, 620, 621 and 887-pixel widths; score/time/kit consistency; and interval names. Visibility is checked through CSS contracts and UI-harness data, not native-browser font measurement or accessibility-tree inspection. Independent native visual verification remains necessary.


### Local action feedback identity

- Existing local pass/shot, successful-tackle and goalkeeper-save messages now name the acting player: P1 or P2. Identity comes from the kicker, tackler or saving keeper at the event, not the selected player or later possession state.
- Solo wording is unchanged. Country-labelled goals, restart prompts and other rules notices keep their existing presentation; this does not add new interception effects.
- A local feedback serial distinguishes separate identical actions so consecutive passes/shots can each display once. Ordinary frame sync does not revive an expired toast. Existing 650 ms routine kick and 1600 ms other-toast durations and the wrapping bottom-message layout remain unchanged.
- Tests cover both local teams, contact versus wind-up, off-ball selection handoff, repeated actions, restart reset, successful tackles/saves, solo wording, and 333×596/desktop harness dimensions. A paired baseline/new simulation comparison also checks that sampled physics and match outcomes are identical. Native layout and real-input verification remain independent QA tasks.


### Routine action toast contrast

- Pass!/Shot! feedback, including local P1/P2 labels, now uses an opaque dark-green backing and light 12-pixel bold text. Its settled visible foreground/background contrast exceeds 7:1, independent of bright turf, white goal nets or player artwork behind it.
- The two routine-toast CSS rules replace transparent backing and the 80% opacity cap. The existing wrapping bottom stack, pointer-events:none, per-message durations, transition/reduced-motion rules, wording, and shootout-specific feedback remain unchanged. Production JavaScript is byte-for-byte unchanged.
- Checks exercise keyboard pass and free-kick shot contact in solo/local modes, both owners, 333×596 and desktop harness dimensions, expiry, pause/resume suppression, repeated local actions, long notices and separate shootout feedback. Geometry fixtures retain lower-cue and edge-indicator spacing coverage.
- These are harness/CSS/contrast checks, not native screenshots, animation-timing measurements or physical-device tests. Independent native verification of the new backing remains necessary.


### Fixed-step rounding during passes

- Ordinary kickoff-pass instrumentation exposed a scheduler precision defect: the RAF timestamp difference could leave the accumulated time a few floating-point units below one 1/60-second tick. With evenly spaced 60 Hz timestamps this caused no-step frames followed by two-step catch-up frames, making a moving ball hold then jump.
- The scheduler now permits only a 1-nanosecond comparison tolerance and clamps rounding-only negative remainder to zero. It still advances the unchanged engine in 1/60-second steps, caps long frame gaps at 0.1 seconds/six steps, and does not admit a tick that is 0.167 milliseconds early.
- In the baseline solo E-kickoff probe, 4 of 15 sampled consecutive flight intervals at 60 Hz repeated the ball position; the corrected probe had zero repeats across 16 intervals. The accepted release remained at 75 ms, first reception stayed continuous, and selected-player handoff still occurred at contact. A local F-kickoff probe also removed rounding-caused 60 Hz holds.
- Tests use the production frame callback and normal keyboard/pointer kickoff actions at 30/60/120 render Hz. They check cadence, contact, reception, pose/state equality across rates, portrait/desktop projection, large timestamps, pause/resume and the existing stall cap. The cadence and early-tick tests fail against the previous scheduler.
- Engine, camera and animation definitions are unchanged. This is a narrow numerical fix, not render interpolation: at 120 Hz the 60 Hz simulation still legitimately repeats states on alternate frames; real browser frame jitter and subjective smoothness remain unverified here.
- Native review recipe: select Uzbekistan → Practice, wait for loading, press E once at the stationary kickoff and watch the ball travel to the central support player; restart and repeat. For pointer review, drag from the kickoff taker toward the unmarked teammate behind him (toward the right on landscape / downfield toward your own half on portrait), then release once. Local mode uses P1 F. Compare recordings/frame pacing on a steady 60 Hz display; the defect is subtle and depends on RAF timestamps, so a single live attempt cannot prove its absence.


### Fixed-step rounding during passes

- Evenly spaced render timestamps could leave the fixed-step accumulator a few floating-point units below 1/60 second. At nominal 60 Hz this caused an unchanged simulation frame followed by a two-tick catch-up, visibly repeating then advancing ball/player poses unevenly.
- The scheduler now admits only one nanosecond of numerical tolerance and clamps the resulting tiny negative remainder to zero. The 60 Hz simulation, six-step stall cap, rules, physics, animation and camera code remain unchanged; a frame 0.167 ms early still does not advance.
- In the ordinary Practice keyboard kickoff probe, repeated moving-ball positions fell from 4 of 15 sampled flight intervals to 0 of 16 at 60 Hz. Contact remained at 75 ms, reception had no XY discontinuity, and intentional control handoff still occurred at contact.
- Regression tests use the production frame callback and normal menu/keyboard/pointer handlers at 30, 60 and 120 render Hz, covering Practice, Cup and local kickoffs, pointer reception in portrait/landscape, identical end snapshots, long timestamp values, pause/resume and the stall cap. The cadence and rounding-boundary tests fail against the prior implementation. These are instrumented harness runs, not native browser recordings.
- Rendering still uses 60 Hz simulation snapshots: repeated positions at 120 Hz are expected and are not addressed here. Real browser scheduling jitter, perceived smoothness and physical-touch behavior remain unverified.
- Native review recipe: choose Uzbekistan → Practice, wait for loading, then press E once at the stationary kickoff and watch the pass to the support player. Restart and repeat; alternatively drag from the taker toward the unmarked teammate behind (right in landscape, toward the own half in portrait) and release once. For local mode, start a match and press P1 F once. Compare recordings on a steady 60 Hz display; the numerical issue depends on frame timestamps, so one live attempt cannot establish its absence.
