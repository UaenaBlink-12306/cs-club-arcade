# Soccer rules and input audit

Audited against the IFAB 2026/27 Laws; latest focused review 2026-11-12. This remains a stylised football game, **not full IFAB compliance**. The source of truth is `public/soccer-skills/index.html`; `soccer-skills/index.html` mirrors it.

## Team selection and settings · 14 December 2026

- Choose a country with the chevrons, left and right arrows, or a horizontal swipe on the selected team. **All countries** opens the full list. Move with the arrows, jump to the ends with Home or End, select with Enter or Space, and dismiss with Escape. The attack, midfield and defence values compare the original teams. Every country has the same abilities in play.
- **Play Cup** opens the knockout draw. **Practice** starts an untimed match. **Shootout** alternates taking penalties and playing in goal. **Skill drills** opens a choice of four exercises and **Multiplayer** sets up two teams sharing one keyboard.
- The trophy opens the best result and a shortcut for each drill. The gear opens control reminders, the pitch map and sound effects. M switches the map in Settings and in supported match views. Sound initially respects the arcade mute control. A sound change here applies only to Soccer Skills.
- The selector, game and settings work without a remote service. When copying the game, include the adjacent `assets/` directory for the illustrated background, flags, fonts and licence notices. All buttons and country names remain usable without those files. Scores and preferences use local storage when available.

## Continuing a Cup

A quarterfinal or semifinal win saves your progress in this browser at full time, including the score on penalties. **Resume Cup** shows your next opponent. Choose **Continue Cup** to reopen the draw. The most recently advanced country is selected when you return. Gold **CUP** labels in **All countries** identify your other runs.

- The save is for the next round. If you leave a match midway, that fixture starts again at kick-off. Wins, scores and the draw carry over. You can still adjust the difficulty or match length.
- **Start new Cup** gives you a fresh quarterfinal. Trying it leaves your previous run available until you win the new quarterfinal. Losing the saved run or lifting the trophy finishes that run.
- Each country has one save on this device. A different browser or website has separate storage. If saving is blocked, continue from the full-time report without reloading.

## Choosing a skill drill

From the team selector, choose **Skill drills**. Select **Finishing** for six shots, **Passing** for a 45-second rondo, **Corners** for six crosses and headers, or **Free kicks** for six chances against a live defence. Tap anywhere on a row to start. With a keyboard, use Up or Down to choose and Enter to play. Home and End jump to the first and last rows. Escape returns to your selected team.

The trophy opens **Personal bests**. Each row shows the scores needed for bronze, silver and gold. A check marks each medal you have earned. Your best completed round determines your title and the points to the next medal. A **Session** score stays available on this page when the browser cannot save it. Choose the row to play again.

## Skill drills · Free kicks

Choose **Skill drills → Free kicks** to play against a Standard Cup defence. You take two central direct kicks, two wide ones and two indirect ones. Switch ends after three kicks. Take your time before the delivery. Only the first touch starts the five seconds you have to score. Rebounds stay live and a final shot started in time can finish its flight. The chance ends when the opposition gains possession, play stops or time runs out.

- **Central.** Watch the wall and keeper. Drag onto the net or hold C, use the direction keys to aim and release C. Press towards goal to lift the ball. Space takes a quick shot. Tap the teammate between the lime arrows or press E to play short.
- **Wide.** The three runners move away from their markers. “Ready to cross” appears once they have made space for their runs. Tap the net to place the header and a runner to deliver. Shift + E crosses to the centre. Hold towards the nearer or farther touchline to change the run. Direction keys and Space aim the header in flight. You can play early, go short or shoot directly.
- **Indirect.** Another player must touch the ball before a goal counts. Lay it off and shoot while the defenders close down the receiver. If they block the lane, look for the taker running into space for a return.
- **Scoring.** Earn 100 points for a goal, 50 for a save or 25 for a block. Only the highest outcome on each kick counts. Bronze requires 250 points, silver 400 and gold 525. Six goals earn 600. The recap gives a tip for one of the lowest-scoring kicks. Only finished sets update your personal best. Restart repeats the current set. Try again rotates through three sets.

## Skill drills · Finishing

Choose **Skill drills → Finishing** with your selected team for six shots without a keeper. The first two targets stand still. The next four move sideways as your range increases and the target narrows. A double chevron shows its direction. The target stays active through your kick and the flight of the ball.

- Drag onto the goal face and release, or hold left or right and press Space. Space alone aims toward the centre. The camera faces the goal in both orientations. Dragging higher sets the height of the shot. Keep the whole ball inside the posts and under the crossbar.
- Aim for the centre stripe at the moment the whole ball crosses the line. The stripe earns 100 points, the rest of the band 60–99, a goal outside the band 15, and a miss zero. Bronze requires 270 points, silver 410 and gold 525. A perfect six scores 600.
- Escape or the menu button pauses the exercise. You can restart at any point. Only the highest score from a completed run is saved on this browser. When storage is unavailable the game keeps your session best until you leave the page.

## Open play and controls · 14 December 2026

These are the game's controls and balance choices. The law audit and older playtest notes below describe earlier checkpoints.

**Your first pass.** In Cup and Practice, two lime arrows point to the midfielder available for a short pass at kick-off. Tap either arrow, tap the shirt or press **E**. You can also aim a different pass. In open play, look for the same arrows when crossing from the wing with **Loft**.

