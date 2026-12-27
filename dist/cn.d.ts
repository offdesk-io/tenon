/** Joins class names, and lets a later Tailwind class win over an earlier one of the same kind. */
export declare const cn: (...classLists: import("tailwind-merge").ClassNameValue[]) => string;
/** Text that steps back beside the one that is on: a tab or a segment that is not chosen, and a figure after a label.
 * On light this is the palest that still reads 4.5:1 on every ground these sit on, to the nearest 5%. */
export declare const QUIET = "text-foreground/65 dark:text-muted-foreground";
