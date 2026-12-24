/**
 * C4_wash - Done criterion 4: holding a pinch on the wash ring for 20 s fills it and makes the
 * hands clean; letting go early does not (the ring pauses and keeps its progress).
 * Interactor: RawprintLeafInteractor (hold = pinch, wait, release).
 * Note: the rules reset the wash clock when a wash completes, so washProgress reads 0 again
 * afterwards; "fills it" is checked as the peak progress seen during the hold.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {
  RawprintLeafInteractor,
  TARGET,
  WASH_SECONDS,
  cue,
  ensureSetup,
  getInteractable,
  getMain,
  makeHandsRaw,
  waitEnabled,
} from "./RawprintLeafKit"

@component
export class C4WashScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C4_wash_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    const ring = getInteractable(TARGET.washRing)
    await waitEnabled(ring)
    const total0 = main.washTotalSeconds
    const tones0 = cue(main, "WashCompleteTone")

    // Let go after about 8 s: still raw, the ring part filled and paused.
    const firstMs = await ix.hold(ring, 8000)
    await waitUntil(() => main.washHeldSeconds > 0, 500, () => "no wash time after an 8 s hold")
    const held1 = main.washHeldSeconds
    const progress1 = main.washProgress
    print(`[C4_wash] first hold ${firstMs.toFixed(0)} ms -> washHeldSeconds ${held1.toFixed(2)}, washProgress ${progress1.toFixed(3)}`)
    expect(main.handState, "hands after letting go at about 8 s").toBe("raw")
    expect(progress1, "washProgress after the early release").toBeGreaterThan(0)
    expect(progress1, "washProgress after the early release").toBeLessThan(1)
    expect(held1, "wash seconds match the hold").toBeWithinRange(firstMs / 1000 - 0.5, firstMs / 1000 + 0.5)
    expect(cue(main, "WashCompleteTone") - tones0, "no wash-complete tone after an early release").toBe(0)

    await sleep(1000)
    expect(Math.abs(main.washHeldSeconds - held1), "a released ring keeps its progress (paused)").toBeLessThan(0.01)
    expect(main.handState, "hands while the ring is paused").toBe("raw")

    // Hold again to a total of 20 s.
    let peak = 0
    const secondMs = await ix.hold(
      ring,
      (WASH_SECONDS - held1) * 1000 + 1500,
      () => cue(main, "WashCompleteTone") > tones0,
      () => {
        peak = Math.max(peak, main.washProgress)
      },
    )
    await waitUntil(() => main.handState === "clean", 1000, () => `hands ${main.handState} after the second hold`)
    const total = main.washTotalSeconds - total0
    print(
      `[C4_wash] second hold ${secondMs.toFixed(0)} ms, peak washProgress ${peak.toFixed(3)}, ` +
        `wash total ${total.toFixed(2)} s, washProgress after completion ${main.washProgress.toFixed(3)}`,
    )
    expect(main.handState, "hands after 20 s of holding").toBe("clean")
    expect(cue(main, "WashCompleteTone") - tones0, "wash-complete tone").toBe(1)
    expect(peak, "the ring filled (peak washProgress before completion)").toBeGreaterThan(0.97)
    expect(total, "total seconds held for one wash").toBeWithinRange(WASH_SECONDS - 0.05, WASH_SECONDS + 0.05)
    expect(firstMs + secondMs, "ms held across both pinches").toBeGreaterThan((WASH_SECONDS - 0.5) * 1000)
  }
}
