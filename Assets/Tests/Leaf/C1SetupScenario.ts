/**
 * C1_setup - Done criterion 1: pinch the cutting board, the faucet and the bowl; each shows its
 * frame or ring, cooking starts and the setup hint hides.
 * Interactor: RawprintLeafInteractor (LEAF's scripted DefaultLeafInteractor), plain trigger() pinches.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {RawprintLeafInteractor, TARGET, getInteractable, getMain, objectShown, visualShown} from "./RawprintLeafKit"

@component
export class C1SetupScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C1_setup_interactor")

    // A fresh Lens: nothing set, the hint up, the zone visuals hidden.
    expect(main.cookingStarted, "cooking before setup").toBe(false)
    expect(main.rawZoneSet || main.washSpotSet || main.bowlSet, "a setup target set before any pinch").toBe(false)
    expect(main.setupHintVisible, "setup hint at the start").toBe(true)
    expect(visualShown("RawZoneFrameVisual"), "raw zone frame before setup").toBe(false)
    expect(objectShown("WashRingVisuals"), "wash ring before setup").toBe(false)
    expect(visualShown("SaladRingVisual"), "salad ring before setup").toBe(false)
    const prints0 = main.printCount

    await ix.trigger(getInteractable(TARGET.board))
    await waitUntil(() => main.rawZoneSet, 2000, () => "rawZoneSet stayed false after pinching the board")
    await waitUntil(() => visualShown("RawZoneFrameVisual"), 1000, () => "raw zone frame not shown after the board pinch")
    expect(main.cookingStarted, "cooking after 1 of 3 setup pinches").toBe(false)
    expect(main.setupHintVisible, "setup hint after 1 of 3").toBe(true)

    await ix.trigger(getInteractable(TARGET.faucet))
    await waitUntil(() => main.washSpotSet, 2000, () => "washSpotSet stayed false after pinching the faucet")
    await waitUntil(() => objectShown("WashRingVisuals"), 1000, () => "wash ring not shown after the faucet pinch")
    expect(main.cookingStarted, "cooking after 2 of 3 setup pinches").toBe(false)

    await ix.trigger(getInteractable(TARGET.bowl))
    await waitUntil(() => main.bowlSet && main.cookingStarted, 2000, () => `bowlSet ${main.bowlSet}, cooking ${main.cookingStarted}`)
    await waitUntil(() => visualShown("SaladRingVisual"), 1000, () => "salad ring not shown after the bowl pinch")
    await waitUntil(() => !main.setupHintVisible, 1000, () => "setup hint still shown after all three were set")

    expect(main.rawZoneSet, "rawZoneSet").toBe(true)
    expect(main.washSpotSet, "washSpotSet").toBe(true)
    expect(main.bowlSet, "bowlSet").toBe(true)
    expect(visualShown("RawZoneFrameVisual"), "raw zone frame after setup").toBe(true)
    expect(objectShown("WashRingVisuals"), "wash ring after setup").toBe(true)
    expect(visualShown("SaladRingVisual"), "salad ring after setup").toBe(true)
    expect(main.saladRingState, "salad ring state after setup").toBe("green")
    expect(main.printCount - prints0, "setup pinches add no prints").toBe(0)
    expect(main.handState, "hands after setup").toBe("clean")
    print("[C1_setup] board, faucet and bowl set; frame, wash ring and salad ring shown; hint hidden")
  }
}
