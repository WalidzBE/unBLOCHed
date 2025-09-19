/**
 * Make the canvas react to show the user that the gate has been applied
 * Adds a visual flash animation to indicate successful gate application
 * @param {HTMLDivElement} canvasContainer - The canvas container element to animate
 */
export function flashCanvas(canvasContainer: HTMLDivElement) {
    let newClasses = 'animate-gate-applied';
    canvasContainer.classList.add(newClasses);
    setTimeout(() => {
        canvasContainer.classList.remove(newClasses);
    }, 300);
}