/**
 * C5d_redirty - Done criterion 5d: with clean hands, a short pinch (under 1 s, no rub) on an
 * unwiped print makes the hands raw again, adds no print, and the sink sign says "Wash again".
 * Interactor: RawprintLeafInteractor, plain trigger() (a few frames, the ray does not move).
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {
  RawprintLeafInteractor,
  TARGET,
  addPrint,
  ensureSetup,
  getMain,
  makeHandsRaw,
  printNear,
  washFully,
} from "./RawprintLeafKit"

@component
export class C5dRedirtyScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C5d_redirty_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    await addPrint(main, ix, TARGET.phone)
    const saltPrint = await addPrint(main, ix, TARGET.salt)
    await washFully(main, ix)
    expect(main.handState, "hands after the wash").toBe("clean")

    const count0 = main.printCount
    const unwiped0 = main.unwipedCount
    const wiped0 = main.spotsWiped
    const target = printNear(saltPrint)
    const t0 = getTime()
    await ix.trigger(target.interactable)
    const pinchMs = (getTime() - t0) * 1000
    await waitUntil(() => main.handState === "raw", 1000, () => `hands stayed ${main.handState} after touching an unwiped print`)
    await waitUntil(() => main.countTagText === "Wash again", 1000, () => `sink sign "${main.countTagText}"`)
    print(`[C5d_redirty] pinch on ${target.so.name} took ${pinchMs.toFixed(0)} ms; hands ${main.handState}, tag "${main.countTagText}"`)
    expect(pinchMs, "a short pinch (under the 1 s hold-to-wipe)").toBeLessThan(1000)
    expect(main.handState, "hands after touching an unwiped print").toBe("raw")
    expect(main.printCount - count0, "the re-dirtying touch adds no print").toBe(0)
    expect(main.unwipedCount - unwiped0, "nothing was wiped").toBe(0)
    expect(main.spotsWiped - wiped0, "spots wiped").toBe(0)
    expect(main.countTagText, "sink sign").toBe("Wash again")
  }
}
