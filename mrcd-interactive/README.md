# MRCD Interactive

An everyday walk in which hidden reminders of farmed animals surface, people respond in the moment, and at the end they see the trail of mechanisms their mind used. It exists to test one hypothesis: that seeing your own meat-related cognitive dissonance (MRCD) at work changes how you process it. The framework is Rothgerber (2020), *Meat-related cognitive dissonance*, Appetite 146, 104511.

This folder holds the project's documentation and source files. It lives inside the Write-Only repository for now; moving it to its own repository is one of the next steps.

## Where we are (21 November 2026)

Phases 1–4 are done: review of previous attempts, intention, parameters, and a one-page brief. The project is now in **visual exploration**, alongside a working text prototype.

| Item | State | Where |
| --- | --- | --- |
| Project brief, Encounters, Prototype notes, Map brief | Current | Living doc: [MRCD Interactive — Project Brief](https://claude.ai/artifact/FqVnvcQm773VW29H8eWvkw) (four tabs). Copies in [`docs/`](docs/) |
| The Saturday Walk, prototype v0.3 (encounters 1–3 of 8) | Live; walked through twice | [Published prototype](https://claude.ai/artifact/WYb8UcJkaHX2DjDeDjCYsW). Source in [`prototype/`](prototype/) |
| Style tiles: survey map, two-colour print, transit line | Not taken forward: too busy and tied to familiar genres | [Style tiles canvas](https://claude.ai/artifact/LCtW812b6jozPcmrWAG4y3) |
| Map starter kit (Inkscape SVG with named parts) | Ready | [`map/mrcd-map-starter.svg`](map/mrcd-map-starter.svg) |
| Base-map sketches, round 1 | Superseded by sketch 5 (built on sketch 4 and the trail-map reference) | [`map/base-map-sketches.png`](map/base-map-sketches.png) and `.svg` |
| Sketch 5: a trail through one landscape (the model as terrain) | Not taken forward: the map should show the walk's own places | [`map/sketch-05-trail-landscape.png`](map/sketch-05-trail-landscape.png); script [`map/sketch-05-tldraw.js`](map/sketch-05-tldraw.js) |
| Sketch 6: the walk as a place, after the owner's own drawing | **Waiting for feedback** | [`map/sketch-06-walk-as-place.png`](map/sketch-06-walk-as-place.png); editable on the shared tldraw canvas `3f2vflii`; script [`map/sketch-06-tldraw.js`](map/sketch-06-tldraw.js); owner's drawing [`map/owner-sketch-2026-12-01.png`](map/owner-sketch-2026-12-01.png) |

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

Open questions for the owner:

1. **Where the other encounters happen.** The places cover encounters 1, 2, 3, 4, 6, 7 and 8 (dinner at Home). Encounter 5, the headline on the phone, has no place yet: a bench by the pond, perhaps?
2. **Walking order.** Going round the loop either way, the places come in a different order from the intensity order in `encounters.md` (farm 3, headline 3, shed 4, petrol station 5). Swap the shed and the farm, or let the map set the order?
3. **How the mechanisms appear.** One option: each place gets its own small cluster of the mechanisms its encounter offers (as in sketch 1), and the walker's route steps out to the ones they used. Another: the town map stays clean and the model sits beside it.
4. **The trees and the pond.** Scenery only, or should they mean something?

## Next steps

1. Give feedback on sketch 6 (layout, places, style) and answer its open questions, then refine it and decide how the mechanisms and the walker's route sit on it.
2. Carry the chosen map into the Map brief tab of the living doc, with a Process log row for this phase.
3. Walk through prototype v0.3 and log notes on the conversational lines, "What do you say?" versus "What goes through your head?", and the look-closer ladder.
4. Draft encounters 4–8 and their word sets, with a literature search per encounter. Pre-approve the PubMed tools so searches don't wait for permission.
5. Plug the chosen map into the prototype's ending, using the starter kit's IDs (see [`docs/map-brief.md`](docs/map-brief.md)).
6. Prepare the pilot with 5–6 people: consent note, content warning, debrief and a trimmed set of feedback questions.
7. Decide where the project lives long term; its own repository is recommended.

## Starting a new chat

A new chat does not remember earlier conversations. Paste this to bring it up to speed:

> We're working on MRCD Interactive. Read `mrcd-interactive/README.md` first, then the docs in `mrcd-interactive/docs/` (the living version is the Claude Doc linked in the README). We're at the "Next steps" list in the README, starting with step 1: feedback on map sketch 6 (`mrcd-interactive/map/sketch-06-walk-as-place.png`), drawn from the owner's own drawing. Keep the working agreements in the README.

Make sure the new chat runs on this repository and branch (`claude/dreamy-cerf-eah20u`, which includes everything from `claude/initial-app-development-011CUparkDNUBpxhhApHXBdQ`), and attach the source PDFs listed below if it needs them.

## Working agreements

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
