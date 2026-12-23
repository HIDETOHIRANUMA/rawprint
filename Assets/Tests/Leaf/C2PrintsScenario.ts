/**
 * C2_prints - Done criterion 2: after a board touch the hands are raw, and touching other objects
 * leaves a print at the touched point each time; prints keep adding up until a wash.
 * Interactors: RawprintLeafInteractor for setup and the board touch; LEAF's inverse-kinematics
 * body interactor (createIKInteractor, right hand) for the salt shaker, pepper mill and phone,
 * so the touches double as a reach check. An IK reach diagnostic ends the run as
 * "Failed interactions detected" - a finding about the layout, not a flaky run.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {createIKInteractor} from "Leaf.lspkg/Interactors/interactor/ik/visualizer/BitmojiAvatar"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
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

@component
export class C2PrintsScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C2_setup_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)

    const ik = createIKInteractor()
    const ready = await Promise.race([
      ik.ready.then(() => true),
      sleep(20000).then(
        () => false,
        () => false,
      ),
    ])
    print(`[C2_prints] IK body interactor ready: ${ready}`)

    const count0 = main.printCount
    const unwiped0 = main.unwipedCount
    const targets = [TARGET.salt, TARGET.pepper, TARGET.phone]
    for (let i = 0; i < targets.length; i++) {
      const name = targets[i]
      const it = getInteractable(name)
      const before = main.printCount
      const unwipedBefore = main.unwipedCount
      await ik.trigger(it, "right")
      await waitUntil(
        () => main.printCount === before + 1,
        3000,
        () => `printCount ${main.printCount} (was ${before}) after the IK pinch on ${name}`,
      )
      expect(main.unwipedCount - unwipedBefore, `unwiped prints added by the ${name} touch`).toBe(1)
      const pts = main.getPrintPositions()
      const p = pts[pts.length - 1]
      const off = distanceToColliderCm(it, p)
      print(`[C2_prints] ${name}: print at ${fmt(p)}, ${off.toFixed(2)} cm from its collider`)
      expect(off, `print from the ${name} touch, cm from that object's collider`).toBeLessThan(NEAR_SURFACE_CM)
      expect(main.handState, `hands after touching ${name}`).toBe("raw")
    }
    expect(main.printCount - count0, "prints added by three touches").toBe(3)
    expect(main.unwipedCount - unwiped0, "prints keep adding up before a wash").toBe(3)
  }
}
