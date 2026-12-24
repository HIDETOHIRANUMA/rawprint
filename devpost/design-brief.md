---
status: approved
---

# Design brief: Rawprint

When I cook raw chicken, my hands go from the cutting board to the salt, the pepper mill, the fridge handle, the faucet, my phone and the towel before I wash them. I can't see any of it. I want the glasses to leave a small pink "rawprint" on every spot my raw hands touched, right on the real thing, so I can wipe it before it reaches the salad.

Rawprint does not detect germs. It counts contacts: once my hands touch the raw zone, every later touch leaves a print until I wash. It's the classroom glitter test for handwashing, without the glitter.

## The one spatial moment
I finish washing my hands at the sink. The moment the 20-second ring fills, every print I left around the kitchen lights up at once: the salt shaker, the pepper mill, the fridge handle, the faucet lever I turned on with raw hands, my phone, the towel. A dotted line traces the path my hands took, then fades. I walk around and wipe each print until the Lens says "Kitchen clear."

## Why it belongs on glasses
- Uses: shares your view, draws in the world, leaves your body free (all three).
  - It shares my view: it marks exactly the spots I touched, on the things I'm looking at.
  - It draws in the world: the prints stay on the real surfaces, all over the kitchen.
  - It leaves my body free: my hands are raw.
- Why it's better than the phone or laptop version: a phone would be one more thing my raw hands touch.

## Product or overlay
- Type: overlay. It responds to real things: my hands touching real surfaces.
- What the real version would sense: hand joints touching surfaces (hand tracking plus the world mesh), after the hands touched the raw zone.
- Stand-in for the preview: a stand-in kitchen of realistic, real-scale 3D objects, grouped under one parent named "PreviewKitchen (stand-in)": a counter, a cutting board with raw chicken thighs, a salt shaker, a pepper mill, a fridge door with its handle, a sink with a faucet and lever, a phone lying on the counter, a towel, and a salad bowl. A touch is a pinch or grab on one of these objects with the mouse. The stand-in is hidden on device. Use mid-to-light materials, because very dark things vanish on the additive display: a light wallpaper on the phone screen, brushed light steel, and a glass shaker whose white salt and metal cap are clearly visible.
- Where my hand is, for the 15 cm salad check: in the preview, the point the mouse aims at (default).
- Stand-in layout, from where I start, facing the counter (default):
  - Counter: 250 x 60 cm, light stone top 70 cm below my eyes (a 90 cm counter), front edge 25 cm in front of me.
  - Cutting board: wood, 40 x 28 x 2 cm, straight ahead, its center 50 cm out (about 85 cm from my eyes), with three raw chicken thighs about 12 x 9 cm each.
  - Salad bowl: white, 28 cm across, 10 cm tall, with greens, 50 cm to my left.
  - Sink: steel basin 55 x 45 cm, 20 cm deep, 70 cm to my right, with a steel faucet and lever at its back edge.
  - Salt shaker (glass, 5 cm across, 10 cm tall) and pepper mill (6 cm across, 20 cm tall): at the back of the counter, between the board and the sink.
  - Phone: 7 x 15 cm, lying at the front of the counter between the board and the sink.
  - Towel: folded, 25 x 15 cm, on the counter just right of the sink.
  - Fridge: steel, 70 cm wide and 180 cm tall, at the right end of the counter, its door in line with the counter front, with a vertical 30 cm handle bar at chest height. It is out of view while I look at the counter.
  - Objects stand at least 8 cm apart. Nothing moves when touched, and prints stay on the object they're on.

## Where things live
- Where the user is looking during the main task: while cooking I look down at the counter, 60 to 90 cm away, a little below eye level.
- Raw zone frame: flat on the cutting board, matching its outline (board 40 x 28 cm), thin pink line with L-shaped corners and a small "RAW" label in the back-left corner. Line 0.5 cm wide, corners 6 cm long, label text 1.5 cm tall, 0.3 cm above the board (default).
- Wash ring: flat over the sink basin, 40 cm across, 20 tick marks (one per second). Level with the sink rim, line 1 cm wide, ticks 3 cm long (default).
- Count tag: a small tag ("5 to wipe") standing on the counter 10 cm left of the faucet. 10 x 5 cm, facing me, text 2 cm tall (default).
- Salad ring: flat around the salad bowl rim (bowl 28 cm across), thin green line, small "SAFE" label. Ring 30 cm across at rim height, line 0.5 cm wide, label text 1.5 cm tall at the front (default).
- Prints: 2.5 cm fingerprint marks on the touched surface, at the touch point, facing out from the surface. 0.2 cm off the surface (default).
- Hands-raw sign: the wash ring pulses slowly in pink while my hands are raw.
- Raw-hand mark: while my hands are raw, a faint pink glow sits on my fingertips (in the preview, a small 3 cm pink ring at the point the mouse aims at).
- Dotted path: dotted lines from the raw zone through each unwiped print, in the order I made them; each segment arches about 10 cm up so it doesn't run through objects. Dots 0.5 cm across, 2 cm apart (default).
- Off-view prints: a small arrow pointing toward them, with "+N". It sits inside the view near its edge, about 1 m away, easing toward its place as the head turns instead of sticking to the face. Arrow 4 cm long, "+N" text 1.5 cm tall (default).
- Kitchen clear card: over the sink, 30 cm wide, about 1.1 m from me, a little below eye level. About 15 cm tall, facing me; title text 3 cm tall, stats text 1.5 cm tall (default).
- Setup hint: one line, "Pinch the board, the faucet and the bowl", standing at the front of the counter in front of me, text 1.5 cm tall (default).

