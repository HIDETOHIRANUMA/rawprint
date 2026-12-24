/**
 * C5a_reveal - Done criterion 5a: when the wash completes all prints brighten and the dotted
 * path draws (2 s), then fades (1 s); about 3.5 s later it is gone.
 * Interactor: RawprintLeafInteractor (touches and the 20 s ring hold).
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
  sleepUntil,
  washFully,
} from "./RawprintLeafKit"

@component
export class C5aRevealScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C5a_reveal_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    await addPrint(main, ix, TARGET.phone)
    await addPrint(main, ix, TARGET.salt)
    expect(main.printsBright, "prints are dim while the hands are raw").toBe(false)
    expect(main.pathVisible, "no path before the wash").toBe(false)

    let doneAt = -1
    let bright = false
    let visible = false
    let alpha = 0
    const sample = (): void => {
      doneAt = getTime()
      bright = main.printsBright
      visible = main.pathVisible
      alpha = main.pathAlpha
    }
    await washFully(main, ix, () => {
      if (doneAt < 0 && main.handState === "clean") sample()
    })
    if (doneAt < 0) sample()
    print(`[C5a_reveal] at the wash: printsBright ${bright}, pathVisible ${visible}, pathAlpha ${alpha.toFixed(2)}`)
    expect(bright, "prints brighten when the wash completes").toBe(true)
    expect(visible, "the dotted path shows when the wash completes").toBe(true)
    expect(alpha, "path alpha when the wash completes").toBeGreaterThan(0)
    const sign = `${main.unwipedCount} spots to wipe`
    await waitUntil(() => main.countTagText === sign, 1000, () => `sink sign "${main.countTagText}", expected "${sign}"`)

    await sleepUntil(doneAt + 2.5)
    const midAlpha = main.pathAlpha
    print(`[C5a_reveal] 2.5 s after: pathVisible ${main.pathVisible}, pathAlpha ${midAlpha.toFixed(2)}`)
    expect(main.pathVisible, "path still shown while it fades").toBe(true)
    expect(midAlpha, "path alpha half way through the fade").toBeWithinRange(0.2, 0.8)

    await sleepUntil(doneAt + 3.5)
    print(`[C5a_reveal] 3.5 s after: pathVisible ${main.pathVisible}, pathAlpha ${main.pathAlpha.toFixed(2)}`)
    expect(main.pathVisible, "path gone 3.5 s after the wash").toBe(false)
    expect(main.pathAlpha, "path alpha 3.5 s after the wash").toBe(0)
    expect(main.printsBright, "prints stay bright while the hands are clean").toBe(true)
  }
}