- Every pass rises off the boot, including kick-off, short corners, restarts and passes into space. A short pass can arrive at the thigh. Longer balls rise higher and may bounce before reaching their target. A player directly in the way can cut out a rising ball with their body. Choose Loft to clear a marker or set up a header.
- Meet a pass by running toward it, or let the receiver come to it. On a low pass the player turns toward the ball and lifts a boot to cushion it. If you run too wide, the ball can pass out of reach. You can turn, pass or shoot as soon as you have control. On a chip that drops short, the receiver can sprint to meet it at head height.
- A softer pass can settle on the chest. You can play it on immediately. A hard drive can glance off a shoulder or hit a forehead on the way up. Watch the rebound. For a directed header, meet the ball as it comes down.
- A hard pass can hit another player as soon as it leaves the boot. Step into its path early to get set. Giving ground on a straight pass helps cushion it. A hurried reach across a drive can send it sideways. When “Loose ball!” appears, either team can win the next touch.
- During solo play, use arrows or WASD to move and E to find a teammate. Hold Shift with E or a pointer release for a lofted open-play pass. Space shoots right away, normally at the centre. In Assisted it can aim away from the keeper up close. To pick a side, hold a direction across the goal mouth, using up or down in landscape and left or right in portrait. Moving closer widens the placement. The preview shows where the shot would cross without a block.
- A low interception comes down at the defender’s foot. Once the control marker switches to you, you can pass or shoot immediately, even while the ball is settling.
- All shots rise, including Space, G and L, computer strikes, penalties and the Finishing drill. A quick shot travels low enough for a standing block. It may bounce before reaching a distant goal. Aim at the foot of a post to put topspin on a low finish. It lifts clear of the turf and dips towards your target. Defenders can still block the shot as it rises. The marker assumes a clear path.
- **Hold C for a precise shot** in Cup or Practice with an outfield player in open play or at a central direct free kick. The same controls work in the Free kicks drill. The player stops to aim while the clock, defenders and keeper keep moving. Use the same directions across goal to choose a side. Press toward the attacking end to raise the shot or toward your own end to lower it. Let go of either direction to keep that setting. You can reverse a direction to correct the aim. Release C to shoot or press E to pass instead. Space still starts a quick shot.
- The reticle moves more slowly near the frame. A lime release cue means there is room inside the posts if the path stays clear. Amber warns of a tight shot or a miss. You can go wide or over the bar. C uses the same power and flight as dragging onto the net. The forecast and launch account for the fraction of the first tick after contact. A very close shot may reach the line before it can climb to the selected height. The whole ball must fit inside the frame.
- On a touch screen, tap Loft during solo possession to add height to the next pass. You can do this before dragging. To track a moving teammate, aim until the guide shows **PASS TO** and their number. Tap **Loft** with a second finger while holding the drag. Tap it again for a lower, driven pass. A shot still uses the normal shot controls. The dashed arc ends at the first bounce or boundary in an unopposed flight. A header, block or interception can change it.
- At kick-off and during open play in Cup or Practice, tap a visible teammate to pass. Release within 0.4 seconds, staying within seven CSS pixels. The pass uses a 75 ms wind-up. A lofted cross to an onside runner from the wing adjusts power for distance. A defender can still cut it out. For a high pass in open play, tap Loft first or hold Shift.
- Touching a teammate while aiming keeps that player selected for up to 0.65 seconds as the camera moves. Hold longer with one finger to run past the player and shoot. If you confirm the pass with a second finger on **Loft**, you can follow that runner until you release. Drag more than seven screen pixels away to aim again. A change of possession, cancellation or pause clears the choice.
- In shared-keyboard play, use WASD, F, G and Q for Player 1, or the arrows, K, L and O for Player 2. These control movement, passing, shooting and switching respectively. The map places both teams, the ball, controlled players and the camera in the current screen orientation. Toggle it with M or in the pause menu.
- To place a local shot, hold up or down in landscape, or left or right in portrait, and press G or L. No lateral input aims at the centre. The player can hit farther toward a post as the distance closes. Set pieces and keeper releases use the earlier wider placement. Direction, power and placement lock on the key press.
- The local placement strip shows which shot key to press and the predicted outcome if no one intervenes. On the pitch, the path appears within 300 field units of the goal or while winding up. A visible goal-line crossing replaces the miniature guide.
- In shared-keyboard matches both AI keepers use the carrier’s angle, the two posts and the nearest marker to position themselves. A selected keeper still obeys manual movement. Automated shot reactions start after 200 ms using the moving ball. There is no save roll.
- Shootouts frame the taker and the full net in the space around the attempt history. The camera stays still during a kick. Aim at the actual goal face, or use arrows or WASD to place a shot and press Space. Use the same directions or drag along the goal line to move your keeper on the reply.
- In the Cup, one defender tries to get between the carrier and the goal and another covers a passing lane. The keeper may come forward when there is no close marker. When you dribble near the penalty area, the marker may step inside to close the far side if the keeper covers the near post. On Standard and Expert, taking time to aim also lets the keeper shuffle across when the marker covers one side. Watch their feet. Try shooting early, cutting across the defender or passing sideways. Both teams’ keepers use visible positions to get set. They wait a fifth of a second after contact before reacting to the shot.
- While one defender presses and another covers, teammates screen forward passes in midfield. Midfielders can step into the passing lane. Centre backs mark from the goal side and try to leave a spare behind them. Standard and Expert opponents can screen up to three receivers. Assisted opponents and both local teams can screen up to two. Play early, switch sides or loft the ball over a closing defender. A deliberate player switch still takes priority.
- On a throw-in, one nearby teammate moves into space at normal running speed. E, F or K chooses an outlet based on the room to receive and the route of the throw. A short throw to a teammate travels quickly enough to clear a nearby opponent’s head. A defender can still move into the path as it comes down.
- Change direction to cut around a defender. Your player moves at once and rolls the ball around the planted foot. You can start a pass or shot partway through the turn. The same control applies to a keeper dribbling with the feet. On your first strides after receiving the ball, an outfielder can roll it around an opponent’s planted leg. Turn or kick while the ball is moving.
- When the keeper catches the ball, nearby opponents can wait just outside reach and press on release. The automatic pass looks for room to get past that first opponent. You can still choose a different teammate yourself in solo play.
- A team-mate crossing your dribble can step aside to leave you a running lane. Near the line they can move infield. You can pass to them while they move.
- An open-play receiver gets 0.8 seconds of tackle protection. A close marker can take a short step to the side as the receiver passes. Near the touchline the marker looks for room infield. A defender can move around a shield when the carrier stays within five field units for 0.65 seconds. Holding movement against a boundary counts as standing still. A defender can start a challenge within 25 units of the carrier and 18 of the ball. To win it, the defender must get a boot within 9.5 units of the ball while keeping the two players apart. There is up to 0.16 seconds to complete that step. The runner can cut away, pass or shoot before the boot arrives. A manually controlled defender can keep running or pull out of the challenge. At a flag the defender can step around the carrier close to the line.
- After first-touch protection ends, dribbling straight into a planted boot can knock the ball loose. A square block sends it back. A glancing one can push it out to the side. You can turn to recover it. The last touch determines the restart if it goes out. The block leaves the tackle and pass counts unchanged.
- A keeper can bend down and collect a dribble that runs into reach inside the box. Carrying the ball wide, keeping your body between it and the gloves or starting a pass or shot early can beat the keeper. A moving ball has to come within ten units. First-touch protection still applies. If you reach a rebound just ahead of the keeper, both players can shorten their stride. You can turn, lay it off or shoot straight away. Keeping the ball in reach leaves it open to a challenge as soon as protection ends. Winning the dribble counts as one tackle.
- A keeper can claim an exposed ball from a stationary opponent. At least part of the ball must be inside the keeper’s own penalty area or on its line. The ball must be within 14 units and closer to the keeper than to the nearest marker. The goalkeeper and marker share one tackle attempt. A collection counts as a tackle. A save requires a shot. The usual protection and eight-second rule apply once the keeper has the ball in hand.

## Implemented rules

