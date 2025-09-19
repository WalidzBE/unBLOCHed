<script lang="ts">
	import type { DensityMatrix, GateMatrix } from '$lib/components/Model.svelte';
	import { BlochHistory } from '$lib/components/BlochHistory.svelte';
	import { marked } from 'marked';
	import markedKatex from 'marked-katex-extension';
	import ApplyGateButton from './ApplyGateButton.svelte';
	import MatrixInfoInput from '$lib/components/MatrixInfoInput.svelte';

	const markedKatexOptions = {
		throwOnError: false
	};
	marked.use(markedKatex(markedKatexOptions));

	/**
	 * Properties interface for the GateButtonWithParams component
	 * @interface Props
	 */
	interface Props {
		/** The density matrix to apply the gate to */
		DM: DensityMatrix;
		/** History object to track gate applications */
		history: BlochHistory;
		/** The gate matrix to apply */
		gate: GateMatrix;
		/** Whether the button is disabled */
		disabled: boolean;
		/** Canvas container for visual feedback animation */
		canvasContainer: HTMLDivElement;
		/** Whether to show parameter inputs alongside the button */
		withParams: boolean;
		/** Button size variant */
		size?: 'default' | 'small';
	}
	let {
		DM,
		history,
		gate,
		disabled,
		canvasContainer,
		withParams,
		size = 'default'
	}: Props = $props();
</script>

{#if withParams}
	<div class="flex gap-0">
		<ApplyGateButton {DM} {history} {gate} {disabled} {canvasContainer} {size} />
		<MatrixInfoInput matrix={gate} {size}></MatrixInfoInput>
	</div>
{:else}
	<ApplyGateButton {DM} {history} {gate} {disabled} {canvasContainer} {size} />
{/if}
