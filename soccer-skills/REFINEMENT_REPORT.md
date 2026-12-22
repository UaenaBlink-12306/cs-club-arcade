# Soccer Skills · Development report

**179 completed iterations through 21 December 2026** on local branch `work`. Start the arcade with `npm run dev`, choose **Soccer Skills** or open `/soccer-skills/index.html`. Nothing was published.

## Latest 24-hour session · 20–21 December 2026

This session started at iteration 129 and added 51 checkpoints, bringing the total to 179. The last change to the playable game was at iteration 175. The final four checkpoints verify controls, saved games and keeper behaviour and correct how the optional finishing comparison counts saves.

**Try the keeper.** Choose Uzbekistan in Practice. Press **E** at kick-off, let the pass arrive and run straight toward goal for about three and a half seconds. Drag from the carrier’s feet toward the middle of the goal. Try about one sixth of the shorter screen dimension. Repeat the run with a drag twice as long. In the recorded phone and desktop trials the first shots were held. The harder shots came off the gloves. See the [rebound exercise](RULES.md#playing-a-rebound), [checks to repeat](QA.md), [closing results](#closing-review) and [development log](../DEVELOPMENT_LOG.md).

**At the gloves.** The game measures the speed of the ball at the instant of contact. A dropping shot carries some of its vertical speed into the impact. A keeper in position can use two hands. A dive with barely a fingertip to spare has a lower limit. Each example below assumes the keeper reaches the ball and may legally use their hands.

| Arrival in pitch units per second | Expected result |
| --- | --- |
| Below 300 | The keeper holds it, even at full stretch. |
| 300 to just under 450 | Position and reach decide. The limit halfway through the final ball radius of a dive is 375. |
| 450 or above | A parry or a tip. The ball stays live until it goes out, a player controls it or the whistle sounds. |

A centred drive at about 420 stayed in the keeper's hands in the last three-browser check. The same shot at about 515 came back into play. A ball travelling horizontally at 400 and dropping at 360 reached the glove at 463.42 in a separate check, so it also came loose.

**Around the keeper.** Outfielders can cushion a soft ball, glance a drive away with a boot or body and contest a high ball with the head. Hard rebounds can lead to another shot, a clearance or a corner. An idle defender can take a step onto a reachable save across goal. Switching players or giving a direction keeps the decision with the player.

**Other improvements.** The median gap from a receiver to the nearest defender on a sample of long forward passes fell from 79 to 63.4 pitch units. In 410 recorded passes, the game removed 208 invitations to head a ball the receiver could not reach. The landscape corner view shows the goal about 49% wider on average. Players can also return to their first winning Cup runs by country in Personal bests.

## Current game

- Regular play lasts four minutes. Quick gives two and a half minutes and Long gives six. The clock pauses at half-time, during replays and while restarts are announced.
- Every kick lifts. In a header contest you can aim, lay off or clear. At a corner, five attackers challenge seven defenders and the keeper. Free kicks use walls, marks, passing options and runs. In open play a defender can close the passing lane or get a boot to the dribble.
- Keepers read speed at contact, including vertical movement. A legal catch below 300 pitch units per second sticks. At 450 or more, the keeper can tip or parry. Between those speeds a keeper with both hands behind the ball can hold a harder shot than a keeper at full stretch. A keeper can also miss or be beaten. Outfielders can trap a manageable ball and block a harder one.
- Play can continue after a tackle, block, parry, post or crossbar. Original offside and restart decisions carry through a rebound. The guide shows when a shot could go in off the frame.

The first 24-hour session completed 60 iterations. Its original findings are below. The follow-up sections track later changes, measurements and limitations. The development log contains the test history for each checkpoint.

## Original 24-hour session

**14 December 2026 12:34:30 to 15 December 2026 12:34:30 UTC**
Starting revision `374aa72` · Gameplay revision `6028b7d` · Local branch `work` · Game route `/soccer-skills/index.html`

Completed **60 iterations** including 12 whole-game reviews. The 24-hour window covered the existing arcade game and its standalone copy. Checkpoints and tests remain in the local repository. No changes were published.

**Run locally.** From the repository root, use `npm run dev` with the dependencies installed. Choose **Soccer Skills** in the arcade or open `/soccer-skills/index.html` on the server it starts.

## What changed on the pitch

| Request | Previously | Current game |
| --- | --- | --- |
| More time | Two 75-second halves | **Regular** gives four minutes, 90 seconds more (+60%). Choose **Long** for six minutes or **Quick** for the original two and a half. Ball and player speeds stay the same. |
| More control over headers | Automatic heading with little control over the finish | Choose a post, tap a precise spot on the net, head down or high with directions, or nod the ball to a teammate. You can change the instruction until contact. |
| A crowded box at corners | Often no teammate or just one in position | Five attackers face seven outfield defenders and a keeper. Three marked runs attack the near post, centre and far post. Two trailing attackers look for the second ball. There is also a short outlet. |

**Try two corners.** Open **Skill drills → Corners**. For the first ball, set **Header** to **Near post** and play **1 Near**. For the second, choose **Lay off** and play **2 Centre**. These are the first two calls in the opening set. The header choice resets after each ball.

**Try a variation in a match.** Set **Header** to **Far post** and play **1 Near** to head back across the keeper. The turquoise bars show the gap between each runner and their marker. If another run has more space, try changing the delivery while keeping the same target.

**Try an open-play cross.** In Cup or Practice, take the ball down the wing. With the goal in view, tap **Loft**, tap a spot on the net and check for **Aim set**. Tap a shirt to cross with strength matched to distance. Drag to control the strength yourself. With a mouse and keyboard, hold Shift while clicking the net and keep holding it as you press E to cross. Moving or late contact affects the outcome.

| Keyboard action | Solo | Local P1 | Local P2 |
| --- | --- | --- | --- |
| Direct a header or clear | Space | G | L |
| Head to a teammate | E | F | K |
| Loft a pass | Shift + E | Shift + F | Shift + K |

Use movement keys across the visible goal to choose a side. Toward goal adds height, away from goal heads down. For a solo match corner use 1 for near, 2 for centre, 3 for far or 4 for short. During a high ball, use the header keys in the table. At the flag the shot key takes a direct shot. Controls rotate with the pitch. In Local the two players can give different instructions on the same cross.

**Choose the length** in Settings, on the Cup draw or at local setup. It carries over in this browser when storage is available. The football clock still shows 45 and 90. Pauses, replays, some stoppages and finishing the last committed attack can extend wall time. Practice is untimed.

## A complete game and a reason to come back

- At kick-off, tap your midfielder or press E. In open play, tap any available teammate or hold and drag. The white line follows your drag. Aim at the boots for a lower pass or the head for a lob. Longer drags give more power and more variation in flight. Hold C to place a solo shot. The camera keeps the goal steady during an aiming gesture. A larger ball outline, selection markers and an optional pitch map help track play on a phone.
- One defender closes down and another covers a passing lane. Runners time their breaks to stay onside. Keepers react to the ball in flight. They can gather, tip over or push a shot back into play. High balls bring two players up for a contest. Replays show the actual touch.
- Cup play offers Assisted, Standard or Expert difficulty. Pick one of 32 countries and play three knockout rounds in a seeded eight-team draw. The team ratings on the selector are descriptive. They do not change player abilities. Results preserve penalty scores. Half-time and full-time reports cover scoring, shots, possession, saves and passes.
- A quarterfinal or semifinal win saves the next fixture for that country on this device. Reload, choose **Resume Cup**, then **Continue Cup**. A new quarterfinal only replaces the old run when you win it. There is no mid-match save. Blocked storage leaves the current tournament playable.
- Finishing, Rondo and Corners have personal bests, medal targets and quick retries. Finishing rewards leading moving targets. Rondo rewards finding an open lane. Corner practice uses the match players, ball, decisions and contact rules. Free play, local head-to-head games and shootout practice remain available.
- The illustrated selector, local flags and fonts, contrasting score strip, consistent colors, resizable controls, audio toggle, reduced-motion behavior, visible focus and short-screen layouts work without an external asset service.

## Selected before-and-after tests

Each row compares the builds immediately around the change named. Later refinements can change exact match counts. The [development log](../DEVELOPMENT_LOG.md) gives the setup, alternatives, failures and trade-offs for each checkpoint.

| Measured change | Before | After | Test |
| --- | --- | --- | --- |
| Headed attempts / headed clearances / headed goals from corners | 7 / 23 / 0 in 161 corners | 51 / 42 / 6 in 149 corners | Same 180 four-minute simulations per version, iteration 32 |
| Corner setups with all key subjects on screen | 255 | 912 | 912 view and orientation cases, 33 |
| Headers within three vertical units of the chosen height | 243 | 1,557 | 1,620 controlled arrivals at typical central corner distances, 34 |
| Jump contests with an excessive ball-to-head gap | 102 | 0 | 386 headed contacts in a 540-delivery test, 42 |
| Correct teammate selected on a direct drag in reach | 5,446 | 5,849 | 5,849 tested passes, 50 |
| Standard early lofts finding a runner inside the area | 7 of 65 | 61 of 72 | Scripted wide approaches, 53 |
| Expert early lofts finding a runner inside the area | 2 of 43 | 36 of 40 | Same wide approach protocol, 53 |
| Open-play preselection before delivery | 0 of 12 | 58 of 58 eligible | Initial touch test and expanded full-run browser test, 54 |
| Wins surviving a reload | 0 of 6 | 18 of 18 | Normal and shootout victories at three return points, expanded to three browsers, 55 |

These tests distinguish control from success. Arriving at the right shirt, choosing an aim or making contact does not guarantee a goal. For example, in iteration 54, waiting at the byline and targeting the player closest to goal produced just three attacking headers in 58 eligible attempts. With the updated crossing cue and strength, taking the first opening in a separate test produced 33 from 75 deliveries. The two groups used different tactics, so they do not isolate the effect of the arrows.

### Finishing and delivery

In a series of Standard Cup games a practiced player could repeatedly score with the same placed near-post shot. A keeper with help from a marker now stays closer to the line when the shooter stops to set up. The keeper still waits 200 ms to react to the ball. In 252 repeated approaches, Standard near-post goals dropped from 149 to 73. Placing a similar shot early still scored 169 in both versions. Far-post trials were unchanged at 84 low and 91 high. On Assisted the held shot went from 183 goals to 113 in 302 attempts. These controlled comparisons measure a repeated tactic. Human scoring rates may differ.

In **1,527 fresh crossing decisions**, the new tap strength raised headers by the intended player from **283 to 498**. Defenders stopped 515 crosses early and headed away 354. When the game indicated a runner and there were two plausible choices, the marked player reached 104 of 153 deliveries with their head. The alternative runner reached 61 in the same situations. The arrows reflect space at release. They cannot anticipate every defensive run.

## Bugs and rendering

- Fixed a WebKit crash during Cup entry, controls outside the small-screen pause panel, focus and touch conflicts, accidental kicks while changing aim, occluded goal and ball views, stale header instructions, and repeated assistive announcements.
- Resolved stationary possession stalls, saves registered at the wrong point of a rising shot, premature whistles cutting off shots and corners, mismatched jump and replay contact, and flight outcomes that varied with the update rate.
- Static menus and pause stop repainting. At 1280×720, median browser main-thread time over three 2.2-second settled samples fell from 98.95% to 1.38% on the menu and 83.99% to 2.14% when paused. Held kickoff DOM mutations fell from 2,112 to zero. These are short Chromium samples.
- In the high-density rendering comparison at iteration 40, three matched pairs at 1280×720 and 2× density went from 46.72 to 60 fps in Chromium and 52.33 to 60 in Firefox. WebKit at 390×844 and 2× went from 39.4 to 43.8 fps. This comparison measures the lighting and visibility work at that checkpoint. Crowded moving views cost more.
- Reusing the drawn crowd reduced stadium paints from 80,424 to 22,122 over 48 views. At 1280×720 and 1×, mean stadium drawing time per frame fell from 0.744 to 0.335 ms in Chromium. At 844×390 and 2×, WebKit fell from 1.134 to 0.944 ms. The median whole-frame rates in that comparison were similar, 57.82 → 57.57 and 20.19 → 20.48 fps respectively. The optional sheets use up to about 6.18 MiB of pixel data and fall back to drawing each supporter if unavailable.

### Final crossing performance

To check the cost of the new pass cue and tap strength, I alternated revisions `80a0435` and `6028b7d` four times per setup with the other test jobs stopped. Each 106-frame run covered aiming and two lofts. The frame-rate columns show the median of four runs. The last column shows median JavaScript time for one update and render, excluding resets. Screen sizes use CSS pixels.

| Browser and size | Before, fps | Final, fps | JavaScript before → final |
| --- | ---: | ---: | ---: |
| Chromium 390×844 at 2× | 58.63 | 58.36 | 2.6 → 2.4 ms |
| Chromium 1280×720 at 1× | 56.56 | 58.08 | 3.8 → 3.6 ms |
| Firefox 390×844 at 2× | 58.62 | 58.36 | 9 → 9 ms |
| WebKit 390×844 at 2× | 31.65 | 30.07 | 3 → 3 ms |

These short, scripted runs have overlapping ranges. Eight additional WebKit pairs measured 31.87 → 31.14 fps with median JavaScript time unchanged at 3 ms. WebKit remains the slowest engine in this environment. The numbers describe a controlled scene on a cloud computer, with separate measurements for a complete game below.

In four more alternating pairs on the final build, the same WebKit viewport at 1× density delivered 50.43 fps versus 26.60 fps at 2×. The individual 2× results varied from 18.49 to 31.73 fps. Test a lower rendering resolution on real devices and compare legibility before making it a setting. The game still uses the device density up to 2×.

## Verification and handoff

- The final gameplay passed all **749** repository tests. The browser suite passed on Chromium 156, Firefox 153 and WebKit 26.5. It included 12 full sessions, three saved-Cup checks and two Chromium two-finger checks. It covers the three match lengths, first pass, match controls, pauses, saved Cups, rematches, penalties, drills and two-finger lofts. The last review added checks for the marked midfielder and all 13 players in the box at two corners in every full browser session. Lint, production build, game copies and assets were checked.
- A separate production-build check rotated the viewport after choosing a near-post header, scored, then rotated back after choosing a layoff. All three engines kept the intended aim and all 13 players in view, ending on 200 points. A repeat confirmed the same score, three available runs and automatic aim on the third ball after pausing and resuming.
- The wider review included 120 pitch views, 15 additional interactions, 84 cross-browser screen states, 38 arcade and game screens and 52 pause layouts. All **480** touches on the passing cue reached the correct teammate across the three engines and 20 layouts. Playwright sent touch events to controlled match setups. Nine full Corners drills scored 600/600 across touch, keyboard and drag inputs. Four Finishing runs scored 600/600. The three timed Rondo runs scored 69, 60 and 72.
- A six-minute **Long** game using scripted keys for both teams finished England 2–3 Croatia. England scored two headers. To exercise both ends, each goalkeeper deliberately held the ball over eight seconds five times. All ten corners had five attackers, seven outfield defenders and one keeper in the area at setup and delivery. There were two headed clearances and four headed shots. The game reached 45 and 90 on the clock. It took 416.61 seconds with stoppages and five replays. The 390×844 Chromium session averaged 38.97 fps during parallel testing. There were no browser errors or warnings.
- With the standalone folder served locally, all three engines completed the opening pass and paused while external requests were blocked. No external requests were attempted. Direct file opening worked in Firefox. This environment's Chromium administrator settings blocked file navigation and WebKit reported a navigation error in offline mode. Use the arcade or a local web server for consistent results.

## Remaining limitations and recommended priorities

1. **Test on real phones first.** The automated suite used desktop browser engines and emulated touch. Check sustained 2× rendering on low-end phones, particularly mobile Safari, and test long thumb drags, screen readers and OS zoom. On the shortest layouts some setup buttons still measure less than 44 CSS pixels. Very small viewports can hide the map to keep the ball visible.
2. **Gather balance data from people.** Accurate placement can still produce lopsided wins. Against quick pressure, an extra fraction of a second spent picking a header can cost the ball. Expert defenders often reach even a promising delivery. Track several novice and experienced sessions before changing difficulty, collision distances or shot power again.
3. **Keep the scope of Cup saves clear.** Progress is stored between rounds per country in this browser. It does not sync across devices or restore a match in progress. Players can restart an unfinished fixture. There are three knockout rounds and simplified football laws. A longer tournament or more detailed officiating would require its own rules and tests.
4. **Make future changes easier to verify.** Keep the passing, aiming, keeper, clock and progression tests. The standalone file contains the engine, drawing and interface. Splitting their source into tested modules with a build step could reduce maintenance cost while preserving the offline game.

The arcade serves `public/soccer-skills/index.html`. The identical standalone copy in `soccer-skills/` needs its adjacent `assets/` folder. [Controls and game rules](RULES.md), [QA notes](QA.md) and the [iteration history](../DEVELOPMENT_LOG.md) provide more detail.

## Follow-up through iteration 88 · 16 December 2026

The user stopped the session after 88 saved iterations in total. The 28 follow-ups added airborne passes and finishes, tactical free kicks and a practice drill, tighter marking, better header aiming, deflections, and smoother camera, ball and keeper transitions. Regular matches last four minutes, Quick two and a half and Long six. Corners bring five attackers and seven defenders plus the keeper into the area.

Across 36 matched games all 6,048 kicks rose. Headers and throw-ins were counted separately. In Standard, the share of midfield observations with two open passing lanes fell from about 50% to 17%. On held restarts full pitch drawings fell from 10,860 to 3,250 in 60 setups. High-density mobile motion, particularly in WebKit, still needs attention. For 104 catches in Chromium, median on-screen error at contact fell from 24.23 CSS pixels to zero. Firefox and WebKit agreed. The build, lint and 20 browser checks passed. The first 858-test run identified one obsolete expectation about the keeper’s feet. After correction the five targeted checks passed. The repeat full suite was stopped at the user’s request.

Fast, wide saves can already rebound, but speed alone does not yet force a rebound on a central drive. Prioritize impact speed and realistic outfield touches next. The experimental closing step near the area caused too many turnovers in some trials and remains outside the saved game. No public deployment was made.

## Ball contact and goalkeeping · iterations 89–100 · 17 December 2026

I resumed at iteration 89. In a match, the important distinction is how quickly the ball arrives. A full-power drive from close range reached the keeper at about 532 pitch units per second in one controlled test. The same shot from farther out reached the keeper at 330. Below 300 the keeper can collect a reachable ball. From 300 to 450, height, stretch and positioning matter. At 450 or above, contact always pushes the ball away. The keeper can tip a drive over the bar, spill the ball back into play or push it wide. Those thresholds use the game’s scale and include vertical speed.

| Measured change | Before | After |
| --- | ---: | ---: |
| Fast arrivals held across 108 scripted games in iteration 89 | 153 of 239 | 0 of 238 |
| Player contacts after a keeper deflection in those games | 19 | 160 |
| Visible glove within 2.35 units at the save, in a matched sample | 45 of 1,196 | 1,196 of 1,196 |
| Missed upper-body contacts in 1,160 shot sequences | 29 | 0 |
| Illegal catches in 24,624 penalty-area boundary tests | 3,064 | 0 |
| Dribble movements above eight units in the turning test | 2,992 | 0 |
| Changes of possession with a ball jump above eight units in 466 recorded challenges | 371 | 0 |

These comparisons use the fixtures recorded at each change. They describe software behavior in repeatable situations. Intervening saves or tackles can change every subsequent pass in a match.

The keeper uses feet or body outside the penalty area and after deliberate kicks or throws back from teammates. Outfield players meet a moving ball with a foot, thigh, chest or head. A fast drive can ricochet off either team. A hurried touch can escape the receiver. Players can steer a knockdown and contest a rebound. On a sharp turn the ball rolls around the planted foot while the runner responds immediately. A defender can step across a straight run or round a stationary player at the line, and the attacking player can pull away or pass before contact.

At iteration 100 the build, lint, 918 repository tests and 20 browser checks passed. The tackle trials covered four screen sizes in Chromium, Firefox and WebKit. All 9,744 ball samples were visible. Median time spent in a render call under instrumentation was 2.5 ms, 8 ms and 3 ms respectively. The scripts ran on a shared CPU and individual frames could take considerably longer. In a full Expert Cup round on the landscape phone layout, the keeper held a header arriving at 228 and pushed away four harder shots between 487 and 501. All 190 kicks rose, the result survived reloading, and the browser reported no errors.

The 108 automated matches at this checkpoint gave 55 catches from 55 slow handling contacts, 262 from 323 intermediate contacts and zero from 218 fast contacts. A further 24 matches with different teams and starting conditions showed how sensitive difficulty is to the attack. Repeated placement in open play can still be too effective. The next priority is controlling the ball when it drops beyond the first player in the air.

## First touches and high saves · iterations 101–105 · 17 December 2026

A floated pass can be taken in stride or cushioned on the chest. Follow the player's reaching leg through a low block. The same leg now meets the ball in slow motion. Of 450 recorded blocks, 26 previously showed a jump at the ankle and none did after the change. At 30 frames per second, the renderer missed 64 of 128 sampled contacts before the change and none after it. Very slow displays can still skip a short touch.

Standard and Expert Cup keepers watch where the ball crosses after a strike. If you keep finishing near the same post, watch the keeper's first step on your next approach. Switch sides to take advantage. Repeating the same far-post shot in a separate set of matches scored 34 times in 99 attempts, down from 55 in 87. Changing your finish still worked. Neither keeper can see an unplayed aim.

The same high placement now reaches the same height at the crossbar in four timing tests. The earlier code gave different decisions in 2,966 of 19,200 deliberately difficult tests at 60 and 120 updates per second. The corrected flight gave none. This checks the simulation and preview. Normal play already runs at a fixed rate. Just one of 1,626 recorded attempts changed result at normal speed, a high drive tipped away at the glove.

In 108 matches, keepers caught all 70 slow balls they could handle. They parried 143 and tipped 109 of the 252 fast arrivals. A landscape Expert Cup quarterfinal finished 3–2 with a headed goal and an 88th-minute winner. The browser averaged 43.6 fps under load. All 165 kicks left the turf. Camera framing after a wide miss, the delay in clearing a pass message after a turnover and contact on shots that slow almost to a stop remain under review.

## When the ball changes hands · iterations 106–110 · 17 December 2026

A keeper taking a goal kick now comes into view during the notice after a wide shot. In 3,840 camera tests the first playable frame cut the keeper or ball out of view 954 times before the change and zero times afterward. Skipping the notice can still cause a cut. Pass and save messages now give way when the other team wins the ball or the keeper plays it out.

When a long shot slows down, the defender still has to get a leg to it. In 471 recorded attempts, 459 traps used to move the ball by more than eight pitch units. Now 452 reach a player’s leg without a jump of that size and the other 19 roll on to the keeper.

On high shots the keeper can extend one arm to tip the ball or get both hands behind a catch. A dipping shot can reach the glove late in the jump, after initially clearing the hand. In 6,825 difficult high placements the result differed between 30, 60 and 120 updates per second on 121 shots. Repeating all 20,475 attempts after the change gave the same result at all three rates for each shot. In a separate set of 2,376 attempts from matches, one goal at the usual rate became a tip. Three low shots could still switch between catch and parry. Seven other differences involved play stopping for a decision.

## Low saves, restarts and goals · iterations 111–115 · 17 December 2026

On low drives the ball now bounces and slows at the same point in its path at different update rates. That matters when a keeper decides whether to hold a shot or turn it away. In 4,032 low drives, 22 finishes used to differ across 30, 60 and 120 updates per second. All now agree. All 3,149 saves showed contact. The 19 apparent touches on 883 goals fell to zero. In the original short portrait gesture a defender now reaches the ball. Tests retain that block and use the same power as desktop for the two portrait scoring routes.

After a miss or tip, the players land and the ball carries beyond the line. A restart card moved away from the finish. It used to cover the keeper in 212 of 256 trials and the ball in 95. Neither was covered in 768 plays across three browsers. After a goal the keeper lands, the ball pushes the net where it hits and the finish plays again from behind. In the original sample all 185 goals stopped at the line. All 185 now continue into the net. The change left the 108 match records intact.

Cup keepers also adjust after two visible attempts to the same post. On Standard they saved 52 of 192 repeated close attempts that all scored previously. Switching worked in that test. Repeating high finishes still produced an 8–0 win in a regular Standard Cup match. All 170 kicks left the ground. The game averaged 30.6 fps with tracing and concurrent tests. The next priorities are how the defender helps on those shots, late challenges and smooth play under load.

## Reading the next touch · iterations 116–120 · 17 December 2026

A defender can help the keeper close a familiar near-post angle after seeing two attempts. In twelve games with a repeated near-post attack, the script scored 55 times in 145 attempts, down from 74 in 165. Varying the target is still worthwhile. Assisted games and repeated high finishes can still produce large margins.

Shots, passes and rebounds can glance off a player still recovering from a kick or tackle. The ball loses speed and remains playable. A headed clearance can reach a second player's shirt or forehead. On longer headed passes the intended player won the ball on 477 of 511 attempts, up from 445. A last-play check now measures the two seconds from actual possession, including when the ball arrives halfway through the displayed frame.

The white rim can remain visible when a player's legs or two shirts hide most of the ball and leave the centre exposed. In 6,152 frames the number of missing outlines on mostly hidden balls fell from 84 to 20. All 36 comparison games had identical records. A regular Standard match ended 2–3 with five headers. All 175 kicks rose and the keeper held two shots and parried four. At 844×390 and double pixel density the trace averaged 31.9 fps during other tests. The 240-view review identified small controls on the local team selector. Other priorities include one-on-one dribbles, protecting a first touch and improving frame pacing.

## Receiving and carrying through traffic · iterations 121–125 · 17 December 2026

A keeper can gather an exposed dribble at the attacker's feet inside the penalty area. This counts as winning the ball, without adding a shot or save. The old straight run along the lower byline now meets the keeper at both update rates. Tests keep both inputs and add a wider run that still produces the goal kick. A keeper closing on a fresh rebound waits for a legal challenge. Across three update rates, 810 dribble scenarios and 612 first-touch scenarios each produced consistent outcomes.

When the ball settles, the carrier can roll it around a planted leg while continuing on the chosen line. Team-mates anticipate a crossing run. In 108 games, close overlaps with a supporting runner fell from 92 to two. The swing of the dribbling foot now follows the near side of the moving ball. Across 5,325 full steps in 12 recorded games, running touches increased from 5,210 to 5,245. No boot went within one unit of the centre of the ball, down from 5,040. Sharp cuts can still take the ball beyond a single stride.

In the 108-game comparison, keepers caught all 40 slow shots that reached their hands, held 281 of 348 intermediate shots and deflected all 245 fast shots. These figures exclude passes and glancing contacts. In the final Standard Cup check the keeper held a shot at 305 and parried one at 436. All 156 kicks left the ground. The match ended 3–1, saved and resumed in round two. The portrait recording averaged 40 fps under load. In separate runs at double pixel density and low load, Chromium and Firefox reached about 60 fps and WebKit about 39. The next priorities are close contact between opposing players, the local team selector and smoother play on slower displays.

## Better challenges, clearer rebounds and Local play · iterations 126–130 · 17–20 December 2026

A defender closing down a protected receiver now steps alongside. Once protection expires, a planted foot can knock a dribble loose. Both players can chase it. The former owner can get there first. Of 367 carries with less than eight pitch units between players across 108 games, 123 remained after the first change and 23 after the second. Two former byline runs now end in tackles. The tests keep those inputs and check shorter runs separately. At iteration 127, keepers held 33 of 33 slow shots and 245 of 325 intermediate ones. They deflected all 248 fast shots. All 1,142 hard outfield contacts in that comparison left the ball loose.

In Local play, type the first letters of a country or use the team buttons. Both sides show the playing kit and keys before kickoff. In 1,536 checks, the number of uneven team panels fell from 492 to zero. The smallest supported landscape screens can scroll. A browser test now reads the recipient and starts a loft in the same turn, since an opponent could win possession while the test was waiting to send the next input.

The display now shows the first contact of a parry, tip, leg block, chest block or deflection off the head even when two or three updates fit in one frame. Among 934 eligible rebounds, 162 gaps fell to zero. After a short delay, the display follows the actual flight back to live time within a tenth of a second. An immediate second block or possession change takes priority. A longer stall can still obscure a touch.

The posts and crossbar are now physical. In 88 edge cases at each of three simulation rates, 40 shots which previously went out now had 28 live rebounds, eight goals and four exits. All 48 clear outcomes were preserved. A deliberate inswinging corner can still go in directly. High parries use more of the shot's pace to clear the bar. The game tracks the last touch on a rebound and preserves restrictions on offside, second touches and scoring directly. The placement guide distinguishes hitting the frame from going in off it. The timed practice drill also follows a live attempt if it hits the frame just before the clock expires.

In 108 Regular matches, all 197 corners had five attackers and seven defenders plus the keeper in the area. There were 459 headers and 254 direct free kicks. Keepers caught 33 of 33 slow arrivals and 250 of 332 in the middle range. They pushed away all 237 fast shots including 96 high tips. All 1,150 hard outfield shot contacts left the ball loose. Eleven efforts struck the frame, nine returned to a player and two went out. There were 617 goals compared with 628 in the earlier sample. These totals come from repeated input strategies and fixed seeds. They do not estimate how often a person will score.

The review found no clipped or covered controls in 240 browser layouts. The label beside the match-length select is smaller than the control. The select itself is 44–45 pixels tall. The full Standard Cup game on a portrait phone ended 3–4, including a goal from a late corner, with all 155 kicks airborne. Play slowed under heavy test load. The Assisted level still gave 22 margins of five or more in 36 games.

## Saves, follow-ups and touch controls · iterations 131–135 · 20 December 2026

A penalty at the end of a half plays out through a catch, parry or contact with the frame. An ordinary catch just before the whistle can also settle into the keeper's arms. The match clock stays still and the animation counts any time already shown toward the 0.68-second reaction. Both types of save passed 96 browser cases each. A second thumb can confirm the teammate named on the Loft guide even as the camera moves.

A player can follow up a save. During the keeper's brief recovery, hitting their leg or body can knock the ball away again. In the close-range comparison, 45 of 46 shots that previously went through the keeper stayed out. One glanced in. A wider shot can still beat the keeper. The goal and save counts reflect which shots actually went in.

In 108 Regular matches with the same scripted inputs, all 617 goals, 2,404 shot attempts and 639 credited saves matched the previous review. Across direct shots, headers and glancing contacts, the keeper caught all 60 slow balls at the gloves and deflected all 237 fast ones. In the middle range 261 stuck and 83 came loose. At every one of 197 corners there were five attackers and seven defenders plus the keeper in the area. A separate live Standard Cup game ended 3–2 after a 1–1 interval. All 168 recorded kicks rose. The next round survived a reload.

On a slower renderer the fixed stadium light can be reused at native resolution. In repeated two-core Firefox runs at double density, open play rose from 40.0 to 49.7 fps in portrait and 35.9 to 52.0 in landscape. The corner rose from 43.9 to 45.7 and 35.9 to 42.3 respectively. A separate full match with a recorder and concurrent tests averaged 16.6 fps. These headless measurements depend on the workload. The 240-screen review found a low-contrast match length selector in WebKit, and the scripted controller still won by five or more on Assisted in 22 of 36 games.

## Contact, visibility and Cup records · iterations 136–140 · 20 December 2026

A keeper can meet a close cutback as the hands open. In the tightest cases the first visible contact now comes before the ball rebounds. A pass from a teammate still has to be played with the feet. Match length stays readable across light and dark browser themes. Personal bests remembers the first Cup a player wins with each country while keeping the current bracket available.

In open play, the game can skip drawing a body that is entirely beyond the edge of the screen. All 90 pairs of comparison frames matched, including the ball, shadows and markers. A phone opening needed about 36% fewer models in portrait and 14% fewer in landscape. In the three browsers the time spent drawing players fell by 13–33% in portrait and 8–23% in landscape. A crowded corner showed no consistent speed change. Those measurements cover player drawing alone. WebKit under load still has uneven frame times.

All 20 browser journeys and 1,065 automated tests passed. The 240 views in the screen review had no clipping, small controls, overlaps or browser errors in the automated checks. Repeating the 108 Regular games gave the same scores and save totals. The keepers caught all 60 slow arrivals, parried or tipped all 237 fast ones and caught 261 of 344 in between. All 197 corners had the full group in the area. Assisted still gave the scripted controller 22 wins by at least five goals in 36 games.

A new landscape Cup check finished 4–0 with 21 attempts to 2. All 150 kicks from the boot lifted. A header at 230 reached the keeper and stuck. The next round survived a reload. The full game averaged 22.5 fps with recording and concurrent checks. The earlier portrait measurement used different conditions. The wide margin merits a closer look at the defending side's passing and pressure.

## Playing through traffic · iterations 141–145 · 20 December 2026

**Contact near the boot.** A defender can stop a chip on its way up. The thrower or kicker remains protected against an immediate double touch. Of 41 upper-body collisions in a close-range test, 28 had previously passed through the player. All 41 made contact after the change. Another 432 browser launches covered boots, chests, glancing headers, keeper catches and parries, escape routes and legal back passes.

**Headers and rebounds.** A player getting up after a challenge can obstruct a headed layoff. A knockdown can rebound off the keeper’s shin before the hands are ready. The new 120 contacts granted no possession, completed pass or save by themselves. Across 900 header attempts, all 416 within the original aiming limits reached the selected height at three simulation rates. The discrepancy had been as large as 4.8 pitch units. A separate check of 700 close impacts found 70 almost straight, hard kicks travelling through an overlapping boot. They now rebound along the approach.

**Closing a passing lane.** On a long forward ball one defender can step up while another covers the second runner. In 18 games the receiver had over 90 units of space on 29 of 120 qualifying passes, down from 61 of 146. Median distance to the nearest defender fell from 79 to 63.4. The attacking side still completed 115 of 120. A new playthrough can produce different choices and a different number of qualifying passes.

**First-time decisions.** The header prompt now checks where the ball will be as it drops to head height. Across 410 recorded passes this removed 208 misleading invitations for the receiving side. An opponent who can reach the ball can still challenge. The lowest successful heading window increased from two to 17 frames. All 459 actual headers in the separate match sample remained available to the right side. A fresh Standard Cup opener on a phone layout finished 3–1 and survived a reload. All 155 kicks from the boot lifted.

**Full review.** All 1,087 tests, 20 browser journeys and 240 layout checks passed. One WebKit practice timeout cleared on a repeat with the other test jobs paused. In an isolated Chromium run at double pixel density, play averaged 36.7 fps in portrait and 34.7 in landscape. Crowded corners were slower at 27.8 and 25.6 fps. These are short headless measurements. A loaded host with a full match recording was much slower.

Across 108 Regular games the median playing time was four minutes. Each of the 214 corners had five attackers, seven defending outfielders and the keeper in place. All 56 slow glove contacts stuck. In the middle range, 272 stuck and 72 came back out. At 450 and above, 127 were parried and 103 tipped. There were 477 headers, 628 credited saves and no direct own goals from a deflection.

**Difficulty.** Scoring rose from 612 to 670 goals on 2,400 and 2,493 shots respectively since iteration 143. In 36 Expert games, the scripted player scored 76 and conceded 47, up from 49 and 42. Goals following two quick passes rose from 18 to 33. Across all difficulty settings the computer lost 14 of 36 free kick passes received close to its own goal. Five led to a goal within six seconds. That makes the first pass out of defence a priority. These results describe repeated tactics on the same seeds and cannot predict what a new player will score.

## Attacking on the first touch · iterations 146–150 · 20–21 December 2026

**Choice of header.** When a teammate sends in a loft, the prompt now distinguishes a finish from a directional header. Among 480 headers by the intended runner, 179 were played on to another part of the pitch. The guide had invited the user to aim at goal on 97 of those. That fell to zero, with every original tap opportunity preserved. Five borderline attacks showed a direction and still allowed a shot.

**Movement in support.** In a 60 Hz comparison across 388 receptions, the number of sudden steps by moving players fell from 6,207 to 548. A separate change lets defenders slow into a turn when marking changes. Across 710 passes, immediate sharp turns fell from 307 to 31. The nearest defender stayed within .02 of the previous distance on average, a tenth of a second after the pass. Players next to the ball can still change direction quickly.

**Free kicks under pressure.** Inside their own area, teams can pass short, find the spare defender or lift a pass over the press. On 672 restarts in the defending third, the opposing team took the first touch on 4, down from 74. These were prepared positions. Elsewhere on the pitch the opponent can still intercept an ambitious pass.

**Aiming on the move.** The view follows forward balls towards goal. On nine chances the largest step of the ball around reception fell from 20.4 to 8.0 pixels in portrait and 31.3 to 11.0 in landscape. On a turnover the camera can still have to correct its course. When the net is out of view, the small goal gives a taller target along the same lines to the posts. It can move clear of a teammate before the stroke starts. All 45 browser shots lifted, including the three that had previously gone to a nearby runner. A deliberate pass to that player still worked.

**Cost of keeping the goal in view.** In 6,400 positions per browser, the goal and camera stayed in precisely the same place after simplifying the projection. The isolated median time for this calculation fell from 208 to 9 microseconds in Chromium, 189 to 16 in Firefox and 77 to 7 in WebKit. Those figures cover only the camera calculation.

**Whole-game results.** In 108 Regular matches play lasted four minutes at the median. All 199 corners had five runners, seven outfield markers and the keeper. Total goals changed from 670 on 2,493 attempts to 632 on 2,496. The scripted side won 34 of 36 on Assisted, 22 on Standard and 14 on Expert. Near their own goal, opponents lost the first contact on one of 28 free-kick deliveries compared with 14 of 36 at the previous review. Farther up the pitch they still chose some risky targets.

The observers recorded 20,077 distinct touches, including 480 headers. Each header also generated a reception entry which is excluded from this total. Keepers caught all 63 slow balls that reached the gloves. In the middle range they held 257 and pushed 64 away. On the fastest 270 there were 166 parries, 104 tips and no catches. Defending outfielders blocked all 1,190 shots they met at 450 or above.

**Playing the build.** The portrait Cup finished 7–2 with all 151 kicks leaving the ground. Twenty browser journeys passed along with 240 screen checks covering 1,480 controls. On a 390×844 double-density phone, the headless browsers averaged 27.3 fps in open play and 25.0 at a corner in Chromium, 39.4 and 29.8 in Firefox and 7.4 and 5.6 in WebKit. Timing on this shared machine varies. The crowded penalty area is particularly expensive to draw.

## Read the strike and reach the ball · iterations 151–155 · 21 December 2026

**Closing a shot.** A marker can step in when the striker plants. Across 1,285 recorded strikes, seven Standard goals became blocks. The 596 Assisted kicks kept their original outcomes. A keeper who has seen the same finish twice can hold that angle longer as the striker closes. In 12 games featuring repeated finishes, the keeper made 16 saves against the scripted side, up from none. Goals by that side went from 69 to 57. Changing sides every fourth attempt remained effective, with one 11–1 win.

**The save.** The keeper bends the elbow and follows a deflection into the gloves. In 20,124 frames from 620 sequences the number showing an arm segment below half length fell from 2,832 to zero. For 34 shots that glanced into a save the median largest step of the hand fell from 6.24 to 4.37 pitch units. The original contact times, keeper choices and next flights held.

**Drawing the players.** Removing redundant calls on the player and shadow outlines cut drawing operations by about 13% in two comparisons without changing a pixel. In paired runs at 390×844 and double density, opening play averaged 21.03 then 27.26 frames per second in Chromium, 28.24 then 35.52 in Firefox and 6.36 then 7.11 in WebKit. WebKit at a corner changed little, 5.33 then 5.39. These are measurements on a shared machine. Software rendering remains slow, particularly with a packed goalmouth.

**Full matches.** In 108 Regular games, goals fell from 632 to 619. Standard went from 136–85 to 119–82. Expert went from 62–40 to 59–50. Assisted was unchanged at 266–43. The clock ran for four minutes at the median, and every one of the 197 corners had five runners against seven defenders and the keeper. The 20,167 distinct player contacts included 482 headers and 1,226 blocks of hard opposing shots. Keepers held 53 of 53 slow arrivals, caught 244 and pushed away 62 in the middle range, and parried 129 and tipped 107 in the fast group. Seven late challenges after a fast parry need review.

**Browser play.** Uzbekistan beat Norway 4–0 on a landscape phone in the Cup. All 145 kicks rose and the second round survived a reload. The 240 screens contained 1,479 controls. All 20 journeys passed, with the WebKit group repeated under lighter load after an initial timeout in the free-kick drill. The delay in that drill and some marks at the front of the stands merit attention.

The full suite passed all 1,108 tests. Lint, the production build and both copies of the game and its assets passed the same checks.

## Closing down and following the second ball · iterations 156–160 · 21 December 2026

**Shots.** The display now follows the last part of a rising strike closer to real time as the keeper reaches for it. Across 8,784 combinations of saves and display timings the number with a step at least twice as fast as the real ball fell from 1,293 to 953. A defender in front of goal can hold the shooting lane through the wind-up. Among 248 repeated finishes, goals went from 77 to 68 and blocks from 144 to 155. Across twelve full games with the same scripted approaches, the attacking side still scored 58 times, up one. The other side scored 27, up from 13. More blocks in a fixed situation can lead to different chances later.

**Headers.** On a lofted free kick a forward can head around the marker into a teammate's path. The attackers won 24 of the 27 knockdowns from the first sample, up from 19. On 193 more attacking headers they kept 184, up from 162. A defender can still step into the path. Directional commands and shots retain priority.

**Stadium and practice.** The crowd stands on separate rows with stairs between sections. All 171,274 spectator placements matched a drawing with no early skipping. The first free kick drill keeps its fixed setup and uses a second drawing surface during the chase if the display repeatedly stalls. Portrait WebKit took 4.40 and 4.65 seconds to show the same result, down from 6.32 and 7.47. Delays remain during matches. At 390×844 and double density the live and corner measurements in frames per second were 18.61 and 14.43 for Chromium, 28.02 and 22.04 for Firefox, 5.07 and 3.50 for WebKit.

**Cup play.** Uzbekistan lost 2–6 to Norway on Standard. All 154 kicks rose. Four catches included a header arriving at 296.5 pitch units per second. Four shots from 385.1 through 501.1 came loose, leading to two recoveries, a ball out of play and an offside call. On the two closest low goals the ball cleared the standing keeper by 2.27 and 1.27 units before the reaction time elapsed.

**Verification.** All 1,115 tests passed. At 390×844 and double density, paired opening play and corner samples averaged 18.61 and 14.43 fps in Chromium, 28.02 and 22.04 in Firefox, 5.07 and 3.50 in WebKit. The slower browser still struggles with a full moving pitch. The three engines passed 20 production checks and 240 layout checks covering 1,477 visible controls. Firefox and WebKit needed separate runs after a test job ended early and one kickoff prompt timed out. The ten-second waits were unchanged.

**Full matches.** In 108 Regular games all 164 corners had five attacking runners and seven defenders plus the keeper. All matches finished at 90. There were 20,108 distinct contacts, with 443 headers counted once each. Outfielders blocked all 1,225 opposing shots that reached them at 450 or faster. Of 588 legal hand contacts the keeper held all 52 below 300 and parried or tipped all 214 at 450 or faster. The middle band included 267 catches and 55 parries. None left faster than they arrived. Total goals went from 619 to 628, including a 60–58 aggregate on Expert and a much wider 261–40 on Assisted.

## Defending a loose ball · iterations 161–165 · 21 December 2026

**Late contact.** Defenders now turn around a striker after a parry, and around the passer as they return to the line. They can still come straight at a ball within reach. In a deliberately difficult set of 313 close rebounds, 189 automatic late collisions fell to zero. Three legal recoveries lost in a first trial were restored. In 758 recorded passes in traffic, nine late hits became live plays. The 749 previously legal plays kept their outcome. A player can still choose to go through an opponent and concede a free kick.

**Changing direction.** When a defender intercepts a pass, the players closest to the ball can still challenge straight away. More distant players take a step to turn. In 179 interceptions the sharp, immediate reversals fell from 1,727 to 65. The ball, selection and nearest defender matched at every step. All 48 completed passes in the comparison kept their original movement.

**Starting and drawing the match.** The opening view now needs one picture while the teams load. Late callbacks no longer hold up the introduction. During play the game checks the edges of the pitch before projecting the grass. The same visible geometry in 300 views took 409,152 projections instead of 567,322. In six alternating runs on the same Firefox page the field took 7.38 ms instead of 8.75 ms per live frame. The average frame rate rose from 33.08 to 36.25. Separate page loads varied widely, with a lower Firefox result on the first comparison. WebKit still struggled at double density, averaging 4.85 fps in open play and 3.69 fps at a corner in one phone comparison.

**Cup play.** Uzbekistan beat Norway 5–2 on Standard. All 145 kicks rose and there were six headers. Each of the three corners brought five attackers against seven defenders and the keeper. The keeper caught a header arriving at 225.6 pitch units per second. Two stretching stops below 450 and five faster saves left the ball loose. The eight contacts matched the four saves per side in the report.

**Screen checks.** Covered 240 screens and 1,529 visible controls. On a small WebKit screen at double resolution the free kick took more than the usual ten-second limit in several runs. Both phone paths finished with a longer allowance. This remains a performance limitation. See the later review of the delay between corner attempts.

**First 88 paired games.** The scripted side conceded 16 fouls after the changes against 171 previously. It took 1,332 shots in each run. Across 16,344 distinct contacts, goalkeepers held 50 of 50 slow balls. They parried 111 fast ones and tipped another 77, with no fast catch. Opposing outfield players blocked all 961 hard shots that reached them. The scripted side scored 379 goals against 387 before. These runs include very aggressive, repetitive shooting.

## Second touches and a closer view of set pieces · iterations 166–170 · 21 December 2026

**In traffic.** A player controlling a pass in front of a marker keeps the ball closer for the next step. On 487 repeated plays with all 22 players moving, the selected player and possession at the end of the short clip stayed the same. Deep overlaps with the other boot fell from 350 to 182. There are still occasional brushes and overlaps, especially in a crowd.

**Keeper recovery.** After a low leg block the keeper can bend down for the return. The hands follow the ball even if it brushes a second player first. In 24 low pickups the maximum hand speed at 120 Hz fell from 467 to 256 pitch units per second. Contact, time and possession matched across 12,664 display frames. Five catches in the Standard Cup game included a header at 226.1 and a low shot at 437.1. The shot arriving at 492.7 came loose. A defender reached it .22 seconds later. Uzbekistan led 1–0 at half-time and won 4–0 with all 154 kicks rising.

**Corners.** The landscape view brings the goal and the runners closer together on screen. The goal appears about 49% wider and the players 14% taller on average, with more space between nearby heads. The first move back into play is easier to follow. The browser check now reads the confirmed receiver and the hit areas in the same frame as release. The 432 timed combinations of two-finger passes kept the confirmed teammate.

**First 48 full games.** With the changes to first touches, the scripted team scored 168 times against 154 previously, with 555 shots against 570. These were matched inputs and seeds on three levels. Among 8,576 distinct touches there were 20 catches below 300 and 111 fast balls turned away, including 35 tips. In between, the keepers held 135 and turned away 39. All 405 hard shots that reached an opposing outfielder were blocked. There were 192 headers and 89 corners. The runs used the rules at iteration 166, before the changes to a diving parry.

**Review.** The first 208 menu and playing screens included 1,324 controls. The browser checks found an inaccessible far-post target on a landscape phone, a change to keyboard aim that broke shot placement, and two seats by the aisle that had moved out of view. The target and the keyboard controls were corrected and the checks for the stand now cover visible and hidden seats. Remaining risks include delayed taps under load and the speed of a moving scene on high-density screens.

## Playing the rebound · iterations 171–174 · 21 December 2026

**A fingertip save.** Placing the ball a little wider can make the keeper push it further toward the sideline. Previously a .01-unit difference at the glove could turn a direct drive nearly 78 degrees. The largest change across the same approach is now .82 degrees. The grip and the timing of the save stayed the same in 1,392 repeated contacts. All 108 slow balls in the centred set stuck. All 216 at 450 pitch units per second or faster came loose. In a separate example, a descending ball with 400 units of horizontal speed reached the gloves at 463.42 and left at 158.21.

**The next touch.** In 48 recorded parries, 19 changed direction. Defenders recovered 13 of those, attackers took three and three went for corners. The automatic defender now runs onto a reachable save going across the face of the goal. In 144 close examples that player won all 144, up from 48. The game still honours a manual switch, direction or touch target. Those 19 recorded outcomes stayed the same after adding the automatic step. All 28 browser plays counted one save each.

**The other players.** Repeated 1,032 contacts on the pitch across the two teams, both halves and three time steps. The 20 outfielders could bring down soft balls with a leg or chest, block a drive and redirect a ball at the forehead. High balls cleared them. The two keepers could hold a slower centred shot or parry a hard one. These isolated contacts use a repeatable stance. They measure what happens on impact. The distance a moving player can cover still matters.

**Corners.** A stopped winger can line up the next kick without the sudden second shift in view. In the tablet example the largest movement fell from 31.47 to 24.55 pixels. In corner practice the feedback after a header now needs one pitch drawing where the same wait took 14. The result still stays up for 1.45 seconds of game time. On an overloaded browser even the first picture can take several seconds.

## Whole-game review and live save feedback · iteration 175 · 21 December 2026

**Catches and parries.** Local and Practice now announce a held save to a screen reader with the name of the defending country, as Cup already did. Chromium, Firefox and WebKit each distinguished six catches from six parries on the built game. The live region changed for all 72 previously silent saves in a separate test of 1,944 physical contacts. Foot play, back-passes, ordinary collections and the existing countdown kept their original behaviour. The browser checks inspect what the game exposes to assistive software. They do not measure speech on a particular device.

**Full matches.** Across 108 matched Regular games, fouls by the scripted side fell from 223 at iteration 160 to 19 at 165. The same side scored 435 goals in each sample. In the later sample, 64 slow arrivals stayed in the keeper's hands and 235 hard arrivals produced 141 parries and 94 tips. All 1,254 hard opposing shots that hit an outfielder were blocked. All 217 corners had five attacking runners, seven defenders and a goalkeeper in the box at setup and at the kick.

**Balance by level.** The next matched comparison used the shorter first touch at iteration 166. The 60 games averaged 246.3 seconds in play with added time. The scripted side's combined score was 129–25 on Assisted, 64–63 on Standard and 28–26 on Expert. These are 20 games per level with scripted approaches. There were 244 headers and 124 corner deliveries. None of the 135 fast balls handled by a keeper turned into a catch. The detailed log keeps these larger samples separate from the later changes to the angle of the parry.

**Screens and performance.** The review covered 16 views at five sizes in Chromium, Firefox and WebKit. Across 240 views and 1,528 control observations the checks found no overflow or undersized, covered or clipped action outside an intentional scrolling area. On the final game all 38 selected regressions passed. The most demanding test ran three browser workloads and several other jobs on the same machine. At double pixel density the simulated 390×844 phone managed only 0.24 to 1.30 frames per second. Controls were difficult to use under that load. The six passes and corners in this timing study kept the same ball path within numerical precision across browsers. A physical high-density phone, especially one using WebKit, is the priority for further measurement.

## Release and follow-up play · iteration 176

The revised test checks Loft at the instant of the pass. A delay until a teammate had received the ball previously made all three browsers report a stuck control. The new check passed in Chromium, Firefox and WebKit and caught nine deliberately broken states. The receiver could immediately request a new loft in all three.

Six full games on the latest match engine produced 1,031 contacts and 39 headers. All five slow arrivals at the gloves stayed in the hands. All 12 fast arrivals produced a parry or tip. In the middle range, 18 stayed with the keeper and nine came loose. Every one of the 41 hard opposing shots that struck an outfielder was blocked. All 22 corners retained the full group of attackers and markers. These six games check particular rebound situations. The larger samples above provide better evidence of balance.

## Saved Cups and touch input · iteration 177

The saved game test now starts with an existing Cup in its own browser profile. It checks the destination after a tap before reading keyboard focus. Across Chromium, Firefox and WebKit, all 39 recorded taps reached the intended controls. The two prior results, the separate Cup title and the medal scores survived the visits. One previous Firefox run showed a delay of over two seconds before the browser sent a click. The new check still fails if the click goes missing.

The 17 browser routes all passed with the standard limits across runs on the closing build. The WebKit phone route needed a repeat after the free kick drill exceeded ten seconds on its first attempt. The second attempt took 8.45 seconds. Real-device frame pacing is still a priority.

## Comparing finishing tactics · iteration 178

The optional Cup comparison counted every goalkeeper intervention as a shot saved. Three ordinary collections inflated the opposing total from 109 to 112 across 108 recorded games. The comparison now agrees with the end-of-match report on those 108 and on a further 66 games. All goals and results stayed the same.

## Closing review

**Keeper exercise.** The [Practice comparison](RULES.md#playing-a-rebound) at iteration 179 starts at the normal kick-off. The same run and direction produced both a catch and a parry with a different drag length. The desktop, portrait touch and landscape touch pairs all passed. A keeper forced to catch every shot and a keeper forced to parry every shot each failed the new test. The playing code is the same build used for the six closing matches.

**Built game.** In Chromium the keeper held the slower shots at 340 and 346 pitch units per second and parried the faster ones at 461 and 463. A Norway defender recovered the desktop rebound within 0.15 seconds. The portrait phone rebound was still free then. Both runs started from the Practice menu and used a controlled clock. The [test instructions](QA.md) include the command to repeat the comparison.

| Check | Version tested | Result |
| --- | --- | --- |
| Full repository suite | Iteration 165 | All 1,126 tests passed. |
| New and related tests | Closing game | All 22 tests added in iterations 166–175 and eight related checks passed. Both corner checks that failed on an earlier build passed here. |
| Cup save count and Practice shots | Iterations 178–179 | Both tests passed again in the repository. |
| Browser play | Closing game | All 17 routes passed across runs. One WebKit free kick needed a repeat with the same time limit. |
| Build and lint | Closing game and subsequent test changes | The production build and lint passed. The game and its assets matched both source copies. The three changed test files passed lint again after the final edits. |

I stopped extra simulations and duplicate test runs on earlier versions. The full repository run predates the last gameplay changes. The later checks target those changes.

**Performance.** Repeated the opening pass and corner on the closing build with background simulations paused. Each sample used 22 warm-up frames and 43 measured frames, a 390×844 viewport and a 780×1688 drawing surface. In the 258 measured frames, the ball coordinates agreed exactly with the corresponding earlier samples in each browser. All three browsers reported clean consoles and kept the pitch in bounds.

| Headless browser | Opening pass, fps | Corner, fps | Median frame interval, pass / corner |
| --- | ---: | ---: | ---: |
| Chromium | 12.90 | 16.13 | 50 / 50 ms |
| Firefox | 13.95 | 17.72 | 50 / 50 ms |
| WebKit | 4.74 | 3.70 | 192 / 227 ms |

These short runs measure a shared cloud machine drawing the same simulated play. Pausing other jobs made a large difference. The rates are too low for consistently smooth interaction, especially in WebKit. The timing study advanced the match by one fixed step per frame to compare the same poses. A live game can advance several steps between frames.

**Next priorities.** Measure input response and frame pacing on a physical high-density phone using WebKit, including a crowded corner and a free kick. Then try matched games with human players to assess how often the defence recovers a parry. Check that a screen reader announces the defending country and outcome once and leaves the countdown audible.
