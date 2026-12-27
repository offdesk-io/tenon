import { type ComponentPropsWithoutRef } from 'react';
export interface ToggleChipProps extends Omit<ComponentPropsWithoutRef<'button'>, 'aria-pressed'> {
    /** Whether the filter it stands for is applied. */
    pressed: boolean;
}
declare const ToggleChip: import("react").ForwardRefExoticComponent<ToggleChipProps & import("react").RefAttributes<HTMLButtonElement>>;
export { ToggleChip };
