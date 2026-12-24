/** `data-*` attributes, which React's own types leave out of an object. */
export type DataAttributes = {
    [name: `data-${string}`]: string | number | boolean | undefined;
};
/** One line, or one part of each bar. The name is what tells one series from another, so it is unique in a chart. */
export interface TrendSeries {
    name: string;
    /** Any CSS color, a variable included. */
    colour: string;
    /** One count per point, in the order of the points. */
    values: number[];
    hidden?: boolean;
}
