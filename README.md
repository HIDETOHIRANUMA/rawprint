# Rawprint

**See what raw hands touch.** A Lens for SPECS.

![The Lens in the Lens Studio preview: a touched salt shaker, a phone and the counter keep pink prints. After the wash the prints light up one by one along the path the hands took.](docs/loop.webp)

*Recorded in the Lens Studio preview. The 20 seconds at the sink are cut out.*

**[Try it in your browser](https://hidetohiranuma.github.io/rawprint/)**: no glasses and no Lens Studio needed. The Lens's own scripts run there, on a small stand-in for the engine ([`web/`](web)).

You handle raw chicken, then reach for the salt, your phone, the fridge. Nothing looks different, so nothing gets wiped. Rawprint makes those touches visible: once your hands meet raw meat, everything you touch keeps your fingerprints, right on the real thing, until you wash your hands and wipe the prints away.

It is for anyone who cooks at home. In a USDA study reported in 2019, 31 percent of the home cooks who did *not* rinse their raw chicken still got bacteria from it onto their salad. The study points to poor handwashing, and to contaminated sinks and utensils.

Plan: [`devpost/design-brief.md`](devpost/design-brief.md)

## One loop, start to finish

1. **Set up.** Touch the board, the faucet and the salad bowl. Now the Lens knows what is raw, where you wash and what is ready to eat.
2. **Cook.** Touch the chicken and your fingertips turn pink. Every surface you touch after that keeps a print of the fingers that touched it. Lean on the counter and it keeps the whole hand.
3. **Get warned.** Bring raw hands within 15 cm of the salad and its ring turns amber with a chime, before you touch it.
4. **Wash.** A ring around the sink counts 20 seconds. It only counts while your hands are over the sink.
5. **See it all.** When the ring is full, a point of light runs along the path your hands took and the prints light up one by one, in the order you made them. Each one rings the next note of a scale. A small “+3” badge counts the prints outside your view and points to the nearest one.
6. **Wipe.** Rub a print and it turns from pink to cyan and goes. Just touch one with clean hands, like the faucet you turned on with raw ones, and you are raw again.
7. **Kitchen clear.** A card counts the spots wiped, the salads saved and the seconds washed.

<table>
<tr>
<td width="33%" valign="top"><img src="docs/prints.jpg" alt="A pink handprint on the counter, between the salad and the raw chicken"><br>A touch leaves a print</td>
<td width="33%" valign="top"><img src="docs/warning.jpg" alt="The ring around the salad is amber and says Wash first"><br>15 cm from the salad</td>
<td width="33%" valign="top"><img src="docs/wash.jpg" alt="A ring around the sink counts down, 12 seconds to go"><br>20 seconds over the sink</td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/reveal.jpg" alt="Prints glow along a dotted path, a badge says plus 2"><br>Every touch, in order</td>
<td width="33%" valign="top"><img src="docs/wipe.jpg" alt="A handprint turns from pink to cyan while it is rubbed"><br>Rub it and it goes</td>
<td width="33%" valign="top"><img src="docs/clear.jpg" alt="A card says Kitchen clear: 6 spots wiped, 1 salad saved, 20 seconds washed"><br>Kitchen clear</td>
</tr>
</table>

All pictures on this page come from the Lens Studio preview.

Rawprint tracks touch, not bacteria. It cannot see germs and never says that something is safe.

## Try it in Lens Studio

It takes two minutes. You need Lens Studio 5.26 or later. No glasses and no sign-in are needed.

1. Open `Rawprint.esproj` and let it load. In the Preview panel choose **SPECS** and **Interactive Preview**.
2. The mouse is your hand: a click is a touch, click and drag is a rub. `W A S D` walks, right-drag looks around.
3. Look down at the counter and click the cutting board, the faucet and the salad bowl.
4. Click the chicken, then the salt, the phone, the pepper mill, the counter. Look right and click the fridge handle.
5. Move the mouse toward the salad, without clicking. The ring turns amber.
6. Press and hold inside the ring over the sink for 20 seconds. Let go and look around.
7. Drag across each print until the sign says “Kitchen clear”. To see the catch, just click a print instead of rubbing it: your hands are raw again.

The kitchen in the preview is a stand-in, grouped under `PreviewKitchen (stand-in)`. It switches itself off on a device.

## What is proven and what is not

| | In the preview | On the glasses | State |
|---|---|---|---|
| Rules: raw or clean, prints, 15 cm guard, 20 s wash, wiping, getting raw again | the same code | the same code | tested, see below |
| Where a hand touches | mouse on stand-in objects | hand joints against the world mesh (`RawprintDeviceTouchSource`) | written, not tried on a device |
| Shape of a print | the fingers of a hand placed at the touched point | the fingers that touch | tested as geometry |
| Washing | press and hold the ring | both hands over the sink | tested as a rule, not tried on a device |
| Wiping | rub 4 cm across a print | the same, with the hand | tested in the preview |
| Light behind a hand is hidden | no hand in the way | the Interaction Kit's hand mesh, drawn first | written, not tried on a device |
| Comfort over a whole evening of cooking | – | – | unknown |

I had no SPECS device. Anything that only real glasses can tell is marked as such here and in the brief.

## Tests

```
node --test tests/*.test.ts
```

64 tests, no packages to install (Node 24 runs the TypeScript directly, and so does Node 22 from 22.18 on). They cover every rule, the shapes of the prints, how prints bend around handles and mills, and that the layout in the code matches the measurements of the kitchen model.

Nine LEAF scenarios (`tests/leaf/`), one for each done criterion of the brief, drove the Lens in the Lens Studio preview. All nine pass. Snap's LEAF package is not part of the project, so that it opens without extra permissions. To run the scenarios again, install LEAF and move the folder to `Assets/Tests/Leaf`.

## How the video was made

- **The wearer's view** is a rendered scene: kitchen, hands and water come from Blender. The light on top is drawn by the Lens's own scripts, one frame at a time. For that they ran in a browser, on a small stand-in for the engine, and the touches were handed to them from the same performance the hands follow. The captions, the list at the bottom left and the cards in between belong to the film.
- **The preview part** is the Lens running in Lens Studio. So that the take could be repeated, a script moves the head and the pointer, through the Interaction Kit's own mouse interactor, and steps the Lens's clock from frame to frame. That script, [`tools/RawprintPlayback.ts`](tools/RawprintPlayback.ts), sits on the object “FilmPlayback” you can see in the Lens Studio window. It is not part of the Lens. Everything that follows from a touch is. The 20 seconds at the sink are cut out there.
- In the wearer's view the first wash is shown about 3 times faster, the second one about 12 times.
- The Lens counts the rub of a hand. The paper towel is just good manners.

## How it is built

- **Planned** with the Devpost `plan-lens` skill. The brief is in the first commit of this repo, before any code. What changed while building is listed at its end.
- **Built** by a coding agent with Snap's CLAD plugin, through the Lens Studio MCP server.
- `Assets/Scripts/Core/` holds the rules as plain TypeScript with no Lens Studio imports, so Node can test them. `RawprintRules` takes touches in and gives events out.
- `RawprintTouchSource` is the seam between preview and device: the same events, from a mouse or from two hands.
- `RawprintOverlay` and the `*View` scripts draw everything as flat, unlit marks from one small texture, made for an additive display: no dark panels, no boxes around words, near-white type.
- `web/` makes the browser version: the scripts of `Assets/Scripts` as they are, compiled onto a small stand-in for Lens Studio's runtime and the Interaction Kit and drawn with three.js. `cd web && npm install && npm run build` builds it again; `index.html` is the page.
- `tools/make_marks_atlas.py` draws the skin marks: palm, fingers, fingertips, a glow and a sparkle. Rings and the arrow are small meshes built in code.

## Sources and licenses

- USDA, August 20, 2019, “Washing Raw Poultry: Our Science, Your Choice” (release 0125.19). The cooks prepared chicken thighs that carried harmless tracer bacteria.
- Typeface: Rubik, SIL Open Font License (`Assets/Fonts/OFL.txt`).
- Spectacles Interaction Kit (`InteractionKit`) by Snap, installed through Lens Studio. The scenarios ran on LEAF, also by Snap.
- [three.js](https://threejs.org) (MIT) draws the browser version.
- Kitchen, textures, sounds and the music of the video were made for this project. The hands in the video are based on MakeHuman (CC0).