## Hands and input
- Setup: pinch the cutting board to mark it as the raw zone, pinch the faucet to set the wash spot, pinch the bowl to mark it ready-to-eat. Any order; cooking starts once all three are set (default).
- Cooking: grabbing or pinching any object counts as a touch. The board and the chicken on it are the raw zone (default).
- Wash: pinch and hold on the wash ring for 20 seconds. Letting go pauses the ring. The whole 40 cm disc is the target, and a paused ring keeps its progress (default).
- Wipe: pinch and drag across a print (a short rub). Fallback: pinch and hold on it for 1 second. A rub is at least 4 cm of travel while pinching the print; a pinch on a print let go within 1 second without a rub is a touch, not a wipe (default).
- Kitchen clear card: a pinch hides it.
- Targets are big and highlight when aimed at. Prints look 2.5 cm but their hit area is 5 cm, and everything highlights when aimed at.
- Voice: none.
- The rules, raw or clean:
  - Hands start clean. Touching the raw zone makes them raw.
  - While raw, every touch on another object leaves a print at the touched point. A touch within 2.5 cm of an unwiped print doesn't add another one (default).
  - If raw hands touch the bowl anyway, it gets a print like any other object, and the salad ring stays raw pink until that print is wiped.
  - Holding the wash ring for the full 20 seconds makes them clean.
  - While clean, touching an unwiped print makes them raw again. That touch adds no print; the touches after it do (default). Touching anything else does nothing.
  - Only clean hands wipe; a rub with raw hands is just a touch (default).

## When things show
- Setup hint: shows at the start, hides once all three are set (default).
- Raw zone frame, wash ring and salad ring: each shows when it is set; after setup, they dim while cooking (about 40%, default).
- Hands-raw sign: the wash ring pulses slowly in pink while my hands are raw (about every 2 seconds, default). While I hold the ring, its ticks fill one per second in cyan (default).
- Raw-hand mark: it appears the moment my hands turn raw and disappears the moment the wash completes.
- Prints: dim (about 40%; raise to 60% if they vanish against the counter in the preview) while my hands are raw, so I notice but they don't distract. They brighten to full the moment washing completes, and the dotted path draws for 2 seconds, then fades (over 1 second, default).
- Salad warning: when raw hands come within 15 cm of the bowl, the salad ring turns amber and a soft chime plays, before any touch. It goes back to green when the hands move away, unless raw hands touched the bowl: then it stays raw pink until that print is wiped. The 15 cm is measured from the rim (default).
- Count tag: hidden until the first wash completes, then shows how many prints are left ("5 to wipe"); hides with Kitchen clear (default).
- Re-dirty: if clean hands touch a print that hasn't been wiped, the hands are raw again: the wash ring pulses pink again and the count tag says "Wash again". It also says "Wash again" when clean hands touch the raw zone while prints are left (default).
- Wipe: a quick cyan sparkle (0.4 s), then a cyan check ring for 1 second, then nothing.
- Kitchen clear: shows when the last print is wiped, with spots wiped, salad saves and wash seconds. It hides after 6 seconds or a pinch. Spots wiped counts prints wiped since setup or the last Kitchen clear; salad saves counts the times the ring turned amber and the raw hands moved away without touching the bowl; wash seconds is the total time the wash ring was held. If a wash completes with no prints left, Kitchen clear shows right away (default).
- If something needs attention out of view: after washing, a print outside the view gets the edge arrow and a soft ping. One arrow points to the nearest off-view print and "+N" counts them; the ping plays once per wash; the arrow hides when no print is out of view or my hands turn raw (default).
- Sounds, all soft and coming from where they belong: a chime for the salad warning, a ping for a print out of view (once per wash), a short rising tone when the wash completes, a light tick for each wiped print, and a warm two-note chord for Kitchen clear.

