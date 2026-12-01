# MRCD Interactive

An everyday walk in which hidden reminders of farmed animals surface, people respond in the moment, and at the end they see the trail of mechanisms their mind used. It exists to test one hypothesis: that seeing your own meat-related cognitive dissonance (MRCD) at work changes how you process it. The framework is Rothgerber (2020), *Meat-related cognitive dissonance*, Appetite 146, 104511.

This folder holds the project's documentation and source files. It lives inside the Write-Only repository for now; moving it to its own repository is one of the next steps.

## Where we are (1 December 2026)

Phases 1–4 are done: review of previous attempts, intention, parameters, and a one-page brief. The project is now in **visual exploration**, alongside a working text prototype. The town map has a working layout (sketch 7), drawn in tldraw as a wireframe to build better assets on later.

| Item | State | Where |
| --- | --- | --- |
| Project brief, Story, Encounters, Word sets 4–8, Prototype notes, Map brief | Current (Story, Word sets and Map brief decisions added 1 December 2026) | Living doc: [MRCD Interactive — Project Brief](https://claude.ai/artifact/FqVnvcQm773VW29H8eWvkw) (six tabs). Copies in [`docs/`](docs/) |
| Story: one Saturday, out to Hollins Farm for dinner | **Agreed** (draft 3, 1 December 2026) | Story tab of the living doc; copy in [`docs/story.md`](docs/story.md) |
| Word sets, batch 1: why Hollins, the farm open day (4), the headline on your phone (5) | **Agreed** |
| Word sets, batch 2: shed and truck (6), petrol station (7), dinner at three tables (8) | **Agreed** | Word sets 4–8 tab of the living doc; copy in [`docs/word-sets-4-8.md`](docs/word-sets-4-8.md); drafts in `prototype/garden.json` |
| The Saturday Walk, prototype v0.3 (encounters 1–3 of 8) | Live; walked through twice | [Published prototype](https://claude.ai/artifact/WYb8UcJkaHX2DjDeDjCYsW). Source in [`prototype/`](prototype/) |
| Style tiles: survey map, two-colour print, transit line | Not taken forward: too busy and tied to familiar genres | [Style tiles canvas](https://claude.ai/artifact/LCtW812b6jozPcmrWAG4y3) |
| Map starter kit (Inkscape SVG with named parts) | Ready | [`map/mrcd-map-starter.svg`](map/mrcd-map-starter.svg) |
| Base-map sketches, round 1 | Superseded by sketch 5 (built on sketch 4 and the trail-map reference) | [`map/base-map-sketches.png`](map/base-map-sketches.png) and `.svg` |
| Sketch 5: a trail through one landscape (the model as terrain) | Not taken forward: the map should show the walk's own places | [`map/sketch-05-trail-landscape.png`](map/sketch-05-trail-landscape.png); script [`map/sketch-05-tldraw.js`](map/sketch-05-tldraw.js) |
| Sketch 6: the walk as a place, after the owner's own drawing | Superseded by sketch 7 (same idea; places reordered, bench added) | [`map/sketch-06-walk-as-place.png`](map/sketch-06-walk-as-place.png); script [`map/sketch-06-tldraw.js`](map/sketch-06-tldraw.js); owner's drawing [`map/owner-sketch-2026-12-01.png`](map/owner-sketch-2026-12-01.png) |
| Sketch 7: town and country walk, the town map wireframe | Superseded by sketch 8 (the country half redrawn to fit the story) | [`map/sketch-07-town-and-country.png`](map/sketch-07-town-and-country.png); editable on the shared tldraw canvas `n0qvla71`; script [`map/sketch-07-tldraw.js`](map/sketch-07-tldraw.js) |
| Sketch 8: town and Hollins Farm, the map fitted to the story | **Current; waiting for feedback** | [`map/sketch-08-town-and-hollins.png`](map/sketch-08-town-and-hollins.png); sent to the shared tldraw canvas `n0qvla71` beside sketch 7; script [`map/sketch-08-tldraw.js`](map/sketch-08-tldraw.js) |

The claude.ai links are private to the project owner unless shared from each page's Share menu.

### The four base-map sketches (round 1)

All four lay out the full model as a pared-back line map, in black and white, ready for one walker's route to be drawn on top in a single colour.

1. **Detours at each stop:** a simple walk from the vegan stall to the butcher's to lunch, with small loops beside each place for the dissonance it can set off.
2. **One shared map:** every stop feeds into one model; each mechanism appears once.
3. **The loop:** the walk is a loop; justifications lead back to it, change leaves it.
4. **A trail through a landscape:** woods are prevention, crossing the river is discomfort, paths over the hills are justifications that branch and rejoin, and one path leads off to "change".

### Sketch 5: a trail through one landscape (21 November 2026, second session)

The owner re-shared the flat trail-map reference (woods, river, bridge, mountain, dashed route, ring waypoints, flags) as the style to aim for, with fewer landmarks. Sketch 5 takes sketch 4's layout and cuts it to one of each:

- **The walk** along the bottom: Home, High street (butcher's window), Smokehouse (lunch with Sam), Market (vegan stall), Home again.
- **One wood** (prevention, "kept out of sight"), with the six prevention mechanisms round its edge.
- **One river** (discomfort) and **one bridge**: the only way across.
- **One hill** (justifications), with the eight reduction mechanisms in three groups: about the animal, about the meat, about responsibility.
- **Two flags:** "same as before" at Home again, and "something changes" off on its own, reached by a faint trail from the bridge.
- **Beyond the framework:** awareness as justification and meat attachment, set apart in a corner.

One walker's route is drawn on top in a single colour (dashed red). It walks on at the butcher's window (avoidance), crosses the bridge at lunch and reaches "meat as normal" and "meat as nice" together (the route forks and rejoins), finds that nothing stirred at the vegan stall, and ends "same as before". Marks show the three states: filled (used), open (possible on this walk, not used) and dotted grey (not on this walk), using what encounters 1–3 in `garden.json` actually offer.

**Owner's response:** "not really correct". Instead of the model drawn as terrain, the map should be the walk itself: the places where the encounters happen, joined by real paths. The owner drew a rough version (sketch 6 below).

### Sketch 6: the walk as a place (1 December 2026)

Drawn from the owner's rough drawing ([`map/owner-sketch-2026-12-01.png`](map/owner-sketch-2026-12-01.png)) in the flat style of the trail-map reference, keeping the owner's layout:

- **Two ways into town.** From Home, the path forks: along the High Street (a row of shops, the butcher's with a striped awning) or round past the Market (stalls, one green). Both meet at the Smokehouse (chimney smoke, a terrace with two people at a table). This matches the prototype: "the high street or the market… then the other way home".
- **A loop into the country.** From the Smokehouse a second loop runs round a pond with a duck, past the Animal shed (long, low, windowless), the Pig farm & petting zoo (a pen with a pig, a barn), the Petrol station, and a clump of trees.
- **Style from the reference:** the paths are the dashed red trail, each place on the walk has a green ring waypoint, flat colour throughout, no outlines, plenty of white space.

Base map only: no mechanisms and no walker's route yet.

**Owner's answers (1 December 2026):**

1. **Encounter 5** (the headline on the phone) happens on a bench by the pond.
2. **Order:** rearrange the places so the walk follows the intensity order. The drawing was indicative of the idea; style and placement should be improved.
3. **Mechanisms:** there will be **two maps, one of the town and one of the mechanisms**. They overlay and are shown "interacting" as people move through the experience. How that works is to be found by testing.
4. **Scenery:** the pond holds the bench. Trees are scenery, and other scenery is fine; scenery can also become a place for a later encounter, for example a wild animal, or a hunter with an animal.
5. **tldraw** was an experiment. This version is a **wireframe**: groundwork for more complete, better-looking assets later.

### Sketch 7: town and country walk, the town map wireframe (1 December 2026)

The town map, laid out so the walk follows the intensity order in `encounters.md`. Ring numbers are the encounter numbers (e1–e8 in `garden.json`).

- **Town loop:** from Home, a crossroads at the corner of the street. Into town along the High Street (2, butcher's window) or past the Market (3, vegan stall), lunch at the Smokehouse (1, lunch with Sam), then back the other way. This keeps the prototype's route choice.
- **Country loop,** from the same crossroads, always in the same direction: Pig farm & petting zoo (4, farm open day) → bench by the pond (5, a headline on your phone) → Animal shed, with a slatted truck on the road (6, shed and truck) → Petrol station, with a stock truck at the pumps (7) → home (8, dinner tonight).
- **The woods** are scenery, with a dotted spare ring on the path for a later encounter (a wild animal, a hunter).
- The country loop now starts and ends at Home rather than at the Smokehouse, so the town encounters (intensity 1–2) all come before the country ones (3–5).
- Place IDs follow the map brief: `stop-home`, `stop-high-street`, `stop-market`, `stop-smokehouse`, `stop-farm`, `stop-pond`, `stop-shed`, `stop-petrol`, and `spare-woods`.

**Owner's response (1 December 2026):** happy with sketch 7 as an initial working map, and happy for it to change. Two decisions:

- **The story leads; the map follows.** We are not forced into a sequence by the map. If, while working on the story, the map should change, we change the map.
- **Mechanisms come only at the end,** as a reinforcing, metacognitive step. During the walk nothing names or hints at a mechanism; the mechanism map joins the town map at the end.

## Next steps

1. ~~Write the story of the whole walk.~~ Done: see [`docs/story.md`](docs/story.md).
2. ~~Draft the word sets for encounters 4–8, with a literature search per encounter.~~ Done: both batches agreed (1 December 2026); see [`docs/word-sets-4-8.md`](docs/word-sets-4-8.md). The coverage check in `encounters.md` is updated.
3. Walk through prototype v0.3 and log notes on the conversational lines, "What do you say?" versus "What goes through your head?", and the look-closer ladder.
4. Redraw the town map to fit the story, then build the whole walk into the prototype on it (v0.4). **In progress:** sketch 8 is drawn and waiting for the owner's check; v0.4 comes next.
5. Sketch the mechanism map and test how it joins the town map at the end, using the starter kit's IDs (see [`docs/map-brief.md`](docs/map-brief.md)).
6. Prepare the pilot with 5–6 people: consent note, content warning, debrief and a trimmed set of feedback questions.
7. Decide where the project lives long term; its own repository is recommended.

## Starting a new chat

A new chat does not remember earlier conversations. Paste this to bring it up to speed:

> We're working on MRCD Interactive. Read `mrcd-interactive/README.md` first, then the docs in `mrcd-interactive/docs/` (the living version is the Claude Doc linked in the README). We're at the "Next steps" list in the README, starting with step 4: redraw the town map to fit the agreed story (`mrcd-interactive/docs/story.md`), then build the whole walk into the prototype (v0.4) from the agreed word sets in `prototype/garden.json` (`mrcd-interactive/docs/word-sets-4-8.md` lists what v0.4 must support). The town map wireframe (`mrcd-interactive/map/sketch-07-town-and-country.png`) is a working map that changes to fit the story. Keep the working agreements in the README.

Make sure the new chat runs on this repository and the latest MRCD branch (`claude/cool-hamilton-8zvh83`, which includes everything from `claude/dreamy-cerf-eah20u`), and attach the source PDFs listed below if it needs them.

## Working agreements

- **The story leads.** The experience is led by the story and the project's fundamental interests (the hypothesis, the evidence, the walker's experience). The map and other assets change to fit the story, never the other way round.
- **Phased, with pauses.** Work in clear phases and pause for feedback at the end of each. End each phase with a short "here's what I heard" summary.
- **Process notes.** A meta-goal is a repeatable process for LLM-assisted visual design. Note what worked and what caused friction at each phase (see the Process log in the brief).
- **Evidence-based.** Every encounter, word and mechanism link cites the literature, with an evidence level: established, proposed (flagged as speculative by Rothgerber) or our coding.
- **Tools.** Free, open-source and local-first where possible (Inkscape, Blender, Unity, VS Code). Light MCP servers are fine if they earn their place.
- **Visual direction starts from references.** Generated style tiles drifted towards familiar genres. The loop now is: the owner shares reference images and describes what they want; Claude says back what it is taking from them, sketches 3–4 rough options, checks its own render, then refines one.
- **A rough drawing beats a description.** Sketch 5 read a style reference as a layout and drew the wrong thing. The owner's two-minute drawing fixed it at once. When the layout is unclear, ask for a rough drawing before sketching.
- **Words sound like people.** Response options read like real thoughts or speech, not like the framework talking.

## Tool notes

- **tldraw** (connector): code runs on the shared canvas, but nothing comes back to Claude: no return value, no error and no view (the same in two sessions). The workaround, from the second session: Claude runs the same script in a local copy of tldraw and checks the PNG before sending it to the canvas (see [`map/tldraw-check/`](map/tldraw-check/)). Scripts stick to frame, geo, line and text shapes, because the connector's tldraw version is unknown.
- **PubMed** (connector): used for the literature searches; each search waited a long time for permission until approved.
- **Claude Docs** (connector): the living brief is a Claude Doc; the Markdown in `docs/` is a snapshot.

## Folder map

| Path | What it is |
| --- | --- |
| [`docs/project-brief.md`](docs/project-brief.md) | Intention, experience, parameters, non-goals, visual direction, development path, open questions, process log |
| [`docs/story.md`](docs/story.md) | The walk as a story: the day's shape, each moment and the walker's choice there, the threads that tie it together, map changes, open questions |
| [`docs/word-sets-4-8.md`](docs/word-sets-4-8.md) | Word sets for encounters 4–8 (why Hollins, the farm, the headline, the shed and truck, the petrol station, three dinner tables), with evidence notes, coverage and sources |
| [`docs/encounters.md`](docs/encounters.md) | The eight encounters plus alternates, coverage of all 15 mechanisms, design notes for the word clouds, sources |
| [`docs/prototype-notes.md`](docs/prototype-notes.md) | Feedback from each prototype walk-through and what changed |
| [`docs/map-brief.md`](docs/map-brief.md) | What the end-of-walk map must show, how it should feel, and the naming rules that connect a drawing to the prototype |
| [`prototype/index.html`](prototype/index.html) | The Saturday Walk page |
| [`prototype/garden.json`](prototype/garden.json) | The "garden file": encounters, word rounds, mechanism links, evidence levels and sources. The current word sets live here |
| [`map/mrcd-map-starter.svg`](map/mrcd-map-starter.svg) | Inkscape starter kit: every mechanism, trigger and stop as a named object |
| [`map/base-map-sketches.svg`](map/base-map-sketches.svg) / `.png` | Round 1 base-map sketches |
| [`map/sketch-generator.py`](map/sketch-generator.py) | Script that draws the sketch sheet: `python3 sketch-generator.py out.svg` |
| [`map/sketch-05-trail-landscape.png`](map/sketch-05-trail-landscape.png) | Sketch 5: one landscape with one walker's route |
| [`map/sketch-05-tldraw.js`](map/sketch-05-tldraw.js) | The tldraw script that draws sketch 5; paste it into the connector's exec to redraw it on any canvas |
| [`map/owner-sketch-2026-12-01.png`](map/owner-sketch-2026-12-01.png) | The owner's rough drawing of the walk as a place |
| [`map/sketch-06-walk-as-place.png`](map/sketch-06-walk-as-place.png) | Sketch 6: the owner's layout in the flat trail-map style |
| [`map/sketch-06-tldraw.js`](map/sketch-06-tldraw.js) | The tldraw script that draws sketch 6 |
| [`map/sketch-07-town-and-country.png`](map/sketch-07-town-and-country.png) | Sketch 7: the town map wireframe, places in walk order |
| [`map/sketch-08-town-and-hollins.png`](map/sketch-08-town-and-hollins.png) | Sketch 8: the town map fitted to the agreed story (Hollins Farm, footpath and lane) |
| [`map/sketch-08-tldraw.js`](map/sketch-08-tldraw.js) | The tldraw script that draws sketch 8 |
| [`map/sketch-07-tldraw.js`](map/sketch-07-tldraw.js) | The tldraw script that draws sketch 7 |
| [`map/tldraw-check/`](map/tldraw-check/) | Renders a tldraw script locally to a PNG, because the connector returns nothing |

### Running the prototype locally

The page loads `garden.json`, so it needs a local web server rather than opening the file directly:

```bash
cd mrcd-interactive/prototype
python3 -m http.server 8000
# then open http://localhost:8000
```

## Not in this repository

These are kept by the project owner and are not committed, because they are other people's copyrighted material:

- Rothgerber (2020), *Meat-related cognitive dissonance* (PDF)
- Piazza et al. (2015), *Rationalizing meat consumption. The 4Ns* (PDF; the 4N scale items are in its Table 6)
- Exports of the three earlier Gemini conversations
- Reference images for the map: a dotted path with pins, a "Route 07" curve with a flag, a red line drawing with small pictograms, and a trail map with woods, a river and a bridge
