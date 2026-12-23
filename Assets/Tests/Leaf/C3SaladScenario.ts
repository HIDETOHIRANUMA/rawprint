/**
 * C3_salad - Done criterion 3: raw hands within 15 cm of the bowl's rim turn the salad ring amber
 * and play the chime before any touch; moving away turns it green and counts a salad save.
 * Interactor: RawprintLeafInteractor, hover only (no pinch). In the preview the hand point is the
 * interactor's aim point, which LEAF only produces on a collider: "near" aims at the bowl
 * (about 0 cm from the rim disc), "away" aims at the cutting board top (about 36 cm away),
 * because LEAF's interactors give no aim point over the bare counter.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {RawprintLeafInteractor, TARGET, cue, ensureSetup, getInteractable, getMain, makeHandsRaw} from "./RawprintLeafKit"

@component
export class C3SaladScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C3_salad_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    expect(main.saladRingState, "salad ring before the hands come near").toBe("green")
    const chimes0 = cue(main, "SaladChime")
    const saves0 = main.saladSaves
    const prints0 = main.printCount

    const amber = await ix.hoverUntil(getInteractable(TARGET.bowl), () => main.saladRingState === "amber", 2000)
    expect(amber, `salad ring turned amber while raw hands aimed at the bowl (state ${main.saladRingState})`).toBe(true)
    expect(cue(main, "SaladChime") - chimes0, "salad chimes on the approach").toBe(1)
    expect(main.printCount - prints0, "no touch, so no print").toBe(0)
    expect(main.handState, "hands during the approach").toBe("raw")

    const green = await ix.hoverUntil(getInteractable(TARGET.board), () => main.saladRingState === "green", 2000)
    expect(green, `salad ring back to green after moving away (state ${main.saladRingState})`).toBe(true)
    expect(main.saladSaves - saves0, "salad saves after moving away").toBe(1)
    expect(cue(main, "SaladChime") - chimes0, "one chime per approach").toBe(1)
    expect(main.printCount - prints0, "still no print").toBe(0)
    print(`[C3_salad] amber + chime near the bowl, green + save away; saladSaves ${main.saladSaves}`)
  }
}