- **Kick-off:** explicit `setPiece='Kick-off'` and restart guard. The ball stays on the centre mark and the taker cannot dribble. Other players remain in their own half, and opponents outside the centre circle, until contact. Apply at start, second half and after every goal; the conceding team restarts. Mouse/touch aim and release, solo E/Space and each local player's pass/shot keys work. Solo opposition takes its own AI kick; a human-controlled taker never auto-kicks. The opening match clock starts with the kick. [Law 8](https://www.theifab.com/laws/latest/the-start-and-restart-of-play/)
- **Goal kicks:** ball in the goal area; every opponent is placed outside the complete penalty area and constrained there through wind-up. Teammates may stay and receive inside. The restriction ends at contact/launch, without waiting for the ball to leave the area. Early entry is prevented by positioning correction before interaction or contact, including human input. There is no blanket ten-yard radius. [Law 16](https://www.theifab.com/laws/latest/the-goal-kick/)
- **Corners:** nearest corner, ball within its arc, opponents held at least the scaled required distance from the arc until contact. [Law 17](https://www.theifab.com/laws/latest/the-corner-kick/)
- **Throw-ins:** correct last-touch ownership, crossing location, taker on the touchline, inward delivery and opponent spacing. A held/overhead pose replaces a foot strike. Direct throws into the opposing goal become goal kicks; direct throws into one's own goal become corners. [Law 15](https://www.theifab.com/laws/latest/the-throw-in/)
- **Boundary decisions:** whole-ball crossing, with a shared physical/drawing radius; earliest crossed boundary wins on diagonal exits. Goal mouth and crossbar clearance account for the ball's radius and rendered height scale. [Law 9](https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/), [Law 10](https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/)
- **Contact fouls:** fast closing contact from behind when the ball is out of reach, a late collision with the recent passer after the ball has gone, and charging a keeper holding the ball are whistled. Detection uses actual motion and contact geometry, not a random foul roll. Stationary proximity, retreating opponents and ball-side tackles are not automatically offences. The victim and contact location are recorded, a brief reaction pose identifies the player, and the stoppage names the reason. AI defenders approach around a shielded ball to avoid repeatedly charging through players. These are simplified careless challenges; no severity/card classification is claimed. [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/)
- **Bounded advantage:** a moving attacker retaining possession after a careless rear challenge may continue for up to two seconds when there is a clear forward lane outside the offender’s penalty area. Controlled forward progress or a completed forward pass can realise the benefit; taking a new shot uses the opportunity even if it misses. Otherwise the original foul is recalled. The earlier late-challenge trial for an already-launched, clearly goal-bound shot is retained separately. These are explicit game approximations, not unrestricted referee judgement or card adjudication. [Law 5](https://www.theifab.com/laws/latest/the-referee/)
- **Direct free kicks:** contact fouls outside the offender's penalty area restart at the estimated contact position. Opponents respect the shared free-kick distance; a defending-area free kick also keeps them outside the box. Defenders on their own goal line between the posts may use the close-free-kick exception. The ball remains stationary until the normal kick input; direct opposing goals count, direct own goals do not. [Law 13](https://www.theifab.com/laws/latest/free-kicks/)
- **Free-kick tactics.** The distance and angle determine the setup. Central shots face three to five players covering the near post with the keeper offset towards the open side. Wide kicks bring one or two defenders out, with three marked attackers in the box. There is a short option and cover deeper up the pitch. Close indirect kicks can bring defenders to their own goal line. Restarts from deeper areas bring the team out to play through the lines. When defending, use the player switch (Tab in solo, Q or O locally) to cycle through all ten outfield players during the setup. Movement overrides their assigned spot within the legal distance.
- **Short routine.** At a direct or indirect free kick, E plays the teammate between the lime arrows. In local play use F or K. In a solo game, tap either arrow or the shirt. You can also tap a different teammate or drag to a shirt or the goal. The outfield taker runs into space for a return only if the short player receives the pass. Normal marking, offside, interception and second-touch rules apply. An opponent can switch away from the wall and close the route after contact.
- **Central runs.** Watch the near runner pull the marker wide, a teammate check back and the far runner look for a rebound. The computer can play short, shoot over the wall or aim for the open side. Pulling a defender out can leave a gap. On a short routine one defender closes down the receiver while another tracks the original taker. Play the return early or take a shot if the wall opens. An indirect kick needs another touch before a goal can count.
- **Deep free kicks.** The midfield comes towards the ball and the front three spread out as the opposition steps up. Tap a midfielder for a driven pass or a forward to send it high. Shift + E picks the central forward. Hold a direction across the pitch to pick a winger. In local play use Shift + F or Shift + K. Release and press the direction again to steer your run. Opponents can attack the dropping ball, so watch for a marker closing in before you choose your target. You can head the ball on or lay it off. The pass key alone still plays short.
- **Playing out.** Near your own penalty area, two defenders spread to either side of the keeper. Near the touchline, one steps inside instead. Tap either shirt for a pass. When the keeper takes the kick, a third player offers a central option. The computer can use the spare defender if the first pass looks risky. It still aims for a forward on the final play.
- **Wide delivery.** For kicks near the attacking third outside direct shooting range, three attackers move away from their markers, then break for the near post, centre and far post. In Cup and Practice, tap the net to choose a header before the kick. The ring marks your aim. Tap again to adjust it, then tap a runner to float the ball into that lane. Drag from the ball to the net to shoot directly instead. Shift + E crosses centrally. Hold towards the touchline nearest the ball for the near post, or towards the other touchline for the far post. Use Shift + F or Shift + K in local play. Release and press a direction again to take over the run. The ordinary pass key still plays short. A short pass or direct shot clears the header choice. You can change the header in flight, lay the ball off or direct a clearance. The angle of the cross and pressure from the marker affect how closely the header follows your aim. Another player can get there first, and offside applies at the kick.
- **Wall blocks.** An organized wall braces for a shot, jumps at the strike and lands. The actual path must hit a body or head within its height and width. Above the shoulders the blocking area narrows. An airborne defender deflects a fast ball. The rebound is live, with no new kick or keeper save credited for the block. The original offside line still applies, but the taker can touch the ball again.
- **Post-match shootouts:** real stationary-ball aiming, timed contact, flight, catches, parries, misses and whole-ball goals. Home kicks use drag/release or keyboard aim and Space/E; on away kicks the player moves their keeper along the line. Five alternating kicks, early clinch and equal-attempt sudden death decide the cup tie. All eleven players take once before repeats. Waiting outfielders stay in the centre circle; the taking side's keeper waits outside the area on the goal line. Both teams use one goal. Shootout totals remain separate from the match score. [Law 10](https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/)
- **In-match penalties:** contact fouls inside or on the offender's penalty-area line move the ball to the shared penalty mark. The identified taker cannot dribble; the defending keeper stays on the goal line between the posts and can move laterally. Other players stay behind the spot and outside the box and arc until contact. Backward kicks are rejected; forward releases use actual ball flight, keeper saves and goal detection. Local players control their own taker/defending keeper; solo opposition takes its penalty automatically. The usual second-touch restriction remains. A penalty pending at half/full time is completed before the interval/final whistle; an extended-time goal gets its replay but no subsequent kickoff. No stochastic shootout shortcut determines an in-match penalty. [Law 14](https://www.theifab.com/laws/latest/the-penalty-kick/)
- **Second touch and indirect free kicks:** retain restart type/team/taker until another player touches. A second touch awards an indirect free kick, including special placement outside the attacking goal area. The taker's off-ball AI does not chase its untouched restart; a human can still incur the offence. Indirect kicks enforce spacing and cannot score directly. Direct own-goal restarts award corners. [Law 13](https://www.theifab.com/laws/latest/free-kicks/)
- **Offside involvement:** snapshot positions at pass contact against the ball, second-last opponent and halfway line. Penalise reception even after a return onside. Also penalise a close active challenge for a playable ball that affects a nearby opponent, or a clear goalkeeper-view obstruction during a goal-bound shot. These two involvement checks use conservative spatial/motion approximations, not full referee judgement. Mere position or passive proximity is insufficient. Direct goal kicks, corners and throw-ins remain exempt; a later teammate play creates a fresh phase. Controlled opposition possession resets it. Stoppages identify OFFSIDE, the reason and the offence location. [Law 11](https://www.theifab.com/laws/latest/offside/)
- **Goalkeeper possession.** A keeper may handle an opposing delivery, a genuine headed return or a deflection in their own area. A direct kick or throw from a teammate must be played without hands. The ball’s position at contact decides whether the keeper can use their hands. The keeper may reach back across the line. While holding the ball, the keeper is protected from tackles and keeps the ball in the area. Holding it for more than eight seconds awards the nearest corner. A visible and accessible countdown covers the final five seconds. It pauses with the game and clears at a release or stoppage. Foot control leaves it off. [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/)
- **Shootouts:** existing alternating five-kick sequence, early clinch and equal-attempt sudden death retained; track rotating eligible taker IDs so one player cannot repeat before all eleven have taken a kick. [Law 10](https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/)

## Shooting and chance creation

This pass fixes two reproduced shooting failures: a 150-pixel goal-directed drag previously queued a short pass because its endpoint stopped short of goal; and the keeper saved 25 of 27 controlled shots.

- Within 360 field units of goal, a sufficiently powered goal-directed drag now selects a shot by direction. The aiming ray intersects the projected goal line, so drag length controls power rather than whether the endpoint physically reaches the net. This also corrects wide-angle distortion from extending a short ground vector through the angled camera. The preview and release share the same target resolver; it does not clamp aim inside the posts. Explicit teammate targets remain passes.
- A compact SHOT/PASS percentage and power bar show the chosen action. The camera smoothly looks toward the aim during preparation and flight while retaining the contact zoom lock. A short ball trail helps show flight direction.
- Shots use a 140 ms ownership-bound preparation with a longer backswing and a planted support leg. The held ball turns smoothly into the contact position rather than jumping when the request arrives. Passes retain their 75 ms preparation, and maximum shot launch speed remains 550 field units/second.
- AI keepers react after 200 ms rather than immediately reading shot velocity, then move at a bounded speed. Normal hand reach is 14 field units, with a brief 18-unit visible dive window, replacing the previous instant 23-unit catch radius. Human-controlled local keepers remain responsive.
- After two clear near-post attempts in a Standard or Expert Cup, the first marker can step toward that post as your next dribble settles near the area. Look across goal, shoot early or pass to a runner. The keeper also watches repeated finishes to either post.
- An outfielder can reach up to eight field units to block a low shot. If they are still recovering from a challenge or a kick, a shot can bounce off a leg within four units. It stays loose. A higher shot can glance off the chest or head. The first contact along the path counts, even if the ball would go over the line later in that frame.
- Receivers get 0.8 seconds of settling protection instead of 0.55. One AI defender presses while a second covers a passing lane. Tackles require closer ball access; an attempt has 0.6 seconds of recovery, including a missed attempt. This reduces immediate repeat steals without removing tackling or interception.

Controlled before/after comparison: the same 27 shots (three ranges, three starting angles and three placements, power 0.85, isolated shooter and live AI keeper) changed from **2 goals / 25 saves** to **12 goals / 15 saves**. This is a scenario comparison, not a human scoring-rate claim. Additional tests cover wide misses, weak long shots being saved, and a powerful accurately placed long-range goal. Full-team input scenarios start at normal kickoff, pass to a teammate, hold a pointer to make an angled run, then release toward the far corner and verify the actual score/replay state.

## Pointer and pass controls

Physical pointer capture now survives possession loss, reception and selection changes. Running retains the held screen direction, mapped again for the new controlled player. A handoff reanchors the kick gesture at the last pointer position and disarms old kick intent. Move/drag again while continuing to hold to aim a fresh pass; simply releasing the old gesture does not shoot. This also handles loss and reacquisition of the same player between frames through the possession serial.

Drag length affects pass power, and a small receiving assist snaps a clearly aimed nearby teammate target. Teammate targets stay passes even near goal. Release queues exactly one ownership-bound kick. Pointer cancellation, capture loss, pause, blur and phase changes clear input safely; secondary pointers cannot steal an active gesture. Simulated mouse and scaled-touch handler sequences cover actual flight to a receiver from kickoff and open play.

## Geometry and deliberate limitations

`RULES` shares pitch marking dimensions, centre-circle distance, penalty/goal areas, corner arc, ball radius and crossbar dimensions with rendering. It uses the existing stylised field; it is not a survey-accurate full-size pitch. Player-centre positions approximate bodies for offside and spacing. A mobile minimum drawing size can exaggerate the ball's visual radius for legibility.

Remaining gaps, **not implemented**:

- Reckless/excessive-force classification, yellow/red cards, unrestricted advantage judgement, handball, holding, persistent misconduct, off-ball fouls beyond the brief late-challenge window, and substitutions. Current foul detection covers specific careless contact circumstances. Referee judgement is approximated by player-centre/contact-motion thresholds; not every physical offence or disciplinary sanction is modelled.
- Broader offside interference, body-part judging, exact ordering of simultaneous offences and off-field player provisions. Close challenges require a playable ball within 26 field units, active approach over 12 units/second and a nearby opponent. Keeper-view checks require an offside body within 60 units of the keeper, within 5 units of the eye-to-ball line, obstructing a goal-bound shot. A parry or involuntary block preserves the offside decision on the shot. The game simplifies the judgement of deliberate play.
- Quick goal-kick exceptions for opponents unable to leave, referee sanctions for persistent encroachment and timed referee countdowns for delaying goal kicks/throw-ins. Players are placed legally before the restart instead.
- Fully adjudicated throw-in foot/hand faults. The animation enforces a fixed legal delivery location; it does not simulate an illegal throw as an available action.
- The game simplifies the release from the hands, deliberate handling offences and accidental double kicks. When a catch is illegal the keeper tries to play the ball with the feet, chest or head.
- Penalty retakes, illegal feints, accidental double kicks and detailed goalkeeper foot position. The setup prevents encroachment. In-match penalties and shootouts use the actual flight of the ball. A keeper can catch the ball or turn it away. In open play after a penalty, a rebound remains playable. On a penalty extended past the clock, the first player contact ends the period. A shootout save ends the attempt even when the ball bounces away. Shootouts use a standing kick, with the home side kicking first towards the fixed second-half goal. There are no coin tosses, substitutions or eligibility changes.
- Regulation real-time match duration, stoppage-time calculation and full tournament rounds. Cup play remains QF → SF → final; practice remains untimed.

## Near-goal camera framing

Normal gameplay anticipates the attacking goal as the ball approaches shooting range (360 world units, fully engaged by 240). It fits the carrier, both posts, crossbar and back of the net using the actual perspective projection; central chances retain a tight crop, while wide positions ease wider only as required. Attack direction comes from current possession or an active shot and respects second-half end changes and local two-player possession.

Pan remains eased. Contextual widening is limited to 0.65 zoom units per second; ordinary zoom changes and narrowing retain the 0.16 limit. Wind-up/contact still freeze zoom. If a chance arrives suddenly, ball visibility takes priority while widening catches up, so the whole net may take a moment to enter the frame. Portrait end-line bounds reserve room for the elevated goal frame rather than clipping it under the HUD.

Four added checks cover both flanks/goals/halves, desktop and portrait, full goal and carrier bounds, approach camera movement, contact locking, immediate wide-position shots, and UI selection of the attacking goal without requiring a drag. Existing projected pointer, scoring and replay tests remain in place. These are projection/DOM checks, not a claim of independently verified live camera feel.

When the goal is still outside the usable viewport at shooting range, a compact **GOAL AIM** overlay supplies an immediate fallback. The two post dots lie exactly on the current projected rays to the real posts; their connecting segment is the aiming window. A green dot shows the current shot intersection, and an amber dot plus WIDE label identifies an attempt outside the posts. This is directional guidance, not a second goal or a guaranteed scoring zone; defenders and keepers still affect the shot. It disappears when the actual goal frame clears the HUD and screen edges, on loss of player possession, and outside live play.

Three additional checks exercise the very first SHOT-capable frame without any camera settlement; every SHOT frame across a 131-frame (2.18-second) held approach in both halves and desktop/portrait layouts; real pointer release and single contact; exact post-ray geometry and between-post targeting; wide attempts; local sides; and replay/throw-in/opponent-possession suppression. They evaluate the production event handlers and projection math in the DOM harness. The overlay's live visual legibility still needs independent browser review. This follow-up does not accelerate the camera or change shot/keeper physics.

## Shot contact and aiming follow-up

Fast shots at leg height use the same eight-unit contact radius for outfield players on both teams. Previously team-mates retained the nineteen-unit slow-ball receiving radius, which reproduced an immediate possession transfer beside the launch path during the contact frame. A directly intersecting team-mate or defender can still block the shot; this change adds no blanket launch immunity and leaves keeper handling and slow-pass control intact. This defect was reproduced in the current baseline; its introduction date has not been established.

Pointer shot/pass intent now persists from preview through queued wind-up and contact. A wide-angle SHOT could previously become a pass because the projected target beyond the goal line exceeded the engine's separate target-coordinate heuristic. Intent is explicit now. Very wide rays outside the supported goal-sector window still preview and release as passes; teammate-target assistance remains a pass. Green guidance means the aiming ray crosses between the posts, not that a goal is guaranteed.

Guidance markers have dark contrast discs and a thicker backing; the opaque label chooses the least-overlapping location among nearby candidates while post positions remain on their exact aiming rays.

Five additional checks cover near-launch team-mate capture at 30/60/120 Hz for both teams and halves; real body blocks by either team versus adjacent non-contact; pointer-generated goals, keeper saves, misses and completed teammate passes in both halves on desktop/portrait; wide-ray pass consistency; and guide label placement/contrast geometry. The two bug-specific tests fail on the prior source and pass after the fix. Live readability still needs independent browser review.

## Focused offside and goalkeeper audit

This iteration prioritises actual involvement before a touch. Offside decisions now pass through the normal indirect-free-kick flow with a visible OFFSIDE notice, offence marker and accessible explanation. The prior reception checks and restart exceptions remain. Tests cover both teams, both halves and 30/60/120 Hz; passive/retreating attackers, clear sight lines, wide/high balls and positions behind the keeper remain negative controls. An integration test runs a real shot into the obstruction decision, then sets up and takes the resulting free kick.

The final five seconds of the goalkeeper’s eight-second limit have a visible and accessible countdown. See [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/). The clock starts when the keeper catches the ball. It stays off after a parry, a block or a touch with the feet. The limited late-challenge shot advantage described below applies separately.

Cards and advantage were reviewed against [Law 12](https://www.theifab.com/laws/latest/fouls-and-misconduct/) and [Law 5](https://www.theifab.com/laws/latest/the-referee/). Cards remain deferred. The contact model classifies specific careless challenges, without reliable reckless/excessive-force or DOGSO classification. The bounded late-challenge shot trial below and the later retained-possession continuation are implemented. The pause-screen rules note reflects this scope.

All eight added checks pass alongside the previous suite. Six seeded AI matches reached full time (four results, two level matches entering shootouts) without a stuck state. Those samples generated no new involvement calls; the new rules are demonstrated by deterministic scenarios, not claimed as independently verified in live play.

## Honest shot forecast and limited advantage

The old pointer marker was a ground target twenty world units beyond the goal. It did not represent the whole-ball crossing plane or crossbar clearance. The replacement traces the same launch state, friction, gravity, bounce and first-boundary calculation used by actual play. A dashed path and goal-plane marker report LOW, LOFTED, WIDE, HIGH, SHORT or TIGHT MARGIN with **IF CLEAR** feedback. Post margins include the ball radius; crossing height includes the rendering height scale. Ground and lofted forecasts use the app's 60 Hz flight step. Different simulation steps can alter airborne estimates slightly, so near-frame placements are marked conservatively.

Pointer preparation, locked wind-up and early/live shot flight share this forecast. The world target remains stable after release even when the camera moves. Saves, blocks and subsequent possession changes are not forecast: an on-target indication does not guarantee a goal. Ordinary pointer shots are grounded, and the reported live miss has not been established as a height or scoring-rule defect. Synthetic airborne tests verify high-miss feedback without claiming ordinary pointer input offers height control.

For a detected careless late challenge, a clearly goal-bound shot already in flight can continue under an explicit advantage signal. The original offence, location and restart are retained. A goal satisfies the advantage; otherwise its next touch, exit or two-second expiry recalls the original free kick or penalty exactly once. A shot already projected wide or high gets the foul immediately. Pause freezes the trial. This is intentionally limited to finishing an imminent existing shot: broader possession-based advantage, successive offences, disciplinary severity, cards and full simultaneous-offence judgement remain outside scope.

Eight added tests cover actual crossing coordinates/heights at matching 30/60/120 Hz steps, both teams/halves, post margins, airborne misses, moving-camera pointer release, a real defensive block despite an on-target forecast, and genuine late-challenge detection followed by goals, saves/blocks, recalls, timeout and accessible pause/restart flows. Six seeded AI matches reached full time without getting stuck; they produced no advantage trials, so new advantage behavior is evidenced by deterministic match scenarios rather than sampled natural AI play. Live visual legibility still requires independent browser QA.

The player-level shot/power HUD now renders after the players, with an opaque backing and a reserved gap around the selection arrow. It prefers an above-arrow position and falls back to the side at viewport edges. A desktop/portrait regression checks actual draw order, non-overlap, unchanged aim and resulting goal/miss outcomes; the goal-plane marker and simulation remain unchanged.

## Verification

The committed simulation/DOM suite now has 246 checks. New coverage includes charging/late-contact fouls for both teams and halves, clean-tackle controls, 30/60/120 Hz contact classification, direct-kick positioning/scoring, penalty keeper/arc positioning, backward rejection, actual penalty flight, saves, second touches, pause/resume and interval/full-time completion. It retains all earlier restart, boundary, offside and input tests. Added UI sequences move an already-held pointer through recovery and camera movement before releasing once, and simulate an actual goal-line miss through automatic goal-kick setup and held-pointer contact in desktop/portrait viewports.

Six seeded full-match simulations still finish normally with goals, saves and interceptions. The suite also checks shooting outcomes at 30/60/120 Hz, near/mid/long-range placement, both ends and halves, projected mouse/touch sequences, cancelled input, planted contact, smooth goal framing and full-team scoring approaches. These small simulations do not establish human difficulty or visual polish.

This revision was tested by evaluating the real engine and UI event handlers in a V8 DOM/canvas harness. Browser plugin and executor are unavailable in this delegated thread. No actual browser rendering, physical touchscreen, production HTTP smoke test or local build is claimed. Vercel deployment status is checked separately; independent browser QA is still needed.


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

Replaced the post-match left/centre/right result comparison with the match's actual penalty kick pipeline. The ball waits on the spot until a player releases their aim or presses Space/E. Direction and drag strength affect flight. WASD/arrows adjust keyboard aim along the projected goal mouth; on the opponent's attempt those controls or a held drag move the home keeper. The opponent prepares for at least 1.6 simulation seconds before its kick. AI keepers react after contact. Placement determines whether they can reach the ball. The speed and the stretch at contact determine whether they can hold it. This is an arcade balance, not a measured model of human reactions.

The shootout camera frames the taker and both posts at setup and does not chase the aiming pointer. This fixes an integration-test reproduction where the initial kick was off-screen, and a portrait case where camera settling changed the direction of a held gesture. Ball tracking resumes during flight. Existing kick and save poses remain visible for 0.85 seconds after the outcome before NEXT KICK / VIEW RESULT appears. The between-kick button prevents the next opponent kick beginning while the player is still reading the result. Canvas instructions and the HUD change between taking and keeping. Cancelled gestures never kick; pausing freezes preparation, contact, flight and the result beat.

A kick is counted once after a whole-ball boundary crossing, keeper catch, parry or stopped ball. Regulation scores and shot/save statistics are not incremented by shootouts. The round label waits for both fifth attempts before showing sudden death. A single sudden-death goal cannot decide the match until the other side replies. Takers rotate through all eleven including the keeper before repeating. Cup wins still progress quarterfinal → semifinal → final; defeats return to the cup overview. Practice and local draws still finish without a shootout.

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

### Cup keepers in open play · 14 December 2026

A Cup keeper steps out sooner on a breakaway when the closest defender has to chase from behind. During a central approach the keeper stays between the carrier and goal centre as they advance. On longer angled approaches they work toward the line that splits the angle between the posts. Both keepers use the carrier’s position before the shot. Once the ball leaves the boot, they wait 200 ms to read its motion. The standard movement and save radius still apply in Assisted and Standard. Restart positioning, shootouts, local play, practice and the finishing exercise keep their own rules.

### Reading the match · 14 December 2026

The two swatches by the score identify each side’s outfield kit. On smaller screens the three-letter codes replace full team names. A timed game shows 1H or 2H beside the clock. Follow the attack arrow when you change ends or turn the screen. In a local game each player has their own arrow. A shootout shows the penalty score and the kick history.

Pause with the button at the top right or press Escape. At your solo kick-off, Tab moves from the pitch to Pause. Shift+Tab moves back. In play Tab switches your defender when the other side has the ball or the ball is loose. The scoreboard and direction labels let you start a drag through them.

In local play, a P1 or P2 name normally sits above the player you control. If it would cover the ball or be cut off by the score or an edge, look for the label pointing in from the side. A larger arrow with a kit swatch shows the direction to a player outside the view.

### Cup difficulty · 15 December 2026

Choose a level on the Cup draw before starting a match. Use the arrow keys while the level is focused, then Tab to Start Match. The game remembers your choice on this device when storage is available. Restarting a game keeps its current level. You can change the next match from the draw. Pause shows which level is active.

- **Assisted** gives you more time against the press. In open play near goal, Space with no direction across the goal aims away from the keeper. Look for **SPACE · AUTO** and the predicted path. Hold a direction across goal to override it. Automatic aim does not apply at distance, on set pieces or to a keeper.
- **Standard** gives you less time on the ball than Assisted. Space alone aims at the centre. A direction across the goal places the shot.
- **Expert** closes sooner, keeps closer marks and makes quicker passing and finishing decisions. Both keepers anticipate shots from further out and have a stronger push off the ground. Look for an open runner or work closer before aiming past the keeper.

Near goal, watch the first defender. As you take a touch, they can come around your shoulder to block one side of the goal. A teammate stays deeper to cover. Shoot early, cut across the defender or pass sideways to make space. You have the most room on Assisted. On Expert the first defender closes sooner and from farther out.

On every level, dragging onto the face of the goal chooses your own side and height. No aim assist changes a drag. The ball, referee and shootout rules are the same. Practice, Skill drills, Shootout and local matches are independent of this preference.

### Following the ball · 14 December 2026

Look for the white ball with a dark panel and rim. If a player blocks the view of its centre, a white outline shows exactly where the ball is behind the player. The flat marks at the centre and penalty spots stay on the grass. The shadow stays below a high pass. Small screens enlarge only the artwork. The same ball must still clear the whole goal line inside the posts.

### Aiming during an attack · 14 December 2026

When the full goal is out of view, the small frame shows where both posts and the crossbar are. Its dotted lines follow the shot angles. Drag onto that frame to pick your side and height just as you would on the full goal. Watch the dot as you run. The forecast describes the flight **if clear**. A defender, the keeper or the woodwork can still stop the shot.

With the keyboard, look near the score for the placement cue and expected flight. With a drag, look beside the runner for power and placement. The text moves clear of your player and the target. On a very small display the same information may split across several lines.

On a touch screen, tap **Loft** for one high pass. When the guide names a teammate, a second thumb on **Loft** follows that player until you release the drag or aim elsewhere. If the player with the ball is about to run behind Loft, the button moves to the other edge in portrait or farther up the same side in landscape. It stays under a finger already pressing it. The usual position returns with the next possession and follows the new attacking end at half-time.

The pitch map keeps the goal, the ball and your controlled player in view. When you can tap to pass, it also leaves room for teammates. It stays in the same spot until something needs that space, then looks for a clear gap along the right edge. If there is no room it disappears temporarily. Switch the map on or off in Settings or with M.

### Shooting on the run · 15 December 2026

Start your drag on the ball carrier near goal. The view holds steady for about a third of a second. Keep dragging toward goal or settle on a point inside the real or smaller goal and you have just over a second to aim. You can pause briefly partway through the swipe. You can change your target until you release. Your runner, the defenders and the match clock keep moving. Watch the forecast and release where you want the ball to cross. Aim outside the frame and you can still shoot wide or high.

Hold a direction to dribble. The camera follows the runner again as you settle into the run, or sooner if the ball approaches the edge of the screen. The smaller goal goes behind the runner and ball if they cross it. A teammate under the pointer can still receive a pass. If you lose the ball, move the pointer again after winning it back to start a new kick.

### The Cup draw and your results · 14 December 2026

The Cup starts with eight teams in the quarterfinals. The team you chose is in lime alongside your next opponent. The three steps across the draw show how far you’ve got. A completed match shows the score after normal play and a separate **Pens** line if the match went to a shootout. Only games you played have scores.

**Finalists & ratings** compares the eight teams in the draw. The three ratings describe attack, midfield and defence. All countries have the same abilities on the pitch. Choose a Cup difficulty to change how the other team plays. **All countries** lists the full roster of 32 and highlights this Cup’s eight teams.

You can scroll the draw while the difficulty and start buttons stay in reach. Use Tab or Shift+Tab to move between controls and Enter or Space to open a list. You can restart a match and keep your earlier wins. After a loss, **Last Cup** shows the result that knocked you out. You can start a fresh quarterfinal from that screen. Win the final to lift the trophy and see the three results together.

The draw belongs to the current run. Playing another Cup, changing team, leaving for the menu or reloading starts over. The difficulty setting is saved separately.

### Beating a Cup keeper · 15 December 2026

In open play, watch where the keeper stands as you approach. On Assisted and Standard, standing still to aim gives the keeper time to line up between the posts and bend their knees for a dive. A long shot gives the keeper time to recover. On Expert, both keepers get into position earlier. Give them less time by finding a teammate closer to goal.

On Expert, watch the nearest defender too. If they cover one post as you line up a drive from outside the area, the keeper can take a step toward the other. With a defender close to you near the edge of the box, the keeper can drop closer to the line, spread their feet and get a glove up sooner. Try a quick shot on your first touch, pass across the box, or draw the marker away before shooting. The keeper commits to a starting position as the kicking motion begins. After the reaction time, they can drop toward the line on a straight shot or stay further out to cut off a diagonal one.

If the keeper is close to the near post, try a quick shot across goal. Drag onto the face of the goal to choose height as well as side. Leave room for the whole ball inside the post and under the bar.

After the 200 ms reaction time, a keeper on any Cup level can follow the ball’s direction, push off for up to a quarter of a second and reach up. A catch gives the keeper possession. A parry keeps the ball live, so follow it for a rebound. A high tip over the bar earns the attacking team a corner. The referee still applies offside and advantage. The keeper also judges the speed of free kicks, penalties and shootout shots at contact.

### Reading a match report · 14 December 2026

At half-time, check the score and which end to attack next. The direction follows the screen when you rotate it. The full-time report includes both halves. Scroll the middle section to review the goals. On a narrow screen, **Goals** or **Kicks** jumps to the event list and **Stats** brings you back. The next action stays in reach. With a keyboard, use Shift+Tab from that action to enter the report, then the arrow keys, Home, End or Page Down. Tab returns to the action.

- **On the ball** compares time each team controlled the live ball. It excludes time waiting to take a restart and time the ball was loose. Two dashes mean nobody has controlled it in open play yet.
- **Shots** counts attempts at contact, including headers and in-match penalties. **Shots saved** counts a keeper catching or turning away an opponent’s shot. Collecting a pass does not count.
- **Passes** shows completed deliveries and attempts. Another player on the same team must receive the ball. Throw-ins and headed clearances count as attempts. Heading the ball down for yourself does not.
- **Interceptions** counts an outfield player taking a loose delivery last touched by an opponent. **Fouls** counts infringements charged to each side, including when the referee plays advantage.

The goal history lists each goal, shirt number when known and the score at that moment. A goal at 12 minutes and 15 seconds is in the 13th minute. An own goal shows the benefiting team followed by the player from the other side. Untimed practice uses goal numbers instead of match minutes. The list keeps the latest 64 goals. The scoreboard counts every goal.

The shootout has a separate score and kick history. Each row pairs one round of kicks. A dash means a team had already clinched the shootout before the other kick was needed. The table shows the latest 32 rounds in very long shootouts. In shootout practice, a stopped ball counts as a miss. The match report resets for each game.

### Intercepting a pass

Watch the ball leave the passer’s boot. Step across its path and meet it in front of you. A defender can stretch farther across a rising pass than one skimming the grass. If you cross too early or stand a stride away, the ball can go through.

A pass or a rebound can clip the leg of a player still recovering from a kick or tackle. The ball slows and changes direction. Follow it to win possession.

On a short free kick, the covering defender moves between the taker and the teammate showing for the pass. Play the return quickly or look for the next runner. If you hold the ball, the defender has time to cut off the return.

### Playing a rebound

On Expert, watch the keeper as you line up a shot. A keeper with both feet set can hold a slower high shot if both hands can get behind it and there is room over the ball. A shot that reaches only the fingertips can still earn a corner. A low drive out by the post can spill back into play even if the keeper lands close to it.

**Judge the pace at the keeper.** A dipping shot carries speed down as well as forward. A bounce and a long flight can take enough pace off a powerful strike for the keeper to catch it. A hard drive straight at the keeper from close range often rebounds in front of goal. A keeper at full stretch can turn it behind for a corner. Shot angle, reach and the point of contact all affect the ricochet.

**Try the same shot twice in Practice.** Pick Uzbekistan and enter Practice against Norway. Pass once with **E** at kick-off. As the pass arrives, run straight toward goal for about three and a half seconds. Follow the attack arrow. In the opening used here that was left in landscape and up in portrait.

1. Stop just outside the penalty area. Start a drag at your player's feet toward the centre of the goal. Try a stroke about one sixth of the screen's shorter side. Release while the shot guide points between the posts. Watch the keeper pull the ball in.
2. Start Practice again. Repeat the run and aim for the same spot with a stroke about twice as long. Watch for the ball to come off the gloves. Chase it before the defence clears it.

On a portrait screen 390 pixels wide, the two strokes were about 60 and 125 pixels. The run, timing, defenders and where the drag ends all matter. If you hit a teammate with the pointer, the game can read a pass. If you reach the net, you can place a shot on its face. Check the guide before letting go.

On a high Cup shot, watch until the ball passes the keeper. It can start above the outstretched glove and drop onto it as the keeper rises. An attacker running in can get a second chance.

Watch the hands after the first touch. On a catch the keeper draws the ball into the chest. On a parry the hands stay extended briefly as the ball leaves. In a replay you can follow the change of direction at the glove. When the game draws fewer frames, a quick second touch takes priority. Look for which player has the ball now.

At the edge of the penalty area, watch where the ball meets the player. The keeper can use their hands while the ball touches the line, even from a step outside. Once the whole ball clears the line, the keeper has to reach it with a foot or block it with the body. A drive can rebound into open play.

A teammate can head the ball back for a catch. A deliberate kick or a throw-in straight to the keeper goes to the feet if it arrives low enough to control. Send it too hard and the keeper can spill it.

The keeper feels the speed of the ball as it reaches the hands, including how fast it is rising or dropping. A bounce can take some pace off the shot. The keeper can gather a ball arriving below 300 pitch units per second. At 450 or above, a save always sends it away. In between, two hands behind the ball can hold more pace than a fingertip touch. A hard cross can also be pushed away. Collecting or pushing away a cross does not add a shot save to the match report.

After a saved shootout kick the keeper can hold the ball or push it away during the result animation. The attempt is over either way. During a regular penalty the rebound stays in play, unless time has already been extended solely for that kick.

**Follow the rebound.** Watch the player marker or switch to a teammate who can cut across the ball’s path. Either side can step in. A player needs to reach the ball with a boot or thigh to control a low return. If the ball comes straight back while the shooter is still following through, it can bounce off their leg. A fast ricochet can skip off a second player too.

Watch the angle of the keeper’s hands. A shot that catches the edge of a glove can run along the goal line. Release the direction keys and the automatically selected defender can step in if there is room to keep it on the pitch. A manual switch, a held direction or a touch target takes priority. If you are attacking, try to get to the rebound before the keeper can bend down for a second touch.

If the keeper parries, the ball clips the shooter and the keeper catches it, the report shows one shot and one save. Kicking the rebound at goal counts as a new attempt. The eight-second clock starts when the keeper has control in the hands.

The save does not reset offside. An attacker who was offside at the shot can still be penalised for playing the rebound or challenging for it. In a shootout there is no follow-up shot.

### Getting a shot away on Expert

Near the penalty area, look for the defender between you and goal. The nearest marker can go around your shoulder and close one side of the goal while another defender covers. You can shoot first time, aim around the marker, change direction or pass across to a teammate.

The marker gives you more space on a first touch and closes as the ball settles. Your protection on receiving a pass still applies to tackles. Once the ball leaves your foot, a defender can block it. Time keeps running while you hold a shot.

### When a defender blocks the shot

“Blocked by” means a player stopped the shot with their foot or body. This can include the keeper outside the area. Look for “P1: Block!” or “P2: Block!” in Local. Check the ball before turning upfield. A slower shot can settle on the defender’s boot. A long shot that slows down still has to reach the player. Watch which foot stops it. You can turn or play it straight back from there. A drive arriving at 420 pitch units per second or more rebounds. Stepping into it sends the ball farther back. A player giving ground can slow it down enough to take a second touch.

A rising shot can hit a chest or the head of a player jumping in its path. Look for the change of direction at the point of contact. A player can cushion a slow ball on the chest. A fast hit or a glance off the forehead leaves the ball in play. A header already on target still counts as a header if it brushes a defender and goes in.

“Deflected by” means the ball is still loose. In Local, look for “Deflection!” A hard shot can glance off the edge of a defender and skip past. Chase the rebound, watch for a teammate or prepare to take a corner if it crosses the goal line outside the net. The original offside decision still applies after a defensive deflection. A defender jumping in the wall can also knock the ball loose.

“Off” followed by your own team code means the shot clipped another attacker. In Local, look for “Ricochet!” The touch sets a fresh offside line. If that teammate redirects it into the net, the goal goes to the last attacking player to touch it.

The shot counts once and the defender gets one interception, even if they win the rebound too. The keeper can handle a deflection inside the penalty area and gets a save for stopping a goal-bound rebound. If the ball goes straight in off a defender, a shot that was on target stays with the shooter. Turning a miss into the net counts as an own goal. The short impact sound follows the strike when sound is on.

### Passing drill · 15 December 2026

Choose **Passing** under **Skill drills** or **Personal bests**. Finishing and Corners remain available before the first pass. You can pause and restart to switch later.

Four teammates form a diamond around two defenders. The first pass starts a 45-second round. Each pass to a teammate earns 1 point. The player marked with a lime star earns 3 points instead. Take the easier point if that passing lane closes. Your **Best run** counts consecutive completed passes. The defenders press faster after 15 and 30 seconds.

- Tap a player, number or star. You can also drag toward a teammate and release.
- Press **1–4** for a specific player, numbered clockwise from the top. Alternatively, aim with the arrows or WASD and press **E**. E alone plays a return when possible.
- Tap **Loft** before the pass, tap it with a second finger while aiming, or hold **Shift**. A lift can get over a defender on a longer diagonal across the middle. Keep the shorter passes low.
- An interception, a tackle or an overhit ends your streak. A teammate starts the next ball after a brief reset. The clock continues. If you start your last kick before time expires, the pass can still count.

Bronze takes 20 points, silver 45 and gold 70. A completed round can improve your passing best. Finishing and Corners have their own records. Each uses the current browser when local storage is available. Pausing or leaving an unfinished round never posts a score.

### Match length · 15 December 2026

Cup and local two-player matches now default to **4 minutes of playing time**. Change the time beside **Start match**, on the local team screen or in **Settings**. Your choice carries into the next match and is saved in this browser when available. Pause shows the length of each half.

| Match | Each half | Total playing time |
| --- | --- | --- |
| Quick | 1:15 | 2:30 |
| Regular | 2:00 | 4:00 |
| Long | 3:00 | 6:00 |

The scoreboard still shows 45 and 90 football minutes. The ball, players, goalkeeper release count and shot timing run at the same speed. The clock waits for kick-off, stops during notices, replays and pauses, and runs during ordinary set-piece preparation. A penalty due at the whistle can still be completed. A tied Cup match goes to a shootout. A tied local match is a draw. Practice stays untimed and each skill drill keeps its own rules.

### The last play · 15 December 2026

When the clock reaches **45:00** or **90:00**, a shot already started can still go in. A cross headed into the box can still be contested. An amber **+** beside the clock means the ball is live.

- If a corner or direct free kick is waiting, you have **six seconds** to take it. Watch the amber countdown by the clock. Pausing freezes it.
- Play short or lay off a header and look for the **Shoot now** prompt. The receiver has up to **two seconds** to start a shot. A further pass ends the chance.
- A defender winning the ball, a clean save or the ball going out ends the period. A parry can still cross the line. There is no extra corner from that play.
- An outstanding foul from before the whistle can still be called back. A penalty is completed under the existing penalty rules.

If you score, watch or skip the replay to go straight to the break, the result or a Cup shootout.

### Finishing against a set goalkeeper

In Cup play, a keeper can stay closer to the goal line when a defender is already pressuring the shooter just outside the area. The keeper can cover the near post when the defender is on the inside. On Standard and Assisted the keeper needs to see the ball settle first. Assisted gives the shooter more time and space.

On Standard and Expert, either keeper can spot a pattern in open play. Shoot across goal twice from an angle and watch the keeper take a step toward the far post on the next approach. The same can happen at the near post. Near the edge of the box you may see the keeper drop closer to the line and take a bigger step before you kick. A defender who blocks the ball straight away gives the keeper little to learn from. Look for the gap on the other side. The keeper starts each match fresh.

Try shooting early, switching posts or passing around the marker to make the keeper come forward. Hold **C** and aim across the visible goal for a placed shot. A teammate can also attack a lofted pass. An uncovered attacker or a headed shot presents a different problem for the keeper.

### Corner kicks · 15 December 2026

Five attackers move into the box against seven outfield defenders and the goalkeeper. Look for the three players starting runs toward the near post, the middle and the far post. Two teammates arrive behind them for a second ball. Another player stands close enough for a short corner. One player waits outside the area for a clearance and two stay back.

If you lose the ball, one of the two can press the outlet. The other drops between the runner and goal until the defence recovers or the ball approaches your box. Switch to either player to choose your own run. When breaking out, try lifting an early pass over the first defender or playing wide before turning inside.

The turquoise bars under **Near**, **Centre** and **Far** show the starting gap between each runner and their marker. A longer bar means more space. Try crossing to that runner, then heading toward the other post. Keep watching the defence. A player can still step across the run or jump first. The bars stay at their starting values until you kick.

- In solo play, press **1** for the near post, **2** for the centre, **3** for the far post or **4** for a short corner. You can tap the matching number or shirt, or use the four buttons. Hover over a button or move keyboard focus to it to preview a delivery. The dashed arc shows where the ball would go if nobody touched it. The short cyan line shows the runner’s route.
- Press **E** for a central cross in solo play. In two-player matches use **F** for Player 1 and **K** for Player 2. The three key combinations above the bars update when you switch ends, take a corner from the other flag or turn the screen.
- To choose a post, hold a direction across the goal as you press the pass key. Use up or down when the goal is on the left or right of the screen and left or right when it is at the top or bottom. Use the direction toward the corner flag for a near-post run, or toward the opposite touchline for the far post.
- Hold away from the attacking goal and press the pass key to play short. You can shoot directly with **Space** or **G/L**. In solo play you can also drag to a runner, to the short option, into space or onto goal.
- The receiving player starts their run when the ball leaves the taker. A new movement input lets you change course. A defender can step in front, head the ball clear or collect a loose ball. The goalkeeper can move across while watching the flight.

The camera holds the flag, goal and main group in view for the cross. It follows live play again after a clearance, a miss or a short pass. The restart follows the usual corner rules. Offside does not apply directly from the kick. A subsequent header starts a new offside decision. The taker cannot play the ball again until another player touches it.

### Crossing to a teammate · 15 December 2026

In open play, turn on **Loft** and tap a shirt or drag to that player. **Shift + E** in solo play lofts to the suggested teammate. In Local use **Shift + F** or **Shift + K**. Give the receiving player a moment to meet the descending ball or move them yourself. A shorter, softer drag can bring the ball down to the chest. A stronger delivery gives the runner a chance to head it.

Carry the ball down the wing and watch for two runs. One player drops back for a cutback and another breaks toward the far post. The defence can track both. From wide in the final third, a lofted keyboard pass looks for an onside target in or near the penalty area. If there is no suitable target it uses the ordinary pass selection. Release the movement keys as the cross leaves your foot to let the receiver meet it, or steer the run yourself. For a low cutback, tap a shirt or drag to it with **Loft** off.

**Look for the lime arrows.** In Cup and Practice, tap **Loft** or hold **Shift** as you approach the box from the wing. Two small arrows next to a runner mean the suggested player is onside with space and there is room to lift the ball. A defender can still get there first. Tap that shirt, choose another teammate, or press **E** for the suggested player. For an onside crossing option, the tap sets the power by distance. Drag to choose your own strength. With no arrows, you can still cross or play a cutback.

Look for a clear lane. A nearby marker can intercept a short chip before it rises or beat you to the ball on its way down. A long pass can fall short, and players can be offside in open play. A pass into space still follows the direction and power you chose.

### Directing a header · 15 December 2026

In Practice and Cup, you can aim a header **before** an open-play cross. Bring the ball within sight of goal, tap **Loft**, tap the net, then tap a teammate or drag to them. Look for **Aim set** and a lime ring on the net. With a mouse, hold Shift while clicking the net and sending the pass. On a keyboard, press E to let the game pick the receiver. Release the movement keys to let your teammate meet the ball.

You can tap another spot before contact or choose a layoff while the ball is in the air. Tap **Loft** again to disarm it before crossing. A drag onto goal still shoots. Only passes to a named teammate near goal use your preset. You must still beat the defender to the ball.

At a corner, choose where to send the cross and where to head it separately. For example, set **Header** to **Far post**, then tap **1 Near** to ask the near runner to head back across goal. **Automatic** lets contact decide. **Lay off** looks for a teammate.

- In solo play you can **tap the net** to pick a spot before a corner or during an attacking delivery. The lime ring shows the intended point. A drag from the taker toward goal still shoots directly. During a high pass, use the four on-screen choices to change your mind.
- With a keyboard, press **Space** during a high pass to direct a header or **E** to nod the ball to a teammate. Use **G** and **F** for Player 1 or **L** and **K** for Player 2 in Local. Both players can choose independently on the same ball.
- Combine the key with a movement direction. Press either one first. Aim across the visible goal to pick a side. Aim toward goal for height, away for a downward header. Use a diagonal for both. Neutral aims through the middle. Let go to keep your choice. A new direction after releasing the action key lets you run again.
- The defending side can use the shot key and a direction to clear upfield, or the pass key to find a teammate. Away from the attacking area, a directed attacking header pushes play forward. With nobody near enough for a headed pass, an attacker cushions the ball and a defender clears.
- To bring down an automatic midfield header, **keep moving where you want the ball to drop**. A sideways run or a step back can take you away from a marker. With no direction held, your player looks for space ahead or beside the nearest defender. The ball stays loose until someone reaches it. Watch the ground ring to see who wins it.

This choice lasts one delivery. It does not send the player to the ball. An outfield player still needs to reach the descending ball at forehead height. The angle of contact and a close marker can reduce placement and speed. A long header can fall short or bounce. The first touch, keeper, offside and restart rules still apply. A direct shot, low pass and short corner stay separate.

A diving keeper can push the shot back into play. If a teammate can reach the dropping ball, use the same header controls to finish or lay it off. A defender can clear or pass. The offside decision still comes from the original shot. A tip over the bar leaves the save message on screen.

For a precise finish, tap the spot on the goal. A short tap keeps the point you first touched even as the camera follows the ball. Release before the header. A drag or a cancelled touch leaves the previous choice in place.

### Corner drill · 15 December 2026

Choose **Corners** under **Skill drills** or **Personal bests**. You can also switch to Corners before your first shot in Finishing or your first pass in Passing.

Take six corners with your selected team. Each set has four chances to score and two calls for a headed pass. Take your time before crossing. The players hold their positions until you put the ball in play.

1. Set **Header** to the suggested post or **Lay off**. A goal anywhere in the net counts on a scoring call. You can also tap the net to aim at a particular spot.
2. Pick the run separately. The longer the turquoise bar, the more space between that runner and their marker at setup. The first two corners suggest a run. Tap a number, a shirt or the matching button, drag to a runner, or press **1** for near, **2** for centre or **3** for far. **E** on its own crosses centrally.
3. Change the header in flight with the buttons, a tap on goal, a direction and **Space**, or **E** for a lay-off. In the drill you can also use a direction and **Space** before crossing. The runners follow their routes as you aim. A better run helps you reach the ball, but a defender can still cut out a cross and a keeper can stop a header.

The receiving player moves toward a lay-off. If the defence gets the ball, you’ll see **Pass cut out**. If the ball runs loose, you’ll see **Lay-off missed**.

The requested goal or completed lay-off earns 100 points. A saved shot on a scoring call earns 50. Any other header your team wins earns 25. Losing the contest earns zero. Bronze needs 250 points, silver 400 and gold 525. A perfect set earns 600.

**Restart drill** repeats the current set. **Try again** moves on to the next of three sets. Only completed sets can improve the corner record. In a regular match, the short corner, shots from the flag and steering a runner remain available. **Space** at the flag shoots in a match. Choose the header in the selector or press the heading key during the delivery.

### Aerial duels in open play and at corners

When you loft to a teammate in open play, watch the player’s approach. A lower ball calls for a nod or a touch on the chest. For a higher ball the player can spring up, with the nearest marker trying to get there first. A change of direction can pull the player out of the jump. The pass keeps travelling either way.

The receiver and the player marking them can both jump for the same cross. They prepare as the delivery approaches, face the incoming ball and land after the contest. Steering a player away can take them out of the jump. This animation adds no reach or accuracy. The descending ball and player positions still decide contact. A short corner keeps both players on the ground. A replay follows the ball into the actual point of a header and out toward the shot, pass or clearance.

A headed clearance or layoff can catch another player on the chest or glance off their forehead. Keep running for the second ball. For a longer layoff, look for space beyond the nearest marker.

If everyone misses the header, keep moving toward the drop. A player can raise a leg to cushion the ball or trap it after the bounce. A hard cross can skip off a reaching boot. On a throw or floated free kick, the chosen receiver follows the drop unless you steer away. A nearby marker can step in first.

### Goal replays

Watch the cross and the finish from behind the goal. The camera starts wide enough to show the build-up, then moves in toward the net. On a delayed corner, playback begins just before the run-up. It still shows the kick, the challenge and the finish. The match clock stays stopped. Use **Skip** to continue straight away.

During the replay, the ball stays visible against the posts and net. A hollow outline marks the ball when a player hides its centre or when several players cover most of it. The ring under the player with the ball stays in view. The selection arrows and P1/P2 labels return when play resumes.

After a goal the ball continues into the net while players land. The goal call shows the team and, when recorded, the scorer and minute. The clock and score stay fixed during the celebration and replay.

### Choosing local teams

Open **Multiplayer** to set up two sides on the same keyboard. Move through countries with the buttons or focus a country and type the first letters of its name. Each player must have a different country. The shirt and kit name show which strip each team will wear, including any change of colour. Match the triangle to the marker above the player you control.

| Player | Move | Pass | Shoot | Switch defender |
| --- | --- | --- | --- | --- |
| P1 | W A S D | F | G | Q |
| P2 | Arrow keys | K | L | O |

Choose 2½, 4 or 6 minutes and select **Start match**. Press Escape to pause. Play changes direction at half-time. A draw stands. A rematch keeps the same sides and length.

### Playing a rebound off the frame

A shot can brush a post or the crossbar on its way in, go out or come back into play. The aim dot marks where the ball would first hit the frame if nobody intervenes. **IN OFF POST** and **IN OFF BAR** mean the whole ball would then cross inside the goal. **POST** and **CROSSBAR** warn that it would hit the frame and stay out. A keeper or defender can change the outcome.

Follow the ball in. Either team can win it. Use the header controls if the return drops within reach. An attacking player can finish or head to a teammate. A defender can clear or head a pass. A keeper tipping a high shot may give up a corner or leave the ball in front of goal. A catch on the way back out does not earn another save.

The post and bar leave the last player touch in force. A player who was offside for the original shot can still be penalised on the rebound. A restart taker needs another player to touch the ball before playing it again. A throw-in or indirect free kick cannot score directly by bouncing off a post.

In a shootout, wait for the outcome. The ball can still go in off the frame. There is no follow-up kick. In **Finishing**, a goal off the frame scores against the band's position when the ball crosses.

### Last penalty of a half

If a penalty was awarded before the interval or final whistle, you can still take it at **45:00** or **90:00**. The keeper can hold a softer shot or turn a harder one away. The direction of a deflection matters. A shot can still cross the line off the keeper, the post or the bar. If it goes in, the taker gets the goal and the keeper gets no save.

When time has expired, there is no follow-up kick. The next outfield touch ends the chance. A save that goes out gives no additional corner. The clock stays at the whistle while you see the result. You can pause and resume during the save. A tied Cup match at full time moves to the first shootout kick. A regular penalty taken with time left stays live after a save.

### A catch at the whistle

A keeper can finish gathering the ball before the half-time or full-time screen appears. The clock stays at 45 or 90 minutes. There is no time for another kick after the catch. If the keeper only gets a touch, the ball can still cross the line.

### Following up a parry

Watch the other attacker when the keeper knocks a shot away. Get to the loose ball and aim around the keeper. During the short recovery, the keeper cannot dive again or catch the ball, but a shot straight at a planted foot or the body can still rebound. A glancing shot can carry on into the net.

An on-target second shot kept out by the keeper counts as a second save. A loose ball that comes back off the post is still the same attempt. A shot that goes in after clipping a keeper’s foot earns no save.

### Playing across a keeper

A keeper can get in the way of a pass as soon as it leaves another player's boot. A slower ball in the area can stick in the gloves. A fast cutback can come straight back out. A pass returned deliberately by a teammate must be played with the feet or body. Look for the runner beside the keeper or pass after the ball has gone beyond the keeper’s reach.

### Blocking a loft

The ball is in play as soon as it leaves a player's foot. Selecting a teammate does not let a chip travel through a player on its way up. A close block can bounce off a boot, thigh, shirt or forehead. A player recovering from a challenge can get in the way without gaining control. Lift the ball early or turn to open a passing lane.

### A headed pass in traffic

After a tackle or a dive the player may still block a header, even before they can play another deliberate touch. If the ball hits them it can drop for either side. A keeper only gets a save for stopping a shot. A headed pass that glances off the keeper can still be followed up.

### A block at close range

A hard kick can come straight back if someone is standing in front of the ball as it leaves the boot. A player moving across the path can send the rebound to one side. A soft pass can still be brought under control. A keeper can make a block with the feet even when handling the ball would be illegal.

### Receiving under pressure

In the Cup a defender can step out when a long pass is on its way to a forward. Watch for the spare player behind the first challenge. A quick layoff can give you more room to face goal. On Expert the defender reacts earlier.

### Heading a driven pass

The heading controls appear if a player on your team could meet the descending ball at head height. On a pass to a teammate, only the named receiver can head it for your side. An opponent closer to the arc can still win the header. You can pick a direction as the ball goes up. Movement, positioning and the timing of the actual jump still matter.

### Aiming an open-play header

If the ball drops short of the intended runner, the player may have to come back to head it. The prompt uses that likely meeting point. Pick a direction or lay it off before the touch. When the net is in view you can also tap a spot for a finish. On the edge of shooting range, your player may still get a shot away or have to head the ball forward.

### Playing out from a free kick

When the other team presses, a free teammate can have an opponent between them and the ball. The computer takes account of a forward sprinting across a pass. It can lift the ball to a teammate in space, play to a spare defender or use the short option. On defence you can still close down a lane yourself. On attack you choose the pass, including whether to add loft.
