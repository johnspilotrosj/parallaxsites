/* The mountains around McCall as cut paper. Each ridge scrolls at its own speed, far ones least: parallax. */
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { calm } from './base';

const FAR = 'M0 190 130 120 210 158 360 52 452 118 520 86 640 176 780 98 872 140 1010 40 1120 122 1200 84 1320 160 1440 110V520H0Z';
const SNOW = 'M360 52 300 95 336 90 356 116 384 92 424 98ZM1010 40 948 88 986 82 1008 110 1036 84 1082 94Z';
const MID = 'M0 262 160 204 290 250 430 168 600 262 760 190 900 256 1060 180 1230 268 1440 196V520H0Z';
const LOW = 'M0 330C200 280 330 330 520 312S860 262 1040 306 1300 340 1440 296V520H0Z';
/* A treeline: the spacing and heights come from a fixed formula, so it is the same trees every time. */
const TREES = Array.from({ length: 74 }, (_, i) => {
  const r = (n: number) => { const v = Math.sin(i * 91.7 + n * 47.3) * 9301; return v - Math.floor(v); };
  const x = i * 20 - 8 + r(1) * 10, h = 58 + r(2) * 78 + (i < 14 || i > 58 ? 52 : 0), w = h * 0.19, y = 470;
  return [0.36, 0.68, 1].map((f, k) => `M${x} ${y - h + k * h * 0.2}L${x + w * f} ${y - h * (1 - f)}H${x - w * f}Z`).join('');
}).join('');

function Layer({ d, fill, extra, from, p }: { d: string; fill: string; extra?: string; from: number; p: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const y = useTransform(p, [0, 1], [calm ? 0 : from, 0]);
  return <motion.g style={{ y }}><path d={d} fill={fill} />{extra && <path d={extra} fill="#ffd9cf" />}</motion.g>;
}
export default function Ridges() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  return (
    <div className="ridges" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 1440 480" preserveAspectRatio="xMidYMax slice">
        <Layer p={p} from={20} d={FAR} fill="#d9584f" extra={SNOW} />
        <Layer p={p} from={70} d={MID} fill="#93414f" />
        <Layer p={p} from={130} d={LOW} fill="#472c4b" />
        <Layer p={p} from={200} d={`${TREES}M0 446H1440V700H0Z`} fill="#14213d" />
      </svg>
    </div>
  );
}
