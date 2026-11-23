import type { SVGProps } from 'react';
import { cx } from '../../utils';
import './Sparkline.css';

/* A small line with a dot on each reading, for a table cell. Came from the
   posts dashboard, where each post's impressions were drawn against the hours
   since it went out, every row on the same axes so the lines compare.

   Shared axes are the point, so `xMax` and `yMax` are props: a table passes
   the largest values across all its rows and every line is drawn to one scale.
   Left unset each line fills its own box, which suits a cell read alone.
   `xScale="sqrt"` is for readings that bunch at the start and thin out, as
   impressions read at 24, 48 and 72 hours and then at a week do: a square-root
   axis keeps the early marks apart and the late one on the chart. `marks`
   draws a dashed upright at each x, for those reading times. */

export interface SparklinePoint {
  x: number;
  y: number;
  /** The dot's tooltip, and what a screen reader can reach through it. */
  label?: string;
}

export interface SparklineProps extends Omit<SVGProps<SVGSVGElement>, 'points' | 'width' | 'height'> {
  points: SparklinePoint[];
  /** In px. 150 by 40 unless set. */
  width?: number;
  height?: number;
  /** The right-hand end of the x axis. Defaults to the largest x. */
  xMax?: number;
  /** The top of the y axis. Defaults to the largest y. */
  yMax?: number;
  xScale?: 'linear' | 'sqrt';
  /** x values to draw a dashed upright at. */
  marks?: number[];
  /** A dot on each point. On unless turned off. */
  dots?: boolean;
  /** What the line shows, said in place of the picture. */
  label: string;
}

const PX = 3;
const PY = 4;

const round = (n: number) => Math.round(n * 10) / 10;

export function Sparkline({
  points, width = 150, height = 40, xMax, yMax, xScale = 'linear', marks = [], dots = true, label, className, ...rest
}: SparklineProps) {
  const t = xScale === 'sqrt' ? (v: number) => Math.sqrt(Math.max(0, v)) : (v: number) => v;
  const xTop = t(xMax ?? Math.max(0, ...points.map((p) => p.x))) || 1;
  const yTop = (yMax ?? Math.max(0, ...points.map((p) => p.y))) || 1;
  const x = (v: number) => round(PX + ((width - 2 * PX) * t(Math.min(v, xMax ?? v))) / xTop);
  const y = (v: number) => round(height - PY - ((height - 2 * PY) * v) / yTop);

  return (
    <svg
      className={cx('tenon-sparkline', className)}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      {...rest}
    >
      {marks.map((m) => (
        <line key={m} className="tenon-sparkline__mark" x1={x(m)} x2={x(m)} y1={PY} y2={height - PY} />
      ))}
      {points.length > 1 && (
        <polyline className="tenon-sparkline__line" points={points.map((p) => `${x(p.x)},${y(p.y)}`).join(' ')} fill="none" />
      )}
      {dots && points.map((p, i) => (
        <circle key={i} className="tenon-sparkline__dot" cx={x(p.x)} cy={y(p.y)} r={2.2}>
          {p.label && <title>{p.label}</title>}
        </circle>
      ))}
    </svg>
  );
}
