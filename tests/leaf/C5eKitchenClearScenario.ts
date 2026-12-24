/**
 * C5e_kitchen_clear - Done criterion 5e: wiping the last print shows "Kitchen clear" (with the
 * chord); a pinch on the card hides it before its 6 s timeout.
 * Interactor: RawprintLeafInteractor (rub for the wipe, tap for the card, which turns its own
 * Interactable off when pinched).
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {isEnabled} from "Leaf.lspkg/Interactors/InteractableUtils"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {
  RawprintLeafInteractor,
  TARGET,
  addPrint,
  cue,
  ensureSetup,
  getCardUI,
  getInteractable,
  getMain,
  makeHandsRaw,
  printNear,
  waitEnabled,
  washFully,
} from "./RawprintLeafKit"

@component
export class C5eKitchenClearScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C5e_kitchen_clear_interactor")
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    const phonePrint = await addPrint(main, ix, TARGET.phone)
    await washFully(main, ix)
    expect(main.unwipedCount, "one print left after the wash").toBe(1)
    expect(main.cardVisible, "no card while a print is left").toBe(false)
    const chords0 = cue(main, "KitchenClearChord")
    const saves = main.saladSaves

    const target = printNear(phonePrint)
    await ix.rub(target.interactable, target.so.getTransform().right, 0.75, 900, () => main.unwipedCount === 0)
    await waitUntil(() => main.cardVisible, 2500, () => `card not shown (unwiped ${main.unwipedCount})`)
    const shownAt = getTime()
    const text = getCardUI().getText()
    const lines = text.split("\n")
    print(`[C5e_kitchen_clear] card: ${lines.join(" | ")}`)
    expect(lines[0], "card title").toBe("Kitchen clear")
    expect(cue(main, "KitchenClearChord") - chords0, "Kitchen clear chord").toBe(1)

    const card = getInteractable(TARGET.card)
    await waitEnabled(card, 1000)
    await ix.tap(card)
    await waitUntil(() => !main.cardVisible, 1000, () => "card still shown after the pinch")
    const hiddenAfter = getTime() - shownAt
    print(`[C5e_kitchen_clear] card hidden ${hiddenAfter.toFixed(2)} s after it showed`)
    expect(hiddenAfter, "hidden by the pinch, not the 6 s timeout").toBeLessThan(5)
    expect(isEnabled(card), "the card's pinch target is off once hidden").toBe(false)
    expect(lines.length, "title and the numbers above 0").toBe(saves > 0 ? 4 : 3)
    expect(lines[1], "spots wiped since setup").toBe("1 spot wiped")
    expect(main.countTagText, "the sink sign hides with Kitchen clear").toBe("")
  }
}
