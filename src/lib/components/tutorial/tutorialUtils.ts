import type { DensityMatrix } from "$lib/components/Model.svelte";
import { BlochHistory } from "$lib/components/BlochHistory.svelte";
import { GateMatrix } from "$lib/components/Model.svelte";

/**
 * Properties interface for tutorial page components
 * @interface TutorialPageProps
 */
export interface TutorialPageProps {
    /** The density matrix being manipulated in the tutorial */
    DM: DensityMatrix;
    /** History object to track operations during the tutorial */
    history: BlochHistory;
    /** Canvas container element for visual feedback */
    canvasContainer: HTMLDivElement;
}