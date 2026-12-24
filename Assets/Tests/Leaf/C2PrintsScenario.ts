/**
 * C2_prints - Done criterion 2: after a board touch the hands are raw, and touching other objects
 * leaves a print at the touched point each time; prints keep adding up until a wash.
 * Interactor: RawprintLeafInteractor for every touch, as in the other scenarios. LEAF's simulated arm
 * (createIKInteractor) stands on one spot: from there it ends short of the salt and cannot fold back to
 * the phone, where a cook leans or takes half a step. It waits for a reach without a time limit.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {
  RawprintLeafInteractor,
  TARGET,
  distanceToColliderCm,
  ensureSetup,
  fmt,
  getInteractable,
  getMain,
  makeHandsRaw,
} from "./RawprintLeafKit"

/** A print sits on the touched surface (lifted 0.2 cm): at most this far outside the collider's box. */
const NEAR_SURFACE_CM = 1
/** On the counter in front of the cook, and one thing that is out of view from there. */
const TOUCHED: string[] = [TARGET.salt, TARGET.pepper, TARGET.phone, TARGET.fridge]

@component
export class C2PrintsScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C2_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)

    const count0 = main.printCount
    const unwiped0 = main.unwipedCount
    for (const name of TOUCHED) {
      const it = getInteractable(name)
      const before = main.printCount
      const unwipedBefore = main.unwipedCount
      await ix.trigger(it)
      await waitUntil(
        () => main.printCount === before + 1,
        3000,
        () => `printCount ${main.printCount} (was ${before}) after the pinch on ${name}`,
      )
      expect(main.unwipedCount - unwipedBefore, `unwiped prints added by the ${name} touch`).toBe(1)
      const pts = main.getPrintPositions()
      const p = pts[pts.length - 1]
      const off = distanceToColliderCm(it, p)
      print(`[C2_prints] ${name}: print at ${fmt(p)}, ${off.toFixed(2)} cm from its collider`)
      expect(off, `print from the ${name} touch, cm from that object's collider`).toBeLessThan(NEAR_SURFACE_CM)
      expect(main.handState, `hands after touching ${name}`).toBe("raw")
    }
    expect(main.printCount - count0, "prints added by the touches").toBe(TOUCHED.length)
    expect(main.unwipedCount - unwiped0, "prints keep adding up before a wash").toBe(TOUCHED.length)
  }
}
