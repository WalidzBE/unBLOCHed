<script lang="ts">
    import * as Popover from "$lib/components/ui/popover/index.js";
	import type { Snippet } from "svelte";
	import { marked } from 'marked';
	import markedKatex from 'marked-katex-extension';
	const markedKatexOptions = {
		throwOnError: false
	};
	marked.use(markedKatex(markedKatexOptions));
    
    /**
     * Properties interface for the ErrorPopover component
     * @interface Props
     */
    interface Props {
        /** Whether the popover is currently open */
        isOpen: boolean;
        /** Snippet for the trigger element */
        trigger: Snippet;
        /** Content to display in the error popover (supports markdown) */
        popoverContent: string|null;
        /** Whether the popover can be dismissed by user interaction */
		dismissable?: boolean;
    }

    let {
        isOpen,
        trigger,
        popoverContent,
        dismissable=false 
    }: Props = $props();
</script>

<Popover.Root open={isOpen}>
    <Popover.Trigger disabled>
        {@render trigger()}
    </Popover.Trigger>
    <Popover.Content class="py-1 px-2 w-fit bg-destructive"
        interactOutsideBehavior={dismissable === true ? undefined : 'defer-otherwise-ignore'}
        escapeKeydownBehavior={dismissable === true ? undefined : 'ignore'}
        side='top'
        align='center'
        trapFocus={false}
        onOpenAutoFocus={(e) => {
            e.preventDefault();
        }}
        onCloseAutoFocus={(e) => {
            e.preventDefault();
        }}>
        <article class="prose-sm text-destructive-foreground"> {@html marked.parse(popoverContent ?? '') as string} </article>
    </Popover.Content>
</Popover.Root>