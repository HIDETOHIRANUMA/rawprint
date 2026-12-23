/**
 * RawprintLeafIndex - registers the Rawprint LEAF scenarios (one per Done criterion in
 * devpost/design-brief.md) with LEAF's ScenarioManager. Lives on the root "LeafIndex" object.
 */
import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {C1SetupScenario} from "./C1SetupScenario"
import {C2PrintsScenario} from "./C2PrintsScenario"
import {C3SaladScenario} from "./C3SaladScenario"
import {C4WashScenario} from "./C4WashScenario"
import {C5aRevealScenario} from "./C5aRevealScenario"
import {C5bEdgeArrowScenario} from "./C5bEdgeArrowScenario"
import {C5cWipeScenario} from "./C5cWipeScenario"
import {C5dRedirtyScenario} from "./C5dRedirtyScenario"
import {C5eKitchenClearScenario} from "./C5eKitchenClearScenario"

@component
export class RawprintLeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static readonly scenarios: ScenarioMetadata[] = [
    {id: "C1_setup", typename: C1SetupScenario.getTypeName()},
    {id: "C2_prints", typename: C2PrintsScenario.getTypeName()},
    {id: "C3_salad", typename: C3SaladScenario.getTypeName()},
    {id: "C4_wash", typename: C4WashScenario.getTypeName()},
    {id: "C5a_reveal", typename: C5aRevealScenario.getTypeName()},
    {id: "C5b_edge_arrow", typename: C5bEdgeArrowScenario.getTypeName()},
    {id: "C5c_wipe", typename: C5cWipeScenario.getTypeName()},
    {id: "C5d_redirty", typename: C5dRedirtyScenario.getTypeName()},
    {id: "C5e_kitchen_clear", typename: C5eKitchenClearScenario.getTypeName()},
  ]
}
