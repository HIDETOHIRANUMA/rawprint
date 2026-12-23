/**
 * C5c_wipe - Done criterion 5c: with clean hands, a rub of at least 4 cm while pinching a print
 * clears it (unwiped count down, spots wiped up, the wipe tick plays).
 * Interactor: RawprintLeafInteractor.rub - the pinch ray slides 0.75 cm per frame in the print's
 * plane, so the touched point travels the same distance (the preview's click-and-drag).
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {
  RawprintLeafInteractor,
  TARGET,
  addPrint,
  cue,
  ensureSetup,
  getMain,
  hasPrintNear,
  makeHandsRaw,
  printNear,
  washFully,
} from "./RawprintLeafKit"

@component
export class C5cWipeScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C5c_wipe_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    const phonePrint = await addPrint(main, ix, TARGET.phone)
    const saltPrint = await addPrint(main, ix, TARGET.salt)
    await washFully(main, ix)
    expect(main.handState, "hands after the wash").toBe("clean")

    const unwiped0 = main.unwipedCount
    const wiped0 = main.spotsWiped
    const ticks0 = cue(main, "WipeTick")
    const target = printNear(phonePrint)
    const rub = await ix.rub(target.interactable, target.so.getTransform().right, 0.75, 900, () => main.unwipedCount < unwiped0)
    print(`[C5c_wipe] rub on ${target.so.name}: ${rub.travelCm.toFixed(2)} cm in ${rub.ms.toFixed(0)} ms`)
    await waitUntil(() => main.unwipedCount === unwiped0 - 1, 500, () => `unwipedCount ${main.unwipedCount} (was ${unwiped0}) after the rub`)
    expect(main.unwipedCount - unwiped0, "unwiped prints after the rub").toBe(-1)
    expect(main.spotsWiped - wiped0, "spots wiped after the rub").toBe(1)
    expect(cue(main, "WipeTick") - ticks0, "wipe tick").toBe(1)
    expect(rub.travelCm, "rub travel when the print cleared (cm)").toBeWithinRange(4, 8)
    expect(rub.ms, "cleared by the rub, before the 1 s hold fallback").toBeLessThan(1000)
    expect(main.handState, "hands stay clean after a wipe").toBe("clean")
    expect(hasPrintNear(main, phonePrint), "the rubbed print is gone").toBe(false)
    expect(hasPrintNear(main, saltPrint), "the other print is still there").toBe(true)
  }
}
