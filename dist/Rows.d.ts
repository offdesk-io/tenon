import * as React from 'react';
export interface RowsProps extends Omit<React.ComponentProps<'ul'>, 'ref'> {
    /** Draws a `ul` or an `ol`. */
    as?: 'ul' | 'ol';
}
declare function Rows({ as: List, className, ...props }: RowsProps): React.JSX.Element;
export { Rows };
