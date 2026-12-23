/**
 * C5b_edge_arrow - Done criterion 5b: after the wash a print out of view gets the edge arrow with
 * "+N" (N = prints out of view) and a soft ping that plays once per wash.
 * Interactor: RawprintLeafInteractor. The off-view print is on the fridge handle (x 144 cm, far
 * right of the default view); a phone print is added too, and N is checked against the test's own
 * camera.isSphereVisible count.
 */
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, waitUntil} from "Leaf.lspkg/Utils/common/Utils"
import {
  PRINT_VIEW_RADIUS_CM,
  RawprintLeafInteractor,
  TARGET,
  addPrint,
  countOffView,
  cue,
  ensureSetup,
  fmt,
  getCamera,
  getEdgeLabel,
  getMain,
  makeHandsRaw,
  washFully,
} from "./RawprintLeafKit"

@component
export class C5bEdgeArrowScenario extends Scenario {
  async run(): Promise<void> {
    const main = await getMain()
    const ix = new RawprintLeafInteractor("C5b_edge_arrow_interactor")
    const camera = getCamera()
    await ensureSetup(main, ix)
    await makeHandsRaw(main, ix)
    const fridge = await addPrint(main, ix, TARGET.fridge)
    await addPrint(main, ix, TARGET.phone)
    print(`[C5b_edge_arrow] fridge-handle print at ${fmt(fridge)}`)
    expect(camera.isSphereVisible(fridge, PRINT_VIEW_RADIUS_CM), "the fridge-handle print is out of view").toBe(false)
    expect(main.arrowVisible, "no arrow while the hands are raw").toBe(false)
    const pings0 = cue(main, "OffViewPing")

    await washFully(main, ix)
    await waitUntil(() => main.arrowVisible, 1500, () => `arrowVisible stayed false (arrowCount ${main.arrowCount})`)
    const label = getEdgeLabel()
    await waitUntil(() => label.getText() !== "", 1000, () => "the +N label stayed empty")
    const offView = countOffView(main, camera)
    print(`[C5b_edge_arrow] arrowCount ${main.arrowCount}, off view by the test ${offView}, label "${label.getText()}"`)
    expect(main.arrowCount, "arrow count").toBeGreaterThan(0)
    expect(main.arrowCount, "arrow count = prints out of view").toBe(offView)
    expect(label.isShown(), "+N label shown").toBe(true)
    expect(label.getText(), "+N label").toBe(`+${main.arrowCount}`)
    expect(cue(main, "OffViewPing") - pings0, "off-view ping after the wash").toBe(1)

    await sleep(1000)
    expect(cue(main, "OffViewPing") - pings0, "the ping plays once per wash").toBe(1)
    expect(main.arrowVisible, "the arrow stays while a print is out of view").toBe(true)
  }
}
