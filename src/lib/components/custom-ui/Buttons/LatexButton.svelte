<script lang="ts">
	import { Button, buttonVariants, type ButtonVariant } from '$lib/components/ui/button/index.js';
	import * as Tooltip from '$lib/components/ui/tooltip/index.js';
	import { convertLatexToMarkup } from 'mathlive';
	import { marked } from 'marked';
	import markedKatex from 'marked-katex-extension';
	const markedKatexOptions = {
		throwOnError: false
	};
	marked.use(markedKatex(markedKatexOptions));

	/**
	 * Properties interface for the LatexButton component
	 * @interface Props
	 */
	interface Props {
		/** Click handler function */
		onclick: (arg: any) => void;
		/** LaTeX label to display on the button */
		label: string;
		/** Whether the button is disabled */
		disabled: boolean;
		/** Button style variant */
		variant?: ButtonVariant;
		/** Whether to show tooltip */
		tooltip?: boolean;
		/** Border radius style */
		round?: 'none' | 'left' | 'right' | 'full';
		/** Button size */
		size?: 'default' | 'small';
	}
	let {
		onclick,
		label,
		disabled,
		variant,
		tooltip = false,
		round = 'left',
		size = 'default'
	}: Props = $props();

	const btnClass = `p-auto aspect-square ${size === 'small' ? 'w-[2rem] h-[2rem] ' : 'h-10 min-w-10 '} rounded-none ${round === 'left' ? 'rounded-s-md' : round === 'right' ? 'rounded-r-md' : round === 'full' ? '!rounded-md' : ''}`;
	const labelSpanClasses = "pointer-events-none flex flex-row items-center"
</script>

<!-- Generic button with an onclick action and a latex label -->
{#if !tooltip}
	<Button
		{variant}
		class={btnClass}
		aria-label="latex button"
		{disabled}
		{onclick}
		{@attach (el: HTMLElement) => {
			// el.innerHTML = `<span class="pointer-events-none">${convertLatexToMarkup(label)}</span>`;
			el.innerHTML = `<span class="${labelSpanClasses}">${convertLatexToMarkup(label)}</span>`;
		}}
	></Button>
{:else}
	<Tooltip.Trigger
		class={btnClass + ' ' + buttonVariants({ variant: variant })}
		aria-label="latex button"
		{disabled}
		{onclick}
		{@attach (el: HTMLElement) => {
			el.innerHTML = `<span class="${labelSpanClasses}">${convertLatexToMarkup(label)}</span>`;
		}}
	></Tooltip.Trigger>
{/if}