## Done criteria
Each one can be checked in Lens Studio's preview.
1. I can pinch to mark the cutting board as the raw zone, the faucet as the wash spot and the bowl as ready-to-eat, and each shows its frame or ring.
2. After I touch the raw zone, touching any other object leaves a print at the touched point. Prints keep adding up until I wash.
3. When my raw hands come within 15 cm of the salad bowl, the ring turns amber and a chime plays before I touch it.
4. Holding a pinch on the wash ring for 20 seconds fills it and makes my hands clean. Letting go early does not.
5. After washing (each part gets its own LEAF scenario):
   - 5a. All prints brighten and the dotted path draws, then fades.
   - 5b. A print out of view gets an edge arrow with "+N".
   - 5c. Wiping a print clears it.
   - 5d. Touching an unwiped print with clean hands makes them raw again.
   - 5e. Wiping the last print shows "Kitchen clear".

In the preview the mouse is my hand: a click is a pinch, a click-and-drag is a rub, and the point the mouse aims at is where my hand is (default).

## Out of scope
- Detecting real germs or bacteria.
- Recognizing real objects (the preview uses stand-ins).
- More than one cook, sharing, or memory across sessions.

## Risks and open questions
- Real hand-to-surface contact on the glasses is unproven: "feel unproven".
- The display is additive, so a dark backing would be invisible. Each print gets a thin light rim and a soft pink glow so it reads on a bright counter.
- At this size thin ridges would shimmer: draw each print with five or six bold ridges, about 8 px wide in a 256 px texture, with mipmaps.
- Holding a pinch for 20 seconds stands in for scrubbing. On the glasses, the ring would count the time both hands are over the sink.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.
- Keep the rules (raw or clean hands, prints, the 20-second wash, wiping, re-dirty, the salad guard) in one plain TypeScript module with no Lens Studio imports, so it can be unit-tested with Node. Write those tests.
- Colors: raw pink #FF4F8B, clean cyan #3FE0FF, ready-to-eat green #5BE08A, warning amber #FFB340. Light text only.
- Make the stand-in kitchen look like a real kitchen: real proportions, believable materials (wood board, raw chicken that looks raw, glass salt shaker, steel faucet and fridge).
- The stand-in kitchen stands for the real room, so keep it solid and opaque in the preview. The overlay (prints, frames, rings, tags, path, arrow, card) is made of light: unlit materials with an additive look that read well with Simulate Device Display on or off.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

## What changed while building
The brief above has not changed since the first commit, before there was any code. These are the places where the build taught me something better, and why.

**Prints and hands**
- A print is no longer one 2.5 cm fingertip. It is the marks of the fingers that touched: a tap leaves one fingertip, a grip leaves thumb and fingers around the thing, a lean leaves the whole hand. One round dot read as a sticker. A hand reads as "I did that".
- Prints glow at 80 percent while hands are raw, not 40. At 40 they vanished on the counter in the preview.
- On the glasses the raw glow sits on every fingertip. In the preview it stays at the one point the mouse aims at.

**The reveal**
- Prints light up one after another behind a traveling point of light, instead of all at once. The light runs at 80 cm per second, but never takes less than 2 seconds or more than 6, a pace the eye can follow.
- Every print rings the next note of one scale. You hear how many there are before you have looked at them all, and you hear each note again when you wipe that print.
- A lit print stands in a slow, soft ring, so it can be found from across the kitchen.

**Words**
- The frame around the salad says "Ready to eat" and changes to "Wash first". "SAFE" is gone: the Lens cannot know that.
- "RAW" became "Raw", and the setup hint uses "Touch", the word for what the hand does.
- The wash ring got a sign beside the sink with one big number. Counting ticks on a ring was hard while washing.
- All words are near-white light in one typeface, plain text without UI Kit panels. The panels and boxes of the first build looked like gray fog in the preview's device display.

**Comfort and rules**
- Zones you are not using dim to about half.
- Once amber, the salad ring lets go at 16 cm, not 15, so a hand resting on the line does not make it flicker.
- The warning chime also plays when clean hands touch a print that was never wiped. That is the moment people get wrong.
- The off-view badge is solid, shows "+N", and stays inside the display while the head turns.
- "Kitchen clear" appears in front of where you look, not over the sink.
- As planned, on a device the ring counts the time both hands are over the sink. In the preview you still press and hold.
- On a device a real hand now hides the light behind it, so a print on the handle does not shine through your fingers.

**Stand-in kitchen**
- It is now a model of one real-looking kitchen with its light baked in, in place of separate generated objects, so the prints sit on believable surfaces. The pepper mill and the towel are part of it.
- The counter is a mid-dark stone. On the light stone in the brief the pink was weak.
